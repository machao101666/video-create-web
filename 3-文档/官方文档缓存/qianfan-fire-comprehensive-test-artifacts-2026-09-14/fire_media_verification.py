#!/usr/bin/env python3
"""Regenerate Fire capability cases and retain locally probed media artifacts."""

from __future__ import annotations

import copy
import json
import os
import sys
import time
import urllib.parse
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from fire_comprehensive_test import (
    API_URL,
    POSITIVE_CASES,
    TERMINAL,
    download,
    ffprobe,
    media_checks,
    normalize_status,
    request_json,
    save_json,
    task_id_from,
)
from fire_smoke_test import redact_signed_urls, unwrap


def clean(value: Any) -> Any:
    if isinstance(value, dict):
        return {key: clean(item) for key, item in value.items() if not key.startswith("_")}
    if isinstance(value, list):
        return [clean(item) for item in value]
    return redact_signed_urls(value)


def main() -> int:
    api_key = os.environ.get("BAIDU_QIANFAN_API_KEY")
    if not api_key:
        print("BAIDU_QIANFAN_API_KEY is required", file=sys.stderr)
        return 2

    cases = [copy.deepcopy(case) for case in POSITIVE_CASES if case["name"] != "execution_timeout_1s"]
    for case in cases:
        if case["name"] == "web_search_tool":
            # The published schema says object, while the live Go decoder requires a list.
            case["body"]["tools"] = [{"type": "web_search"}]
            case["features"].append("server-required-array-form")

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    run_dir = Path("fire-media-verification-results") / run_id
    run_dir.mkdir(parents=True, exist_ok=False)
    save_json(run_dir / "test-matrix.json", cases)
    print(f"run_dir={run_dir}", flush=True)

    results: dict[str, dict[str, Any]] = {}
    active: set[str] = set()
    for case in cases:
        name = case["name"]
        case_dir = run_dir / name
        case_dir.mkdir()
        save_json(case_dir / "request.json", case["body"])
        started = time.monotonic()
        http_status, response = request_json("POST", API_URL, api_key, case["body"])
        task_id = task_id_from(response)
        results[name] = {
            "features": case["features"],
            "request": case["body"],
            "create_http_status": http_status,
            "create_latency_s": round(time.monotonic() - started, 3),
            "create_response": redact_signed_urls(response),
            "task_id": task_id,
            "status": normalize_status(response),
            "timeline": [],
        }
        save_json(case_dir / "create-response.json", results[name])
        if http_status // 100 == 2 and task_id:
            active.add(name)
        print(f"create {name}: http={http_status} task_id={task_id}", flush=True)

    deadline = time.monotonic() + 40 * 60
    poll = 0
    while active and time.monotonic() < deadline:
        poll += 1
        for name in list(active):
            result = results[name]
            query = urllib.parse.urlencode({"task_id": result["task_id"]})
            started = time.monotonic()
            http_status, response = request_json("GET", f"{API_URL}?{query}", api_key)
            status = normalize_status(response)
            result["timeline"].append(
                {
                    "poll": poll,
                    "http_status": http_status,
                    "latency_s": round(time.monotonic() - started, 3),
                    "status": status,
                }
            )
            previous = result.get("status")
            result["status"] = status
            if http_status // 100 == 2:
                result["final_response"] = redact_signed_urls(response)
            else:
                result["last_query_error"] = redact_signed_urls(response)
            if status in TERMINAL:
                result["_raw_terminal_response"] = response
                active.remove(name)
                save_json(run_dir / name / "final-response.json", response)
                print(f"terminal {name}: {status}", flush=True)
            elif status != previous:
                print(f"status {name}: {previous} -> {status}", flush=True)
            save_json(run_dir / name / "poll-timeline.json", result["timeline"])
        save_json(run_dir / "live-results.json", clean(results))
        if active:
            print(f"poll={poll} remaining={len(active)}", flush=True)
            time.sleep(10)

    for name in active:
        results[name]["status"] = "poll_timeout"

    for case in cases:
        name = case["name"]
        result = results[name]
        raw = result.get("_raw_terminal_response") or {}
        if result.get("status") != "succeeded":
            continue
        payload = unwrap(raw)
        generation = payload.get("result") if isinstance(payload.get("result"), dict) else {}
        content = payload.get("content") or generation.get("content") or {}
        result["usage"] = payload.get("usage") or generation.get("usage")
        downloads: dict[str, Any] = {}
        video_url = content.get("video_url")
        if video_url:
            try:
                output = run_dir / name / "output.mp4"
                downloads["video"] = download(video_url, output)
                probe = ffprobe(output)
                result["probe"] = probe
                result["media_checks"] = media_checks(case["body"], probe, content)
                save_json(run_dir / name / "ffprobe.json", probe)
            except Exception as error:  # noqa: BLE001
                downloads["video"] = {"error": repr(error)}
        if content.get("last_frame_url"):
            try:
                downloads["last_frame"] = download(
                    content["last_frame_url"], run_dir / name / "last-frame.bin"
                )
            except Exception as error:  # noqa: BLE001
                downloads["last_frame"] = {"error": repr(error)}
        result["downloads"] = downloads
        save_json(
            run_dir / name / "media-validation.json",
            {"downloads": downloads, "checks": result.get("media_checks")},
        )
        print(f"media {name}: {json.dumps(result.get('media_checks'), ensure_ascii=False)}", flush=True)

    for case in cases:
        name = case["name"]
        task_id = results[name].get("task_id")
        if not task_id:
            continue
        http_status, response = request_json("DELETE", API_URL, api_key, {"task_id": task_id})
        results[name]["cleanup"] = {
            "http_status": http_status,
            "response": redact_signed_urls(response),
        }
        results[name].pop("_raw_terminal_response", None)
        save_json(run_dir / name / "cleanup-response.json", results[name]["cleanup"])

    success = sum(results[case["name"]].get("status") == "succeeded" for case in cases)
    media_ok = sum(
        bool(results[case["name"]].get("media_checks", {}).get("video_stream_present"))
        for case in cases
    )
    total_tokens = sum(
        (results[case["name"]].get("usage") or {}).get("total_tokens") or 0 for case in cases
    )
    summary = {
        "run_id": run_id,
        "case_count": len(cases),
        "succeeded_count": success,
        "media_verified_count": media_ok,
        "total_reported_tokens": total_tokens,
        "results": clean(results),
    }
    save_json(run_dir / "summary.json", summary)
    print(
        f"summary successes={success}/{len(cases)} media_verified={media_ok}/{len(cases)} "
        f"tokens={total_tokens}",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
