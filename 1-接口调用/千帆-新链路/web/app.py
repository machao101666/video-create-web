# coding: utf-8
"""
本地 Web 服务：调用【千帆 Fire V3】系列接口（独立于 web/ 的 Fire/Fire2/K/V 调用台）。

覆盖《Qianfan-Video-Fire-V3官网文档》全部接口：
  视频生成：创建 / 查询 / 查询列表 / 取消删除
  素材：  素材组 增删改查(5) + 素材 增删改查(5)
  真人认证：建立会话 / 查询结果

每次调用由 client 落盘到仓库根目录 log/<日期>/qianfanv3_<action>/（带时间戳），响应全文回显到页面。

启动：
    pip install flask requests
    python qianfanv3/web/app.py
    浏览器打开 http://127.0.0.1:5001
"""
from __future__ import annotations

import os
import sys
import json

from flask import Flask, jsonify, request, render_template

def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))

ROOT = _ws_root()
# 本模块的 client 与本 web/ 同在「千帆-新链路」目录下（web/ 的上一级）
CLIENT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, CLIENT_DIR)

import qianfanv3_client
import qianfanv4max_client

LOG_DIR = os.path.join(ROOT, "2-排查与日志", "运行日志")
CONFIG_PATH = os.path.join(ROOT, "config.json")

# 调用台支持多个 provider（前端按 schema.js 的 key 生成 tab）
FIREV3_ACTIONS = {
    # 视频生成
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "delete_task": "delete_task",
    # 素材组
    "create_asset_group": "create_asset_group",
    "get_asset_group": "get_asset_group",
    "list_asset_groups": "list_asset_groups",
    "update_asset_group": "update_asset_group",
    "delete_asset_group": "delete_asset_group",
    # 素材
    "create_asset": "create_asset",
    "get_asset": "get_asset",
    "list_assets": "list_assets",
    "update_asset": "update_asset",
    "delete_asset": "delete_asset",
    # 真人认证
    "create_visual_validate_session": "create_visual_validate_session",
    "get_visual_validate_result": "get_visual_validate_result",
}

# 【新增】千帆 Video V4 Max（端点 /video/generations/...）
V4MAX_ACTIONS = {
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
}

PROVIDERS = {
    "qianfanv3": {"client": qianfanv3_client.QianfanV3Client, "actions": FIREV3_ACTIONS},
    "qianfanv4max": {"client": qianfanv4max_client.QianfanV4MaxClient, "actions": V4MAX_ACTIONS},
}


def load_config():
    try:
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


CONFIG = load_config()


def _auth_defaults():
    """两个 provider 都复用千帆 API Key；各自单独成段，避免与其他调用台耦合。"""
    q = CONFIG.get("qianfan", {})
    cred = {"api_key": q.get("api_key", ""),
            "base_url": q.get("base_url", "https://qianfan.baidubce.com")}
    return {"qianfanv3": dict(cred), "qianfanv4max": dict(cred)}


def _clean(payload):
    """去掉 None 和空字符串，避免覆盖 client 默认值。"""
    return {k: v for k, v in payload.items()
            if v is not None and v != "" and not (isinstance(v, list) and len(v) == 0)}


app = Flask(__name__, template_folder="templates", static_folder="static")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/config")
def api_config():
    return jsonify(_auth_defaults())


@app.route("/api/<provider>/<action>", methods=["POST"])
def api_call(provider, action):
    spec = PROVIDERS.get(provider)
    if spec is None:
        return jsonify({"ok": False, "error": "unknown provider: " + provider}), 400
    if action not in spec["actions"]:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = dict(_auth_defaults().get(provider, {}))
    for k, v in (data.pop("_auth", {}) or {}).items():
        if v not in (None, ""):
            auth[k] = v
    client = spec["client"](api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, spec["actions"][action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/logs")
def api_logs():
    items = []
    if os.path.isdir(LOG_DIR):
        for root, _dirs, files in os.walk(LOG_DIR):
            for name in files:
                if name.endswith(".json"):
                    full = os.path.join(root, name)
                    rel = os.path.relpath(full, LOG_DIR).replace(os.sep, "/")
                    try:
                        mtime = os.path.getmtime(full)
                    except OSError:
                        mtime = 0
                    items.append((mtime, rel))
    items.sort(key=lambda x: x[0], reverse=True)
    return jsonify({"files": [rel for _m, rel in items[:300]]})


@app.route("/api/logs/<path:name>")
def api_log_detail(name):
    target = os.path.normpath(os.path.join(LOG_DIR, name))
    if os.path.commonpath([target, LOG_DIR]) != os.path.abspath(LOG_DIR):
        return jsonify({"error": "invalid path"}), 400
    if not os.path.isfile(target):
        return jsonify({"error": "not found"}), 404
    with open(target, "r", encoding="utf-8") as f:
        return jsonify(json.load(f))


if __name__ == "__main__":
    os.makedirs(LOG_DIR, exist_ok=True)
    app.run(host="127.0.0.1", port=5001, debug=True)
