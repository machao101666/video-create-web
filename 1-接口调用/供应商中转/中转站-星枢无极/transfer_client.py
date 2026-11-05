# coding: utf-8
"""
模型中转站（星枢无极 · Seedance 2.0）客户端。

参考文档：transfer/星枢无极 · Seedance 2.0 API(1).md

三大能力：
  1. 视频生成（Bearer Token 鉴权）
       POST   /contents/generations/tasks          创建视频任务
       GET    /contents/generations/tasks/{id}      查询任务状态
       DELETE /contents/generations/tasks/{id}      取消/删除任务
       GET    /contents/models                      获取模型列表
  2. 素材库（HMAC-SHA256 V4 签名鉴权，Action-based）
       素材组：CreateAssetGroup / ListAssetGroups / GetAssetGroup
               / UpdateAssetGroup / DeleteAssetGroup
       素材：  CreateAsset / ListAssets / GetAsset / UpdateAsset
               / DeleteAsset / GetAssetUrl
  3. 真人认证（V4 签名）
       CreateVisualValidateSession / GetVisualValidateResult

鉴权：
  - 视频生成使用 Bearer Token。
  - 素材库 / 真人认证使用火山 V4 签名（service=ark, region=cn-beijing）。
"""
from __future__ import annotations

import datetime
import hashlib
import hmac
import json
import os
from urllib.parse import quote, urlsplit

import requests

# 视频生成 base（带协议）
DEFAULT_VIDEO_BASE = "https://mintel.591ll.com/render/api"
# V4 签名用 host（不带协议）与 path，需与文档 Python Demo 完全一致以保证签名有效
DEFAULT_SIGN_HOST = "mintel.591ll.com/render/api"
DEFAULT_SIGN_PATH = "/assets/"

SERVICE = "ark"
REGION = "cn-beijing"
VERSION = "2024-01-01"
CONTENT_TYPE = "application/json"

def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))
_LOG_DIR = os.path.join(_ws_root(), "2-排查与日志", "运行日志")

IMAGE_ROLES = ["first_frame", "last_frame", "reference_image"]
VIDEO_ROLES = ["reference_video"]
AUDIO_ROLES = ["reference_audio"]
RATIOS = ["16:9", "9:16", "4:3", "3:4", "1:1", "21:9"]
RESOLUTIONS = ["480p", "720p", "1080p"]
SERVICE_TIERS = ["default", "flex"]
ASSET_TYPES = ["Image", "Video", "Audio"]


def _save_log(action, request_info, response_info):
    """log/<日期>/<接口>/<时间>.json"""
    record = {
        "provider": "transfer",
        "action": action,
        "timestamp": datetime.datetime.now().isoformat(),
        "request": request_info,
        "response": response_info,
    }
    try:
        now = datetime.datetime.now()
        subdir = os.path.join(_LOG_DIR, now.strftime("%Y-%m-%d"), "transfer_%s" % action)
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
    for k in ("Authorization", "X-Content-Sha256"):
        if k in out and len(str(out[k])) > 16:
            out[k] = str(out[k])[:16] + "..."
    return out


# ---------------- content 节点构造辅助 ----------------

def text_node(text):
    return {"type": "text", "text": text}


def image_node(url, role="first_frame"):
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


# ---------------- V4 签名（逐行移植自文档 Python Demo） ----------------

def _norm_query(params):
    query = ""
    for key in sorted(params.keys()):
        if isinstance(params[key], list):
            for k in params[key]:
                query += quote(key, safe="-_.~") + "=" + quote(str(k), safe="-_.~") + "&"
        else:
            query += quote(key, safe="-_.~") + "=" + quote(str(params[key]), safe="-_.~") + "&"
    return query[:-1].replace("+", "%20")


def _hmac_sha256(key, content):
    return hmac.new(key, content.encode("utf-8"), hashlib.sha256).digest()


def _hash_sha256(content):
    return hashlib.sha256(content.encode("utf-8")).hexdigest()


