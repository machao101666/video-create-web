#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MiniMax H3 SLO 压测 - 测试矩阵定义。"""
import json
import os

MAAS = "/Users/machao/Desktop/maas"
_DEFAULT_RUN = os.path.join(MAAS, "2-排查与日志/运行日志/2026-11-04/minimax_h3_slo")
# 换一轮测试就换一个 RUN_DIR，避免不同并发口径的样本混在同一份数据里；
# 素材目录始终指向首轮上传的那份 manifest，file_id 可以复用，不必重新上传。
RUN_DIR = os.environ.get("H3SLO_RUN_DIR") or _DEFAULT_RUN
ASSET_DIR = os.environ.get("H3SLO_ASSET_DIR") or os.path.join(_DEFAULT_RUN, "assets")
BASE_URL = "https://api.minimaxi.com"
MODEL = "MiniMax-H3"

# 全矩阵统一使用同一条提示词，排除提示词长度对上下文处理耗时的影响
PROMPT = "固定机位，画面中的主体缓慢转身看向镜头，光线柔和，背景轻微虚化。"

RESOLUTIONS = ["768P", "2K"]
DURATIONS = [5, 10, 15]

# 场景定义：(key, 中文名, 参考图数, 参考视频数, 参考音频数, 首帧, 尾帧)
SCENARIOS = [
    ("t2v",           "文生",          0, 0, 0, False, False),
    ("i2v_first",     "图生-首帧",     0, 0, 0, True,  False),
    ("i2v_firstlast", "图生-首尾帧",   0, 0, 0, True,  True),
    ("r2v_img3",      "参考生-图x3",   3, 0, 0, False, False),
    ("r2v_vid1",      "参考生-视频x1", 0, 1, 0, False, False),
    ("r2v_aud1",      "参考生-音频x1", 0, 0, 1, False, False),
    ("r2v_mixed",     "参考生-混合",   3, 1, 1, False, False),
]

# 参考数量梯度（固定 768P + 10s，只动数量这一个变量）
GRADIENT = [
    ("r2v_img1", "参考生-图x1",   1, 0, 0),
    ("r2v_img5", "参考生-图x5",   5, 0, 0),
    ("r2v_img9", "参考生-图x9",   9, 0, 0),
    ("r2v_vid2", "参考生-视频x2", 0, 2, 0),
    ("r2v_vid3", "参考生-视频x3", 0, 3, 0),
    ("r2v_aud2", "参考生-音频x2", 0, 0, 2),
    ("r2v_aud3", "参考生-音频x3", 0, 0, 3),
]

REPEATS = 20

# ---- slim 方案：5 场景 x 3 时长 x 5 次，全部 768P，单并发 ----
SLIM_SCENARIOS = [
    ("t2v",           "文生",       0, 0, 0, False, False),
    ("i2v_first",     "图生-首帧",   0, 0, 0, True,  False),
    ("r2v_img1",      "参考图x1",    1, 0, 0, False, False),
    ("r2v_aud1",      "参考音频x1",  0, 0, 1, False, False),
    ("r2v_img5",      "参考图x5",    5, 0, 0, False, False),
    ("i2v_firstlast", "图生-首尾帧", 0, 0, 0, True,  True),
    ("r2v_vid1",      "参考视频5s",  0, 1, 0, False, False),
]
SLIM_RESOLUTIONS = ["768P"]
SLIM_DURATIONS = [5, 10, 15]
SLIM_REPEATS = 5


def load_manifest():
    with open(os.path.join(ASSET_DIR, "manifest.json"), encoding="utf-8") as fh:
        return json.load(fh)


