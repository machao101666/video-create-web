# coding: utf-8
"""
可灵 Kling 原厂客户端（独立 provider，与千帆 K 系列无关）。

域名：https://api-beijing.klingai.com   （旧版为 https://api.klingai.com）
鉴权：API Key → 请求头 `Authorization: Bearer <API Key>`

覆盖：
  视频: 文生视频 / 图生视频 / 动作控制（3.0 / 3.0-Turbo / 2.6 等）
       查询任务（GET /tasks 按任务ID；POST /tasks 按游标）
  数字人: /v1/videos/avatar/image2video（创建/单个/列表）
  音频生成: /v1/audio/text-to-audio（创建/单个/列表）
  主体管理: /v1/general/advanced-custom-elements（创建/单个/列表/官方/删除）
  音色管理: /v1/general/custom-voices（创建/单个/列表/预置/删除）

参考文档：https://www.klingai.com/document-api/
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://api-beijing.klingai.com"
def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

# 视频模型（用于拼路径 /{text-to-video|image-to-video|motion-control}/{model}）
VIDEO_MODELS = ["kling-4.0", "kling-3.0", "kling-3.0-turbo", "kling-2.6", "kling-2.5-turbo", "kling-video-o1"]
ASPECT_RATIOS = ["16:9", "9:16", "1:1"]
RESOLUTIONS = ["720p", "1080p", "4k"]
DURATIONS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]


def _save_log(action, request_info, response_info):
    record = {"provider": "kling", "action": action,
              "timestamp": datetime.now().isoformat(),
              "request": request_info, "response": response_info}
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "kling_%s" % action)
        os.makedirs(subdir, exist_ok=True)
        path = os.path.join(subdir, now.strftime("%H%M%S_%f") + ".json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(record, f, ensure_ascii=False, indent=2)
        response_info["_log_file"] = path
    except Exception as exc:
        response_info["_log_error"] = str(exc)
    return record


def _redact(headers):
    out = dict(headers or {})
    if "Authorization" in out:
        v = out["Authorization"]
        out["Authorization"] = (v[:16] + "...") if len(v) > 16 else "***"
    return out


def _clean(d):
    return {k: v for k, v in (d or {}).items() if v is not None and v != ""}


class KlingClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("KLING_API_KEY", "")
        self.base_url = (base_url or os.getenv("KLING_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        return {"Authorization": "Bearer " + self.api_key, "Content-Type": "application/json"}

    def _do(self, action, method, url, params=None, body=None):
        req_info = {"method": method, "url": url, "params": params,
                    "headers": _redact(self._headers()), "body": body}
        resp_info = {}
        try:
            resp = requests.request(method, url, headers=self._headers(), params=params,
                                    data=json.dumps(body, ensure_ascii=False).encode("utf-8") if body is not None else None,
                                    timeout=self.timeout)
            resp_info["http_status"] = resp.status_code
            resp_info["ok"] = 200 <= resp.status_code < 300
            try:
                resp_info["body"] = resp.json()
            except ValueError:
                resp_info["body"] = resp.text
        except Exception as exc:
            resp_info["ok"] = False
            resp_info["error"] = str(exc)
        return _save_log(action, req_info, resp_info)

    # ---------- 视频：创建 ----------
    def create_video(self, kind, model, body):
        """kind: text-to-video / image-to-video / motion-control"""
        return self._do("create_%s" % kind.replace("-", "_"), "POST",
                        "%s/%s/%s" % (self.base_url, kind, model), body=body)

    def create_text2video(self, prompt, model="kling-3.0", settings=None, options=None):
        body = {"prompt": prompt}
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self.create_video("text-to-video", model, body)

    def create_image2video(self, contents, model="kling-3.0", settings=None, options=None):
        body = {"contents": contents}
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self.create_video("image-to-video", model, body)

    def create_motion_control(self, contents, model="kling-3.0", settings=None, options=None):
        body = {"contents": contents}
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self.create_video("motion-control", model, body)

    def create_omni_video(self, contents, model="kling-4.0", settings=None, options=None):
        """可灵 4.0 全能视频（全能参考 / 视频编辑）：POST /omni-video/{model}
        contents 支持 prompt / first_frame / middle_frame / last_frame / refer_image /
        feature_video / base_video / element(element_id) / voice(voice_id)，用 id + prompt 内 @id 引用。"""
        body = {"contents": contents}
        if settings:
            body["settings"] = settings
        if options:
            body["options"] = options
        return self.create_video("omni-video", model, body)

    # ---------- 可灵 4.0：扁平参数 → 按官网 4.0 文档组装 settings / options ----------
    @staticmethod
    def _v40_settings(resolution=None, aspect_ratio=None, duration=None):
        """settings：resolution(720p/1080p) / aspect_ratio / duration(int, 3~30)"""
        return _clean({"resolution": resolution, "aspect_ratio": aspect_ratio,
                       "duration": int(duration) if duration not in (None, "") else None})

    @staticmethod
    def _v40_options(callback_url=None, external_task_id=None, watermark=None):
        """options：callback_url / external_task_id / watermark_info.enabled"""
        opt = _clean({"callback_url": callback_url, "external_task_id": external_task_id})
        if watermark is not None:
            opt["watermark_info"] = {"enabled": bool(watermark)}
        return opt

    def v40_text2video(self, prompt, resolution=None, aspect_ratio=None, duration=None,
                       callback_url=None, external_task_id=None, watermark=None):
        """POST /text-to-video/kling-4.0；aspect_ratio ∈ 21:9/16:9/9:16/1:1"""
        return self.create_text2video(prompt, "kling-4.0",
                                      self._v40_settings(resolution, aspect_ratio, duration),
                                      self._v40_options(callback_url, external_task_id, watermark))

    def v40_image2video(self, contents, resolution=None, duration=None,
                        callback_url=None, external_task_id=None, watermark=None):
        """POST /image-to-video/kling-4.0；contents type ∈ prompt/first_frame/middle_frame/last_frame；
        settings 无 aspect_ratio（由帧图决定）"""
        return self.create_image2video(contents, "kling-4.0",
                                       self._v40_settings(resolution, None, duration),
                                       self._v40_options(callback_url, external_task_id, watermark))

    def v40_omni_video(self, contents, resolution=None, aspect_ratio=None, duration=None,
                       callback_url=None, external_task_id=None, watermark=None):
        """POST /omni-video/kling-4.0；aspect_ratio ∈ 21:9/16:9/9:16/1:1/adaptive"""
        return self.create_omni_video(contents, "kling-4.0",
                                      self._v40_settings(resolution, aspect_ratio, duration),
                                      self._v40_options(callback_url, external_task_id, watermark))

    # ---------- 视频：查询（各模型共用） ----------
    def query_tasks(self, task_ids=None, external_task_ids=None):
        """GET /tasks 按任务ID查询。task_ids 与 external_task_ids 必须且只能选其一，均支持逗号分隔批量。"""
        params = {}
        if task_ids:
            params["task_ids"] = ",".join(task_ids) if isinstance(task_ids, (list, tuple)) else task_ids
        if external_task_ids:
            params["external_task_ids"] = ",".join(external_task_ids) if isinstance(external_task_ids, (list, tuple)) else external_task_ids
        return self._do("query_tasks", "GET", self.base_url + "/tasks", params=params)

    def list_tasks(self, start_time=None, end_time=None, cursor=None, limit=None,
                   status=None, product_type=None):
        """POST /tasks 按游标查询。start_time/end_time 为 Unix 毫秒；limit 默认 100、最大 500；
        status / product_type 组装成 filters=[{"key":"status","values":[...]},{"key":"product_type","values":[...]}]"""
        body = _clean({"start_time": start_time, "end_time": end_time, "cursor": cursor, "limit": limit})
        filters = []
        for key, val in (("status", status), ("product_type", product_type)):
            if val:
                filters.append({"key": key, "values": val if isinstance(val, list) else [val]})
        if filters:
            body["filters"] = filters
        return self._do("list_tasks", "POST", self.base_url + "/tasks", body=body)

    # ---------- 数字人 ----------
    def create_avatar(self, body):
        return self._do("create_avatar", "POST", self.base_url + "/v1/videos/avatar/image2video", body=body)

    def get_avatar(self, task_id):
        return self._do("get_avatar", "GET", self.base_url + "/v1/videos/avatar/image2video/" + str(task_id))

    def list_avatar(self):
        return self._do("list_avatar", "GET", self.base_url + "/v1/videos/avatar/image2video")

    # ---------- 音频生成（文生音效） ----------
    def create_audio(self, body):
        return self._do("create_audio", "POST", self.base_url + "/v1/audio/text-to-audio", body=body)

    def get_audio(self, task_id):
        return self._do("get_audio", "GET", self.base_url + "/v1/audio/text-to-audio/" + str(task_id))

    def list_audio(self):
        return self._do("list_audio", "GET", self.base_url + "/v1/audio/text-to-audio")

    # ---------- 主体管理（各模型共用） ----------
    def create_element(self, element_name, element_description, reference_type, element_image_list=None,
                       element_video_list=None, element_voice_id=None, tag_list=None,
                       callback_url=None, external_task_id=None, extra=None):
        """reference_type=image_refer 时 element_image_list 必填；video_refer 时 element_video_list 必填"""
        body = _clean({"element_name": element_name, "element_description": element_description,
                       "reference_type": reference_type, "element_image_list": element_image_list,
                       "element_video_list": element_video_list, "element_voice_id": element_voice_id,
                       "tag_list": tag_list, "callback_url": callback_url,
                       "external_task_id": external_task_id})
        if extra:
            body.update(extra)
        return self._do("create_element", "POST", self.base_url + "/v1/general/advanced-custom-elements", body=body)

    def get_element(self, task_id=None, external_task_id=None):
        """路径 {id} = 创建主体时返回的 task_id 或 external_task_id（二选一）"""
        return self._do("get_element", "GET", self.base_url + "/v1/general/advanced-custom-elements/"
                        + str(task_id or external_task_id))

    def list_elements(self, page_num=None, page_size=None):
        return self._do("list_elements", "GET", self.base_url + "/v1/general/advanced-custom-elements",
                        params=_clean({"pageNum": page_num, "pageSize": page_size}))

    def list_preset_elements(self, page_num=None, page_size=None):
        return self._do("list_preset_elements", "GET", self.base_url + "/v1/general/advanced-presets-elements",
                        params=_clean({"pageNum": page_num, "pageSize": page_size}))

    def delete_element(self, element_id):
        return self._do("delete_element", "POST", self.base_url + "/v1/general/delete-advanced-elements",
                        body={"element_id": element_id})

    # ---------- 音色管理（各模型共用） ----------
    def create_voice(self, voice_name, voice_url=None, video_id=None, callback_url=None,
                     external_task_id=None, extra=None):
        """voice_url 与 video_id 必须且只能传一个"""
        body = _clean({"voice_name": voice_name, "voice_url": voice_url, "video_id": video_id,
                       "callback_url": callback_url, "external_task_id": external_task_id})
        if extra:
            body.update(extra)
        return self._do("create_voice", "POST", self.base_url + "/v1/general/custom-voices", body=body)

    def get_voice(self, task_id=None, external_task_id=None):
        """路径 {id} = 创建音色时返回的 task_id 或 external_task_id（二选一）"""
        return self._do("get_voice", "GET", self.base_url + "/v1/general/custom-voices/"
                        + str(task_id or external_task_id))

    def list_voices(self, page_num=None, page_size=None):
        return self._do("list_voices", "GET", self.base_url + "/v1/general/custom-voices",
                        params=_clean({"pageNum": page_num, "pageSize": page_size}))

    def list_preset_voices(self, page_num=None, page_size=None):
        return self._do("list_preset_voices", "GET", self.base_url + "/v1/general/presets-voices",
                        params=_clean({"pageNum": page_num, "pageSize": page_size}))

    def delete_voice(self, voice_id):
        return self._do("delete_voice", "POST", self.base_url + "/v1/general/delete-voices",
                        body={"voice_id": voice_id})


if __name__ == "__main__":
    c = KlingClient()
    print(json.dumps(c.create_text2video("一只柯基在草地奔跑", settings={"duration": 5, "aspect_ratio": "16:9"}),
                     ensure_ascii=False, indent=2))
