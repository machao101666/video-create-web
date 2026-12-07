# coding: utf-8
"""
本地 Web 服务：统一调用千帆 V1/V2、火山 Seedance、Kling、Vidu、MiniMax
以及供应商中转接口。页面 schema 驱动表单，客户端负责按官方文档拼接请求并落盘日志。

每个接口独立、尽可能全面地暴露文档中的所有参数（必选 + 可选，含默认值）。
每次调用都会由对应 client 落盘到仓库根目录 log/ 目录（带时间戳），响应全文回显到页面。

启动：
    pip install flask requests
    python web/app.py
    浏览器打开 http://127.0.0.1:5000
"""
from __future__ import annotations

import os
import sys
import json

from flask import Flask, jsonify, request, render_template, g
from log_navigation import PROVIDER_NAVIGATION, read_navigation

def _ws_root(_p=__file__):
    _d = os.path.dirname(os.path.abspath(_p))
    while _d != os.path.dirname(_d):
        if os.path.exists(os.path.join(_d, "config.json")):
            return _d
        _d = os.path.dirname(_d)
    return os.path.dirname(os.path.dirname(os.path.abspath(_p)))

ROOT = _ws_root()
# 整理后客户端分散在 1-接口调用/ 下的各子目录，逐个加入 sys.path
for sub in (
    os.path.join("1-接口调用", "千帆-老链路"),
    os.path.join("1-接口调用", "千帆-新链路"),
    os.path.join("1-接口调用", "原厂直连", "seedance"),
    os.path.join("1-接口调用", "供应商中转", "中转站-星枢无极"),
    os.path.join("1-接口调用", "原厂直连", "可灵-kling"),
    os.path.join("1-接口调用", "原厂直连", "vidu"),
    os.path.join("1-接口调用", "原厂直连", "minimax"),
    os.path.join("1-接口调用", "原厂直连", "miaoxiang"),
    os.path.join("1-接口调用", "供应商中转", "达信数科"),
):
    p = os.path.join(ROOT, sub)
    if p not in sys.path:
        sys.path.insert(0, p)

import qianfan_client
import qianfanv3_client
import qianfan_k40_client
import qianfan_k_client
import qianfan_v_client
import seedance_client
import transfer_client
import kling_client
import vidu_client
import qianfanv4max_client
import minimax_client
import miaoxiang_client
import daxin_client
import verified_api

LOG_DIR = os.path.join(ROOT, "2-排查与日志", "运行日志")
CONFIG_PATH = os.path.join(ROOT, "config.json")
LOCAL_CONFIG_PATH = os.path.join(ROOT, "config.local.json")


def load_config():
    """读取本地配置，并允许服务器只通过环境变量提供凭证。

    ``config.json`` 是可提交的无密钥模板；本地开发可放置被 gitignore
    忽略的 ``config.local.json``。环境变量优先级最高，适合公网部署。
    """
    config = {}
    for path in (CONFIG_PATH, LOCAL_CONFIG_PATH):
        try:
            with open(path, "r", encoding="utf-8") as f:
                loaded = json.load(f)
            if isinstance(loaded, dict):
                config.update({k: dict(v) if isinstance(v, dict) else v
                               for k, v in loaded.items()})
        except (OSError, ValueError, TypeError):
            continue

    env_map = {
        "qianfan": {"api_key": "QIANFAN_API_KEY", "base_url": "QIANFAN_BASE_URL"},
        "seedance": {"api_key": "ARK_API_KEY", "base_url": "ARK_BASE_URL"},
        "kling": {"api_key": "KLING_API_KEY", "base_url": "KLING_BASE_URL"},
        "vidu": {"api_key": "VIDU_API_KEY", "base_url": "VIDU_BASE_URL"},
        "minimax": {"api_key": "MINIMAX_API_KEY", "base_url": "MINIMAX_BASE_URL"},
        "miaoxiang": {"ak": "MIAOXIANG_AK", "sk": "MIAOXIANG_SK",
                      "base_url": "MIAOXIANG_BASE_URL"},
        "daxin": {"api_key": "DAXIN_API_KEY", "base_url": "DAXIN_BASE_URL"},
        "transfer": {"ak": "TRANSFER_AK", "sk": "TRANSFER_SK",
                      "token": "TRANSFER_TOKEN", "sign_host": "TRANSFER_SIGN_HOST",
                      "video_base": "TRANSFER_VIDEO_BASE"},
    }
    for provider, fields in env_map.items():
        target = config.setdefault(provider, {})
        for field, variable in fields.items():
            value = os.getenv(variable)
            if value not in (None, ""):
                target[field] = value
    return config


