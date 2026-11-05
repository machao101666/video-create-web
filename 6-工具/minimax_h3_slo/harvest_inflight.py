#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""接管旧进程被换掉时仍在生成的任务，轮询到终态并补齐 runs.jsonl。

这些任务已经提交并在计费，不接管就白花钱、还会在续跑时被重复提交一次。
耗时口径与主流程完全一致：t_submit / t_created 取自 create.json，
queued->running 的切换时刻取自已有的 polls.jsonl。
"""
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import runner as R  # noqa: E402
import matrix as M  # noqa: E402


def earlier_running_ts(task_dir):
    path = os.path.join(task_dir, "polls.jsonl")
    if not os.path.exists(path):
        return None, 0
    t_running, n = None, 0
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            try:
                rec = json.loads(line)
            except ValueError:
                continue
            n += 1
            body = R.unwrap(rec.get("body") or {})
            if body.get("status") == "running" and t_running is None:
                t_running = rec.get("t")
    return t_running, n


def main():
    snap_path = os.path.join(M.RUN_DIR, "inflight_snapshot.json")
    with open(snap_path, encoding="utf-8") as fh:
        snapshot = json.load(fh)
    key = R.api_key()
    R.log_progress("=== 接管在途任务 %d 个 ===" % len(snapshot))

    for item in snapshot:
        task_key, task_id = item["task_key"], item["task_id"]
        task_dir = os.path.join(R.TASKS_DIR, task_key)
        if os.path.exists(os.path.join(task_dir, "final.json")):
            continue
        create = json.load(open(os.path.join(task_dir, "create.json"), encoding="utf-8"))
        resp = create["response"]
        req = create["request"]["body"]
        t_submit, t_created = resp["t_submit"], resp["t_created"]
        t_running, polls0 = earlier_running_ts(task_dir)

        status, t_term, t_running2, polls, final = R.poll_task(key, task_id, task_dir, t_created)
        t_running = t_running or t_running2
        polls += polls0

        parts = task_key.split("__")
        scenario = parts[0]
        cn = dict([(k, n) for k, n, *_ in M.SCENARIOS] + [(k, n) for k, n, *_ in M.GRADIENT]).get(scenario, scenario)
        content_out = final.get("content") or {}
        err = final.get("error") or {}
        srv_c, srv_u = final.get("created_at"), final.get("updated_at")
        row = {
            "task_key": task_key, "cell_id": "__".join(parts[:3]),
            "block": "B-数量梯度" if scenario in [g[0] for g in M.GRADIENT] else "A-主矩阵",
            "scenario": scenario, "scenario_cn": cn,
            "resolution": req.get("resolution"), "duration": req.get("duration"),
            "rep": int(parts[3][1:]) if len(parts) > 3 and parts[3].startswith("r") else 0,
            "model": M.MODEL, "ratio": req.get("ratio") or "adaptive", "concurrency": 5,
            "n_img": sum(1 for c in req["content"] if c.get("role") == "reference_image"),
            "n_vid": sum(1 for c in req["content"] if c.get("role") == "reference_video"),
            "n_aud": sum(1 for c in req["content"] if c.get("role") == "reference_audio"),
            "n_assets": sum(1 for c in req["content"] if c.get("type") != "text"),
            "submit_ts": t_submit,
            "submit_time": time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(t_submit)),
            "phase": R._phase(t_submit),
            "create_latency_s": round(t_created - t_submit, 3),
            "create_retries": resp.get("retries", 0), "create_http": resp.get("http_status"),
            "task_id": task_id, "task_dir": os.path.relpath(task_dir, M.RUN_DIR),
            "status": status,
            "queue_latency_s": round(t_running - t_created, 1) if t_running else None,
            "gen_latency_s": round(t_term - t_running, 1) if t_running else None,
            "e2e_latency_s": round(t_term - t_submit, 1),
            "polls": polls, "poll_interval_s": R.POLL_INTERVAL,
            "srv_created_at": srv_c, "srv_updated_at": srv_u,
            "srv_elapsed_s": (srv_u - srv_c) if (srv_c and srv_u) else None,
            "out_resolution": final.get("resolution"), "out_duration": final.get("duration"),
            "out_ratio": final.get("ratio"),
            "usage": json.dumps(final.get("usage") or {}, ensure_ascii=False) or None,
            "output_url": content_out.get("url"),
            "error_code": err.get("code"), "error_msg": (err.get("message") or "")[:400] or None,
            "adopted": True,
        }
        R.save_json(os.path.join(task_dir, "final.json"), {"row": row, "final_response": final})
        R.append_row(row)
        R.log_progress("  接管完成 %-38s %-9s e2e=%ss" % (task_key, status, row["e2e_latency_s"]))
    R.log_progress("=== 在途任务接管结束 ===")


if __name__ == "__main__":
    if "--daemon" in sys.argv:
        if os.fork() > 0:
            print("harvest daemon started"); sys.exit(0)
        os.setsid()
        if os.fork() > 0:
            os._exit(0)
        fd = os.open(os.devnull, os.O_RDWR); os.dup2(fd, 0)
        lf = os.open(os.path.join(M.RUN_DIR, "harvest.out"),
                     os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
        os.dup2(lf, 1); os.dup2(lf, 2)
    main()
