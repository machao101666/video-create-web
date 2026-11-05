# coding: utf-8
"""
千帆 K 系列视频生成客户端。

端点统一为 /beta/video/generations/qianfan-video，用 body 里的 `type` 区分任务类型。
覆盖 K 系列文档(除价格)全部接口：
  创建类: text2video / img2video / omni-video / motion-control / lip-sync(人脸识别)
          / advanced-lipsync(对口型) / 主体(Custom-Elements) / 自定义音色(Custom-Voices)
          / K3.0-Turbo 文生 / K3.0-Turbo 图生
  查询类: 查询视频生成任务状态 / 查询主体列表 / 查询自定义音色任务(单个、列表) / 查询预置音色任务
  删除类: 删除自定义音色任务

鉴权：API Key（Bearer <API Key>，形如 bce-v3/ALTAK-xxx）。
参考文档：docs/千帆KV系列/K系列/
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://qianfan.baidubce.com"
API_PATH = "/beta/video/generations/qianfan-video"
def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

# 模型枚举
MODELS_TEXT2VIDEO = ["K2.5-Turbo", "K2.6", "K3.0"]
MODELS_IMG2VIDEO = ["K2.5-Turbo", "K2.6", "K3.0"]
MODELS_OMNI = ["KO1", "K3O", "K3.0"]
MODELS_MOTION = ["K2.6", "K3.0"]
MODEL_FACE_IDENTIFY = "K-Identify-Face"      # 人脸识别
MODEL_LIPSYNC = "K-Advanced-Lip-Sync"        # 对口型
MODEL_ELEMENT = "Custom-Elements"            # 创建主体 / 自定义主体列表
MODEL_PRESET_ELEMENT = "Presets-Elements"    # 预置主体列表
MODEL_VOICE_CREATE = "Custom-Voices"         # 创建自定义音色（文档为复数）
MODEL_VOICE_QUERY = "Custom-Voice"           # 查询自定义音色（文档为单数）
MODEL_PRESET_VOICE = "Presets-Voices"        # 预置音色
MODEL_K30_TURBO = "k3.0-turbo"               # K3.0-Turbo（区分大小写）
MODES = ["std", "pro", "4k"]
DURATIONS = ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"]
ASPECT_RATIOS = ["16:9", "9:16", "1:1"]


def _save_log(action, request_info, response_info):
    record = {"provider": "qianfan_k", "action": action,
              "timestamp": datetime.now().isoformat(),
              "request": request_info, "response": response_info}
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "qianfan_k_%s" % action)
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
    """去掉 None / 空字符串。"""
    return {k: v for k, v in (d or {}).items() if v is not None and v != ""}


class QianfanKClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("QIANFAN_API_KEY", "")
        self.base_url = (base_url or os.getenv("QIANFAN_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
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

    # ---------- 通用创建 ----------
    def create_task(self, model, task_type, model_parameters, extra=None):
        body = {"model": model, "type": task_type, "model_parameters": model_parameters or {}}
        if extra:
            body.update(extra)
        return self._do("create_task", "POST", self.base_url + API_PATH, body=body)

    def query_task(self, task_id, model=None):
        params = {"task_id": task_id}
        if model:
            params["model"] = model
        return self._do("query_task", "GET", self.base_url + API_PATH, params=params)

    # ---------- 创建：文生视频 (type=text2video) ----------
    def create_text2video(self, model, prompt, negative_prompt=None, mode=None, aspect_ratio=None,
                          duration=None, sound=None, multi_shot=None, shot_type=None, multi_prompt=None,
                          extra=None):
        mp = {"prompt": prompt, "negative_prompt": negative_prompt, "mode": mode,
              "aspect_ratio": aspect_ratio, "duration": duration, "sound": sound,
              "multi_shot": multi_shot, "shot_type": shot_type, "multi_prompt": multi_prompt}
        return self.create_task(model, "text2video", _clean(mp), extra)

    # ---------- 创建：图生视频 (type=img2video) ----------
    def create_img2video(self, model, image, image_tail=None, prompt=None, negative_prompt=None,
                         mode=None, sound=None, duration=None, multi_shot=None, shot_type=None,
                         multi_prompt=None, element_list=None, dynamic_masks=None, voice_list=None,
                         extra=None):
        mp = {"image": image, "image_tail": image_tail, "prompt": prompt,
              "negative_prompt": negative_prompt, "mode": mode, "sound": sound, "duration": duration,
              "multi_shot": multi_shot, "shot_type": shot_type, "multi_prompt": multi_prompt,
              "element_list": element_list, "dynamic_masks": dynamic_masks, "voice_list": voice_list}
        return self.create_task(model, "img2video", _clean(mp), extra)

    # ---------- 创建：OMNI (type=omni-video) ----------
    def create_omni(self, model, prompt=None, mode=None, aspect_ratio=None, duration=None, sound=None,
                    multi_shot=None, shot_type=None, multi_prompt=None, image_list=None,
                    video_list=None, element_list=None, watermark_info=None, extra=None):
        mp = {"prompt": prompt, "mode": mode, "aspect_ratio": aspect_ratio, "duration": duration,
              "sound": sound, "multi_shot": multi_shot, "shot_type": shot_type,
              "multi_prompt": multi_prompt, "image_list": image_list, "video_list": video_list,
              "element_list": element_list, "watermark_info": watermark_info}
        return self.create_task(model, "omni-video", _clean(mp), extra)

    # ---------- 创建：动作控制 (type=motion-control) ----------
    def create_motion_control(self, model, image_url, video_url, prompt=None, mode=None,
                              character_orientation=None, keep_original_sound=None,
                              element_list=None, extra=None):
        mp = {"prompt": prompt, "image_url": image_url, "video_url": video_url, "mode": mode,
              "character_orientation": character_orientation,
              "keep_original_sound": keep_original_sound, "element_list": element_list}
        return self.create_task(model, "motion-control", _clean(mp), extra)

    # ---------- 创建：人脸识别 (type=lip-sync, model=K-Identify-Face) ----------
    def create_face_identify(self, video_id=None, video_url=None, extra=None):
        mp = {"video_id": video_id, "video_url": video_url}
        return self.create_task(MODEL_FACE_IDENTIFY, "lip-sync", _clean(mp), extra)

    # ---------- 创建：对口型 (type=advanced-lipsync, model=K-Advanced-Lip-Sync) ----------
    def create_lipsync(self, session_id, face_choose, extra=None):
        mp = {"session_id": session_id, "face_choose": face_choose}
        return self.create_task(MODEL_LIPSYNC, "advanced-lipsync", _clean(mp), extra)

    # ---------- 创建主体 (model=Custom-Elements) ----------
    def create_element(self, element_name, element_frontal_image, element_refer_list=None,
                       element_description=None, extra=None):
        mp = {"element_name": element_name, "element_frontal_image": element_frontal_image,
              "element_refer_list": element_refer_list, "element_description": element_description}
        return self.create_task(MODEL_ELEMENT, "omni-video", _clean(mp), extra)

    # ---------- 查询主体列表 ----------
    def list_elements(self, model=MODEL_ELEMENT, page_num=1, page_size=20, extra=None):
        params = [("model", model), ("pageNum", page_num), ("pageSize", page_size)]
        if extra:
            params += list(extra.items())
        return self._do("list_elements", "GET", self.base_url + API_PATH, params=params)

    def list_preset_elements(self, page_num=1, page_size=20):
        return self.list_elements(model=MODEL_PRESET_ELEMENT, page_num=page_num, page_size=page_size)

    # ---------- 自定义音色 ----------
    def create_voice(self, voice_name, voice_url=None, video_id=None, extra=None):
        mp = {"voice_name": voice_name, "voice_url": voice_url, "video_id": video_id}
        return self.create_task(MODEL_VOICE_CREATE, "custom-voices", _clean(mp), extra)

    def query_voice_task(self, task_id, model=MODEL_VOICE_QUERY):
        return self._do("query_voice_task", "GET", self.base_url + API_PATH,
                        params=[("task_id", task_id), ("model", model)])

    def list_voice_tasks(self, model=MODEL_VOICE_QUERY, page_num=1, page_size=30):
        return self._do("list_voice_tasks", "GET", self.base_url + API_PATH + "/list",
                        params=[("model", model), ("pageNum", page_num), ("pageSize", page_size)])

    def query_preset_voice_task(self, model=MODEL_PRESET_VOICE, page_num=1, page_size=30):
        return self._do("query_preset_voice_task", "GET", self.base_url + API_PATH,
                        params=[("model", model), ("pageNum", page_num), ("pageSize", page_size)])

    def delete_voice_task(self, voice_id):
        return self._do("delete_voice_task", "DELETE", self.base_url + API_PATH, body={"voice_id": voice_id})

    # ---------- K3.0-Turbo ----------
    def create_k30_text2video(self, prompt, options=None, settings=None, extra=None):
        mp = {"prompt": prompt, "options": options, "settings": settings}
        return self.create_task(MODEL_K30_TURBO, "text2video", _clean(mp), extra)

    def create_k30_img2video(self, contents, settings=None, options=None, extra=None):
        mp = {"contents": contents, "settings": settings, "options": options}
        return self.create_task(MODEL_K30_TURBO, "img2video", _clean(mp), extra)


if __name__ == "__main__":
    c = QianfanKClient()
    demo = c.create_text2video("K2.6", "赛博朋克风格的街道，霓虹灯闪烁", duration="5", aspect_ratio="16:9")
    print(json.dumps(demo, ensure_ascii=False, indent=2))