def build_content(mf, n_img, n_vid, n_aud, first_frame, last_frame):
    """按场景拼 content 数组。

    官方规则：每个请求必须含一个非空 text；图生与参考生互斥
    （出现 reference_* 后不能再出现 first_frame / last_frame）。
    """
    content = [{"type": "text", "text": PROMPT}]
    if first_frame:
        content.append({"type": "image_url", "role": "first_frame",
                        "image_url": {"url": mf["images"][0]["ref"]}})
    if last_frame:
        content.append({"type": "image_url", "role": "last_frame",
                        "image_url": {"url": mf["images"][1]["ref"]}})
    for i in range(n_img):
        content.append({"type": "image_url", "role": "reference_image",
                        "image_url": {"url": mf["images"][i]["ref"]}})
    for i in range(n_vid):
        content.append({"type": "video_url", "role": "reference_video",
                        "video_url": {"url": mf["videos"][i]["ref"]}})
    for i in range(n_aud):
        content.append({"type": "audio_url", "role": "reference_audio",
                        "audio_url": {"url": mf["audios"][i]["ref"]}})
    return content


def pick_ratio(n_img, n_vid, n_aud, first_frame, last_frame):
    """文生必须给具体比例且不能是 adaptive；图生强制 adaptive（由输入图决定）；
    参考生显式给 16:9 以固定变量。"""
    if first_frame or last_frame:
        return None
    return "16:9"


def build_cells(plan="full"):
    """返回全部测试单元。每个单元 = 场景 x 分辨率 x 时长。"""
    if plan == "slim":
        cells = []
        for key, name, ni, nv, na, ff, lf in SLIM_SCENARIOS:
            for res in SLIM_RESOLUTIONS:
                for dur in SLIM_DURATIONS:
                    cells.append({
                        "block": "slim", "scenario": key, "scenario_cn": name,
                        "resolution": res, "duration": dur,
                        "n_img": ni, "n_vid": nv, "n_aud": na,
                        "first_frame": ff, "last_frame": lf,
                        "cell_id": "%s__%s__%ds" % (key, res, dur),
                    })
        return cells
    cells = []
    for key, name, ni, nv, na, ff, lf in SCENARIOS:
        for res in RESOLUTIONS:
            for dur in DURATIONS:
                cells.append({
                    "block": "A-主矩阵", "scenario": key, "scenario_cn": name,
                    "resolution": res, "duration": dur,
                    "n_img": ni, "n_vid": nv, "n_aud": na,
                    "first_frame": ff, "last_frame": lf,
                    "cell_id": "%s__%s__%ds" % (key, res, dur),
                })
    for key, name, ni, nv, na in GRADIENT:
        cells.append({
            "block": "B-数量梯度", "scenario": key, "scenario_cn": name,
            "resolution": "768P", "duration": 10,
            "n_img": ni, "n_vid": nv, "n_aud": na,
            "first_frame": False, "last_frame": False,
            "cell_id": "%s__768P__10s" % key,
        })
    return cells


def build_task_list(repeats=REPEATS, seed=20261104, plan="full", order="roundrobin"):
    """按轮次 round-robin 展开：先跑所有单元的第 1 次，再第 2 次……

    这样任何时刻中止，每个单元的样本数都相同，且时段噪声均匀摊到所有单元上，
    不会出现"768P 全在上午测、2K 全在深夜测"这种分辨率与时段互相混淆的情况。
    """
    import random
    cells = build_cells(plan)
    tasks = []
    if order == "sequential":
        # 严格按场景定义顺序、时长升序，一个单元跑满 repeats 次再进下一个单元
        for cell in cells:
            for rep in range(1, repeats + 1):
                t = dict(cell)
                t["rep"] = rep
                t["task_key"] = "%s__r%02d" % (cell["cell_id"], rep)
                tasks.append(t)
        return tasks
    for rep in range(1, repeats + 1):
        order = list(cells)
        random.Random(seed + rep).shuffle(order)
        for cell in order:
            t = dict(cell)
            t["rep"] = rep
            t["task_key"] = "%s__r%02d" % (cell["cell_id"], rep)
            tasks.append(t)
    return tasks


if __name__ == "__main__":
    cells = build_cells()
    print("单元数 %d，每单元 %d 次，总任务 %d" % (len(cells), REPEATS, len(cells) * REPEATS))
    for c in cells:
        print("  %-28s %-6s %2ds  img=%d vid=%d aud=%d" % (
            c["cell_id"], c["resolution"], c["duration"], c["n_img"], c["n_vid"], c["n_aud"]))
