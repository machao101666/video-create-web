#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 runs.jsonl 汇总成一个 xlsx：明细 + 单元汇总 + 维度对比。"""
import json
import os
import statistics as st
import sys

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402

MAAS = M.MAAS
RUN_DIR = M.RUN_DIR          # 跟随 H3SLO_RUN_DIR，不同轮次各自出表
RUNS = os.path.join(RUN_DIR, "runs.jsonl")
OUT = os.path.join(RUN_DIR, "MiniMax-H3-耗时实测.xlsx")

DETAIL_COLS = [
    ("序号", "idx", 6), ("区块", "block", 12), ("场景", "scenario_cn", 15),
    ("并发", "concurrency", 6),
    ("场景key", "scenario", 14), ("分辨率", "resolution", 9), ("时长s", "duration", 7),
    ("轮次", "rep", 6), ("状态", "status", 11),
    ("创建耗时s", "create_latency_s", 11), ("排队耗时s", "queue_latency_s", 11),
    ("生成耗时s", "gen_latency_s", 11), ("端到端s", "e2e_latency_s", 10),
    ("服务端耗时s", "srv_elapsed_s", 12),
    ("参考图数", "n_img", 9), ("参考视频数", "n_vid", 10), ("参考音频数", "n_aud", 10),
    ("素材总数", "n_assets", 9),
    ("发起时刻", "submit_time", 19), ("时段", "phase", 7),
    ("task_id", "task_id", 20), ("输出分辨率", "out_resolution", 11),
    ("输出时长", "out_duration", 9), ("输出比例", "out_ratio", 9),
    ("轮询次数", "polls", 9), ("创建重试", "create_retries", 9),
    ("usage", "usage", 34), ("错误码", "error_code", 10), ("错误信息", "error_msg", 34),
    ("任务目录", "task_dir", 40), ("输出URL", "output_url", 46),
]

HDR_FILL = PatternFill("solid", fgColor="DDEBF7")
BAD_FILL = PatternFill("solid", fgColor="FCE4E4")


def load():
    rows = []
    if not os.path.exists(RUNS):
        return rows
    with open(RUNS, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except ValueError:
                continue
    rows.sort(key=lambda r: r.get("submit_ts") or 0)
    return rows


def pct(values, q):
    if not values:
        return None
    vs = sorted(values)
    if len(vs) == 1:
        return round(vs[0], 1)
    pos = (len(vs) - 1) * q
    lo, hi = int(pos), min(int(pos) + 1, len(vs) - 1)
    return round(vs[lo] + (vs[hi] - vs[lo]) * (pos - lo), 1)


def style_header(ws, widths):
    for i, (title, width) in enumerate(widths, start=1):
        c = ws.cell(row=1, column=i, value=title)
        c.font = Font(bold=True)
        c.fill = HDR_FILL
        c.alignment = Alignment(horizontal="center", vertical="center")
        ws.column_dimensions[get_column_letter(i)].width = width
    ws.freeze_panes = "A2"


def sheet_detail(wb, rows):
    ws = wb.create_sheet("明细")
    style_header(ws, [(t, w) for t, _, w in DETAIL_COLS])
    for n, row in enumerate(rows, start=1):
        vals = []
        for _, key, _w in DETAIL_COLS:
            vals.append(n if key == "idx" else row.get(key))
        ws.append(vals)
        if row.get("status") != "succeeded":
            for col in range(1, len(DETAIL_COLS) + 1):
                ws.cell(row=n + 1, column=col).fill = BAD_FILL
    ws.auto_filter.ref = "A1:%s%d" % (get_column_letter(len(DETAIL_COLS)), len(rows) + 1)
    return ws


def agg_block(rows, keyfunc, label):
    groups = {}
    for r in rows:
        groups.setdefault(keyfunc(r), []).append(r)
    out = []
    for gk, items in groups.items():
        ok = [r for r in items if r.get("status") == "succeeded" and not r.get("e2e_unreliable")]
        e2e = [r["e2e_latency_s"] for r in ok if r.get("e2e_latency_s") is not None]
        gen = [r["gen_latency_s"] for r in ok if r.get("gen_latency_s") is not None]
        que = [r["queue_latency_s"] for r in ok if r.get("queue_latency_s") is not None]
        out.append({
            "key": gk, "n": len(items), "ok": len(ok),
            "rate": round(100.0 * len(ok) / len(items), 1) if items else None,
            "e2e_min": round(min(e2e), 1) if e2e else None,
            "e2e_p50": pct(e2e, 0.5), "e2e_p90": pct(e2e, 0.9), "e2e_p95": pct(e2e, 0.95),
            "e2e_max": round(max(e2e), 1) if e2e else None,
            "e2e_mean": round(st.mean(e2e), 1) if e2e else None,
            "e2e_sd": round(st.stdev(e2e), 1) if len(e2e) > 1 else None,
            "gen_p50": pct(gen, 0.5), "gen_p90": pct(gen, 0.9),
            "que_p50": pct(que, 0.5), "que_p90": pct(que, 0.9),
        })
    out.sort(key=lambda d: str(d["key"]))
    return label, out


AGG_COLS = [("分组", "key", 34), ("样本", "n", 7), ("成功", "ok", 7), ("成功率%", "rate", 9),
            ("端到端min", "e2e_min", 11), ("端到端P50", "e2e_p50", 11),
            ("端到端P90", "e2e_p90", 11), ("端到端P95", "e2e_p95", 11),
            ("端到端max", "e2e_max", 11), ("端到端均值", "e2e_mean", 11),
            ("端到端标准差", "e2e_sd", 12),
            ("生成P50", "gen_p50", 10), ("生成P90", "gen_p90", 10),
            ("排队P50", "que_p50", 10), ("排队P90", "que_p90", 10)]


def sheet_agg(wb, title, blocks):
    ws = wb.create_sheet(title)
    style_header(ws, [(t, w) for t, _, w in AGG_COLS])
    r = 2
    for label, items in blocks:
        c = ws.cell(row=r, column=1, value="【%s】" % label)
        c.font = Font(bold=True)
        c.fill = PatternFill("solid", fgColor="F2F2F2")
        r += 1
        for it in items:
            for i, (_t, k, _w) in enumerate(AGG_COLS, start=1):
                ws.cell(row=r, column=i, value=it.get(k))
            r += 1
        r += 1
    return ws


def main():
    rows = load()
    wb = Workbook()
    wb.remove(wb.active)

    main_rows = [r for r in rows if r.get("block") != "B-数量梯度"]
    grad_rows = [r for r in rows if r.get("block") == "B-数量梯度"]

    blocks = [
        agg_block(main_rows, lambda r: "%s | %s | %ss" % (r["scenario_cn"], r["resolution"], r["duration"]), "单元明细"),
        agg_block(main_rows, lambda r: r["scenario_cn"], "按 场景"),
        agg_block(main_rows, lambda r: "%ss" % r["duration"], "按 时长"),
        agg_block(main_rows, lambda r: r["resolution"], "按 分辨率"),
    ]
    if grad_rows:
        blocks.append(agg_block(grad_rows, lambda r: r["scenario_cn"], "参考数量梯度"))
    blocks.append(agg_block(rows, lambda r: r["phase"], "按 时段"))
    sheet_agg(wb, "汇总", blocks)
    sheet_detail(wb, rows)
    wb.save(OUT)
    print("样本 %d 条 -> %s" % (len(rows), OUT))


if __name__ == "__main__":
    sys.exit(main())