class TransferClient:
    def __init__(self, token=None, ak=None, sk=None,
                 video_base=None, sign_host=None, sign_path=None, timeout=60):
        self.token = token or os.getenv("TRANSFER_TOKEN", "")
        self.ak = ak or os.getenv("TRANSFER_AK", "")
        self.sk = sk or os.getenv("TRANSFER_SK", "")
        self.video_base = (video_base or os.getenv("TRANSFER_VIDEO_BASE") or DEFAULT_VIDEO_BASE).rstrip("/")
        self.sign_host = sign_host or os.getenv("TRANSFER_SIGN_HOST") or DEFAULT_SIGN_HOST
        self.sign_path = sign_path or DEFAULT_SIGN_PATH
        self.timeout = timeout

    # ============ 1. 视频生成（Bearer Token） ============

    def _bearer_headers(self):
        return {"Authorization": "Bearer " + self.token, "Content-Type": "application/json"}

    def _do_bearer(self, action, method, url, body=None):
        req_info = {"method": method, "url": url,
                    "headers": _redact(self._bearer_headers()), "body": body}
        resp_info = {}
        try:
            resp = requests.request(
                method, url, headers=self._bearer_headers(),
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

    def create_video_task(self, model, content, duration=None, ratio=None,
                          resolution=None, generate_audio=None, callback_url=None,
                          return_last_frame=None, service_tier=None,
                          execution_expires_after=None, priority=None,
                          watermark=None, seed=None, extra=None):
        body = {"model": model, "content": content}
        optional = {
            "duration": duration, "ratio": ratio, "resolution": resolution,
            "generate_audio": generate_audio, "callback_url": callback_url,
            "return_last_frame": return_last_frame, "service_tier": service_tier,
            "execution_expires_after": execution_expires_after, "priority": priority,
            "watermark": watermark, "seed": seed,
        }
        for k, v in optional.items():
            if v is not None and v != "":
                body[k] = v
        if extra:
            body.update(extra)
        return self._do_bearer("create_video_task", "POST",
                               self.video_base + "/contents/generations/tasks", body=body)

    def query_video_task(self, task_id):
        return self._do_bearer("query_video_task", "GET",
                               self.video_base + "/contents/generations/tasks/" + task_id)

    def delete_video_task(self, task_id):
        return self._do_bearer("delete_video_task", "DELETE",
                               self.video_base + "/contents/generations/tasks/" + task_id)

    def list_models(self):
        return self._do_bearer("list_models", "GET", self.video_base + "/contents/models")

    # ============ 2 & 3. 素材库 / 真人认证（V4 签名） ============

    def _request_v4(self, action_name, action, body_obj=None, query=None):
        """Action-based V4 签名请求。

        注意：HTTP Host 头必须是纯主机名（不能带路径），否则 nginx 直接 400；
        规范请求里的 host / path 也必须与实际发送的一致，因此这里统一从
        video_base 推导：host=主机名，path=<base路径>/assets/。
        """
        parts = urlsplit(self.video_base)
        scheme = parts.scheme or "https"
        host = parts.netloc                              # mintel.591ll.com
        sign_path = (parts.path.rstrip("/")) + "/assets/"  # /render/api/assets/

        date = datetime.datetime.utcnow()
        body = json.dumps(body_obj, ensure_ascii=False) if body_obj is not None else ""

        final_query = {"Action": action, "Version": VERSION}
        if query:
            final_query.update(query)

        x_date = date.strftime("%Y%m%dT%H%M%SZ")
        short_x_date = x_date[:8]
        x_content_sha256 = _hash_sha256(body)

        signed_headers_str = ";".join(["content-type", "host", "x-content-sha256", "x-date"])
        canonical_request_str = "\n".join([
            "POST", sign_path, _norm_query(final_query),
            "\n".join([
                "content-type:" + CONTENT_TYPE,
                "host:" + host,
                "x-content-sha256:" + x_content_sha256,
                "x-date:" + x_date,
            ]),
            "", signed_headers_str, x_content_sha256,
        ])
        hashed_canonical_request = _hash_sha256(canonical_request_str)
        credential_scope = "/".join([short_x_date, REGION, SERVICE, "request"])
        string_to_sign = "\n".join([
            "HMAC-SHA256", x_date, credential_scope, hashed_canonical_request])

        k_date = _hmac_sha256(self.sk.encode("utf-8"), short_x_date)
        k_region = _hmac_sha256(k_date, REGION)
        k_service = _hmac_sha256(k_region, SERVICE)
        k_signing = _hmac_sha256(k_service, "request")
        signature = _hmac_sha256(k_signing, string_to_sign).hex()

        headers = {
            "Host": host,
            "X-Content-Sha256": x_content_sha256,
            "X-Date": x_date,
            "Content-Type": CONTENT_TYPE,
            "Authorization": "HMAC-SHA256 Credential={}, SignedHeaders={}, Signature={}".format(
                self.ak + "/" + credential_scope, signed_headers_str, signature),
        }
        url = "{}://{}{}".format(scheme, host, sign_path)
        req_info = {"method": "POST", "url": url, "query": final_query,
                    "headers": _redact(headers), "body": body_obj}
        resp_info = {}
        try:
            resp = requests.request("POST", url, headers=headers,
                                    params=final_query, data=body, timeout=self.timeout)
            resp_info["http_status"] = resp.status_code
            resp_info["ok"] = 200 <= resp.status_code < 300
            try:
                resp_info["body"] = resp.json()
            except ValueError:
                resp_info["body"] = resp.text
        except Exception as exc:
            resp_info["ok"] = False
            resp_info["error"] = str(exc)
        return _save_log(action_name, req_info, resp_info)

    # --- 素材组 ---
    def create_asset_group(self, name, description=None, group_type=None, project_name=None):
        body = {"Name": name}
        if description is not None:
            body["Description"] = description
        if group_type:
            body["GroupType"] = group_type
        if project_name:
            body["ProjectName"] = project_name
        return self._request_v4("create_asset_group", "CreateAssetGroup", body)

    def list_asset_groups(self, group_type=None, name=None, group_ids=None,
                          page_number=1, page_size=20):
        flt = {}
        if group_type:
            flt["GroupType"] = group_type
        if name:
            flt["Name"] = name
        if group_ids:
            flt["GroupIds"] = group_ids
        body = {"PageNumber": page_number, "PageSize": page_size}
        if flt:
            body["Filter"] = flt
        return self._request_v4("list_asset_groups", "ListAssetGroups", body)

    def get_asset_group(self, group_id):
        return self._request_v4("get_asset_group", "GetAssetGroup", {"Id": group_id})

    def update_asset_group(self, group_id, name, description=None):
        body = {"Id": group_id, "Name": name}
        if description is not None:
            body["Description"] = description
        return self._request_v4("update_asset_group", "UpdateAssetGroup", body)

    def delete_asset_group(self, group_id):
        return self._request_v4("delete_asset_group", "DeleteAssetGroup", {"Id": group_id})

    # --- 素材 ---
    def create_asset(self, group_id, url, asset_type="Image", name=None, project_name=None):
        body = {"GroupId": group_id, "URL": url, "AssetType": asset_type}
        if name:
            body["Name"] = name
        if project_name:
            body["ProjectName"] = project_name
        return self._request_v4("create_asset", "CreateAsset", body)

    def list_assets(self, group_ids=None, group_type=None, name=None, statuses=None,
                    page_number=1, page_size=20, sort_by=None, sort_order=None,
                    project_name=None):
        flt = {}
        if group_ids:
            flt["GroupIds"] = group_ids
        if group_type:
            flt["GroupType"] = group_type
        if name:
            flt["Name"] = name
        if statuses:
            flt["Statuses"] = statuses
        body = {"PageNumber": page_number, "PageSize": page_size}
        if flt:
            body["Filter"] = flt
        if sort_by:
            body["SortBy"] = sort_by
        if sort_order:
            body["SortOrder"] = sort_order
        if project_name:
            body["ProjectName"] = project_name
        return self._request_v4("list_assets", "ListAssets", body)

    def get_asset(self, asset_id):
        return self._request_v4("get_asset", "GetAsset", {"Id": asset_id})

    def update_asset(self, asset_id, name):
        return self._request_v4("update_asset", "UpdateAsset", {"Id": asset_id, "Name": name})

    def delete_asset(self, asset_id):
        return self._request_v4("delete_asset", "DeleteAsset", {"Id": asset_id})

    def get_asset_url(self, asset_id):
        return self._request_v4("get_asset_url", "GetAssetUrl", {"Id": asset_id})

    # --- 真人认证 ---
    def create_visual_validate_session(self, callback_url=None):
        body = {}
        if callback_url:
            body["CallbackURL"] = callback_url
        return self._request_v4("create_visual_validate_session",
                                "CreateVisualValidateSession", body)

    def get_visual_validate_result(self, byted_token):
        return self._request_v4("get_visual_validate_result",
                                "GetVisualValidateResult", {"BytedToken": byted_token})


if __name__ == "__main__":
    client = TransferClient()
    demo = client.create_video_task(
        model="doubao-seedance-2-0",
        content=[text_node("一杯果茶宣传视频，鲜切现摇的制作过程")],
        duration=5, ratio="16:9", resolution="1080p", generate_audio=True,
    )
    print(json.dumps(demo, ensure_ascii=False, indent=2))

