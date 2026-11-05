#!/usr/bin/env python3
"""Minimal end-to-end smoke test for Baidu Qianfan Fire-series video generation."""

from __future__ import annotations

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path


API_URL = "https://qianfan.baidubce.com/beta/video/generations/qianfan-video/fireseries"
IMAGE_URL = "https://picsum.photos/id/29/1280/720"
TERMINAL_STATUSES = {"succeeded", "failed", "cancelled", "expired"}


def unwrap(response: dict) -> dict:
    data = response.get("data")
    return data if isinstance(data, dict) else response


def normalized_status(response: dict) -> str | None:
    payload = unwrap(response)
    raw = payload.get("status") or payload.get("task_status")
    return {
        "submitted": "queued",
        "processing": "running",
        "success": "succeeded",
        "completed": "succeeded",
    }.get(raw, raw)


def request_json(method: str, url: str, api_key: str, body: dict | None = None) -> tuple[int, dict]:
    payload = None if body is None else json.dumps(body, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(
        url,
        data=payload,
        method=method,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "qianfan-fire-smoke-test/1.0",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            return response.status, json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        raw = error.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(raw)
        except json.JSONDecodeError:
            parsed = {"raw_body": raw[:4000]}
        return error.code, parsed


def save_json(path: Path, value: dict) -> None:
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def redact_signed_urls(value):
    """Remove temporary authorization query strings before persisting API responses."""
    if isinstance(value, dict):
        return {key: redact_signed_urls(item) for key, item in value.items()}
    if isinstance(value, list):
        return [redact_signed_urls(item) for item in value]
    if isinstance(value, str) and value.startswith(("http://", "https://")):
        parsed = urllib.parse.urlsplit(value)
        return urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, parsed.path, "", ""))
    return value


def download(url: str, path: Path) -> dict:
    request = urllib.request.Request(url, headers={"User-Agent": "qianfan-fire-smoke-test/1.0"})
    with urllib.request.urlopen(request, timeout=120) as response, path.open("wb") as output:
        total = 0
        while True:
            chunk = response.read(1024 * 1024)
            if not chunk:
                break
            output.write(chunk)
            total += len(chunk)
        return {
            "http_status": response.status,
            "content_type": response.headers.get("Content-Type"),
            "content_length": total,
            "source_url": redact_signed_urls(response.geturl()),
        }


def main() -> int:
    api_key = os.environ.get("BAIDU_QIANFAN_API_KEY")
    if not api_key:
        print("BAIDU_QIANFAN_API_KEY is required", file=sys.stderr)
        return 2

    started = time.monotonic()
    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    output_dir = Path("fire-smoke-results") / run_id
    output_dir.mkdir(parents=True, exist_ok=False)

    create_body = {
        "model": "S2.0-Mini",
        "content": [
            {
                "type": "text",
                "text": (
                    "基于首帧中的雪山峡谷生成写实电影感视频。镜头缓慢向前推进，"
                    "薄云自然飘过群峰，阳光和阴影轻微变化；保持山体结构稳定，"
                    "不要添加人物、动物、文字、标志或建筑。"
                ),
            },
            {
                "type": "image_url",
                "image_url": {"url": IMAGE_URL},
                "role": "first_frame",
            },
        ],
        "return_last_frame": True,
        "generate_audio": False,
        "ratio": "16:9",
        "duration": 4,
        "resolution": "480p",
        "watermark": False,
    }
    save_json(output_dir / "request.json", create_body)

    print(f"run_dir={output_dir}", flush=True)
    task_id = os.environ.get("BAIDU_QIANFAN_TASK_ID")
    if task_id:
        print(f"create: resuming task_id={task_id}", flush=True)
    else:
        print("create: submitting", flush=True)
        create_started = time.monotonic()
        create_status, create_response = request_json("POST", API_URL, api_key, create_body)
        create_latency = round(time.monotonic() - create_started, 3)
        save_json(output_dir / "create-response.json", create_response)
        create_payload = unwrap(create_response)
        task_id = create_payload.get("id") or create_payload.get("task_id")
        print(
            f"create: http={create_status} latency_s={create_latency} "
            f"status={normalized_status(create_response)} task_id={task_id}",
            flush=True,
        )
        if create_status // 100 != 2 or not task_id:
            print("create failed; response saved", flush=True)
            return 1

    poll_count = 0
    timeline = []
    final_response = {}
    while time.monotonic() - started < 20 * 60:
        poll_count += 1
        query = urllib.parse.urlencode({"task_id": task_id})
        query_started = time.monotonic()
        http_status, response = request_json("GET", f"{API_URL}?{query}", api_key)
        query_latency = round(time.monotonic() - query_started, 3)
        status = normalized_status(response)
        elapsed = round(time.monotonic() - started, 1)
        event = {
            "poll": poll_count,
            "elapsed_s": elapsed,
            "http_status": http_status,
            "latency_s": query_latency,
            "status": status,
        }
        timeline.append(event)
        save_json(output_dir / "poll-timeline.json", {"events": timeline})
        print(
            f"poll={poll_count} elapsed_s={elapsed} http={http_status} "
            f"latency_s={query_latency} status={status}",
            flush=True,
        )
        if http_status // 100 != 2:
            save_json(output_dir / "query-error-response.json", response)
            return 1
        final_response = response
        if status in TERMINAL_STATUSES:
            break
        time.sleep(10)
    else:
        print("polling timed out after 20 minutes", flush=True)
        return 1

    save_json(output_dir / "final-response.json", redact_signed_urls(final_response))
    if normalized_status(final_response) != "succeeded":
        final_payload = unwrap(final_response)
        print(f"terminal failure: {final_payload.get('error') or final_payload.get('err_msg')}", flush=True)
        return 1

    final_payload = unwrap(final_response)
    generation_result = final_payload.get("result") if isinstance(final_payload.get("result"), dict) else {}
    content = final_payload.get("content") or generation_result.get("content") or {}
    checks = {}
    for field, filename in (("video_url", "output.mp4"), ("last_frame_url", "last-frame.jpg")):
        url = content.get(field)
        if not url:
            checks[field] = {"present": False}
            print(f"artifact: {field}=missing", flush=True)
            continue
        try:
            download_result = download(url, output_dir / filename)
            checks[field] = {"present": True, **download_result}
            print(
                f"artifact: {field} http={download_result['http_status']} "
                f"bytes={download_result['content_length']} type={download_result['content_type']}",
                flush=True,
            )
        except Exception as error:  # noqa: BLE001 - smoke test should retain diagnostic details
            checks[field] = {"present": True, "download_error": repr(error)}
            print(f"artifact: {field} download_error={error!r}", flush=True)

    summary = {
        "task_id": task_id,
        "final_status": normalized_status(final_response),
        "model": final_payload.get("model") or generation_result.get("model"),
        "resolution": final_payload.get("resolution") or generation_result.get("resolution"),
        "ratio": final_payload.get("ratio") or generation_result.get("ratio"),
        "duration": final_payload.get("duration") or generation_result.get("duration"),
        "generate_audio": final_payload.get("generate_audio", generation_result.get("generate_audio")),
        "usage": final_payload.get("usage"),
        "poll_count": poll_count,
        "elapsed_s": round(time.monotonic() - started, 1),
        "artifacts": checks,
    }
    save_json(output_dir / "summary.json", summary)
    print("summary=" + json.dumps(summary, ensure_ascii=False), flush=True)
    return 0 if checks.get("video_url", {}).get("http_status") == 200 else 1


if __name__ == "__main__":
    raise SystemExit(main())
