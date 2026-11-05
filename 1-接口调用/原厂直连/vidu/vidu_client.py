# coding: utf-8
"""
Vidu 原厂客户端（独立 provider，与千帆 V 系列无关）。

域名：https://api.vidu.cn
鉴权：`Authorization: Token <API Key>`

接口：
  1. 创建视频任务-文生视频    POST /ent/v2/text2video
  2. 创建视频任务-图生视频    POST /ent/v2/img2video
  3. 创建视频任务-首尾帧生视频 POST /ent/v2/start-end2video
  4. 查询任务结果            GET  /ent/v2/tasks/{task_id}/creations
  5. Q4 Preview 图生视频     POST /ent/v2/img2video
  6. Q4 Preview 参考生视频   POST /ent/v2/reference2video

参考文档：https://platform.vidu.cn/docs/
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://api.vidu.cn"
def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

MODELS = ["viduq4-preview", "viduq3-turbo", "viduq3-pro", "viduq2", "viduq1"]
ASPECT_RATIOS = ["16:9", "9:16", "3:4", "4:3", "1:1"]
RESOLUTIONS = ["540p", "720p", "1080p"]


def _save_log(action, request_info, response_info):
    record = {"provider": "vidu", "action": action,
              "timestamp": datetime.now().isoformat(),
              "request": request_info, "response": response_info}
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "vidu_%s" % action)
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


class ViduClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("VIDU_API_KEY", "")
        self.base_url = (base_url or os.getenv("VIDU_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        return {"Authorization": "Token " + self.api_key, "Content-Type": "application/json"}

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

    def _create(self, action, path, body):
        return self._do(action, "POST", self.base_url + path, body=body)

    # Q4 Preview 使用独立签名，保持与两篇官方文档各自的字段集合一致。
    # https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/image-to-video
    def create_q4_img2video(self, model, images, prompt=None, is_rec=None,
                            duration=None, resolution=None, audio=None, seed=None,
                            payload=None, watermark=None, wm_position=None,
                            wm_url=None, meta_data=None, callback_url=None):
        body = _clean({
            "model": model, "images": images, "prompt": prompt, "is_rec": is_rec,
            "duration": duration, "resolution": resolution, "audio": audio,
            "seed": seed, "payload": payload, "watermark": watermark,
            "wm_position": wm_position, "wm_url": wm_url,
            "meta_data": meta_data, "callback_url": callback_url,
        })
        return self._create("create_q4_img2video", "/ent/v2/img2video", body)

    # https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/reference-to-video
    def create_q4_reference2video(self, model, prompt, images, sounds=None,
                                  audio=None, duration=None, aspect_ratio=None,
                                  resolution=None, seed=None, payload=None,
                                  watermark=None, wm_position=None, wm_url=None,
                                  meta_data=None, callback_url=None):
        body = _clean({
            "model": model, "prompt": prompt, "images": images, "sounds": sounds,
            "audio": audio, "duration": duration, "aspect_ratio": aspect_ratio,
            "resolution": resolution, "seed": seed, "payload": payload,
            "watermark": watermark, "wm_position": wm_position, "wm_url": wm_url,
            "meta_data": meta_data, "callback_url": callback_url,
        })
        return self._create("create_q4_reference2video", "/ent/v2/reference2video", body)

    # ---------- 文生视频 ----------
    def create_text2video(self, model, prompt, duration=None, resolution=None, aspect_ratio=None,
                          style=None, seed=None, audio=None, bgm=None, movement_amplitude=None,
                          off_peak=None, watermark=None, callback_url=None, extra=None):
        body = _clean({"model": model, "prompt": prompt, "duration": duration, "resolution": resolution,
                       "aspect_ratio": aspect_ratio, "style": style, "seed": seed, "audio": audio,
                       "bgm": bgm, "movement_amplitude": movement_amplitude, "off_peak": off_peak,
                       "watermark": watermark, "callback_url": callback_url})
        if extra:
            body.update(extra)
        return self._create("create_text2video", "/ent/v2/text2video", body)

    # ---------- 图生视频 ----------
    def create_img2video(self, model, images, prompt=None, duration=None, resolution=None,
                         seed=None, audio=None, bgm=None, movement_amplitude=None,
                         voice_id=None, is_rec=None, off_peak=None, watermark=None,
                         callback_url=None, extra=None):
        body = _clean({"model": model, "images": images, "prompt": prompt, "duration": duration,
                       "resolution": resolution, "seed": seed, "audio": audio, "bgm": bgm,
                       "movement_amplitude": movement_amplitude, "voice_id": voice_id, "is_rec": is_rec,
                       "off_peak": off_peak, "watermark": watermark, "callback_url": callback_url})
        if extra:
            body.update(extra)
        return self._create("create_img2video", "/ent/v2/img2video", body)

    # ---------- 首尾帧生视频 ----------
    def create_start_end2video(self, model, images, prompt=None, duration=None, resolution=None,
                               seed=None, audio=None, bgm=None, movement_amplitude=None,
                               is_rec=None, off_peak=None, watermark=None, callback_url=None, extra=None):
        body = _clean({"model": model, "images": images, "prompt": prompt, "duration": duration,
                       "resolution": resolution, "seed": seed, "audio": audio, "bgm": bgm,
                       "movement_amplitude": movement_amplitude, "is_rec": is_rec,
                       "off_peak": off_peak, "watermark": watermark, "callback_url": callback_url})
        if extra:
            body.update(extra)
        return self._create("create_start_end2video", "/ent/v2/start-end2video", body)

    # ---------- 查询任务结果 ----------
    def query_task(self, task_id):
        return self._do("query_task", "GET", self.base_url + "/ent/v2/tasks/" + str(task_id) + "/creations")


if __name__ == "__main__":
    c = ViduClient()
    print(json.dumps(c.create_text2video("viduq3-pro", "云朵快速流动，延时摄影效果", duration=5),
                     ensure_ascii=False, indent=2))
