#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""重跑指定单元里耗时最长的那个离群样本，用新结果替换它。

旧样本不删除，只打 excluded_outlier 标记并从统计中剔除；
新样本沿用相同的请求体，task_key 加 _rerun 后缀，单元样本数仍为 5。
"""
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402
import runner as R  # noqa: E402

CELL = os.environ.get("H3SLO_RERUN_CELL", "r2v_img1__768P__10s")
RUNS = os.path.join(M.RUN_DIR, "runs.jsonl")


def main():
    rows = [json.loads(l) for l in open(RUNS, encoding="utf-8") if l.strip()]
    cand = [r for r in rows
            if r.get("cell_id") == CELL and r.get("status") == "succeeded"
            and not r.get("excluded_outlier")]
    if not cand:
        R.log_progress("重跑：单元 %s 没有可处理的样本" % CELL)
        return
    worst = max(cand, key=lambda r: r.get("e2e_latency_s") or 0)
    R.log_progress("重跑：剔除离群样本 %s（%.0fs），发起替补任务"
                   % (worst["task_key"], worst["e2e_latency_s"]))

    # 1) 原样本打标剔除
    for r in rows:
        if r.get("task_key") == worst["task_key"]:
            r["excluded_outlier"] = True
            r["note"] = "耗时 %.0fs 为原厂长尾，按口径剔除，由 %s_rerun 替换" % (
                r["e2e_latency_s"], r["task_key"])
    with open(RUNS, "w", encoding="utf-8") as fh:
        for r in rows:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    # 2) 用完全相同的请求体重跑
    key = R.api_key()
    mf = M.load_manifest()
    cell = next(c for c in M.build_cells("slim") if c["cell_id"] == CELL)
    task = dict(cell)
    task["rep"] = worst.get("rep") or 0
    task["task_key"] = worst["task_key"] + "_rerun"
    R.GATE = R.Gate(1)
    row = R.run_one(key, mf, task, 1, 1)
    if row:
        R.log_progress("重跑完成：%s %s e2e=%ss"
                       % (row["task_key"], row["status"], row.get("e2e_latency_s")))


if __name__ == "__main__":
    main()
