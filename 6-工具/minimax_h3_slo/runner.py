#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MiniMax H3 SLO 压测执行器。

用法:
  python3 runner.py --concurrency 5 --repeats 20
  python3 runner.py --smoke              # 每个场景 1 次、768P/5s，仅验证组合合法性
  python3 runner.py --cells t2v__768P__10s --repeats 10

特性: 断点续跑（已完成的 task_key 自动跳过）、四段打点、单任务独立目录、
结果逐条落 runs.jsonl（进程被杀也不丢数据）。
"""
import argparse
import datetime as dt
import json
import os
import random
import threading
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

import requests

import matrix as M

RUNS_JSONL = os.path.join(M.RUN_DIR, "runs.jsonl")
TASKS_DIR = os.path.join(M.RUN_DIR, "tasks")
PROGRESS = os.path.join(M.RUN_DIR, "progress.txt")

POLL_INTERVAL = 5.0
TASK_TIMEOUT = 3600.0
CREATE_MAX_RETRY = 6
RATE_LIMIT_CODES = {1002, 1045, 2062}

_io_lock = threading.Lock()
_rate_lock = threading.Lock()
_rate_pause_until = [0.0]


class Gate(object):
    """可收缩的并发闸门。

    线程池大小固定，但真正进入"创建到终态"生命周期的任务数由这里控制。
    一旦撞到 1045 任务并发超限 / 1002 限流，就永久调低容量（有下限），
    相当于自动把并发降下来，不需要人工重启。
    """

    def __init__(self, capacity, floor=4):
        self._cap = max(1, int(capacity))
        self._floor = min(floor, self._cap)
        self._active = 0
        self._cv = threading.Condition()

    @property
    def capacity(self):
        return self._cap

    def acquire(self):
        with self._cv:
            while self._active >= self._cap:
                self._cv.wait(timeout=5)
            self._active += 1

    def release(self):
        with self._cv:
            self._active = max(0, self._active - 1)
            self._cv.notify()

    def shrink(self, reason=""):
        with self._cv:
            old = self._cap
            new = max(self._floor, int(self._cap * 0.75))
            self._cap = new
        if new < old:
            log_progress("  并发自动下调 %d -> %d（%s）" % (old, new, reason))
        return new


GATE = Gate(5)

# 余额耗尽时的熔断：连续 N 次创建都因余额不足失败就整体停跑，
# 否则会在十几分钟内把剩下几百个任务全刷成废记录。
BALANCE_STRIKES = [0]
BALANCE_LIMIT = 10
STOP = [False]


def _balance_strike(body):
    text = json.dumps(body, ensure_ascii=False) if body else ""
    if "insufficient_balance" in text or "insufficient balance" in text:
        BALANCE_STRIKES[0] += 1
        if BALANCE_STRIKES[0] >= BALANCE_LIMIT and not STOP[0]:
            STOP[0] = True
            log_progress("!!! 连续 %d 次创建因余额不足失败，熔断停跑。充值后重跑同一条命令即可续跑 !!!"
                         % BALANCE_STRIKES[0])
        return True
    BALANCE_STRIKES[0] = 0
    return False


def api_key():
    with open(os.path.join(M.MAAS, "config.json"), encoding="utf-8") as fh:
        return json.load(fh)["minimax"]["api_key"]


def _headers(key):
    return {"Authorization": "Bearer " + key, "Content-Type": "application/json"}


def _phase(ts):
    """时段标签：10:00-22:00 记为高峰，其余为低峰。"""
    hour = dt.datetime.fromtimestamp(ts).hour
    return "高峰" if 10 <= hour < 22 else "低峰"


def unwrap(body):
    """实测：查询响应把任务字段包在 task 对象里（{"task":{...}}），
    与缓存的 OpenAPI 文档描述的扁平结构不一致，这里统一拆一层。"""
    if isinstance(body, dict) and isinstance(body.get("task"), dict):
        return body["task"]
    return body if isinstance(body, dict) else {}


def _biz_code(body):
    if not isinstance(body, dict):
        return None
    br = body.get("base_resp") or {}
    if br.get("status_code"):
        return br.get("status_code")
    err = body.get("error") or {}
    if isinstance(err, dict) and err.get("code"):
        return err.get("code")
    return None


def _respect_pause():
    while True:
        with _rate_lock:
            wait = _rate_pause_until[0] - time.time()
        if wait <= 0:
            return
        time.sleep(min(wait, 5.0))


def _trip_pause(seconds):
    with _rate_lock:
        _rate_pause_until[0] = max(_rate_pause_until[0], time.time() + seconds)


def save_json(path, obj):
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, ensure_ascii=False, indent=2)


def append_row(row):
    with _io_lock:
        with open(RUNS_JSONL, "a", encoding="utf-8") as fh:
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")


def log_progress(msg):
    line = "[%s] %s" % (dt.datetime.now().strftime("%H:%M:%S"), msg)
    with _io_lock:
        with open(PROGRESS, "a", encoding="utf-8") as fh:
            fh.write(line + "\n")
    print(line, flush=True)


def done_keys():
    keys = set()
    if not os.path.exists(RUNS_JSONL):
        return keys
    with open(RUNS_JSONL, encoding="utf-8") as fh:
        for line in fh:
            try:
                row = json.loads(line)
            except ValueError:
                continue
            if row.get("task_key") and row.get("status") in ("succeeded", "failed", "cancelled"):
                keys.add(row["task_key"])
    return keys


def create_task(key, task, content, ratio, task_dir):
    """创建任务，带限流退避重试。限流重试不计入样本失败。"""
    body = {"model": M.MODEL, "content": content,
            "resolution": task["resolution"], "duration": task["duration"]}
    if ratio:
        body["ratio"] = ratio
    payload = json.dumps(body, ensure_ascii=False).encode("utf-8")
    retries, last = 0, {}
    while retries <= CREATE_MAX_RETRY:
        _respect_pause()
        t_submit = time.time()
        try:
            resp = requests.post(M.BASE_URL + "/v2/video_generation",
                                 headers=_headers(key), data=payload, timeout=180)
            http, rbody = resp.status_code, (resp.json() if resp.text else {})
        except Exception as exc:
            http, rbody = 0, {"_exception": str(exc)}
        t_created = time.time()
        last = {"http_status": http, "body": rbody,
                "t_submit": t_submit, "t_created": t_created, "retries": retries}
        save_json(os.path.join(task_dir, "create.json"),
                  {"request": {"url": M.BASE_URL + "/v2/video_generation", "body": body},
                   "response": last})
        task_id = rbody.get("task_id") if isinstance(rbody, dict) else None
        if task_id:
            BALANCE_STRIKES[0] = 0
            return task_id, last
        if _balance_strike(rbody):
            return None, last
        code = _biz_code(rbody)
        transient = (http in (0, 429, 500, 502, 503, 504)) or (code in RATE_LIMIT_CODES)
        if not transient:
            return None, last
        backoff = min(60.0, 4.0 * (2 ** retries)) * (0.7 + 0.6 * random.random())
        if code in RATE_LIMIT_CODES:
            _trip_pause(backoff)
            GATE.shrink("create code=%s" % code)
        log_progress("  限流/瞬时失败 %s code=%s，退避 %.1fs 后重试 (%s)"
                     % (http, code, backoff, task["task_key"]))
        time.sleep(backoff)
        retries += 1
    return None, last


def poll_task(key, task_id, task_dir, t_created):
    """轮询至终态，记录 queued->running 的切换时刻。"""
    poll_path = os.path.join(task_dir, "polls.jsonl")
    t_running, polls, last = None, 0, {}
    deadline = time.time() + TASK_TIMEOUT
    # 前几次加密轮询，把 queued->running 的切换时刻测准一些；
    # 否则排队耗时会被 5s 的轮询间隔抬成"至少 5s"。
    ramp = [1.0, 1.5, 2.5]
    while time.time() < deadline:
        time.sleep(ramp[polls] if polls < len(ramp) else POLL_INTERVAL)
        _respect_pause()
        polls += 1
        try:
            resp = requests.get(M.BASE_URL + "/v2/query/video_generation/" + str(task_id),
                                headers=_headers(key), timeout=60)
            http, body = resp.status_code, (resp.json() if resp.text else {})
        except Exception as exc:
            http, body = 0, {"_exception": str(exc)}
        now = time.time()
        with _io_lock:
            with open(poll_path, "a", encoding="utf-8") as fh:
                fh.write(json.dumps({"t": now, "http": http, "body": body},
                                    ensure_ascii=False) + "\n")
        body = unwrap(body)
        last = body
        code = _biz_code(body)
        if code in RATE_LIMIT_CODES:
            _trip_pause(20.0)
            GATE.shrink("poll code=%s" % code)
            continue
        status = body.get("status") if isinstance(body, dict) else None
        if status == "running" and t_running is None:
            t_running = now
        if status in ("succeeded", "failed", "cancelled"):
            return status, now, t_running, polls, last
    return "timeout", time.time(), t_running, polls, last


def run_one(key, mf, task, idx, total):
    if STOP[0]:
        return None
    GATE.acquire()
    try:
        return _run_one_inner(key, mf, task, idx, total)
    finally:
        GATE.release()


def _run_one_inner(key, mf, task, idx, total):
    task_dir = os.path.join(TASKS_DIR, task["task_key"])
    os.makedirs(task_dir, exist_ok=True)
    content = M.build_content(mf, task["n_img"], task["n_vid"], task["n_aud"],
                              task["first_frame"], task["last_frame"])
    ratio = M.pick_ratio(task["n_img"], task["n_vid"], task["n_aud"],
                         task["first_frame"], task["last_frame"])

    task_id, created = create_task(key, task, content, ratio, task_dir)
    row = {
        "task_key": task["task_key"], "cell_id": task["cell_id"], "block": task["block"],
        "scenario": task["scenario"], "scenario_cn": task["scenario_cn"],
        "resolution": task["resolution"], "duration": task["duration"], "rep": task["rep"],
        "model": M.MODEL, "ratio": ratio or "adaptive",
        "concurrency": GATE.capacity,
        "n_img": task["n_img"], "n_vid": task["n_vid"], "n_aud": task["n_aud"],
        "n_assets": task["n_img"] + task["n_vid"] + task["n_aud"]
                    + int(task["first_frame"]) + int(task["last_frame"]),
        "submit_ts": created["t_submit"],
        "submit_time": dt.datetime.fromtimestamp(created["t_submit"]).strftime("%Y-%m-%d %H:%M:%S"),
        "phase": _phase(created["t_submit"]),
        "create_latency_s": round(created["t_created"] - created["t_submit"], 3),
        "create_retries": created.get("retries", 0),
        "create_http": created.get("http_status"),
        "task_id": task_id,
        "task_dir": os.path.relpath(task_dir, M.RUN_DIR),
    }

    if not task_id:
        body = created.get("body") or {}
        row.update({"status": "create_failed",
                    "error_code": _biz_code(body),
                    "error_msg": json.dumps(body, ensure_ascii=False)[:400]})
        append_row(row)
        log_progress("%4d/%d  %-34s 创建失败 code=%s" % (idx, total, task["task_key"], row["error_code"]))
        return row

    status, t_term, t_running, polls, final = poll_task(key, task_id, task_dir, created["t_created"])
    t_created = created["t_created"]
    queue_s = round(t_running - t_created, 1) if t_running else None
    gen_s = round(t_term - t_running, 1) if t_running else None
    e2e_s = round(t_term - created["t_submit"], 1)
    content_out = (final.get("content") or {}) if isinstance(final, dict) else {}
    usage = (final.get("usage") or {}) if isinstance(final, dict) else {}
    err = (final.get("error") or {}) if isinstance(final, dict) else {}
    srv_created, srv_updated = final.get("created_at"), final.get("updated_at")
    row.update({
        "status": status,
        "queue_latency_s": queue_s,
        "gen_latency_s": gen_s,
        "e2e_latency_s": e2e_s,
        "polls": polls,
        "poll_interval_s": POLL_INTERVAL,
        "srv_created_at": srv_created,
        "srv_updated_at": srv_updated,
        "srv_elapsed_s": (srv_updated - srv_created) if (srv_created and srv_updated) else None,
        "out_resolution": final.get("resolution"),
        "out_duration": final.get("duration"),
        "out_ratio": final.get("ratio"),
        "usage": json.dumps(usage, ensure_ascii=False) if usage else None,
        "output_url": content_out.get("url"),
        "error_code": err.get("code"),
        "error_msg": (err.get("message") or "")[:400] or None,
    })
    save_json(os.path.join(task_dir, "final.json"), {"row": row, "final_response": final})
    append_row(row)
    log_progress("%4d/%d  %-34s %-9s e2e=%ss 排队=%ss 生成=%ss"
                 % (idx, total, task["task_key"], status, e2e_s, queue_s, gen_s))
    return row


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--concurrency", type=int, default=5)
    ap.add_argument("--repeats", type=int, default=M.REPEATS)
    ap.add_argument("--smoke", action="store_true", help="每个场景 1 次，768P/5s")
    ap.add_argument("--cells", default="", help="逗号分隔的 cell_id 过滤")
    ap.add_argument("--max-tasks", type=int, default=0)
    ap.add_argument("--daemon", action="store_true", help="双次 fork 脱离会话后台常驻")
    ap.add_argument("--exclude-keys", default="", help="JSON 文件，排除其中的 task_key（交给其他进程收尾）")
    ap.add_argument("--plan", default="full", choices=["full", "slim"])
    ap.add_argument("--order", default="roundrobin", choices=["roundrobin", "sequential"])
    args = ap.parse_args()

    if args.daemon:
        # exec_command 会话结束会连带杀掉普通后台进程，必须 setsid 脱离会话组
        if os.fork() > 0:
            print("daemon started"); return
        os.setsid()
        if os.fork() > 0:
            os._exit(0)
        fd = os.open(os.devnull, os.O_RDWR)
        os.dup2(fd, 0)
        logf = os.open(os.path.join(M.RUN_DIR, "runner.out"),
                       os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
        os.dup2(logf, 1)
        os.dup2(logf, 2)

    global GATE
    GATE = Gate(args.concurrency)
    os.makedirs(TASKS_DIR, exist_ok=True)
    key, mf = api_key(), M.load_manifest()
    if not mf.get("videos"):
        raise SystemExit("manifest 缺少 videos，先跑 gen_ref_videos.py")

    if args.smoke:
        tasks = []
        for cell in M.build_cells(args.plan):
            if cell["resolution"] != "768P" or cell["duration"] != 5:
                continue
            t = dict(cell); t["rep"] = 0
            t["task_key"] = "SMOKE__" + cell["cell_id"]
            tasks.append(t)
        for cell in M.build_cells(args.plan):
            if cell["block"] == "B-数量梯度":
                t = dict(cell); t["rep"] = 0; t["duration"] = 5
                t["task_key"] = "SMOKE__%s__768P__5s" % cell["scenario"]
                tasks.append(t)
    else:
        tasks = M.build_task_list(repeats=args.repeats, plan=args.plan, order=args.order)

    if args.cells:
        wanted = {c.strip() for c in args.cells.split(",") if c.strip()}
        tasks = [t for t in tasks if t["cell_id"] in wanted]

    already = done_keys()
    if args.exclude_keys and os.path.exists(args.exclude_keys):
        with open(args.exclude_keys, encoding="utf-8") as fh:
            already |= {it["task_key"] for it in json.load(fh) if it.get("task_key")}
    tasks = [t for t in tasks if t["task_key"] not in already]
    if args.max_tasks:
        tasks = tasks[:args.max_tasks]

    total = len(tasks)
    log_progress("=== 开始：待跑 %d 个任务，并发 %d，已完成跳过 %d ==="
                 % (total, args.concurrency, len(already)))
    if not total:
        return

    t0 = time.time()
    with ThreadPoolExecutor(max_workers=args.concurrency) as pool:
        futures = {}
        for i, task in enumerate(tasks, start=1):
            futures[pool.submit(run_one, key, mf, task, i, total)] = task
        done = 0
        for fut in as_completed(futures):
            done += 1
            try:
                fut.result()
            except Exception as exc:
                log_progress("  任务异常 %s: %s" % (futures[fut]["task_key"], exc))
            if done % 10 == 0:
                el = time.time() - t0
                log_progress("--- 进度 %d/%d，已用 %.1f 分钟，预计剩余 %.1f 分钟 ---"
                             % (done, total, el / 60, el / done * (total - done) / 60))
    log_progress("=== 结束：%d 个任务，总耗时 %.1f 分钟 ===" % (total, (time.time() - t0) / 60))


if __name__ == "__main__":
    main()
