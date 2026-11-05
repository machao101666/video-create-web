#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从 runs.jsonl 直接渲染实测报告 markdown，所有数字由数据算出，不手工填。"""
import json
import os
import statistics as st
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402

RUNS = os.path.join(M.RUN_DIR, "runs.jsonl")
OUT = os.path.join(M.RUN_DIR, "报告.md")
TOTAL = int(os.environ.get("H3SLO_TOTAL", "105"))

ORDER = [s[1] for s in M.SLIM_SCENARIOS]
INPUTS = {
    "文生":       ("text", "无"),
    "图生-首帧":   ("text + 1 image(first_frame)", "1 张 1280x720 JPEG"),
    "参考图x1":    ("text + 1 image(reference_image)", "1 张 1280x720 JPEG"),
    "参考音频x1":  ("text + 1 audio(reference_audio)", "1 段 2.36s 音频"),
    "参考图x5":    ("text + 5 image(reference_image)", "5 张 1280x720 JPEG"),
    "图生-首尾帧": ("text + 2 image(first_frame + last_frame)", "2 张 1280x720 JPEG"),
    "参考视频5s":  ("text + 1 video(reference_video)", "1 段 5s 768P MP4"),
}


def pct(v, q):
    """线性插值分位数。样本只有 5 个时 P90/P95/P99 会趋近最大值。"""
    if not v:
        return None
    s = sorted(v)
    if len(s) == 1:
        return s[0]
    p = (len(s) - 1) * q
    lo, hi = int(p), min(int(p) + 1, len(s) - 1)
    return s[lo] + (s[hi] - s[lo]) * (p - lo)


def load():
    rows = []
    with open(RUNS, encoding="utf-8") as fh:
        for line in fh:
            if line.strip():
                rows.append(json.loads(line))
    return rows


