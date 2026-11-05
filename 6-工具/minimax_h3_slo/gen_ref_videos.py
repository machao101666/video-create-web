#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成 3 段参考视频素材（H3 文生视频 768P/5s），下载后上传换 file_id。

官方未提供可直接引用的公开短视频素材，参考视频约束为
MP4/MOV、H.264/H.265、单段 2-15s、总时长 <= 15s、<= 50MB。
用 H3 自己产出的 5s/768P 视频做素材，格式天然合规，
且三段各 5s、合计 15s，刚好贴合"3 段参考视频"的上限组合。
"""
import json
import os
import time

import requests

MAAS = "/Users/machao/Desktop/maas"
RUN_DIR = os.path.join(MAAS, "2-排查与日志/运行日志/2026-11-04/minimax_h3_slo")
ASSET_DIR = os.path.join(RUN_DIR, "assets")
BASE = "https://api.minimaxi.com"
MODEL = "MiniMax-H3"

PROMPTS = [
    "固定机位，白色陶瓷杯放在木桌上，热气缓慢升起，窗外是柔和的晨光。",
    "固定机位，城市街道夜景，车灯拖出光带，行人缓慢走过画面。",
    "固定机位，海浪轻轻拍打沙滩，远处帆船停在水面，天空是淡橙色。",
]


def key():
    with open(os.path.join(MAAS, "config.json"), encoding="utf-8") as fh:
        return json.load(fh)["minimax"]["api_key"]


def headers(k):
    return {"Authorization": "Bearer " + k, "Content-Type": "application/json"}


def create(k, prompt):
    body = {
        "model": MODEL,
        "content": [{"type": "text", "text": prompt}],
        "resolution": "768P",
        "duration": 5,
        "ratio": "16:9",
    }
    r = requests.post(BASE + "/v2/video_generation", headers=headers(k),
                      data=json.dumps(body, ensure_ascii=False).encode("utf-8"), timeout=120)
    return r.status_code, r.json()


def query(k, task_id):
    r = requests.get(BASE + "/v2/query/video_generation/" + task_id,
                     headers=headers(k), timeout=60)
    body = r.json()
    # 实测：查询响应把任务字段包在 task 对象里，与缓存的 OpenAPI 文档描述的扁平结构不一致
    if isinstance(body, dict) and isinstance(body.get("task"), dict):
        body = body["task"]
    return r.status_code, body


def upload(k, path):
    with open(path, "rb") as fh:
        r = requests.post(BASE + "/v1/files/upload",
                          headers={"Authorization": "Bearer " + k},
                          data={"purpose": "video_generation_input"},
                          files={"file": (os.path.basename(path), fh, "video/mp4")},
                          timeout=300)
    body = r.json()
    meta = body.get("file") or {}
    if not meta.get("file_id"):
        raise RuntimeError("upload failed: %s" % json.dumps(body, ensure_ascii=False))
    return meta["file_id"]


def main():
    k = key()
    os.makedirs(ASSET_DIR, exist_ok=True)
    tasks = []
    for i, prompt in enumerate(PROMPTS, start=1):
        t0 = time.time()
        status, body = create(k, prompt)
        tid = (body or {}).get("task_id")
        print("create %d -> HTTP %s task_id=%s (%.2fs)" % (i, status, tid, time.time() - t0))
        if not tid:
            print("   body:", json.dumps(body, ensure_ascii=False)[:300])
            continue
        tasks.append({"slot": i, "task_id": tid, "prompt": prompt, "t_create": t0})

    done, deadline = {}, time.time() + 1800
    while len(done) < len(tasks) and time.time() < deadline:
        time.sleep(5)
        for t in tasks:
            if t["task_id"] in done:
                continue
            _, body = query(k, t["task_id"])
            st = body.get("status")
            if st == "succeeded":
                done[t["task_id"]] = body
                print("  %s succeeded in %.1fs" % (t["task_id"], time.time() - t["t_create"]))
            elif st in ("failed", "cancelled"):
                done[t["task_id"]] = body
                print("  %s %s: %s" % (t["task_id"], st, json.dumps(body.get("error"), ensure_ascii=False)))

    manifest_path = os.path.join(ASSET_DIR, "manifest.json")
    manifest = json.load(open(manifest_path, encoding="utf-8"))
    manifest["videos"] = []
    for t in tasks:
        body = done.get(t["task_id"]) or {}
        url = ((body.get("content") or {}).get("url"))
        if not url:
            print("  slot %d no url, skip" % t["slot"])
            continue
        dst = os.path.join(ASSET_DIR, "video%02d.mp4" % t["slot"])
        data = requests.get(url, timeout=300).content
        with open(dst, "wb") as fh:
            fh.write(data)
        file_id = upload(k, dst)
        manifest["videos"].append({
            "slot": t["slot"], "local": dst, "bytes": len(data),
            "duration_s": body.get("duration"), "resolution": body.get("resolution"),
            "source_task_id": t["task_id"], "file_id": str(file_id),
            "ref": "mm_file://%s" % file_id,
        })
        print("video %d  %.2fMB  %ss  -> file_id %s" % (
            t["slot"], len(data) / 1048576, body.get("duration"), file_id))

    with open(manifest_path, "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=2)
    print("manifest updated ->", manifest_path)


if __name__ == "__main__":
    main()
