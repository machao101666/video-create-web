# coding: utf-8
"""百度蒸汽机（妙想 Miaoxiang）原厂客户端。

接口与字段均来自百度蒸汽机 API 文档页的浏览器渲染内容（文档链接已脱敏）：

* POST /api/v2/miaoying       妙影2 · 视频提交
* POST /api/v2/miaoyingQuery  妙影2 · 任务查询
* POST /api/v2/imagecreate    妙图 · 文生图
* POST /api/v2/imageEdit      妙图 · 图生图

文档示例要求调用方传入 ADDR，因此 ``base_url`` 不猜测内部 API 地址，
由页面或环境变量 MIAOXIANG_BASE_URL 配置。鉴权签名严格按文档示例：
Authorization: gips-auth-v1/{AK}/{timestamp}/{expire}/{crc32(AK+timestamp+SK)}
"""
from __future__ import annotations

import json
import os
import time
import zlib
from datetime import datetime

import requests


DEFAULT_BASE_URL = ""


def _ws_root(_p=__file__):
    directory = os.path.dirname(os.path.abspath(_p))
    while directory != os.path.dirname(directory):
        if os.path.exists(os.path.join(directory, "config.json")):
            return directory
        directory = os.path.dirname(directory)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))


_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")


def _clean(data):
    """去除 None/空字符串，保留 false、0、空数组等显式值。"""
    return {key: value for key, value in (data or {}).items()
            if value is not None and value != ""}


def _redact(headers):
    result = dict(headers or {})
    if "Authorization" in result:
        value = result["Authorization"]
        result["Authorization"] = (value[:18] + "...") if len(value) > 18 else "***"
    return result


def _save_log(action, request_info, response_info):
    record = {
        "provider": "miaoxiang",
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        directory = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"),
                                 "miaoxiang_%s" % action)
        os.makedirs(directory, exist_ok=True)
        path = os.path.join(directory, now.strftime("%H%M%S_%f") + ".json")
        with open(path, "w", encoding="utf-8") as stream:
            json.dump(record, stream, ensure_ascii=False, indent=2)
        response_info["_log_file"] = path
    except Exception as exc:  # 日志失败不能阻断接口响应
        response_info["_log_error"] = str(exc)
    return record


class MiaoxiangClient:
    """百度蒸汽机原厂 API 客户端。"""

    def __init__(self, ak=None, sk=None, base_url=None, timeout=60):
        self.ak = ak if ak is not None else os.getenv("MIAOXIANG_AK", "")
        self.sk = sk if sk is not None else os.getenv("MIAOXIANG_SK", "")
        configured = base_url if base_url is not None else os.getenv("MIAOXIANG_BASE_URL", "")
        self.base_url = (configured or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        timestamp = int(time.time())
        expire = timestamp + 2592000  # 文档示例：有效期为 30 天
        token = zlib.crc32((self.ak + str(timestamp) + self.sk).encode()) & 0xffffffff
        return {
            "Authorization": "gips-auth-v1/{}/{}/{}/{}".format(
                self.ak, timestamp, expire, token),
            "Content-Type": "application/json",
        }

    def _url(self, path):
        if not self.base_url:
            raise ValueError("请先填写文档示例中的 ADDR / Base URL")
        return self.base_url + path

    def _do(self, action, method, path, body=None):
        headers = self._headers()
        url = self._url(path)
        request_info = {
            "method": method,
            "url": url,
            "params": None,
            "headers": _redact(headers),
            "body": body,
        }
        response_info = {}
        try:
            response = requests.request(
                method,
                url,
                headers=headers,
                data=json.dumps(body, ensure_ascii=False).encode("utf-8")
                if body is not None else None,
                timeout=self.timeout,
            )
            response_info["http_status"] = response.status_code
            response_info["ok"] = 200 <= response.status_code < 300
            try:
                response_info["body"] = response.json()
            except ValueError:
                response_info["body"] = response.text
        except Exception as exc:
            response_info["ok"] = False
            response_info["error"] = str(exc)
        return _save_log(action, request_info, response_info)

    def create_video_task(self, model_name, prompt, image_url=None,
                          image_last_url=None, image_ref_url=None,
                          audio_ref_url=None, video_ratio=None, duration=None,
                          need_watermark=None, recv_addr=None, request_id=None):
        body = _clean({
            "model_name": model_name,
            "prompt": prompt,
            "image_url": image_url,
            "image_last_url": image_last_url,
            "image_ref_url": image_ref_url,
            "audio_ref_url": audio_ref_url,
            "video_ratio": video_ratio,
            "duration": duration,
            "need_watermark": need_watermark,
            "recv_addr": recv_addr,
            "request_id": request_id,
        })
        return self._do("create_video_task", "POST", "/api/v2/miaoying", body=body)

    def query_video_task(self, task_id, request_id=None):
        body = _clean({"task_id": task_id, "request_id": request_id})
        return self._do("query_video_task", "POST", "/api/v2/miaoyingQuery", body=body)

    def create_text_to_image(self, prompt, image_ratio=None, image_quality=None,
                             need_watermark=None, not_need_url=None,
                             request_id=None):
        body = _clean({
            "prompt": prompt,
            "image_ratio": image_ratio,
            "image_quality": image_quality,
            "need_watermark": need_watermark,
            "not_need_url": not_need_url,
            "request_id": request_id,
        })
        return self._do("create_text_to_image", "POST", "/api/v2/imagecreate", body=body)

    def create_image_to_image(self, prompt, image_arr=None, image_arr_url=None,
                              image_ratio=None, need_watermark=None,
                              not_need_url=None, request_id=None):
        body = _clean({
            "prompt": prompt,
            "image_arr": image_arr,
            "image_arr_url": image_arr_url,
            "image_ratio": image_ratio,
            "need_watermark": need_watermark,
            "not_need_url": not_need_url,
            "request_id": request_id,
        })
        return self._do("create_image_to_image", "POST", "/api/v2/imageEdit", body=body)

