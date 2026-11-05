# coding: utf-8
"""
达信数科供应商 客户端（独立 provider，与千帆/火山/可灵/Vidu 无关）。

来源文档：《Seedance素材库API文档v3.0》
网关：https://api.xingchiyun.com ；鉴权：Authorization: Bearer sk-xxxx

接口分三组：
  1. 视频任务（v3 REST）
     POST {base}/v1/seedance/v3/contents/generations/tasks          创建视频生成任务
     GET  {base}/v1/seedance/v3/contents/generations/tasks/{id}     查询视频生成任务
  2. 素材库（Action 式）  POST {base}/v1/seedance?Action={Action}&Version=2024-01-01
     CreateAssetGroup / ListAssetGroups / GetAssetGroup
     CreateAsset / ListAssets / GetAsset
     注意：ListAssetGroups 的 Filter.GroupType 为必填（网关强制）。
  3. 真人认证（Action 式）
     CreateVisualValidateSession / GetVisualValidateResult

错误有两种信封（实测）：
  a) 网关自身校验失败 —— {"code","error":{code,message,param,type},"message","request_id","type"}
     例：invalid group id / URL must be an http(s) URL / URL is required /
         AssetType must be one of Image/Video/Audio
  b) 上游（火山 ark）失败被包成 502 —— 同上信封，但 message 前缀 "upstream error: ..."，
     内含真正的 ark 错误 {ResponseMetadata.Error.{Code,Message}}，
     例：InvalidParameter.DownloadFailed / FormatUnsupported / WidthTooSmall
  Action 式接口成功时则是 {"ResponseMetadata":{...},"Result":{...}}。
GroupType：AIGC（虚拟人像）/ LivenessFace（真人素材）；素材 Status：Processing/Active/Failed
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://api.xingchiyun.com"   # 达信数科 2.5 网关（实测可用）
DEFAULT_PROJECT = "default"
VERSION = "2024-01-01"
VIDEO_PATH = "/v1/seedance/v3/contents/generations/tasks"
ACTION_PATH = "/v1/seedance"
def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")


def _save_log(action, request_info, response_info):
    record = {"provider": "daxin", "action": action,
              "timestamp": datetime.now().isoformat(),
              "request": request_info, "response": response_info}
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "daxin_%s" % action)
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


class DaxinClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("DAXIN_API_KEY", "")
        self.base_url = (base_url or os.getenv("DAXIN_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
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

    # ---------- Action 式调用 ----------
    def call_action(self, action, body):
        return self._do(action, "POST", self.base_url + ACTION_PATH,
                        params=[("Action", action), ("Version", VERSION)], body=body)

    # ---------- 1. 视频任务 ----------
    def create_video_task(self, model, content, duration=None, resolution=None, ratio=None,
                          generate_audio=None, return_last_frame=None, watermark=None,
                          seed=None, callback_url=None, extra=None):
        body = _clean({"model": model, "content": content, "duration": duration,
                       "resolution": resolution, "ratio": ratio, "generate_audio": generate_audio,
                       "return_last_frame": return_last_frame, "watermark": watermark,
                       "seed": seed, "callback_url": callback_url})
        if extra:
            body.update(extra)
        return self._do("create_video_task", "POST", self.base_url + VIDEO_PATH, body=body)

    def query_video_task(self, task_id):
        return self._do("query_video_task", "GET", self.base_url + VIDEO_PATH + "/" + str(task_id))

    # ---------- 2. 素材库 ----------
    def create_asset_group(self, name, description=None, group_type="AIGC", project_name=DEFAULT_PROJECT):
        return self.call_action("CreateAssetGroup", _clean(
            {"ProjectName": project_name, "Name": name, "Description": description, "GroupType": group_type}))

    def list_asset_groups(self, group_ids=None, group_type="AIGC", page_number=1, page_size=20,
                          project_name=None, name=None):
        # 网关强制要求 Filter.GroupType（实测：缺 Filter -> MissingParameter.Filter，
        # Filter 为空对象 -> MissingParameter.Filter.GroupType），因此 GroupType 必填。
        filt = {"GroupType": group_type or "AIGC"}
        if group_ids:
            filt["GroupIds"] = group_ids
        if name:
            filt["Name"] = name
        body = {"PageNumber": page_number, "PageSize": page_size, "Filter": filt}
        if project_name:
            body["ProjectName"] = project_name
        return self.call_action("ListAssetGroups", body)

    def get_asset_group(self, asset_group_id, project_name=DEFAULT_PROJECT):
        return self.call_action("GetAssetGroup", {"ProjectName": project_name, "Id": asset_group_id})

    def create_asset(self, group_id, url, asset_type="Image", name=None, project_name=DEFAULT_PROJECT):
        return self.call_action("CreateAsset", _clean(
            {"ProjectName": project_name, "GroupId": group_id, "URL": url,
             "AssetType": asset_type, "Name": name}))

    def list_assets(self, group_ids=None, page_number=1, page_size=20, project_name=None):
        filt = {}
        if group_ids:
            filt["GroupIds"] = group_ids
        body = {"PageNumber": page_number, "PageSize": page_size}
        if filt:
            body["Filter"] = filt
        if project_name:
            body["ProjectName"] = project_name
        return self.call_action("ListAssets", body)

    def get_asset(self, asset_id, project_name=DEFAULT_PROJECT):
        return self.call_action("GetAsset", {"ProjectName": project_name, "Id": asset_id})

    # ---------- 3. 真人认证 ----------
    def create_visual_validate_session(self, name=None, project_name=DEFAULT_PROJECT):
        return self.call_action("CreateVisualValidateSession", _clean(
            {"ProjectName": project_name, "Name": name}))

    def get_visual_validate_result(self, byted_token, project_name=DEFAULT_PROJECT):
        return self.call_action("GetVisualValidateResult",
                                {"BytedToken": byted_token, "ProjectName": project_name})


if __name__ == "__main__":
    c = DaxinClient()
    print(json.dumps(c.get_asset_group("group-example"), ensure_ascii=False, indent=2))
