# coding: utf-8
"""
千帆多模态 Fire / Fire2 系列视频生成模型客户端。

Fire 与 Fire2 复用同一视频接口路径，但模型及请求参数分别定义：
  Fire  系列模型：S2.0、S2.0-Fast、S2.0-Mini
  Fire2 系列模型：S2.5（另有编辑/延长、输出格式、超时等参数）
  页面分别使用 create_fire_task / create_fire2_task；create_task 保留兼容旧调用。

视频生成接口（Fire 与 Fire2 共用）：
  1. 创建视频生成任务   POST   /beta/video/generations/qianfan-video/fireseries
  2. 查询视频生成任务   GET    /beta/video/generations/qianfan-video/fireseries?task_id=
  3. 查询视频任务列表   GET    /beta/video/generations/qianfan-video/fireseries/list
  4. 取消/删除任务      DELETE /beta/video/generations/qianfan-video/fireseries  (body: task_id)

Fire 与 Fire2 共用的素材管控接口（10 个，前缀 /beta/aigc/generations）：
  素材组合：create/get/list/update/delete  -> qianfan-assets-group
  素材资产：create/get/list/update/delete  -> qianfan-assets
  注意：删除走 DELETE + JSON body {"Id": ...}（文档标注为 query 参数，实际不生效）。

鉴权：API Key（Bearer <API Key>，形如 bce-v3/ALTAK-xxx）。
参考文档：
  https://cloud.baidu.com/doc/qianfan-multimodal/s/amrysjm7y  (Fire 创建)
  https://cloud.baidu.com/doc/qianfan-multimodal/s/Xmrysjm9f  (查询)
  https://cloud.baidu.com/doc/qianfan-multimodal/s/4mrxfogv2  (列表)
  https://cloud.baidu.com/doc/qianfan-multimodal/s/Rmrxgdu60  (取消/删除)
  https://cloud.baidu.com/doc/qianfan-multimodal/s/Umszsytbn  (Fire2 创建, model=S2.5)
"""
from __future__ import annotations

import json
import os
from datetime import datetime

import requests

DEFAULT_BASE_URL = "https://qianfan.baidubce.com"
API_PATH = "/beta/video/generations/qianfan-video/fireseries"
# Fire 与 Fire2 共用的素材管控接口前缀
ASSET_GROUP_PATH = "/beta/aigc/generations/qianfan-assets-group"
ASSET_PATH = "/beta/aigc/generations/qianfan-assets"

# 仓库根目录下的 log 目录（qianfan/ 的上一级）
def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

# 模型枚举（Fire: S2.0 系列；Fire2: S2.5）
MODELS = ["S2.0", "S2.0-Fast", "S2.0-Mini", "S2.5"]

# content 节点 role 取值
IMAGE_ROLES = ["first_frame", "last_frame", "reference_image"]
VIDEO_ROLES = ["reference_video"]
AUDIO_ROLES = ["reference_audio"]