CONFIG = load_config()


def _merge_auth(provider, auth):
    """请求未提供的字段用 config.json 里的默认值兜底。"""
    merged = dict(CONFIG.get(provider, {}))
    for k, v in (auth or {}).items():
        if v not in (None, ""):
            merged[k] = v
    return merged


app = Flask(__name__, template_folder="templates", static_folder="static")


@app.before_request
def consume_navigation():
    """导航为本地日志元数据，在客户端收到参数前移除，绝不发给上游。"""
    if request.method != "POST" or not request.view_args or "action" not in request.view_args:
        return
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return
    navigation = data.pop("_navigation", None)
    provider = request.path.split("/")[2]
    expected = PROVIDER_NAVIGATION.get(provider)
    if (expected and isinstance(navigation, dict)
            and navigation.get("source") == expected[0]
            and isinstance(navigation.get("section"), str)
            and 0 < len(navigation["section"]) <= 120):
        g.navigation = {"source": expected[0], "section": navigation["section"]}


@app.after_request
def attach_navigation(response):
    """将导航写入本次 client 已生成的同一份日志，保留既有请求响应。"""
    navigation = getattr(g, "navigation", None)
    if not navigation or not response.is_json:
        return response
    record = response.get_json()
    if not isinstance(record, dict) or not isinstance(record.get("response"), dict):
        return response
    record["navigation"] = navigation
    path = record["response"].get("_log_file")
    if path:
        try:
            root = os.path.realpath(LOG_DIR)
            target = os.path.realpath(path)
            if os.path.commonpath([root, target]) != root:
                raise ValueError("log path outside log directory")
            with open(target, "r", encoding="utf-8") as stream:
                saved = json.load(stream)
            saved["navigation"] = navigation
            with open(target, "w", encoding="utf-8") as stream:
                json.dump(saved, stream, ensure_ascii=False, indent=2)
        except (OSError, ValueError, TypeError) as exc:
            record["response"]["_navigation_log_error"] = str(exc)
    response.set_data(app.json.dumps(record))
    return response


@app.before_request
def dispatch_verified_catalog():
    parts = request.path.strip('/').split('/')
    if request.method != 'POST' or len(parts) != 3 or parts[0] != 'api':
        return
    provider, action = parts[1:]
    if not verified_api.get_action(provider, action):
        return
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'ok': False, 'error': '请求必须是 JSON 对象'}), 400
    auth = _merge_auth('qianfan' if provider.startswith('qianfan') else provider, data.pop('_auth', {}))
    try:
        return jsonify(verified_api.call(provider, action, data, auth))
    except (ValueError, TypeError) as exc:
        return jsonify({'ok': False, 'error': '参数错误: ' + str(exc)}), 400


@app.route('/api/catalog')
def api_catalog():
    # 保留官网目录的创建/查询顺序，避免 jsonify 默认字典排序改变页面入口顺序。
    return app.response_class(json.dumps(verified_api.load_catalog(), ensure_ascii=False), mimetype='application/json')