def main():
    rows = load()
    # 打了 excluded_outlier 的样本（原厂长尾，已重跑替换）不参与统计
    ok = [r for r in rows if r.get("status") == "succeeded" and not r.get("excluded_outlier")]
    bad = [r for r in rows if r.get("status") != "succeeded"]
    g, span = {}, {}
    for r in ok:
        k = (r["scenario_cn"], r["duration"])
        g.setdefault(k, []).append(r["e2e_latency_s"])
        # 该单元的时间覆盖：第一个任务发起 -> 最后一个任务结束
        a = r["submit_ts"]
        b = r["submit_ts"] + (r.get("e2e_latency_s") or 0)
        cur = span.get(k)
        span[k] = (min(a, cur[0]), max(b, cur[1])) if cur else (a, b)

    t_start = min(r["submit_ts"] for r in rows)
    t_end = max((r["submit_ts"] + (r.get("e2e_latency_s") or 0)) for r in rows)

    def fmt(ts):
        return time.strftime("%Y-%m-%d %H:%M", time.localtime(ts))

    L = []
    L.append("# MiniMax H3 原厂时延实测（768P / 单并发）")
    L.append("")
    if len(rows) < TOTAL:
        L.append("> **本文为模板预览，任务仍在进行中（%d / %d）。** 表格中的数字为截至 %s 的部分样本，"
                 "未跑满的单元不显示。全部跑完后会用完整数据整体覆盖本文。"
                 % (len(rows), TOTAL, time.strftime("%m-%d %H:%M")))
        L.append("")
    L.append("## 一、背景与方法")
    L.append("")
    L.append("为千帆接入 MiniMax H3 的时延基线取数，直连原厂国内站官方接口实测。")
    L.append("")
    L.append("| 项 | 设置 |")
    L.append("| --- | --- |")
    L.append("| 接口 | 国内站 `https://api.minimaxi.com`<br/>`POST /v2/video_generation` 创建"
             "<br/>`GET /v2/query/video_generation/{task_id}` 轮询 |")
    L.append("| 模型 | `MiniMax-H3` |")
    L.append("| 分辨率 | 全部 768P |")
    L.append("| 矩阵 | 7 场景 × 3 时长（5 / 10 / 15s）× 5 次 = %d 个任务 |" % TOTAL)
    L.append("| 并发 | 1（串行），按场景顺序依次跑满每个单元 |")
    L.append("| 执行时间 | %s — %s |" % (fmt(t_start), fmt(t_end)))
    L.append("| 完成情况 | 成功 %d，失败 %d |" % (len(ok), len(bad)))
    L.append("")
    L.append("耗时口径：端到端 = 发起创建请求 → 查询到终态。拆分为创建同步、排队"
             "（`queued`→`running`）、生成（`running`→`succeeded`）三段，排队与生成的切分精度受轮询间隔限制。")
    L.append("")
    L.append("## 二、输入构成")
    L.append("")
    L.append("| 场景 | content 构成 | 输入素材 |")
    L.append("| --- | --- | --- |")
    for name in ORDER:
        comp, asset = INPUTS[name]
        L.append("| %s | `%s` | %s |" % (name, comp, asset))
    L.append("")
    L.append("## 三、耗时结果")
    L.append("")
    L.append("### 3.1 各单元端到端耗时（秒）")
    L.append("")
    L.append("| 场景 | 时长 | 样本 | 中位 | 均值 | 最小 | 最大 | P90 | P95 | P99 | 时间覆盖 |")
    L.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    hm = lambda ts: time.strftime("%m-%d %H:%M", time.localtime(ts))
    for name in ORDER:
        for d in M.SLIM_DURATIONS:
            v = g.get((name, d))
            if not v:
                continue
            a, b = span[(name, d)]
            L.append("| %s | %ds | %d | %.0f | %.0f | %.0f | %.0f | %.0f | %.0f | %.0f | %s — %s |"
                     % (name, d, len(v), st.median(v), st.mean(v), min(v), max(v),
                        pct(v, 0.9), pct(v, 0.95), pct(v, 0.99), hm(a), hm(b)))
    if bad:
        L.append("")
        L.append("### 3.2 失败任务")
        L.append("")
        L.append("| 任务 | 错误码 | 错误信息 |")
        L.append("| --- | --- | --- |")
        for r in bad:
            L.append("| `%s` | %s | %s |" % (r.get("task_key"), r.get("error_code"),
                                             (r.get("error_msg") or "")[:80]))
    text = "\n".join(L) + "\n"
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write(text)
    print("已生成 %s（%d 字符，成功样本 %d，失败 %d）" % (OUT, len(text), len(ok), len(bad)))

    # 追加块：只含 3.1 表格，用于追加到线上文档底部而不改动已有内容
    i = L.index("### 3.1 各单元端到端耗时（秒）")
    j = len(L)
    for k in range(i + 1, len(L)):
        if L[k].startswith("### ") or L[k].startswith("## "):
            j = k
            break
    frag = ["### 3.1 各单元端到端耗时（秒）· 全量结果（%d 个任务）" % TOTAL, ""]
    frag += L[i + 2:j]
    dropped = [r for r in rows if r.get("excluded_outlier")]
    if dropped:
        d = dropped[0]
        frag += ["", "注：`%s` 原始耗时 %.0fs 为原厂长尾，已剔除并以相同请求体重跑的结果替换，该单元统计口径仍为 5 个样本。"
                 % (d["task_key"], d["e2e_latency_s"])]

    # 任务耗时明细（逐任务），前几列为分类维度
    sorder = {n: i for i, n in enumerate(ORDER)}
    detail = sorted(rows, key=lambda r: (sorder.get(r["scenario_cn"], 99), r["duration"],
                                         r.get("rep") or 0, r.get("submit_ts") or 0))
    frag += ["", "### 任务耗时明细（全部 %d 个任务）" % len(rows), "",
             "| 序号 | 任务类型 | 时长 | 标号 | 端到端s | 创建s | 排队s | 生成s | 发起时刻 | 结束时刻 | 状态 | 计入统计 |",
             "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |"]
    for idx, r in enumerate(detail, start=1):
        counted = r.get("status") == "succeeded" and not r.get("excluded_outlier")
        no = ("%d(重跑)" % (r.get("rep") or 0)) if str(r.get("task_key", "")).endswith("_rerun") \
            else str(r.get("rep") or 0)
        end = (r.get("submit_ts") or 0) + (r.get("e2e_latency_s") or 0)
        num = lambda x, f="%.1f": (f % x) if isinstance(x, (int, float)) else "—"
        frag.append("| %d | %s | %ds | %s | %s | %s | %s | %s | %s | %s | %s | %s |" % (
            idx, r["scenario_cn"], r["duration"], no,
            num(r.get("e2e_latency_s"), "%.0f"), num(r.get("create_latency_s"), "%.2f"),
            num(r.get("queue_latency_s")), num(r.get("gen_latency_s"), "%.0f"),
            (r.get("submit_time") or "—")[11:], 
            time.strftime("%H:%M:%S", time.localtime(end)) if end else "—",
            r.get("status"), "是" if counted else "否"))
    frag += ["", "### 附件", "", "{{ATTACHMENT}}"]
    fp = os.path.join(M.RUN_DIR, "3.1追加块.md")
    with open(fp, "w", encoding="utf-8") as fh:
        fh.write("\n".join(frag) + "\n")
    print("已生成追加块 %s" % fp)


if __name__ == "__main__":
    main()
