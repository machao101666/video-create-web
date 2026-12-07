# coding: utf-8
"""千帆 K4.0 V2（Qianfan-Video-K-V3）客户端。

K4.0 的创建参数与可灵 4.0 文档保持一致，千帆侧只替换请求域名、路径模型段、
鉴权和错误协议。模型不作为请求体字段传入，而是固定在创建路径的 ``k-4-0``。

知识库核验来源：
* K4.0-V2 协议上线 SOP（千帆路径与五类能力）
* Qianfan-Video-K 系列 V2 协议产品需求（字段/响应对齐口径）
* 可灵 Kling 4.0 五篇原厂渲染文档（请求字段和嵌套结构）
"""
from __future__ import annotations

import json
import os
from datetime import datetime
from urllib.parse import quote

import requests


DEFAULT_BASE_URL = "https://qianfan.baidubce.com"
MODEL_PATH = "k-4-0"


def _ws_root(_p=__file__):
    directory = os.path.dirname(os.path.abspath(_p))
    while directory != os.path.dirname(directory):
        if os.path.exists(os.path.join(directory, "config.json")):
            return directory
        directory = os.path.dirname(directory)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))


_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")


def _clean(values):
    """删除 None/空字符串，但保留 false、0、空对象和空数组的语义。"""
    return {key: value for key, value in (values or {}).items()
            if value is not None and value != ""}


def _csv(value):
    if value is None:
        return None
    if isinstance(value, (list, tuple)):
        return ",".join(str(item) for item in value)
    return str(value)


def _redact(headers):
    result = dict(headers or {})
    if "Authorization" in result:
        value = result["Authorization"]
        result["Authorization"] = (value[:16] + "...") if len(value) > 16 else "***"
    return result


def _save_log(action, request_info, response_info):
    record = {
        "provider": "qianfan_k40",
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        directory = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"),
                                 "qianfan_k40_%s" % action)
        os.makedirs(directory, exist_ok=True)
        path = os.path.join(directory, now.strftime("%H%M%S_%f") + ".json")
        with open(path, "w", encoding="utf-8") as stream:
            json.dump(record, stream, ensure_ascii=False, indent=2)
        response_info["_log_file"] = path
    except Exception as exc:  # 日志失败不能阻断接口响应
        response_info["_log_error"] = str(exc)
    return record