# action -> client 方法名
QIANFAN_ACTIONS = {
    "create_task": "create_task",
    "create_fire_task": "create_fire_task",
    "create_fire2_task": "create_fire2_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "list_fire2_tasks": "list_fire2_tasks",
    "delete_task": "delete_task",
    # Fire / Fire2 共用素材管控接口
    "create_asset_group": "create_asset_group",
    "get_asset_group": "get_asset_group",
    "list_asset_groups": "list_asset_groups",
    "update_asset_group": "update_asset_group",
    "delete_asset_group": "delete_asset_group",
    "create_asset": "create_asset",
    "get_asset": "get_asset",
    "list_assets": "list_assets",
    "update_asset": "update_asset",
    "delete_asset": "delete_asset",
    # 真人认证（LivenessFace）
    "create_visual_validate_session": "create_visual_validate_session",
    "get_visual_validate_result": "get_visual_validate_result",
}
SEEDANCE_ACTIONS = {
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "delete_task": "delete_task",
}
# 千帆 Fire 新链路 V2（/v2/mm/fire/*）—— 视频 4 + 素材 10 + 真人 2
QIANFANV3_ACTIONS = {
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "delete_task": "delete_task",
    "create_asset_group": "create_asset_group",
    "get_asset_group": "get_asset_group",
    "list_asset_groups": "list_asset_groups",
    "update_asset_group": "update_asset_group",
    "delete_asset_group": "delete_asset_group",
    "create_asset": "create_asset",
    "get_asset": "get_asset",
    "list_assets": "list_assets",
    "update_asset": "update_asset",
    "delete_asset": "delete_asset",
    "create_visual_validate_session": "create_visual_validate_session",
    "get_visual_validate_result": "get_visual_validate_result",
}
# 千帆 K4.0 V2（Qianfan-Video-K-V3）：视频 3 + 任务查询 2 + 主体 5 + 音色 5
QIANFAN_K40_ACTIONS = {
    "create_text_to_video": "create_text_to_video",
    "create_image_to_video": "create_image_to_video",
    "create_omni_video": "create_omni_video",
    "query_tasks": "query_tasks",
    "list_tasks": "list_tasks",
    "create_element": "create_element",
    "get_element": "get_element",
    "list_elements": "list_elements",
    "list_preset_elements": "list_preset_elements",
    "delete_element": "delete_element",
    "create_voice": "create_voice",
    "get_voice": "get_voice",
    "list_voices": "list_voices",
    "list_preset_voices": "list_preset_voices",
    "delete_voice": "delete_voice",
}
# 千帆 K 系列
QIANFAN_K_ACTIONS = {
    "create_text2video": "create_text2video",
    "create_img2video": "create_img2video",
    "create_omni": "create_omni",
    "create_motion_control": "create_motion_control",
    "create_face_identify": "create_face_identify",
    "create_lipsync": "create_lipsync",
    "create_element": "create_element",
    "list_elements": "list_elements",
    "create_voice": "create_voice",
    "query_voice_task": "query_voice_task",
    "list_voice_tasks": "list_voice_tasks",
    "query_preset_voice_task": "query_preset_voice_task",
    "delete_voice_task": "delete_voice_task",
    "create_k30_text2video": "create_k30_text2video",
    "create_k30_img2video": "create_k30_img2video",
    "query_task": "query_task",
}
# 千帆 V 系列
QIANFAN_V_ACTIONS = {
    "create_text2video": "create_text2video",
    "create_img2video": "create_img2video",
    "create_start_end2video": "create_start_end2video",
    # 【viduq4 新增】参考生视频
    "create_reference2video": "create_reference2video",
    "query_task": "query_task",
}
# 千帆 V4 V1/V2 两套协议。V1 还包括官网列出的提示词优化和视频再生成。
QIANFAN_V4_OLD_ACTIONS = {
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "delete_task": "delete_task",
    "create_prompt_optimize": "create_prompt_optimize",
    "create_regeneration": "create_regeneration",
}
QIANFAN_V4_NEW_ACTIONS = {
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "delete_task": "delete_task",
}
# 可灵 Kling 原厂（独立）
KLING_ACTIONS = {
    # 可灵 4.0 模型（按模型维度归类；参数按官网 4.0 文档，扁平字段由 client 组装 settings/options）
    "v40_text2video": "v40_text2video",
    "v40_image2video": "v40_image2video",
    "v40_omni_video": "v40_omni_video",
    "v40_query_tasks": "query_tasks",
    "v40_list_tasks": "list_tasks",
    "v40_create_element": "create_element",
    "v40_get_element": "get_element",
    "v40_list_elements": "list_elements",
    "v40_list_preset_elements": "list_preset_elements",
    "v40_delete_element": "delete_element",
    "v40_create_voice": "create_voice",
    "v40_get_voice": "get_voice",
    "v40_list_voices": "list_voices",
    "v40_list_preset_voices": "list_preset_voices",
    "v40_delete_voice": "delete_voice",
    "create_text2video": "create_text2video",
    "create_image2video": "create_image2video",
    "create_motion_control": "create_motion_control",
    "query_tasks": "query_tasks",
    "list_tasks": "list_tasks",
    "create_avatar": "create_avatar",
    "get_avatar": "get_avatar",
    "list_avatar": "list_avatar",
    "create_audio": "create_audio",
    "get_audio": "get_audio",
    "list_audio": "list_audio",
    "create_element": "create_element",
    "get_element": "get_element",
    "list_elements": "list_elements",
    "list_preset_elements": "list_preset_elements",
    "delete_element": "delete_element",
    "create_voice": "create_voice",
    "get_voice": "get_voice",
    "list_voices": "list_voices",
    "list_preset_voices": "list_preset_voices",
    "delete_voice": "delete_voice",
}
# Vidu 原厂（独立）
VIDU_ACTIONS = {
    "create_q4_img2video": "create_q4_img2video",
    "create_q4_reference2video": "create_q4_reference2video",
    "create_text2video": "create_text2video",
    "create_img2video": "create_img2video",
    "create_start_end2video": "create_start_end2video",
    "query_task": "query_task",
}
# MiniMax H3 原厂 V2
MINIMAX_ACTIONS = {
    "create_task": "create_task",
    "query_task": "query_task",
    "list_tasks": "list_tasks",
    "delete_task": "delete_task",
    "create_h3_context_ir": "create_h3_context_ir",
    "create_regeneration": "create_regeneration",
}
# 百度蒸汽机（妙想 Miaoxiang）原厂接口
MIAOXIANG_ACTIONS = {
    "create_video_task": "create_video_task",
    "query_video_task": "query_video_task",
    "create_text_to_image": "create_text_to_image",
    "create_image_to_image": "create_image_to_image",
}
# 达信数科供应商（独立）
DAXIN_ACTIONS = {
    "create_video_task": "create_video_task",
    "query_video_task": "query_video_task",
    "create_asset_group": "create_asset_group",
    "list_asset_groups": "list_asset_groups",
    "get_asset_group": "get_asset_group",
    "create_asset": "create_asset",
    "list_assets": "list_assets",
    "get_asset": "get_asset",
    "create_visual_validate_session": "create_visual_validate_session",
    "get_visual_validate_result": "get_visual_validate_result",
}
TRANSFER_ACTIONS = {
    "create_video_task": "create_video_task",
    "query_video_task": "query_video_task",
    "delete_video_task": "delete_video_task",
    "list_models": "list_models",
    "create_asset_group": "create_asset_group",
    "list_asset_groups": "list_asset_groups",
    "get_asset_group": "get_asset_group",
    "update_asset_group": "update_asset_group",
    "delete_asset_group": "delete_asset_group",
    "create_asset": "create_asset",
    "list_assets": "list_assets",
    "get_asset": "get_asset",
    "update_asset": "update_asset",
    "delete_asset": "delete_asset",
    "get_asset_url": "get_asset_url",
    "create_visual_validate_session": "create_visual_validate_session",
    "get_visual_validate_result": "get_visual_validate_result",
}


