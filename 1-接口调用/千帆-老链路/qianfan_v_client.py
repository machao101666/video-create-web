# coding: utf-8
"""
千帆 V 系列视频生成客户端。

端点统一为 /beta/video/generations/qianfan-video，用 body 里的 `type` 区分任务类型。
覆盖 V 系列文档(除价格)全部接口：
  1. 创建视频生成任务-文生视频 (type=text2video)
  2. 创建视频生成任务-图生视频 (type=img2video)
  3. 创建视频生成任务-首尾帧生视频 (type=start-end2video)
  4. 查询视频生成任务状态
  5. 【新增】创建视频生成任务-参考生视频 (type=reference2video)   —— viduq4-preview

【viduq4-preview 模型上线】在本文件上做的增量改造（V 系列既有端点，未新增端点）：
  · 图生视频 model 新增可选值 `VQ4`
  · 图生视频新增请求参数：watermark / wm_position / wm_url / meta_data
  · VQ4 下 resolution 新增 `2K`、`4K`；duration 取值 3~16；audio 默认 true；prompt ≤5000 字符
  · VQ4 下不传 bgm / voice_id / movement_amplitude（返回的 movement_amplitude 也为空）
  · 图生视频返回新增 `watermark`（本次任务是否使用水印）
  · 查询任务：model 新增可选值 `VQ4`；返回新增 creations[].watermarked_url、bgm
  · 新增参考生视频接口：type=reference2video

鉴权：API Key（Bearer <API Key>）。
参考文档：docs/千帆KV系列/V系列/ ；需求：ku《viduq4-preview模型上线》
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

MODELS_TEXT2VIDEO = ["VQ3-Pro", "VQ3-Turbo", "VQ2"]
# 【viduq4 上线】图生视频 / 查询任务 model 新增可选值 VQ4
MODELS_IMG2VIDEO = ["VQ3-Pro", "VQ3-Turbo", "VQ2-Turbo", "VQ2-Pro", "VQ4"]
MODELS_START_END = ["VQ3-Pro", "VQ3-Turbo", "VQ2-Turbo", "VQ2-Pro"]
# 【新增】参考生视频（千帆新增接口，body.type=reference2video）
MODELS_REFERENCE2VIDEO = ["VQ4"]
MODELS = MODELS_IMG2VIDEO
ASPECT_RATIOS = ["16:9", "9:16", "1:1", "3:4", "4:3"]
RESOLUTIONS = ["540p", "720p", "1080p"]
# 【viduq4 新增】分辨率额外可选值 —— 实测大小写敏感：2K 用大写 K；4k 用小写 k
# （写 "4K" 会被拒：resolution is invalid）
RESOLUTIONS_VQ4 = ["2K", "4k"]
# 【viduq4 新增】水印位置 wm_position：实测为 **int**（服务端不校验取值范围）
WM_POSITIONS = []


def _save_log(action, request_info, response_info):
    record = {"provider": "qianfan_v", "action": action,
              "timestamp": datetime.now().isoformat(),
              "request": request_info, "response": response_info}
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "qianfan_v_%s" % action)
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


class QianfanVClient:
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

    # ---------- 文生视频 (type=text2video) ----------
    def create_text2video(self, model, prompt, duration=None, resolution=None, aspect_ratio=None,
                          audio=None, bgm=None, seed=None, extra=None):
        mp = {"prompt": prompt, "duration": duration, "resolution": resolution,
              "aspect_ratio": aspect_ratio, "audio": audio, "bgm": bgm, "seed": seed}
        return self.create_task(model, "text2video", _clean(mp), extra)

    # ---------- 图生视频 (type=img2video) ----------
    # 【viduq4 改造】model 可传 VQ4；新增 watermark / wm_position / wm_url / meta_data。
    #   VQ4 下：resolution 支持 2K/4K、duration 3~16、audio 默认 true、prompt ≤5000；
    #           不使用 bgm / voice_id / movement_amplitude（传了也会被忽略/返回空）。
    def create_img2video(self, model, images, prompt=None, duration=None, resolution=None,
                         audio=None, bgm=None, seed=None, voice_id=None, is_rec=None,
                         watermark=None, wm_position=None, wm_url=None, meta_data=None, extra=None):
        mp = {"images": images, "prompt": prompt, "duration": duration, "resolution": resolution,
              "audio": audio, "bgm": bgm, "seed": seed, "voice_id": voice_id, "is_rec": is_rec,
              "watermark": watermark, "wm_position": wm_position, "wm_url": wm_url,
              "meta_data": meta_data}
        return self.create_task(model, "img2video", _clean(mp), extra)

    # ---------- 参考生视频 (type=reference2video) ----------
    # 既有接口（原文档支持 VQ1/V2.0/VQ2/VQ2-Pro，非主体调用），viduq4 新增 model=VQ4 取值。
    # model_parameters 与线上最新文档一致（15 个）：
    #   images / videos / sounds / prompt / bgm / duration / audio / aspect_ratio
    #   / resolution / movement_amplitude / seed / watermark / wm_position / wm_url / meta_data
    # 模型差异（据文档）：
    #   · videos：仅 VQ2-Pro；VQ4 不支持
    #   · sounds：仅 VQ4（0~3 个参考音频）
    #   · audio：仅 VQ4 支持，默认 true
    #   · bgm / movement_amplitude：VQ2 / VQ4 不生效
    def create_reference2video(self, model="VQ4", images=None, videos=None, sounds=None,
                               prompt=None, duration=None, resolution=None, aspect_ratio=None,
                               bgm=None, movement_amplitude=None, seed=None, audio=None,
                               watermark=None, wm_position=None, wm_url=None, meta_data=None,
                               extra=None):
        mp = {"images": images, "videos": videos, "sounds": sounds, "prompt": prompt, "bgm": bgm,
              "duration": duration, "aspect_ratio": aspect_ratio, "resolution": resolution,
              "movement_amplitude": movement_amplitude, "seed": seed, "audio": audio,
              "watermark": watermark, "wm_position": wm_position, "wm_url": wm_url,
              "meta_data": meta_data}
        return self.create_task(model, "reference2video", _clean(mp), extra)

    # ---------- 首尾帧生视频 (type=start-end2video) ----------
    def create_start_end2video(self, model, images, prompt=None, duration=None, resolution=None,
                               audio=None, bgm=None, seed=None, is_rec=None, extra=None):
        mp = {"images": images, "prompt": prompt, "duration": duration, "resolution": resolution,
              "audio": audio, "bgm": bgm, "seed": seed, "is_rec": is_rec}
        return self.create_task(model, "start-end2video", _clean(mp), extra)


if __name__ == "__main__":
    c = QianfanVClient()
    demo = c.create_text2video("VQ2-Pro", "云朵快速流动，延时摄影效果", duration=5, aspect_ratio="16:9")
    print(json.dumps(demo, ensure_ascii=False, indent=2))