class QianfanK40Client:
    """千帆 K4.0 V2 的五类能力客户端。"""

    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("QIANFAN_API_KEY", "")
        self.base_url = (base_url or os.getenv("QIANFAN_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        return {
            "Authorization": "Bearer " + self.api_key,
            "Content-Type": "application/json",
        }

    def _do(self, action, method, path, params=None, body=None):
        url = path if path.startswith("http://") or path.startswith("https://") else self.base_url + path
        request_info = {
            "method": method,
            "url": url,
            "params": params,
            "headers": _redact(self._headers()),
            "body": body,
        }
        response_info = {}
        try:
            response = requests.request(
                method,
                url,
                headers=self._headers(),
                params=params,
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

    @staticmethod
    def _settings(audio=None, resolution=None, aspect_ratio=None, duration=None):
        if duration not in (None, ""):
            duration = int(duration)
            if duration < 3 or duration > 30:
                raise ValueError("duration 必须是 3~30 的整数")
        return _clean({
            "audio": audio,
            "resolution": resolution,
            "aspect_ratio": aspect_ratio,
            "duration": duration,
        })

    @staticmethod
    def _options(callback_url=None, external_task_id=None, watermark_info_enabled=None):
        options = _clean({
            "callback_url": callback_url,
            "external_task_id": external_task_id,
        })
        if watermark_info_enabled is not None:
            options["watermark_info"] = {"enabled": bool(watermark_info_enabled)}
        return options

    def _create_video(self, capability, action, body):
        return self._do(action, "POST", "/v2/mm/k/%s/%s" % (capability, MODEL_PATH), body=body)

    # ---------- 视频创建 ----------
    def create_text_to_video(self, prompt, settings_resolution=None, settings_aspect_ratio=None,
                             settings_duration=None, options_callback_url=None,
                             options_external_task_id=None, options_watermark_info_enabled=None):
        body = {"prompt": prompt}
        settings = self._settings(resolution=settings_resolution,
                                  aspect_ratio=settings_aspect_ratio,
                                  duration=settings_duration)
        options = self._options(options_callback_url, options_external_task_id,
                                options_watermark_info_enabled)
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self._create_video("text-to-video", "create_text_to_video", body)

    def create_image_to_video(self, contents, settings_resolution=None, settings_duration=None,
                              options_callback_url=None, options_external_task_id=None,
                              options_watermark_info_enabled=None):
        body = {"contents": contents}
        settings = self._settings(resolution=settings_resolution, duration=settings_duration)
        options = self._options(options_callback_url, options_external_task_id,
                                options_watermark_info_enabled)
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self._create_video("image-to-video", "create_image_to_video", body)

    def create_omni_video(self, contents, settings_audio=None, settings_resolution=None,
                          settings_aspect_ratio=None, settings_duration=None,
                          options_callback_url=None, options_external_task_id=None,
                          options_watermark_info_enabled=None):
        body = {"contents": contents}
        settings = self._settings(audio=settings_audio, resolution=settings_resolution,
                                  aspect_ratio=settings_aspect_ratio, duration=settings_duration)
        options = self._options(options_callback_url, options_external_task_id,
                                options_watermark_info_enabled)
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self._create_video("omni-video", "create_omni_video", body)

    # ---------- 任务查询 ----------
    def query_tasks(self, task_ids=None, external_task_ids=None):
        task_ids = _csv(task_ids)
        external_task_ids = _csv(external_task_ids)
        if bool(task_ids) == bool(external_task_ids):
            raise ValueError("task_ids 与 external_task_ids 必须且只能填写一个")
        params = {"task_ids": task_ids} if task_ids else {"external_task_ids": external_task_ids}
        return self._do("query_tasks", "GET", "/v2/mm/k/tasks", params=params)

    def list_tasks(self, start_time=None, end_time=None, cursor=None, limit=None, filters=None):
        body = _clean({
            "start_time": start_time,
            "end_time": end_time,
            "cursor": cursor,
            "limit": limit,
            "filters": filters,
        })
        return self._do("list_tasks", "POST", "/v2/mm/k/tasks", body=body)

    # ---------- 主体管理 ----------
    def create_element(self, element_name, element_description, reference_type,
                       element_image_list=None, element_video_list=None,
                       element_voice_id=None, tag_list=None, callback_url=None,
                       external_task_id=None):
        body = _clean({
            "element_name": element_name,
            "element_description": element_description,
            "reference_type": reference_type,
            "element_image_list": element_image_list,
            "element_video_list": element_video_list,
            "element_voice_id": element_voice_id,
            "tag_list": tag_list,
            "callback_url": callback_url,
            "external_task_id": external_task_id,
        })
        return self._do("create_element", "POST",
                        "/v2/mm/k/general/advanced-custom-elements", body=body)

    def get_element(self, task_id=None, external_task_id=None):
        identifier = task_id or external_task_id
        if bool(task_id) == bool(external_task_id):
            raise ValueError("task_id 与 external_task_id 必须且只能填写一个")
        path = "/v2/mm/k/general/advanced-custom-elements/" + quote(str(identifier), safe="")
        return self._do("get_element", "GET", path)

    def list_elements(self, page_num=None, page_size=None):
        params = _clean({"pageNum": page_num, "pageSize": page_size})
        return self._do("list_elements", "GET",
                        "/v2/mm/k/general/advanced-custom-elements", params=params or None)

    def list_preset_elements(self, page_num=None, page_size=None):
        params = _clean({"pageNum": page_num, "pageSize": page_size})
        return self._do("list_preset_elements", "GET",
                        "/v2/mm/k/general/advanced-presets-elements", params=params or None)

    def delete_element(self, element_id):
        return self._do("delete_element", "POST",
                        "/v2/mm/k/general/delete-advanced-elements",
                        body={"element_id": element_id})

    # ---------- 音色管理 ----------
    def create_voice(self, voice_name, voice_url=None, video_id=None, callback_url=None,
                     external_task_id=None):
        if bool(voice_url) == bool(video_id):
            raise ValueError("voice_url 与 video_id 必须且只能填写一个")
        body = _clean({
            "voice_name": voice_name,
            "voice_url": voice_url,
            "video_id": video_id,
            "callback_url": callback_url,
            "external_task_id": external_task_id,
        })
        return self._do("create_voice", "POST", "/v2/mm/k/general/custom-voices", body=body)

    def get_voice(self, task_id=None, external_task_id=None):
        identifier = task_id or external_task_id
        if bool(task_id) == bool(external_task_id):
            raise ValueError("task_id 与 external_task_id 必须且只能填写一个")
        path = "/v2/mm/k/general/custom-voices/" + quote(str(identifier), safe="")
        return self._do("get_voice", "GET", path)

    def list_voices(self, page_num=None, page_size=None):
        params = _clean({"pageNum": page_num, "pageSize": page_size})
        return self._do("list_voices", "GET", "/v2/mm/k/general/custom-voices",
                        params=params or None)

    def list_preset_voices(self, page_num=None, page_size=None):
        params = _clean({"pageNum": page_num, "pageSize": page_size})
        return self._do("list_preset_voices", "GET", "/v2/mm/k/general/presets-voices",
                        params=params or None)

    def delete_voice(self, voice_id):
        return self._do("delete_voice", "POST", "/v2/mm/k/general/delete-voices",
                        body={"voice_id": voice_id})


if __name__ == "__main__":
    client = QianfanK40Client()
    print(json.dumps(client.create_text_to_video(
        "一只柯基在草地上奔跑", settings_resolution="720p", settings_duration=5),
        ensure_ascii=False, indent=2))
