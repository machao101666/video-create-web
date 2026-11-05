#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""进度播报：每完成 N 个任务或每隔 M 分钟，弹一次 macOS 系统通知并刷新快照。

我（Codex）只在你发消息时才会运行，没法自己定时醒来，所以把定时播报做成常驻进程：
  1. macOS 通知中心弹窗（不用盯终端）
  2. 刷新 status.md 快照（随时打开就能看）
  3. 刷新耗时统计 xlsx
"""
import json
import os
import statistics as st
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
RUNS = os.path.join(M.RUN_DIR, "runs.jsonl")
STATUS = os.path.join(M.RUN_DIR, "status.md")
NOTIFY_LOG = os.path.join(M.RUN_DIR, "notify.log")
EVERY_N = int(os.environ.get("H3SLO_NOTIFY_EVERY", "10"))
EVERY_MIN = float(os.environ.get("H3SLO_NOTIFY_MINUTES", "10"))
TOTAL = int(os.environ.get("H3SLO_TOTAL", "105"))
POLL = 20


def load():
    if not os.path.exists(RUNS):
        return []
    out = []
    with open(RUNS, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if line:
                try:
                    out.append(json.loads(line))
                except ValueError:
                    pass
    return out


def notify(title, text):
    safe = text.replace('"', "'").replace("\\", "")
    subprocess.run(["osascript", "-e",
                    'display notification "%s" with title "%s"' % (safe, title)],
                   capture_output=True)
    with open(NOTIFY_LOG, "a", encoding="utf-8") as fh:
        fh.write("[%s] %s | %s\n" % (time.strftime("%H:%M:%S"), title, text))


def snapshot(rows):
    ok = [r for r in rows if r.get("status") == "succeeded"]
    bad = [r for r in rows if r.get("status") != "succeeded"]
    t0 = min((r.get("submit_ts") or 0) for r in rows) if rows else time.time()
    el = time.time() - t0
    per = el / max(1, len(rows))
    left = TOTAL - len(rows)
    eta = time.strftime("%m-%d %H:%M", time.localtime(time.time() + left * per))

    g = {}
    for r in ok:
        g.setdefault((r["scenario_cn"], r["duration"]), []).append(r["e2e_latency_s"])
    lines = ["# MiniMax H3 768P 单并发实测 · 进度快照", "",
             "更新时间 %s" % time.strftime("%Y-%m-%d %H:%M:%S"), "",
             "- 进度 **%d / %d**（成功 %d，失败 %d）" % (len(rows), TOTAL, len(ok), len(bad)),
             "- 已用 %.1f 小时，均 %.0f 秒/任务" % (el / 3600, per),
             "- 剩余 %d 个，预计 **%s** 跑完" % (left, eta), "",
             "| 场景 | 时长 | 样本 | 中位 | 最小 | 最大 |", "| --- | --- | --- | --- | --- | --- |"]
    for k in sorted(g, key=lambda x: (x[0], x[1])):
        v = g[k]
        lines.append("| %s | %ds | %d | %.0fs | %.0fs | %.0fs |"
                     % (k[0], k[1], len(v), st.median(v), min(v), max(v)))
    if bad:
        lines += ["", "## 失败任务", ""]
        for r in bad[:10]:
            lines.append("- `%s` %s %s" % (r.get("task_key"), r.get("error_code"),
                                           (r.get("error_msg") or "")[:80]))
    with open(STATUS, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")

    cur = ""
    if ok:
        last = ok[-1]
        cur = "最近 %s %ds %.0fs" % (last["scenario_cn"], last["duration"], last["e2e_latency_s"])
    return ("%d/%d 完成，%s，预计 %s 收尾" % (len(rows), TOTAL, cur or "进行中", eta))


def refresh_xlsx():
    subprocess.run([sys.executable, os.path.join(HERE, "build_xlsx.py")],
                   capture_output=True, cwd=HERE)


def main():
    last_n, last_t = 0, time.time()
    notify("MiniMax H3 跑批", "播报已启动：每 %d 个任务或每 %.0f 分钟同步一次" % (EVERY_N, EVERY_MIN))
    while True:
        time.sleep(POLL)
        rows = load()
        n = len(rows)
        due_n = n >= last_n + EVERY_N
        due_t = (time.time() - last_t) >= EVERY_MIN * 60
        if not rows or not (due_n or due_t):
            if n >= TOTAL:
                break
            continue
        msg = snapshot(rows)
        refresh_xlsx()
        notify("MiniMax H3 进度", msg)
        last_n, last_t = n, time.time()
        if n >= TOTAL:
            notify("MiniMax H3 跑批完成", "共 %d 个任务已全部结束" % n)
            break


if __name__ == "__main__":
    if "--daemon" in sys.argv:
        if os.fork() > 0:
            print("notifier daemon started"); sys.exit(0)
        os.setsid()
        if os.fork() > 0:
            os._exit(0)
        fd = os.open(os.devnull, os.O_RDWR); os.dup2(fd, 0)
        lf = os.open(os.path.join(M.RUN_DIR, "notifier.out"),
                     os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
        os.dup2(lf, 1); os.dup2(lf, 2)
    main()