def _clean(payload):
    """去掉 None 和空字符串，避免覆盖 client 默认值。"""
    return {k: v for k, v in payload.items()
            if v is not None and v != "" and not (isinstance(v, list) and len(v) == 0)}


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/config")
def api_config():
    """返回 config.json 中的默认凭证/配置，供前端预填鉴权字段（仅本地使用）。"""
    return jsonify(CONFIG)


@app.route("/api/qianfan/<action>", methods=["POST"])
def api_qianfan(action):
    if action not in QIANFAN_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("qianfan", data.pop("_auth", {}))
    client = qianfan_client.QianfanFireClient(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, QIANFAN_ACTIONS[action])(**_clean(data))
    except (TypeError, ValueError) as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/qianfanv3/<action>", methods=["POST"])
def api_qianfanv3(action):
    if action not in QIANFANV3_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("qianfan", data.pop("_auth", {}))
    client = qianfanv3_client.QianfanV3Client(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None, link_version="v2")
    try:
        result = getattr(client, QIANFANV3_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/qianfan_k40/<action>", methods=["POST"])
def api_qianfan_k40(action):
    if action not in QIANFAN_K40_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("qianfan", data.pop("_auth", {}))
    client = qianfan_k40_client.QianfanK40Client(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, QIANFAN_K40_ACTIONS[action])(**_clean(data))
    except (TypeError, ValueError) as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/qianfan_k/<action>", methods=["POST"])
def api_qianfan_k(action):
    if action not in QIANFAN_K_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("qianfan", data.pop("_auth", {}))
    client = qianfan_k_client.QianfanKClient(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, QIANFAN_K_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/qianfan_v/<action>", methods=["POST"])
def api_qianfan_v(action):
    if action not in QIANFAN_V_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("qianfan", data.pop("_auth", {}))
    client = qianfan_v_client.QianfanVClient(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, QIANFAN_V_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


def _api_qianfan_v4(action, actions, protocol):
    if action not in actions:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("qianfan", data.pop("_auth", {}))
    client = qianfanv4max_client.QianfanV4MaxClient(
        api_key=auth.get("api_key"),
        base_url=auth.get("base_url") or None,
        protocol=protocol,
    )
    try:
        result = getattr(client, actions[action])(**_clean(data))
    except (TypeError, ValueError) as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/qianfan_v4_old/<action>", methods=["POST"])
def api_qianfan_v4_old(action):
    return _api_qianfan_v4(action, QIANFAN_V4_OLD_ACTIONS, "v1")


@app.route("/api/qianfan_v4_new/<action>", methods=["POST"])
def api_qianfan_v4_new(action):
    return _api_qianfan_v4(action, QIANFAN_V4_NEW_ACTIONS, "v2")


@app.route("/api/kling/<action>", methods=["POST"])
def api_kling(action):
    if action not in KLING_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("kling", data.pop("_auth", {}))
    client = kling_client.KlingClient(api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, KLING_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/vidu/<action>", methods=["POST"])
def api_vidu(action):
    if action not in VIDU_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("vidu", data.pop("_auth", {}))
    client = vidu_client.ViduClient(api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, VIDU_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/minimax/<action>", methods=["POST"])
def api_minimax(action):
    if action not in MINIMAX_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("minimax", data.pop("_auth", {}))
    client = minimax_client.MiniMaxClient(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, MINIMAX_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/miaoxiang/<action>", methods=["POST"])
def api_miaoxiang(action):
    if action not in MIAOXIANG_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("miaoxiang", data.pop("_auth", {}))
    client = miaoxiang_client.MiaoxiangClient(
        ak=auth.get("ak"), sk=auth.get("sk"),
        base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, MIAOXIANG_ACTIONS[action])(**_clean(data))
    except (TypeError, ValueError) as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/daxin/<action>", methods=["POST"])
def api_daxin(action):
    if action not in DAXIN_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("daxin", data.pop("_auth", {}))
    client = daxin_client.DaxinClient(api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, DAXIN_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/seedance/<action>", methods=["POST"])
def api_seedance(action):
    if action not in SEEDANCE_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("seedance", data.pop("_auth", {}))
    client = seedance_client.SeedanceClient(
        api_key=auth.get("api_key"), base_url=auth.get("base_url") or None)
    try:
        result = getattr(client, SEEDANCE_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/transfer/<action>", methods=["POST"])
def api_transfer(action):
    if action not in TRANSFER_ACTIONS:
        return jsonify({"ok": False, "error": "unknown action: " + action}), 400
    data = request.get_json(force=True) or {}
    auth = _merge_auth("transfer", data.pop("_auth", {}))
    client = transfer_client.TransferClient(
        token=auth.get("token"), ak=auth.get("ak"), sk=auth.get("sk"),
        video_base=auth.get("video_base") or None,
        sign_host=auth.get("sign_host") or None)
    try:
        result = getattr(client, TRANSFER_ACTIONS[action])(**_clean(data))
    except TypeError as exc:
        return jsonify({"ok": False, "error": "参数错误: " + str(exc)}), 400
    return jsonify(result)


@app.route("/api/logs")
def api_logs():
    """先按两个独立导航维度筛选，再取最新300条，兼容历史日志。"""
    source = request.args.get("source", "")
    section = request.args.get("section", "")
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
    matched = []
    for _mtime, rel in items:
        if source or section:
            navigation = read_navigation(os.path.join(LOG_DIR, rel))
            if source and source != navigation["source"]:
                continue
            if section and section != navigation["section"]:
                continue
        matched.append(rel)
        if len(matched) == 300:
            break
    return jsonify({"files": matched})


@app.route("/api/logs/<path:name>")
def api_log_detail(name):
    # 防目录穿越：解析后必须仍位于 LOG_DIR 内
    target = os.path.normpath(os.path.join(LOG_DIR, name))
    if os.path.commonpath([target, LOG_DIR]) != os.path.abspath(LOG_DIR):
        return jsonify({"error": "invalid path"}), 400
    if not os.path.isfile(target):
        return jsonify({"error": "not found"}), 404
    with open(target, "r", encoding="utf-8") as f:
        return jsonify(json.load(f))


if __name__ == "__main__":
    os.makedirs(LOG_DIR, exist_ok=True)
    app.run(host="127.0.0.1", port=5000, debug=True)
