#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""跑批守护：保证 980 个任务全部跑完，并在撞到并发限制时二分收敛到可用并发。

职责
  1. 执行器进程若死掉（崩溃 / 机器休眠 / 被误杀），自动拉起续跑；
     拉起前先把"已创建未落结果"的在途任务交给接管进程，避免白花钱和重复提交。
  2. 并发自适应：上一轮若出现 1045/1002，把该并发标记为不可用，
     在 [已知可用, 不可用) 区间取中点重启；若一轮干净跑完则向上回探中点。
  3. 没有待跑任务时自行退出。
"""
import json
import os
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402
import runner as R  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
STATE = os.path.join(M.RUN_DIR, "concurrency_state.json")
SNAP = os.path.join(M.RUN_DIR, "inflight_snapshot.json")
SUP_LOG = os.path.join(M.RUN_DIR, "supervisor.log")
PLAN = os.environ.get("H3SLO_PLAN", "full")
ORDER = os.environ.get("H3SLO_ORDER", "roundrobin")
REPEATS = int(os.environ.get("H3SLO_REPEATS", "0") or 0)
CEILING = int(os.environ.get("H3SLO_CONCURRENCY", "40"))
FLOOR = 1 if CEILING <= 2 else 4
CHECK_INTERVAL = 60
CLEAN_RUN_MINUTES = 25   # 连续干净运行多久才允许向上回探


def log(msg):
    line = "[%s] %s" % (time.strftime("%H:%M:%S"), msg)
    with open(SUP_LOG, "a", encoding="utf-8") as fh:
        fh.write(line + "\n")
    print(line, flush=True)


def load_state():
    if os.path.exists(STATE):
        with open(STATE, encoding="utf-8") as fh:
            return json.load(fh)
    return {"current": CEILING, "last_good": None, "last_bad": None,
            "rate_events_seen": 0, "session_start": time.time()}


def save_state(st):
    with open(STATE, "w", encoding="utf-8") as fh:
        json.dump(st, fh, ensure_ascii=False, indent=2)


def runner_alive():
    out = subprocess.run(["ps", "-eo", "pid,command"], capture_output=True, text=True).stdout
    return any("runner.py" in ln and "--concurrency" in ln for ln in out.splitlines())


def rate_event_count():
    path = os.path.join(M.RUN_DIR, "progress.txt")
    if not os.path.exists(path):
        return 0
    with open(path, encoding="utf-8", errors="ignore") as fh:
        return sum(1 for ln in fh if "并发自动下调" in ln or "限流/瞬时失败" in ln)


def _repeats():
    if REPEATS:
        return REPEATS
    return M.SLIM_REPEATS if PLAN == "slim" else M.REPEATS


def pending_count():
    done = R.done_keys()
    tasks = M.build_task_list(repeats=_repeats(), plan=PLAN, order=ORDER)
    return sum(1 for t in tasks if t["task_key"] not in done)


def snapshot_inflight():
    items = []
    if not os.path.isdir(R.TASKS_DIR):
        return items
    for name in sorted(os.listdir(R.TASKS_DIR)):
        d = os.path.join(R.TASKS_DIR, name)
        if not os.path.isdir(d):
            continue
        if os.path.exists(os.path.join(d, "create.json")) and not os.path.exists(os.path.join(d, "final.json")):
            try:
                c = json.load(open(os.path.join(d, "create.json"), encoding="utf-8"))
            except ValueError:
                continue
            tid = (c.get("response", {}).get("body") or {}).get("task_id")
            if tid:
                items.append({"task_key": name, "task_id": tid})
    with open(SNAP, "w", encoding="utf-8") as fh:
        json.dump(items, fh, ensure_ascii=False, indent=2)
    return items


def next_concurrency(st):
    """二分：有不可用上界就取 [可用下界, 不可用) 中点；没有就按天花板。"""
    good = st.get("last_good") or FLOOR
    bad = st.get("last_bad")
    if not bad:
        return min(CEILING, st.get("current") or CEILING)
    mid = (good + bad) // 2
    return max(FLOOR, min(mid, bad - 1))


def spawn(concurrency):
    inflight = snapshot_inflight()
    if inflight:
        log("在途 %d 个任务交给接管进程" % len(inflight))
        subprocess.run([sys.executable, os.path.join(HERE, "harvest_inflight.py"), "--daemon"],
                       cwd=HERE, capture_output=True, text=True)
    cmd = [sys.executable, os.path.join(HERE, "runner.py"),
           "--concurrency", str(concurrency), "--repeats", str(_repeats()),
           "--plan", PLAN, "--order", ORDER, "--exclude-keys", SNAP, "--daemon"]
    subprocess.run(cmd, cwd=HERE, capture_output=True, text=True)
    log("已拉起执行器，并发 %d" % concurrency)


def main():
    st = load_state()
    st.setdefault("session_start", time.time())
    base_events = rate_event_count()
    st["rate_events_seen"] = base_events
    save_state(st)
    log("守护启动：当前并发 %s，已记录限流事件 %d" % (st["current"], base_events))
    stall_pend, stall_n = None, 0

    while True:
        time.sleep(CHECK_INTERVAL)
        pend = pending_count()
        if pend == 0:
            log("待跑任务为 0，守护退出")
            return

        events = rate_event_count()
        if events > st["rate_events_seen"]:
            st["last_bad"] = st["current"]
            st["rate_events_seen"] = events
            nxt = next_concurrency(st)
            log("检测到新增限流事件 %d 条，标记并发 %s 不可用，下次用 %s"
                % (events - base_events, st["current"], nxt))
            st["current"] = nxt
            st["session_start"] = time.time()
            save_state(st)

        alive = runner_alive()
        if not alive:
            # 防死循环：若连续多次续跑后待跑数一点没降，说明剩下的是必然失败的任务
            if stall_pend is not None and pend >= stall_pend:
                stall_n += 1
            else:
                stall_n = 0
            stall_pend = pend
            if stall_n >= 3:
                log("连续 3 次续跑后仍剩 %d 个任务且无进展，停止自动续跑，需人工看一下" % pend)
                return
            log("执行器不在运行，剩余 %d 个任务，准备续跑" % pend)
            spawn(st["current"])
            st["session_start"] = time.time()
            save_state(st)
            continue

        clean_min = (time.time() - st["session_start"]) / 60.0
        if (st.get("last_bad") and clean_min >= CLEAN_RUN_MINUTES
                and st["current"] < st["last_bad"] - 1):
            st["last_good"] = st["current"]
            probe = (st["current"] + st["last_bad"]) // 2
            if probe > st["current"]:
                log("并发 %s 干净跑了 %.0f 分钟，回探到 %s" % (st["current"], clean_min, probe))
                st["current"] = probe
                st["session_start"] = time.time()
                save_state(st)


if __name__ == "__main__":
    if "--daemon" in sys.argv:
        if os.fork() > 0:
            print("supervisor daemon started"); sys.exit(0)
        os.setsid()
        if os.fork() > 0:
            os._exit(0)
        fd = os.open(os.devnull, os.O_RDWR); os.dup2(fd, 0)
        lf = os.open(os.path.join(M.RUN_DIR, "supervisor.out"),
                     os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
        os.dup2(lf, 1); os.dup2(lf, 2)
    main()
