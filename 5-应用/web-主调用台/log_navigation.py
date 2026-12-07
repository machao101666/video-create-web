"""调用台导航元数据及旧日志分类；不改变上游请求字段。"""
import json
from urllib.parse import urlsplit


PROVIDER_NAVIGATION = {
    "qianfan": ("qianfan_old", "qianfan"),
    "qianfan_k": ("qianfan_old", "qianfan_k"),
    "qianfan_v": ("qianfan_old", "qianfan_v"),
    "qianfanv3": ("qianfan_new", "qianfanv3"),
    "qianfan_k40": ("qianfan_new", "qianfan_k40"),
    "qianfan_v4_old": ("qianfan_old", "qianfan_v4_old"),
    "qianfan_v4_new": ("qianfan_new", "qianfan_v4_new"),
    "seedance": ("seedance", "seedance"),
    "kling": ("kling", "kling_common"),
    "vidu": ("vidu", "vidu_unknown"),
    "minimax": ("minimax", "minimax"),
    "miaoxiang": ("miaoxiang", "miaoxiang"),
    "daxin": ("supplier", "daxin"),
    "transfer": ("supplier", "transfer"),
}


def navigation_for(record):
    """优先使用调用时明确记录的导航；历史记录只按已有证据分类。"""
    saved = record.get("navigation")
    if isinstance(saved, dict) and saved.get("source") and saved.get("section"):
        return saved
    provider = record.get("provider")
    source, section = PROVIDER_NAVIGATION.get(provider, ("unknown", "unknown"))
    req = record.get("request") or {}
    body = req.get("body") or {}
    response = (record.get("response") or {}).get("body") or {}
    if not isinstance(body, dict):
        body = {}
    if not isinstance(response, dict):
        response = {}
    model = body.get("model") or response.get("model")
    if provider == "qianfanv3":
        # 同一个客户端可被独立调用台以不同路径配置使用。
        path = urlsplit(req.get("url") or "").path
        if path.startswith("/api/v3/"):
            source, section = "qianfan_new", "qianfanv3"
    if provider == "kling":
        action = record.get("action") or ""
        path = urlsplit(req.get("url") or "").path
        if action.startswith("v40_") or "kling-4" in path or model == "kling-4.0":
            section = "kling-4.0"
        elif model:
            section = model
        elif "element" in action:
            section = "kling_elements"
        elif "voice" in action:
            section = "kling_voices"
        elif "avatar" in action:
            section = "kling_avatar"
        elif "audio" in action:
            section = "kling_audio"
    elif provider == "vidu" and model:
        section = model
    return {"source": source, "section": section}


def read_navigation(path):
    try:
        with open(path, encoding="utf-8") as stream:
            return navigation_for(json.load(stream))
    except (OSError, ValueError, TypeError, AttributeError):
        return {"source": "unknown", "section": "unknown"}
