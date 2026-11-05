#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""重建参考图素材集。

原先用的客户素材里含真人，作为 reference_image 提交会被内容安全拦截
（错误码 1026 content blocked by moderation），无法支撑每单元 20 次的稳定跑批。
改用一张合成的九宫格静物图切成 9 块：无人物、无文字，9 张图像素量完全一致，
这样"参考图数量"这个变量是干净的，耗时差异只来自数量本身。
"""
import json
import os

import requests
from PIL import Image

MAAS = "/Users/machao/Desktop/maas"
RUN_DIR = os.path.join(MAAS, "2-排查与日志/运行日志/2026-11-04/minimax_h3_slo")
ASSET_DIR = os.path.join(RUN_DIR, "assets")
SRC = "/Users/machao/.codex/generated_images/01a17cd6-c22c-7b83-b1fc-418abcc03664/ig_proxy_mw1nsh31oz09pv.png"
BASE = "https://api.minimaxi.com"
TARGET = (1280, 720)


def key():
    with open(os.path.join(MAAS, "config.json"), encoding="utf-8") as fh:
        return json.load(fh)["minimax"]["api_key"]


def upload(k, path, mime):
    with open(path, "rb") as fh:
        r = requests.post(BASE + "/v1/files/upload",
                          headers={"Authorization": "Bearer " + k},
                          data={"purpose": "video_generation_input"},
                          files={"file": (os.path.basename(path), fh, mime)}, timeout=180)
    meta = (r.json().get("file") or {})
    if not meta.get("file_id"):
        raise RuntimeError("upload failed %s: %s" % (path, r.text[:300]))
    return meta["file_id"]


def main():
    k = key()
    base = Image.open(SRC).convert("RGB")
    W, H = base.size
    tw, th = W // 3, H // 3
    tiles = []
    for row in range(3):
        for col in range(3):
            tile = base.crop((col * tw, row * th, (col + 1) * tw, (row + 1) * th))
            w, h = tile.size
            band = int(w / (TARGET[0] / TARGET[1]))
            top = max(0, (h - band) // 2)
            tile = tile.crop((0, top, w, min(h, top + band))).resize(TARGET, Image.LANCZOS)
            tiles.append(tile)

    manifest_path = os.path.join(ASSET_DIR, "manifest.json")
    mf = json.load(open(manifest_path, encoding="utf-8"))
    mf["images_v1_customer_blocked"] = mf.get("images", [])
    mf["images"] = []
    for idx, tile in enumerate(tiles, start=1):
        dst = os.path.join(ASSET_DIR, "ref_img%02d.jpg" % idx)
        tile.save(dst, "JPEG", quality=90, optimize=True)
        fid = upload(k, dst, "image/jpeg")
        mf["images"].append({
            "slot": idx, "source": "synthetic 3x3 tile %d" % idx, "local": dst,
            "bytes": os.path.getsize(dst), "width": TARGET[0], "height": TARGET[1],
            "file_id": str(fid), "ref": "mm_file://%s" % fid,
        })
        print("ref_img%02d  %6.1fKB  -> file_id %s" % (idx, os.path.getsize(dst) / 1024, fid))

    with open(manifest_path, "w", encoding="utf-8") as fh:
        json.dump(mf, fh, ensure_ascii=False, indent=2)
    print("manifest updated: images=%d audios=%d videos=%d"
          % (len(mf["images"]), len(mf["audios"]), len(mf["videos"])))


if __name__ == "__main__":
    main()
