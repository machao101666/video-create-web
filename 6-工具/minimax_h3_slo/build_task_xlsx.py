#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""按任务维度出一张耗时统计表：前几列是分类（任务类型 / 时长 / 标号），后面是耗时。"""
import json
import os
import statistics as st
import sys
import time

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402

RUNS = os.path.join(M.RUN_DIR, "runs.jsonl")
OUT = os.path.join(M.RUN_DIR, "任务耗时统计.xlsx")
ORDER = {s[1]: i for i, s in enumerate(M.SLIM_SCENARIOS)}

HDR = PatternFill("solid", fgColor="DDEBF7")
DROP = PatternFill("solid", fgColor="FFF2CC")
BAD = PatternFill("solid", fgColor="FCE4E4")

COLS = [
    ("序号", 6), ("任务类型", 14), ("时长", 7), ("标号", 6), ("分辨率", 9),
    ("端到端耗时s", 12), ("创建耗时s", 11), ("排队耗时s", 11), ("生成耗时s", 11),
    ("服务端耗时s", 12), ("发起时刻", 20), ("结束时刻", 20),
    ("状态", 10), ("是否计入统计", 13), ("task_id", 18), ("备注", 40),
]


def pct(v, q):
    if not v:
        return None
    s = sorted(v)
    if len(s) == 1:
        return round(s[0], 1)
    p = (len(s) - 1) * q
    lo, hi = int(p), min(int(p) + 1, len(s) - 1)
    return round(s[lo] + (s[hi] - s[lo]) * (p - lo), 1)


def style(ws, cols):
    for i, (t, w) in enumerate(cols, start=1):
        c = ws.cell(row=1, column=i, value=t)
        c.font = Font(bold=True)
        c.fill = HDR
        c.alignment = Alignment(horizontal="center", vertical="center")
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.freeze_panes = "A2"


def main():
    rows = [json.loads(l) for l in open(RUNS, encoding="utf-8") if l.strip()]
    rows.sort(key=lambda r: (ORDER.get(r["scenario_cn"], 99), r["duration"],
                             r.get("rep") or 0, r.get("submit_ts") or 0))

    wb = Workbook()
    ws = wb.active
    ws.title = "任务明细"
    style(ws, COLS)
    for n, r in enumerate(rows, start=1):
        counted = (r.get("status") == "succeeded" and not r.get("excluded_outlier"))
        end = (r.get("submit_ts") or 0) + (r.get("e2e_latency_s") or 0)
        ws.append([
            n, r["scenario_cn"], "%ds" % r["duration"],
            ("%d_重跑" % (r.get("rep") or 0)) if str(r.get("task_key", "")).endswith("_rerun")
            else (r.get("rep") or 0),
            r["resolution"],
            r.get("e2e_latency_s"), r.get("create_latency_s"),
            r.get("queue_latency_s"), r.get("gen_latency_s"), r.get("srv_elapsed_s"),
            r.get("submit_time"),
            time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(end)) if end else None,
            r.get("status"), "是" if counted else "否",
            r.get("task_id"), r.get("note") or r.get("error_msg") or "",
        ])
        if r.get("status") != "succeeded":
            fill = BAD
        elif not counted:
            fill = DROP
        else:
            fill = None
        if fill:
            for c in range(1, len(COLS) + 1):
                ws.cell(row=n + 1, column=c).fill = fill
    ws.auto_filter.ref = "A1:%s%d" % (get_column_letter(len(COLS)), len(rows) + 1)

    # 汇总：按 任务类型 x 时长
    cols2 = [("任务类型", 14), ("时长", 7), ("样本", 7), ("中位s", 10), ("均值s", 10),
             ("最小s", 10), ("最大s", 10), ("P90", 9), ("P95", 9), ("P99", 9),
             ("标准差", 10), ("时间覆盖", 34)]
    ws2 = wb.create_sheet("按类型x时长汇总")
    style(ws2, cols2)
    g, span = {}, {}
    for r in rows:
        if r.get("status") != "succeeded" or r.get("excluded_outlier"):
            continue
        k = (r["scenario_cn"], r["duration"])
        g.setdefault(k, []).append(r["e2e_latency_s"])
        a = r["submit_ts"]; b = a + r["e2e_latency_s"]
        cur = span.get(k)
        span[k] = (min(a, cur[0]), max(b, cur[1])) if cur else (a, b)
    hm = lambda t: time.strftime("%m-%d %H:%M", time.localtime(t))
    for k in sorted(g, key=lambda x: (ORDER.get(x[0], 99), x[1])):
        v = g[k]; a, b = span[k]
        ws2.append([k[0], "%ds" % k[1], len(v), round(st.median(v), 1), round(st.mean(v), 1),
                    round(min(v), 1), round(max(v), 1), pct(v, 0.9), pct(v, 0.95), pct(v, 0.99),
                    round(st.stdev(v), 1) if len(v) > 1 else None,
                    "%s — %s" % (hm(a), hm(b))])

    # 汇总：按任务类型、按时长
    ws3 = wb.create_sheet("单维度汇总")
    style(ws3, [("维度", 16), ("分组", 14), ("样本", 7), ("中位s", 10), ("均值s", 10),
                ("最小s", 10), ("最大s", 10), ("P90", 9)])
    for label, keyf in (("按任务类型", lambda r: r["scenario_cn"]),
                        ("按时长", lambda r: "%ds" % r["duration"])):
        gg = {}
        for r in rows:
            if r.get("status") != "succeeded" or r.get("excluded_outlier"):
                continue
            gg.setdefault(keyf(r), []).append(r["e2e_latency_s"])
        for k in sorted(gg, key=lambda x: ORDER.get(x, 99) if label == "按任务类型" else int(x[:-1])):
            v = gg[k]
            ws3.append([label, k, len(v), round(st.median(v), 1), round(st.mean(v), 1),
                        round(min(v), 1), round(max(v), 1), pct(v, 0.9)])

    wb.save(OUT)
    counted = sum(1 for r in rows if r.get("status") == "succeeded" and not r.get("excluded_outlier"))
    print("已生成 %s（任务 %d 条，计入统计 %d 条，单元 %d 个）" % (OUT, len(rows), counted, len(g)))


if __name__ == "__main__":
    main()
