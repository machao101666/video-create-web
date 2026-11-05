# coding: utf-8
"""
千帆 Fire V3 系列客户端（S2.0 / S2.0-Fast / S2.0-Mini / S2.5）。

⚠️ 本模块 **独立于** qianfan/ 下的 Fire/Fire2（`/beta/video/generations/qianfan-video/fireseries`）
   与 K/V 系列，互不影响。接口与参数以《Qianfan-Video-Fire-V3官网文档》为准。

统一端点：https://qianfan.baidubce.com/api/v3/contents/generations/tasks

  视频生成（REST）
    POST   /api/v3/contents/generations/tasks             创建视频生成任务   → 返回 {id}
    GET    /api/v3/contents/generations/tasks/{id}        查询视频生成任务
    GET    /api/v3/contents/generations/tasks             查询视频生成任务列表（Query 分页/筛选）
    DELETE /api/v3/contents/generations/tasks/{id}        取消(queued)/删除(已结束) 任务

  素材 / 真人认证（Action 式：同一路径 + ?Action={动作}&Version=2024-01-01）
    素材组：CreateAssetGroup / GetAssetGroup / ListAssetGroups / UpdateAssetGroup / DeleteAssetGroup
    素材：  CreateAsset / GetAsset / ListAssets / UpdateAsset / DeleteAsset
    真人：  CreateVisualValidateSession / GetVisualValidateResult

鉴权：API Key（Bearer <API Key>，形如 bce-v3/ALTAK-xxx）。

两套错误结构（重要）：
  · 素材/真人系列 → HTTP 200 也可能带错，错误在 `ResponseMetadata.Error{Code,Message,Data}`
  · 视频生成系列 → 错误在顶层 `error{code,message,param,type}`

日志：log/<日期>/qianfanv3_<action>/<时间>.json
参考文档（ku 知识本《Qianfan-Video-Fire-V3官网文档》）：
  https://ku.baidu-int.com/knowledge/HFVrC7hq1Q/pKzJfZczuc/tBO_6R3p-S/k-Nu64KpeVFuW2
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://qianfan.baidubce.com"

# 两套链路的路径布局（V2 字段以公开官网为准，V3 保留历史兼容）：
#   v3（如流《Fire-V3官网文档》）：视频与 Action 式素材共用 /api/v3/contents/generations/tasks，带 Version
#   v2（桌面《Fire-V2官网文档》）：视频走 /v2/mm/fire/generations/tasks，素材走 /v2/mm/assets，不带 Version
# 2026-10-20 实测：v2 视频路径线上已通（创建/查询/列表/删除均走到业务层）；
#               v3 路径与 v2 素材路径在公开千帆域仍返回 404（未上线）。
LINK_PATHS = {
    "v3": {"video": "/api/v3/contents/generations/tasks",
           "asset": "/api/v3/contents/generations/tasks", "version": "2024-01-01"},
    "v2": {"video": "/v2/mm/fire/generations/tasks",
           "asset": "/v2/mm/fire/assets", "version": None},
}
VERSION = "2024-01-01"


# 仓库根目录下的 log 目录（qianfanv3/ 的上一级）
def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

# 模型枚举
MODELS = ["S2.0", "S2.0-Fast", "S2.0-Mini", "S2.5"]

# content 节点可选值
CONTENT_TYPES = ["text", "image_url", "video_url", "audio_url"]
ROLES = ["first_frame", "last_frame", "reference_image", "reference_video", "reference_audio"]

RATIOS = ["16:9", "4:3", "1:1", "3:4", "9:16", "21:9", "adaptive"]
RESOLUTIONS = ["480p", "720p", "1080p", "4k"]
OUTPUT_FORMATS = ["mp4", "mov"]
OMNI_REFERENCE_TASK_TYPES = ["auto", "reference", "edit", "extend"]
ASSET_TYPES = ["Image", "Video", "Audio"]
ASSET_STATUSES = ["Processing", "Active", "Failed"]
GROUP_TYPES = ["AIGC", "LivenessFace"]
TASK_STATUSES = ["queued", "running", "succeeded", "failed", "cancelled", "expired"]


def _save_log(action, request_info, response_info):
    """把每次调用（请求+响应）落盘：log/<日期>/qianfanv3_<action>/<时间>.json"""
    record = {
        "provider": "qianfanv3",
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "qianfanv3_%s" % action)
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
    """去掉 None / 空字符串（避免覆盖服务端默认值）。"""
    return {k: v for k, v in (d or {}).items() if v is not None and v != ""}


# ---------- content 节点构造helper ----------
def text_node(text):
    return {"type": "text", "text": text}


def image_node(url, role="reference_image"):
    node = {"type": "image_url", "image_url": {"url": url}}
    if role:
        node["role"] = role
    return node


def video_node(url, role="reference_video"):
    node = {"type": "video_url", "video_url": {"url": url}}
    if role:
        node["role"] = role
    return node


def audio_node(url, role="reference_audio"):
    node = {"type": "audio_url", "audio_url": {"url": url}}
    if role:
        node["role"] = role
    return node


class QianfanV3Client:
    def __init__(self, api_key=None, base_url=None, timeout=60, link_version="v3"):
        self.api_key = api_key or os.getenv("QIANFAN_API_KEY", "")
        self.base_url = (base_url or os.getenv("QIANFAN_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout
        # link_version: "v3"（如流 Fire-V3 文档路径）| "v2"（桌面 Fire-V2 文档路径，线上已通）
        if link_version not in LINK_PATHS:
            raise ValueError("link_version must be one of %s" % list(LINK_PATHS))
        self.link_version = link_version
        paths = LINK_PATHS[link_version]
        self.video_path = paths["video"]
        self.asset_path = paths["asset"]
        self.version = paths["version"]

    def _headers(self):
        return {"Authorization": "Bearer " + self.api_key, "Content-Type": "application/json"}

    def _do(self, action, method, url, params=None, body=None):
        req_info = {"method": method, "url": url, "params": params,
                    "headers": _redact(self._headers()), "body": body}
        resp_info = {}
        try:
            resp = requests.request(
                method, url, headers=self._headers(), params=params,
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
        params = [("Action", action)]
        if self.version:
            params.append(("Version", self.version))
        return self._do(action, "POST", self.base_url + self.asset_path,
                        params=params, body=body or {})


    # ============ 1. 视频生成（REST） ============
    def create_task(self, model, content, ratio=None, resolution=None, duration=None, frames=None,
                    generate_audio=None, return_last_frame=None, watermark=None, output_format=None,
                    omni_reference_task_type=None, execution_expires_after=None, priority=None,
                    callback_url=None, tools=None, extra=None):
        # 2026-11-05 V2 官网删除 frames 请求参数；禁止 extra 绕过，保留历史 V3 调用签名。
        if self.link_version == "v2" and (frames is not None or "frames" in (extra or {})):
            raise ValueError("千帆 Fire V2 已移除 frames 请求参数，请使用 duration")
        body = _clean({
            "model": model, "content": content, "ratio": ratio, "resolution": resolution,
            "duration": duration, "generate_audio": generate_audio,
            "return_last_frame": return_last_frame, "watermark": watermark,
            "output_format": output_format, "omni_reference_task_type": omni_reference_task_type,
            "execution_expires_after": execution_expires_after, "priority": priority,
            "callback_url": callback_url, "tools": tools,
        })
        if self.link_version == "v3" and frames is not None:
            body["frames"] = frames
        if extra:
            body.update(extra)
        return self._do("create_task", "POST", self.base_url + self.video_path, body=body)

    def query_task(self, task_id):
        return self._do("query_task", "GET", self.base_url + self.video_path + "/" + str(task_id))

    def list_tasks(self, page_num=None, page_size=None, status=None, task_ids=None, model=None):
        params = []
        if page_num is not None:
            params.append(("page_num", page_num))
        if page_size is not None:
            params.append(("page_size", page_size))
        if status:
            params.append(("filter.status", status))
        if model:
            params.append(("filter.model", model))
        for tid in (task_ids or []):
            params.append(("filter.task_ids", tid))
        return self._do("list_tasks", "GET", self.base_url + self.video_path, params=params or None)

    def delete_task(self, task_id):
        return self._do("delete_task", "DELETE", self.base_url + self.video_path + "/" + str(task_id))

    # ============ 2. 素材组（Action 式） ============
    def create_asset_group(self, name=None, description=None, group_type=None, project_name=None):
        """建立虚拟人像素材组（GroupType=AIGC）。真人组请用 create_visual_validate_session。"""
        return self.call_action("CreateAssetGroup", _clean({
            "Name": name, "Description": description,
            "GroupType": group_type or "AIGC", "ProjectName": project_name}))

    def get_asset_group(self, group_id, project_name=None):
        return self.call_action("GetAssetGroup", _clean({"Id": group_id, "ProjectName": project_name}))

    def list_asset_groups(self, group_ids=None, group_type=None, name=None, page_number=None,
                          page_size=None, sort_by=None, sort_order=None, project_name=None):
        body = _clean({"PageNumber": page_number, "PageSize": page_size,
                       "SortBy": sort_by, "SortOrder": sort_order, "ProjectName": project_name})
        filt = _clean({"GroupIds": group_ids, "GroupType": group_type, "Name": name})
        if filt:
            body["Filter"] = filt
        return self.call_action("ListAssetGroups", body)

    def update_asset_group(self, group_id, name=None, description=None, project_name=None):
        return self.call_action("UpdateAssetGroup", _clean({
            "Id": group_id, "Name": name, "Description": description, "ProjectName": project_name}))

    def delete_asset_group(self, group_id, project_name=None):
        return self.call_action("DeleteAssetGroup", _clean({"Id": group_id, "ProjectName": project_name}))

    # ============ 3. 素材（Action 式） ============
    def create_asset(self, group_id, url, asset_type=None, name=None, project_name=None):
        return self.call_action("CreateAsset", _clean({
            "GroupId": group_id, "URL": url, "AssetType": asset_type or "Image",
            "Name": name, "ProjectName": project_name}))

    def get_asset(self, asset_id, project_name=None):
        return self.call_action("GetAsset", _clean({"Id": asset_id, "ProjectName": project_name}))

    def list_assets(self, group_ids=None, statuses=None, name=None, page_number=None, page_size=None,
                    sort_by=None, sort_order=None, project_name=None):
        body = _clean({"PageNumber": page_number, "PageSize": page_size,
                       "SortBy": sort_by, "SortOrder": sort_order, "ProjectName": project_name})
        filt = _clean({"GroupIds": group_ids, "Statuses": statuses, "Name": name})
        if filt:
            body["Filter"] = filt
        return self.call_action("ListAssets", body)

    def update_asset(self, asset_id, name=None, project_name=None):
        return self.call_action("UpdateAsset", _clean({
            "Id": asset_id, "Name": name, "ProjectName": project_name}))

    def delete_asset(self, asset_id, project_name=None):
        return self.call_action("DeleteAsset", _clean({"Id": asset_id, "ProjectName": project_name}))

    # ============ 4. 真人认证（Action 式） ============
    def create_visual_validate_session(self, name=None, description=None, project_name=None):
        """建立真人认证会话 → Result{GroupId, H5Link}。需真人手机打开 H5Link 刷脸。"""
        return self.call_action("CreateVisualValidateSession", _clean({
            "Name": name, "Description": description, "ProjectName": project_name}))

    def get_visual_validate_result(self, group_id, project_name=None):
        """查询真人认证结果 → Result{GroupId, Status}。HTTP 恒 200；
        Status：running=认证进行中（继续轮询）/ completed=已完成，该组可上传真人素材。"""
        return self.call_action("GetVisualValidateResult", _clean({
            "GroupId": group_id, "ProjectName": project_name}))


if __name__ == "__main__":
    c = QianfanV3Client()
    demo = c.create_task(
        model="S2.0",
        content=[text_node("一只柯基在草地上奔跑，阳光明媚")],
        duration=5, ratio="16:9", resolution="720p")
    print(json.dumps(demo, ensure_ascii=False, indent=2))
