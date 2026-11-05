# coding: utf-8
"""千帆 V4 视频客户端。

V4 在官网文档中分成两套协议：

* V1（旧链路）：``/beta/video/generations/qianfan-video/m-series``
* V2（新链路）：``/v2/mm/m-series/tasks/...``

两套协议的创建参数都来自对应线上文档，但查询、列表和删除路径不同。
本客户端只负责按协议拼接请求，不在本地推断或改写上游字段。
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://qianfan.baidubce.com"


def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))


_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")


PROTOCOLS = {
    "v1": {
        "provider": "qianfan_v4_old",
        "create": "/beta/video/generations/qianfan-video/m-series",
        "query": "/beta/video/generations/qianfan-video/m-series",
        "list": "/beta/video/generations/qianfan-video/m-series/list",
        "delete": "/beta/video/generations/qianfan-video/m-series",
        "h3_context_ir": "/beta/video/generations/qianfan-video/m-series/h3_context_ir",
        "regeneration": "/beta/video/generations/qianfan-video/m-series/video_regeneration",
    },
    "v2": {
        "provider": "qianfan_v4_new",
        "create": "/v2/mm/m-series/tasks/create",
        "query": "/v2/mm/m-series/tasks/{}",
        "list": "/v2/mm/m-series/tasks/list",
        "delete": "/v2/mm/m-series/tasks/{}",
    },
}


def _clean(d):
    return {k: v for k, v in (d or {}).items() if v is not None and v != ""}


def _redact(headers):
    out = dict(headers or {})
    if "Authorization" in out:
        value = out["Authorization"]
        out["Authorization"] = (value[:16] + "...") if len(value) > 16 else "***"
    return out


def _save_log(provider, action, request_info, response_info):
    record = {
        "provider": provider,
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "%s_%s" % (provider, action))
        os.makedirs(subdir, exist_ok=True)
        path = os.path.join(subdir, now.strftime("%H%M%S_%f") + ".json")
        with open(path, "w", encoding="utf-8") as stream:
            json.dump(record, stream, ensure_ascii=False, indent=2)
        response_info["_log_file"] = path
    except Exception as exc:
        response_info["_log_error"] = str(exc)
    return record


class QianfanV4MaxClient:
    """同时支持线上 V1/V2 文档的 V4 客户端。"""

    def __init__(self, api_key=None, base_url=None, timeout=60, protocol="v2"):
        if protocol not in PROTOCOLS:
            raise ValueError("protocol must be one of %s" % list(PROTOCOLS))
        self.api_key = api_key or os.getenv("QIANFAN_API_KEY", "")
        self.base_url = (base_url or os.getenv("QIANFAN_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout
        self.protocol = protocol
        self.spec = PROTOCOLS[protocol]
        self.provider = self.spec["provider"]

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
        return _save_log(self.provider, action, request_info, response_info)

    def create_task(self, model="qianfan-video-v4-max", content=None, resolution=None,
                    duration=None, ratio=None, aigc_watermark=None, extra=None):
        body = _clean({
            "model": model,
            "content": content,
            "resolution": resolution,
            "duration": duration,
            "ratio": ratio,
            "aigc_watermark": aigc_watermark,
        })
        if extra:
            body.update(extra)
        return self._do("create_task", "POST", self.spec["create"], body=body)

    def query_task(self, task_id):
        path = self.spec["query"].format(task_id) if "{}" in self.spec["query"] else self.spec["query"]
        if self.protocol == "v1":
            return self._do("query_task", "GET", path, params={"task_id": task_id})
        return self._do("query_task", "GET", path)

    def list_tasks(self, page_num=None, page_size=None, status=None, task_ids=None,
                   model=None, task_type=None):
        params = []
        if page_num is not None:
            params.append(("page_num", page_num))
        if page_size is not None:
            params.append(("page_size", page_size))
        if self.protocol == "v1":
            body = _clean({
                "status": status,
                "task_ids": task_ids,
                "model": model,
                "task_type": task_type,
            })
            return self._do("list_tasks", "GET", self.spec["list"],
                            params=params or None, body=body or None)
        if status:
            params.append(("status", status))
        if model:
            params.append(("model", model))
        if task_type:
            params.append(("task_type", task_type))
        for task_id in (task_ids or []):
            params.append(("task_ids", task_id))
        return self._do("list_tasks", "GET", self.spec["list"], params=params or None)

    def delete_task(self, task_id):
        path = self.spec["delete"].format(task_id) if "{}" in self.spec["delete"] else self.spec["delete"]
        if self.protocol == "v1":
            return self._do("delete_task", "DELETE", path, body={"task_id": task_id})
        return self._do("delete_task", "DELETE", path)

    def create_prompt_optimize(self, model="qianfan-video-v4", content=None, resolution=None,
                               duration=None, ratio=None, aigc_watermark=None, extra=None):
        if self.protocol != "v1":
            raise ValueError("V2 V4 文档未声明提示词优化接口")
        body = _clean({
            "model": model,
            "content": content,
            "resolution": resolution,
            "duration": duration,
            "ratio": ratio,
            "aigc_watermark": aigc_watermark,
        })
        if extra:
            body.update(extra)
        return self._do("create_prompt_optimize", "POST", self.spec["h3_context_ir"], body=body)

    def create_regeneration(self, model="qianfan-video-v4", source_task_id=None, content=None,
                            resolution="2K", aigc_watermark=None, extra=None):
        if self.protocol != "v1":
            raise ValueError("V2 V4 文档未声明视频再生成接口")
        body = _clean({
            "model": model,
            "source_task_id": source_task_id,
            "content": content,
            "resolution": resolution,
            "aigc_watermark": aigc_watermark,
        })
        if extra:
            body.update(extra)
        return self._do("create_regeneration", "POST", self.spec["regeneration"], body=body)


if __name__ == "__main__":
    client = QianfanV4MaxClient(protocol="v2")
    print(json.dumps(client.create_task(content=[{"type": "text", "text": "一只柯基在草地上奔跑"}],
                                         resolution="768P", duration=5, ratio="16:9"),
                     ensure_ascii=False, indent=2))