def _save_log(action, request_info, response_info):
    """把每次调用（请求+响应）落盘：log/<日期>/<接口>/<时间>.json"""
    record = {
        "provider": "qianfan",
        "action": action,
        "timestamp": datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "qianfan_%s" % action)
        os.makedirs(subdir, exist_ok=True)
        path = os.path.join(subdir, now.strftime("%H%M%S_%f") + ".json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(record, f, ensure_ascii=False, indent=2)
        response_info["_log_file"] = path
    except Exception as exc:  # 日志失败不应阻断主流程
        response_info["_log_error"] = str(exc)
    return record


def _redact(headers):
    out = dict(headers or {})
    if "Authorization" in out:
        val = out["Authorization"]
        out["Authorization"] = (val[:16] + "...") if len(val) > 16 else "***"
    return out


# ---------------- content 节点构造辅助 ----------------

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


class QianfanFireClient:
    def __init__(self, api_key=None, base_url=None, timeout=60):
        self.api_key = api_key or os.getenv("QIANFAN_API_KEY", "")
        self.base_url = (base_url or os.getenv("QIANFAN_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
        self.timeout = timeout

    def _headers(self):
        return {
            "Authorization": "Bearer " + self.api_key,
            "Content-Type": "application/json",
        }

    def _do(self, action, method, url, params=None, body=None):
        req_info = {
            "method": method,
            "url": url,
            "params": params,
            "headers": _redact(self._headers()),
            "body": body,
        }
        resp_info = {}
        try:
            resp = requests.request(
                method, url,
                headers=self._headers(),
                params=params,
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

    def _create_video(self, action, model, content, **optional):
        body = {"model": model, "content": content}
        body.update({key: value for key, value in optional.items()
                     if value is not None and value != ""})
        return self._do(action, "POST", self.base_url + API_PATH, body=body)

    # V1 Fire：按 amrysjm7y 请求参数定义，不与 Fire2 混用。
    def create_fire_task(self, model, content, return_last_frame=None,
                         generate_audio=None, tools=None, resolution=None,
                         ratio=None, duration=None, watermark=None):
        if model not in ("S2.0", "S2.0-Fast", "S2.0-Mini"):
            raise ValueError("Fire model 必须为 S2.0、S2.0-Fast 或 S2.0-Mini")
        return self._create_video(
            "create_fire_task", model, content,
            return_last_frame=return_last_frame, generate_audio=generate_audio,
            tools=tools, resolution=resolution, ratio=ratio,
            duration=duration, watermark=watermark)

    # V1 Fire2：按 Umszsytbn 请求参数定义。
    def create_fire2_task(self, model, content, return_last_frame=None,
                          execution_expires_after=None, resolution=None,
                          ratio=None, duration=None, watermark=None,
                          generate_audio=None, omni_reference_task_type=None,
                          output_format=None, tools=None):
        if model != "S2.5":
            raise ValueError("Fire2 model 必须为 S2.5")
        return self._create_video(
            "create_fire2_task", model, content,
            return_last_frame=return_last_frame,
            execution_expires_after=execution_expires_after,
            resolution=resolution, ratio=ratio, duration=duration,
            watermark=watermark, generate_audio=generate_audio,
            omni_reference_task_type=omni_reference_task_type,
            output_format=output_format, tools=tools)

    # 兼容旧脚本；网页新入口使用上面的两份独立签名。
    def create_task(self, model, content, duration=None, ratio=None,
                    resolution=None, generate_audio=None, callback_url=None,
                    return_last_frame=None, seed=None, watermark=None,
                    service_tier=None, execution_expires_after=None,
                    priority=None, extra=None):
        body = {"model": model, "content": content}
        optional = {
            "duration": duration,
            "ratio": ratio,
            "resolution": resolution,
            "generate_audio": generate_audio,
            "callback_url": callback_url,
            "return_last_frame": return_last_frame,
            "seed": seed,
            "watermark": watermark,
            "service_tier": service_tier,
            "execution_expires_after": execution_expires_after,
            "priority": priority,
        }
        for k, v in optional.items():
            if v is not None and v != "":
                body[k] = v
        if extra:
            body.update(extra)
        return self._do("create_task", "POST", self.base_url + API_PATH, body=body)

    # 2. 查询视频生成任务
    def query_task(self, task_id):
        return self._do("query_task", "GET", self.base_url + API_PATH,
                        params={"task_id": task_id})

    # 3. 查询视频任务列表
    def list_tasks(self, model=None, page_num=1, page_size=20,
                   filter_status=None, filter_task_ids=None):
        params = []
        if model:
            params.append(("model", model))
        if page_num is not None:
            params.append(("page_num", page_num))
        if page_size is not None:
            params.append(("page_size", page_size))
        if filter_status:
            params.append(("filter.status", filter_status))
        for tid in (filter_task_ids or []):
            params.append(("filter.task_ids", tid))
        return self._do("list_tasks", "GET", self.base_url + API_PATH + "/list",
                        params=params)

    # Fire2 列表额外支持 filter.model / filter.service_tier（rmszuyolo）。
    def list_fire2_tasks(self, page_num=None, page_size=None, filter_status=None,
                         filter_task_ids=None, filter_model=None, model=None,
                         filter_service_tier=None):
        params = [(key, value) for key, value in (
            ("page_num", page_num), ("page_size", page_size),
            ("filter.status", filter_status), ("filter.model", filter_model),
            ("model", model), ("filter.service_tier", filter_service_tier),
        ) if value is not None and value != ""]
        params.extend(("filter.task_ids", task_id) for task_id in (filter_task_ids or []))
        return self._do("list_fire2_tasks", "GET", self.base_url + API_PATH + "/list",
                        params=params)

    # 4. 取消 / 删除视频生成任务
    def delete_task(self, task_id):
        return self._do("delete_task", "DELETE", self.base_url + API_PATH,
                        body={"task_id": task_id})

    # ============ Fire / Fire2 共用素材管控接口 ============
    # ---- 素材资产组合（Group）----

    # 创建素材资产组合
    def create_asset_group(self, name, description=None, group_type="AIGC"):
        body = {"Name": name, "GroupType": group_type}
        if description not in (None, ""):
            body["Description"] = description
        return self._do("create_asset_group", "POST", self.base_url + ASSET_GROUP_PATH, body=body)

    # 查询素材资产组合信息
    def get_asset_group(self, group_id):
        return self._do("get_asset_group", "GET", self.base_url + ASSET_GROUP_PATH,
                        params={"id": group_id})

    # 查询素材资产组合列表
    def list_asset_groups(self, group_ids=None, group_type="AIGC", name=None,
                          page_number=1, page_size=20):
        filt = {}
        if group_ids:
            filt["GroupIds"] = group_ids
        if group_type:
            filt["GroupType"] = group_type
        if name not in (None, ""):
            filt["Name"] = name
        body = {"Filter": filt, "PageNumber": page_number, "PageSize": page_size}
        return self._do("list_asset_groups", "POST", self.base_url + ASSET_GROUP_PATH + "/list", body=body)

    # 更新素材资产组合信息
    def update_asset_group(self, group_id, name, description=None):
        body = {"Id": group_id, "Name": name}
        if description not in (None, ""):
            body["Description"] = description
        return self._do("update_asset_group", "PUT", self.base_url + ASSET_GROUP_PATH, body=body)

    # 删除素材资产组合（DELETE + JSON body，文档标注 query 参数但实际不生效）
    def delete_asset_group(self, group_id):
        return self._do("delete_asset_group", "DELETE", self.base_url + ASSET_GROUP_PATH,
                        body={"Id": group_id})

    # ---- 素材资产（Asset）----

    # 创建素材资产
    def create_asset(self, group_id, url, asset_type="Image", name=None):
        body = {"GroupId": group_id, "URL": url, "AssetType": asset_type}
        if name not in (None, ""):
            body["Name"] = name
        return self._do("create_asset", "POST", self.base_url + ASSET_PATH, body=body)

    # 查询素材资产信息
    def get_asset(self, asset_id):
        return self._do("get_asset", "GET", self.base_url + ASSET_PATH,
                        params={"id": asset_id})

    # 查询素材资产列表
    def list_assets(self, group_ids=None, group_type="AIGC", name=None, statuses=None,
                    page_number=1, page_size=20):
        filt = {}
        if group_ids:
            filt["GroupIds"] = group_ids
        if group_type:
            filt["GroupType"] = group_type
        if name not in (None, ""):
            filt["Name"] = name
        if statuses:
            filt["Statuses"] = statuses
        body = {"Filter": filt, "PageNumber": page_number, "PageSize": page_size}
        return self._do("list_assets", "POST", self.base_url + ASSET_PATH + "/list", body=body)

    # 更新素材资产信息
    def update_asset(self, asset_id, name):
        body = {"Id": asset_id, "Name": name}
        return self._do("update_asset", "PUT", self.base_url + ASSET_PATH, body=body)

    # 删除素材资产（DELETE + JSON body，文档标注 query 参数但实际不生效）
    def delete_asset(self, asset_id):
        return self._do("delete_asset", "DELETE", self.base_url + ASSET_PATH,
                        body={"Id": asset_id})

    # ---- 真人认证（LivenessFace，后端火山 ark）----

    # 创建真人认证会话：返回数组，含 BytedToken / H5Link / Id(占位组)
    def create_visual_validate_session(self, name="真人认证组"):
        return self._do("create_visual_validate_session", "POST",
                        self.base_url + ASSET_GROUP_PATH + "/real-person-verify",
                        body={"Name": name})

    # 查询真人认证结果：认证完成后返回 Result.GroupId（group-时间戳）
    def get_visual_validate_result(self, byted_token):
        return self._do("get_visual_validate_result", "POST",
                        self.base_url + ASSET_GROUP_PATH + "/real-person-verify/result",
                        body={"BytedToken": byted_token})


if __name__ == "__main__":
    # 简单自测：从环境变量读取 QIANFAN_API_KEY
    client = QianfanFireClient()
    demo = client.create_task(
        model="S2.0",
        content=[text_node("一只柯基在草地上奔跑，阳光明媚")],
        duration=5, ratio="16:9", resolution="720p",
    )
    print(json.dumps(demo, ensure_ascii=False, indent=2))
