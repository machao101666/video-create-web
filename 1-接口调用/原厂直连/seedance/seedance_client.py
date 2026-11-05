# coding: utf-8
"""
火山引擎方舟（Volcengine Ark）Seedance 视频生成模型客户端。

覆盖 Seedance 视频生成全部 4 个接口：
  1. 创建视频生成任务   POST   /contents/generations/tasks
  2. 查询视频生成任务   GET    /contents/generations/tasks/{id}
  3. 查询任务列表       GET    /contents/generations/tasks
  4. 取消/删除任务      DELETE /contents/generations/tasks/{id}

鉴权：ARK API Key（Authorization: Bearer <ARK_API_KEY>）。
Base URL 默认：https://ark.cn-beijing.volces.com/api/v3

生成参数（resolution/ratio/duration/frames/seed/camera_fixed/watermark）默认作为
request body 顶层字段传入（官方推荐）；也兼容以 --flag 追加到提示词的弱校验方式
（use_text_flags=True）。参数与取值依据官方文档抓取（见 seedance/doc_*.md）。

参考文档：
  https://ark.volcengine.com/region:cn-beijing/docs/82379/1520757
  https://ark.volcengine.com/region:cn-beijing/docs/82379/1521309
  https://ark.volcengine.com/region:cn-beijing/docs/82379/1521675
  https://ark.volcengine.com/region:cn-beijing/docs/82379/1521720
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://ark.cn-beijing.volces.com/api/v3"
TASKS_PATH = "/contents/generations/tasks"

def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

# 火山官方模型列表中的 Seedance 视频生成模型（也可填推理接入点 ID，形如 ep-xxxx）
MODELS = [
    "doubao-seedance-2-5-260628",
    "doubao-seedance-2-0-260128",
    "doubao-seedance-2-0-fast-260128",
    "doubao-seedance-2-0-mini-260615",
    "doubao-seedance-1-5-pro-251215",
    "doubao-seedance-1-0-pro-250528",
    "doubao-seedance-1-0-pro-fast-251015",
]

RESOLUTIONS = ["480p", "720p", "1080p", "4k"]
RATIOS = ["16:9", "4:3", "1:1", "3:4", "9:16", "21:9", "adaptive"]
FPS_VALUES = [16, 24]
STATUSES = ["queued", "running", "succeeded", "failed", "cancelled"]
IMAGE_ROLES = ["first_frame", "last_frame", "reference_image"]
OUTPUT_FORMATS = ["mp4", "mov"]
OMNI_TASK_TYPES = ["auto", "reference", "edit", "extend"]
SERVICE_TIERS = ["default", "flex"]


def _save_log(action, request_info, response_info):
    """log/<日期>/<接口>/<时间>.json"""
    record = {
        "provider": "seedance",
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "seedance_%s" % action)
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
        val = out["Authorization"]
        out["Authorization"] = (val[:16] + "...") if len(val) > 16 else "***"
    return out


def build_text_with_flags(prompt, resolution=None, ratio=None, duration=None,
                          fps=None, watermark=None, seed=None, camera_fixed=None):
    """把 Seedance 命令行参数（--flag value）拼接到提示词末尾。"""
    text = prompt or ""
    flags = []
    if resolution:
        flags.append("--resolution " + str(resolution))
    if ratio:
        flags.append("--ratio " + str(ratio))
    if duration is not None and duration != "":
        flags.append("--dur " + str(duration))
    if fps is not None and fps != "":
        flags.append("--fps " + str(fps))
    if watermark is not None:
        flags.append("--wm " + ("true" if _as_bool(watermark) else "false"))
    if seed is not None and seed != "":
        flags.append("--seed " + str(seed))
    if camera_fixed is not None:
        flags.append("--cf " + ("true" if _as_bool(camera_fixed) else "false"))
    if flags:
        text = (text + " " + " ".join(flags)).strip()
    return text


def _as_bool(v):
    if isinstance(v, bool):
        return v
    return str(v).strip().lower() in ("1", "true", "yes", "on")


def normalize_asset_uri(u):
    """把裸素材 ID 归一化为 asset:// URI。

    - "asset-20260401123823-xxxx"  -> "asset://asset-20260401123823-xxxx"
    - "asset://asset-xxx"          -> 原样
    - "https://..."、data:... 等   -> 原样
    虚拟人像库 / 真人素材从体验中心拿到的资产 ID 即可直接粘贴。
    """
    if not isinstance(u, str):
        return u
    s = u.strip()
    if s.startswith("asset-"):
        return "asset://" + s
    return s


def image_node(url, role="first_frame"):
    node = {"type": "image_url", "image_url": {"url": normalize_asset_uri(url)}}
    if role:
        node["role"] = role
    return node


def video_node(url, role="reference_video"):
    node = {"type": "video_url", "video_url": {"url": normalize_asset_uri(url)}}
    if role:
        node["role"] = role
    return node


def audio_node(url, role="reference_audio"):
    node = {"type": "audio_url", "audio_url": {"url": normalize_asset_uri(url)}}
    if role:
        node["role"] = role
    return node


class SeedanceClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("ARK_API_KEY", "")
        self.base_url = (base_url or os.getenv("ARK_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        return {
            "Authorization": "Bearer " + self.api_key,
            "Content-Type": "application/json",
        }

    def _do(self, action, method, url, params=None, body=None):
        req_info = {
            "method": method, "url": url, "params": params,
            "headers": _redact(self._headers()), "body": body,
        }
        resp_info = {}
        try:
            resp = requests.request(
                method, url, headers=self._headers(), params=params,
                data=json.dumps(body, ensure_ascii=False).encode("utf-8") if body is not None else None,
                timeout=self.timeout,
            )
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

    # 1. 创建视频生成任务
    # 生成参数默认以 request body 顶层字段传入（官方推荐）；
    # 也支持 use_text_flags=True 时改为在提示词后追加 --flag 的弱校验方式。
    def create_task(self, model, prompt=None, content=None,
                    resolution=None, ratio=None, duration=None, frames=None,
                    fps=None, generate_audio=None, watermark=None, seed=None,
                    camera_fixed=None, return_last_frame=None, output_format=None,
                    omni_reference_task_type=None, draft=None, service_tier=None,
                    safety_identifier=None, callback_url=None,
                    first_frame_url=None, last_frame_url=None,
                    reference_images=None, reference_videos=None,
                    reference_audios=None, use_text_flags=False, extra=None):
        # 组装 content
        if content is None:
            content = []
            text = prompt or ""
            if use_text_flags:
                text = build_text_with_flags(text, resolution, ratio, duration,
                                             fps, watermark, seed, camera_fixed)
            if text:
                content.append({"type": "text", "text": text})
            if first_frame_url:
                content.append(image_node(first_frame_url, "first_frame"))
            if last_frame_url:
                content.append(image_node(last_frame_url, "last_frame"))
            for ref in (reference_images or []):
                content.append(image_node(ref, "reference_image"))
            for ref in (reference_videos or []):
                content.append(video_node(ref, "reference_video"))
            for ref in (reference_audios or []):
                content.append(audio_node(ref, "reference_audio"))

        body = {"model": model, "content": content}
        if not use_text_flags:
            top = {
                "resolution": resolution, "ratio": ratio, "duration": duration,
                "frames": frames, "seed": seed, "camera_fixed": camera_fixed,
                "watermark": watermark,
            }
            for k, v in top.items():
                if v is not None and v != "":
                    body[k] = v
        # 与 --flag 无关、始终作为顶层字段的参数
        always = {
            "generate_audio": generate_audio,
            "return_last_frame": return_last_frame,
            "output_format": output_format,
            "omni_reference_task_type": omni_reference_task_type,
            "draft": draft,
            "service_tier": service_tier,
            "safety_identifier": safety_identifier,
            "callback_url": callback_url,
        }
        for k, v in always.items():
            if v is not None and v != "":
                body[k] = v
        if extra:
            body.update(extra)
        return self._do("create_task", "POST", self.base_url + TASKS_PATH, body=body)

    # 2. 查询视频生成任务
    def query_task(self, task_id):
        return self._do("query_task", "GET", self.base_url + TASKS_PATH + "/" + task_id)

    # 3. 查询任务列表
    def list_tasks(self, page_num=1, page_size=20, status=None, model=None,
                   service_tier=None, filter_task_ids=None):
        params = []
        if page_num is not None:
            params.append(("page_num", page_num))
        if page_size is not None:
            params.append(("page_size", page_size))
        if status:
            params.append(("filter.status", status))
        if model:
            params.append(("filter.model", model))
        if service_tier:
            params.append(("filter.service_tier", service_tier))
        for tid in (filter_task_ids or []):
            params.append(("filter.task_ids", tid))
        return self._do("list_tasks", "GET", self.base_url + TASKS_PATH, params=params)

    # 4. 取消 / 删除任务
    def delete_task(self, task_id):
        return self._do("delete_task", "DELETE", self.base_url + TASKS_PATH + "/" + task_id)


if __name__ == "__main__":
    client = SeedanceClient()
    demo = client.create_task(
        model="doubao-seedance-1-5-pro-251215",
        prompt="夜晚，一只狐狸穿过雪林，电影质感",
        resolution="1080p", ratio="16:9", duration=5,
        generate_audio=True, watermark=False, camera_fixed=False,
    )
    print(json.dumps(demo, ensure_ascii=False, indent=2))
