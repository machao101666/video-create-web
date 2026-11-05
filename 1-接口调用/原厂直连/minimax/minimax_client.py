# coding: utf-8
"""MiniMax H3 视频生成 V2 原厂客户端。

字段与路径来自 MiniMax 在线 API 文档：
https://platform.minimax.io/docs/api-reference/video-generation-v2-create
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://api.minimax.io"
MODELS = ["MiniMax-H3", "MiniMax-H3-Highspeed", "MiniMax-H3-Lite", "MiniMax-H3-Max"]
RESOLUTIONS = ["480P", "768P", "2K"]
RATIOS = ["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"]
STATUSES = ["queued", "running", "succeeded", "failed", "cancelled"]
TASK_TYPES = ["generation", "h3_context_ir", "regeneration"]


def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))


_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")


def _clean(data):
    return {k: v for k, v in (data or {}).items() if v is not None and v != ""}


def _redact(headers):
    result = dict(headers or {})
    if "Authorization" in result:
        value = result["Authorization"]
        result["Authorization"] = (value[:16] + "...") if len(value) > 16 else "***"
    return result


def _save_log(action, request_info, response_info):
    record = {
        "provider": "minimax",
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "minimax_%s" % action)
        os.makedirs(subdir, exist_ok=True)
        path = os.path.join(subdir, now.strftime("%H%M%S_%f") + ".json")
        with open(path, "w", encoding="utf-8") as stream:
            json.dump(record, stream, ensure_ascii=False, indent=2)
        response_info["_log_file"] = path
    except Exception as exc:
        response_info["_log_error"] = str(exc)
    return record


class MiniMaxClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("MINIMAX_API_KEY", "")
        self.base_url = (base_url or os.getenv("MINIMAX_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        return {"Authorization": "Bearer " + self.api_key, "Content-Type": "application/json"}

    def _do(self, action, method, path, params=None, body=None):
        url = self.base_url + path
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
                data=json.dumps(body, ensure_ascii=False).encode("utf-8") if body is not None else None,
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

    def create_task(self, model, content, resolution, duration, ratio=None,
                    extra=None, callback_url=None):
        body = _clean({
            "model": model,
            "content": content,
            "resolution": resolution,
            "duration": duration,
            "ratio": ratio,
            "extra": extra,
            "callback_url": callback_url,
        })
        return self._do("create_task", "POST", "/v2/video_generation", body=body)

    def query_task(self, task_id):
        return self._do("query_task", "GET", "/v2/query/video_generation/" + str(task_id))

    def list_tasks(self, page_num=None, page_size=None, status=None, task_ids=None,
                   model=None, task_type=None):
        params = []
        if page_num is not None:
            params.append(("page_num", page_num))
        if page_size is not None:
            params.append(("page_size", page_size))
        if status:
            params.append(("status", status))
        if model:
            params.append(("model", model))
        if task_type:
            params.append(("task_type", task_type))
        for task_id in (task_ids or []):
            params.append(("task_ids", task_id))
        return self._do("list_tasks", "GET", "/v2/query/video_generation", params=params or None)

    def delete_task(self, task_id):
        return self._do("delete_task", "DELETE", "/v2/video_generation/" + str(task_id))

    def create_h3_context_ir(self, model, content, duration, ratio, callback_url=None,
                             extra=None):
        body = _clean({
            "model": model,
            "content": content,
            "duration": duration,
            "ratio": ratio,
            "callback_url": callback_url,
            "extra": extra,
        })
        return self._do("create_h3_context_ir", "POST", "/v2/h3_context_ir", body=body)

    def create_regeneration(self, model, source_task_id=None, resolution="2K", content=None,
                            callback_url=None, aigc_watermark=None):
        body = _clean({
            "model": model,
            "source_task_id": source_task_id,
            "resolution": resolution,
            "content": content,
            "callback_url": callback_url,
            "aigc_watermark": aigc_watermark,
        })
        return self._do("create_regeneration", "POST", "/v2/video_regeneration", body=body)


if __name__ == "__main__":
    client = MiniMaxClient()
    print(json.dumps(client.create_task(
        "MiniMax-H3", [{"type": "text", "text": "一只柯基在草地上奔跑"}],
        "768P", 5, "16:9"), ensure_ascii=False, indent=2))
