#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MiniMax H3 SLO 压测 - 素材准备。

把本地素材归一化后上传到 MiniMax 平台（purpose=video_generation_input），
换取 file_id，后续所有请求统一用 mm_file://{file_id} 引用，
使请求体保持极小、排除素材上传与 CDN 拉取对耗时测量的干扰。
"""
import io
import json
import os
import sys
import time

import requests
from PIL import Image

MAAS = "/Users/machao/Desktop/maas"
RUN_DIR = os.path.join(MAAS, "2-排查与日志/运行日志/2026-11-04/minimax_h3_slo")
ASSET_DIR = os.path.join(RUN_DIR, "assets")
SRC = os.path.join(MAAS, "4-素材/客户原始素材-manyani")
BASE = "https://api.minimaxi.com"

IMAGES = ["图1.png", "图2.jpg", "图3.webp", "图4.png", "图5.png_placeholder",
          "图6.png", "图7.png", "图8.png", "图9.png"]
IMAGES[4] = "图5.jpeg"
AUDIOS = [("音频1.mp3", "wav", 2.36), ("音频2.mp3", "mp3", 4.88), ("音频3.mp3", "mp3", 4.47)]


def api_key():
    with open(os.path.join(MAAS, "config.json"), encoding="utf-8") as fh:
        return json.load(fh)["minimax"]["api_key"]


def normalize_image(src_path, dst_path, size=(1280, 720)):
    """中心裁剪到 16:9 后缩放到 1280x720，JPEG q90。

    归一化尺寸是为了让"参考图数量"这个变量干净：所有参考图像素量一致，
    耗时差异只来自数量本身。
    """
    img = Image.open(src_path).convert("RGB")
    tw, th = size
    target_ar = tw / th
    w, h = img.size
    if w / h > target_ar:
        new_w = int(h * target_ar)
        left = (w - new_w) // 2
        img = img.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target_ar)
        top = (h - new_h) // 2
        img = img.crop((0, top, w, top + new_h))
    img = img.resize(size, Image.LANCZOS)
    img.save(dst_path, "JPEG", quality=90, optimize=True)
    return os.path.getsize(dst_path)


def upload(key, path, mime):
    url = BASE + "/v1/files/upload"
    with open(path, "rb") as fh:
        resp = requests.post(
            url,
            headers={"Authorization": "Bearer " + key},
            data={"purpose": "video_generation_input"},
            files={"file": (os.path.basename(path), fh, mime)},
            timeout=180,
        )
    body = resp.json()
    meta = body.get("file") or {}
    if not meta.get("file_id"):
        raise RuntimeError("upload failed: %s -> %s" % (path, json.dumps(body, ensure_ascii=False)))
    return meta["file_id"], meta.get("bytes")


def main():
    os.makedirs(ASSET_DIR, exist_ok=True)
    key = api_key()
    manifest = {"created_at": int(time.time()), "base_url": BASE,
                "images": [], "audios": [], "videos": []}

    for idx, name in enumerate(IMAGES, start=1):
        src = os.path.join(SRC, name)
        dst = os.path.join(ASSET_DIR, "img%02d.jpg" % idx)
        size = normalize_image(src, dst)
        file_id, uploaded = upload(key, dst, "image/jpeg")
        manifest["images"].append({
            "slot": idx, "source": name, "local": dst, "bytes": size,
            "width": 1280, "height": 720, "file_id": str(file_id),
            "ref": "mm_file://%s" % file_id, "uploaded_bytes": uploaded,
        })
        print("image %d/%d %-10s %6.1fKB -> file_id %s" % (idx, len(IMAGES), name, size / 1024, file_id))

    for idx, (name, fmt, dur) in enumerate(AUDIOS, start=1):
        src = os.path.join(SRC, name)
        ext = "wav" if fmt == "wav" else "mp3"
        dst = os.path.join(ASSET_DIR, "audio%02d.%s" % (idx, ext))
        with open(src, "rb") as rf, open(dst, "wb") as wf:
            wf.write(rf.read())
        mime = "audio/wav" if fmt == "wav" else "audio/mpeg"
        file_id, uploaded = upload(key, dst, mime)
        manifest["audios"].append({
            "slot": idx, "source": name, "local": dst,
            "bytes": os.path.getsize(dst), "format": fmt, "duration_s": dur,
            "file_id": str(file_id), "ref": "mm_file://%s" % file_id,
            "uploaded_bytes": uploaded,
        })
        print("audio %d/%d %-10s %.2fs -> file_id %s" % (idx, len(AUDIOS), name, dur, file_id))

    out = os.path.join(ASSET_DIR, "manifest.json")
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)
    print("manifest ->", out)


if __name__ == "__main__":
    sys.exit(main())
