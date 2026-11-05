#!/usr/bin/env python3
"""Capability-matrix test for Baidu Qianfan Fire-series video APIs.

The script intentionally persists no API key and strips query parameters from
temporary result URLs before saving responses. It exercises each documented
input combination and parameter enum at least once; it is not a Cartesian
product test of every possible parameter combination.
"""

from __future__ import annotations

import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from fire_smoke_test import redact_signed_urls, unwrap


API_URL = "https://qianfan.baidubce.com/beta/video/generations/qianfan-video/fireseries"
IMAGE_1 = "https://picsum.photos/id/27/1280/720"
IMAGE_2 = "https://picsum.photos/id/28/1280/720"
IMAGE_3 = "https://picsum.photos/id/29/1280/720"
SMALL_IMAGE = "https://picsum.photos/id/29/100/100"
VIDEO = "https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
AUDIO = "https://samplelib.com/lib/preview/mp3/sample-3s.mp3"
TERMINAL = {"succeeded", "failed", "cancelled", "expired", "terminated"}


def text(value: str) -> dict[str, Any]:
    return {"type": "text", "text": value}


def image(url: str, role: str) -> dict[str, Any]:
    return {"type": "image_url", "image_url": {"url": url}, "role": role}


def video(url: str = VIDEO) -> dict[str, Any]:
    return {"type": "video_url", "video_url": {"url": url}, "role": "reference_video"}


def audio(url: str = AUDIO) -> dict[str, Any]:
    return {"type": "audio_url", "audio_url": {"url": url}, "role": "reference_audio"}


def base_body(
    model: str,
    content: list[dict[str, Any]],
    *,
    resolution: str = "480p",
    ratio: str = "16:9",
    duration: int = 4,
    generate_audio: bool = False,
    return_last_frame: bool = False,
    watermark: bool = False,
    **extra: Any,
) -> dict[str, Any]:
    body = {
        "model": model,
        "content": content,
        "return_last_frame": return_last_frame,
        "generate_audio": generate_audio,
        "ratio": ratio,
        "duration": duration,
        "resolution": resolution,
        "watermark": watermark,
    }
    body.update(extra)
    return body


POSITIVE_CASES: list[dict[str, Any]] = [
    {
        "name": "text_only_fast_1x1",
        "features": ["text-only", "S2.0-Fast", "1:1", "watermark=false", "return_last=false"],
        "body": base_body(
            "S2.0-Fast",
            [text("写实电影感的晨雾森林，镜头平稳向前移动，树叶轻微摇曳，无人物、文字或标志。")],
            ratio="1:1",
        ),
    },
    {
        "name": "text_only_s20_720p_audio_watermark_7s",
        "features": ["S2.0", "720p", "4:3", "duration=7", "generate_audio", "watermark", "return_last"],
        "body": base_body(
            "S2.0",
            [text("宁静海岸日出，海浪缓慢拍岸，镜头从礁石平稳抬升；生成自然海浪环境声，不出现人物或品牌。")],
            resolution="720p",
            ratio="4:3",
            duration=7,
            generate_audio=True,
            return_last_frame=True,
            watermark=True,
        ),
    },
    {
        "name": "first_last_frame",
        "features": ["first-frame", "last-frame"],
        "body": base_body(
            "S2.0-Mini",
            [
                text("从〖图片 1〗自然过渡到〖图片 2〗，采用稳定的电影感镜头，保持景物写实，不添加文字或人物。"),
                image(IMAGE_3, "first_frame"),
                image(IMAGE_2, "last_frame"),
            ],
        ),
    },
    {
        "name": "multi_reference_image_3x4",
        "features": ["multi-reference-image", "3:4"],
        "body": base_body(
            "S2.0-Mini",
            [
                text("综合三张参考图的自然风景元素，生成连贯写实的旅行电影镜头，无人物、文字或标志。"),
                image(IMAGE_1, "reference_image"),
                image(IMAGE_2, "reference_image"),
                image(IMAGE_3, "reference_image"),
            ],
            ratio="3:4",
        ),
    },
    {
        "name": "reference_video",
        "features": ["reference-video"],
        "body": base_body(
            "S2.0-Mini",
            [text("沿用〖视频 1〗的运镜节奏，生成稳定写实的自然风景短片，无文字或标志。"), video()],
        ),
    },
    {
        "name": "image_audio_9x16",
        "features": ["image+audio", "reference-audio", "9:16", "generate_audio"],
        "body": base_body(
            "S2.0-Mini",
            [
                text("使用〖图片 1〗作为视觉参考、〖音频 1〗作为背景音，生成竖屏写实风景短片。"),
                image(IMAGE_1, "reference_image"),
                audio(),
            ],
            ratio="9:16",
            generate_audio=True,
        ),
    },
    {
        "name": "image_video_21x9",
        "features": ["image+video", "21:9"],
        "body": base_body(
            "S2.0-Mini",
            [
                text("使用〖图片 1〗的色彩和〖视频 1〗的运镜，生成超宽幅自然风景短片。"),
                image(IMAGE_2, "reference_image"),
                video(),
            ],
            ratio="21:9",
        ),
    },
    {
        "name": "video_audio_4x3",
        "features": ["video+audio", "4:3", "generate_audio"],
        "body": base_body(
            "S2.0-Mini",
            [
                text("沿用〖视频 1〗的镜头节奏，并使用〖音频 1〗作为背景音，生成写实自然短片。"),
                video(),
                audio(),
            ],
            ratio="4:3",
            generate_audio=True,
        ),
    },
    {
        "name": "image_video_audio",
        "features": ["image+video+audio", "generate_audio"],
        "body": base_body(
            "S2.0-Mini",
            [
                text("融合〖图片 1〗的场景、〖视频 1〗的运动和〖音频 1〗的背景音，生成写实风景短片。"),
                image(IMAGE_3, "reference_image"),
                video(),
                audio(),
            ],
            ratio="3:4",
            generate_audio=True,
        ),
    },
    {
        "name": "web_search_tool",
        "features": ["tools.web_search"],
        "body": base_body(
            "S2.0-Mini",
            [text("生成一段写实的西湖清晨风景短片，天气和季节细节自然，不出现人物、文字或品牌。")],
            ratio="9:16",
            tools={"type": "web_search"},
        ),
    },
    {
        "name": "s20_1080p",
        "features": ["1080p"],
        "body": base_body(
            "S2.0",
            [text("写实雪山湖泊航拍镜头，水面轻微波动，云层缓慢移动，无人物、文字或标志。")],
            resolution="1080p",
            ratio="1:1",
        ),
    },
    {
        "name": "s20_4k",
        "features": ["4k"],
        "body": base_body(
            "S2.0",
            [text("写实海岸悬崖的电影级远景，镜头缓慢横移，光影自然，无人物、文字或标志。")],
            resolution="4k",
        ),
    },
    {
        "name": "duration_15s",
        "features": ["duration=15"],
        "body": base_body(
            "S2.0-Mini",
            [text("写实森林溪流，镜头连续平稳前进，光线和树叶自然变化，无人物、文字或标志。")],
            duration=15,
        ),
    },
    {
        "name": "execution_timeout_1s",
        "features": ["execution_expires_after=1", "expected-expiry-or-validation"],
        "allow_terminal": ["expired", "failed"],
        "body": base_body(
            "S2.0-Mini",
            [text("写实草原日落，镜头缓慢推进，无人物、文字或标志。")],
            execution_expires_after=1,
        ),
    },
]


NEGATIVE_CASES: list[dict[str, Any]] = [
    {"name": "missing_model", "body": {"content": [text("测试")] }},
    {"name": "invalid_model", "body": base_body("S2.0-Unknown", [text("测试")])},
    {"name": "missing_content", "body": {"model": "S2.0-Mini"}},
    {"name": "empty_content", "body": base_body("S2.0-Mini", [])},
    {"name": "duration_below_min", "body": base_body("S2.0-Mini", [text("测试")], duration=3)},
    {"name": "duration_above_max", "body": base_body("S2.0-Mini", [text("测试")], duration=16)},
    {"name": "invalid_ratio", "body": base_body("S2.0-Mini", [text("测试")], ratio="2:1")},
    {"name": "invalid_resolution", "body": base_body("S2.0-Mini", [text("测试")], resolution="360p")},
    {"name": "text_over_2500_chars", "body": base_body("S2.0-Mini", [text("风" * 2501)])},
    {
        "name": "invalid_content_type",
        "body": base_body("S2.0-Mini", [{"type": "document", "text": "测试"}]),
    },
    {
        "name": "image_below_min_dimension",
        "body": base_body("S2.0-Mini", [text("保持画面稳定"), image(SMALL_IMAGE, "first_frame")]),
    },
]


def normalize_status(response: dict[str, Any]) -> str | None:
    payload = unwrap(response)
    raw = payload.get("status") or payload.get("task_status")
    if isinstance(raw, str):
        raw = raw.lower()
    return {
        "submitted": "queued",
        "processing": "running",
        "success": "succeeded",
        "completed": "succeeded",
        "terminated": "terminated",
    }.get(raw, raw)


def task_id_from(response: dict[str, Any]) -> str | None:
    if "error" in response:
        return None
    payload = unwrap(response)
    value = payload.get("task_id") or payload.get("id")
    if isinstance(value, str) and value.startswith("as-"):
        return None
    return value


def request_json(
    method: str, url: str, api_key: str, body: dict[str, Any] | None = None, timeout: int = 60
) -> tuple[int, dict[str, Any]]:
    data = None if body is None else json.dumps(body, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "qianfan-fire-comprehensive-test/1.0",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            raw = response.read().decode("utf-8", errors="replace")
            return response.status, json.loads(raw) if raw else {}
    except urllib.error.HTTPError as error:
        raw = error.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(raw)
        except json.JSONDecodeError:
            parsed = {"raw_body": raw[:4000]}
        return error.code, parsed
    except Exception as error:  # noqa: BLE001 - evidence collection must continue
        return 0, {"transport_error": repr(error)}


def save_json(path: Path, value: Any) -> None:
    path.write_text(
        json.dumps(redact_signed_urls(value), ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


def download(url: str, path: Path) -> dict[str, Any]:
    request = urllib.request.Request(url, headers={"User-Agent": "qianfan-fire-comprehensive-test/1.0"})
    with urllib.request.urlopen(request, timeout=300) as response, path.open("wb") as output:
        total = 0
        while chunk := response.read(1024 * 1024):
            output.write(chunk)
            total += len(chunk)
        return {
            "http_status": response.status,
            "content_type": response.headers.get("Content-Type"),
            "content_length": total,
            "source_url": redact_signed_urls(response.geturl()),
        }


def ffprobe(path: Path) -> dict[str, Any]:
    completed = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            (
                "format=format_name,duration,size:"
                "stream=index,codec_type,codec_name,width,height,pix_fmt,"
                "sample_aspect_ratio,display_aspect_ratio,avg_frame_rate,nb_frames"
            ),
            "-of",
            "json",
            str(path),
        ],
        check=False,
        capture_output=True,
        text=True,
    )
    if completed.returncode:
        return {"returncode": completed.returncode, "stderr": completed.stderr[:4000]}
    return json.loads(completed.stdout)


def ratio_number(value: str) -> float:
    left, right = value.split(":", 1)
    return float(left) / float(right)


def media_checks(body: dict[str, Any], probe: dict[str, Any], content: dict[str, Any]) -> dict[str, Any]:
    video_streams = [stream for stream in probe.get("streams", []) if stream.get("codec_type") == "video"]
    audio_streams = [stream for stream in probe.get("streams", []) if stream.get("codec_type") == "audio"]
    result: dict[str, Any] = {
        "video_stream_present": bool(video_streams),
        "audio_stream_count": len(audio_streams),
        "audio_expectation_met": bool(audio_streams) == bool(body.get("generate_audio", False)),
        "last_frame_present": bool(content.get("last_frame_url")),
        "last_frame_expectation_met": bool(content.get("last_frame_url"))
        == bool(body.get("return_last_frame", False)),
    }
    if video_streams:
        stream = video_streams[0]
        width, height = stream.get("width"), stream.get("height")
        if width and height:
            actual = width / height
            expected = ratio_number(body["ratio"])
            result.update(
                {
                    "actual_dimensions": f"{width}x{height}",
                    "actual_ratio": round(actual, 6),
                    "requested_ratio": body["ratio"],
                    "ratio_relative_error": round(abs(actual - expected) / expected, 6),
                    "ratio_within_2_percent": abs(actual - expected) / expected <= 0.02,
                }
            )
    try:
        actual_duration = float((probe.get("format") or {}).get("duration"))
        result["actual_duration_s"] = actual_duration
        result["duration_within_1s"] = abs(actual_duration - int(body["duration"])) <= 1.0
    except (TypeError, ValueError):
        result["duration_within_1s"] = False
    return result


def main() -> int:
    api_key = os.environ.get("BAIDU_QIANFAN_API_KEY")
    if not api_key:
        print("BAIDU_QIANFAN_API_KEY is required", file=sys.stderr)
        return 2

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    run_dir = Path("fire-comprehensive-results") / run_id
    run_dir.mkdir(parents=True, exist_ok=False)
    save_json(
        run_dir / "test-matrix.json",
        {
            "scope_note": "one test per public capability/enum, not a Cartesian product",
            "positive_cases": POSITIVE_CASES,
            "negative_cases": NEGATIVE_CASES,
            "source_media": {
                "images": [IMAGE_1, IMAGE_2, IMAGE_3],
                "video": VIDEO,
                "audio": AUDIO,
            },
        },
    )
    print(f"run_dir={run_dir}", flush=True)

    results: dict[str, dict[str, Any]] = {}
    active: set[str] = set()

    for case in POSITIVE_CASES:
        name = case["name"]
        case_dir = run_dir / name
        case_dir.mkdir()
        save_json(case_dir / "request.json", case["body"])
        started = time.monotonic()
        http_status, response = request_json("POST", API_URL, api_key, case["body"])
        elapsed = round(time.monotonic() - started, 3)
        task_id = task_id_from(response)
        status = normalize_status(response)
        save_json(
            case_dir / "create-response.json",
            {"http_status": http_status, "latency_s": elapsed, "response": response},
        )
        results[name] = {
            "kind": "positive",
            "features": case["features"],
            "request": case["body"],
            "create_http_status": http_status,
            "create_latency_s": elapsed,
            "create_response": redact_signed_urls(response),
            "task_id": task_id,
            "status": status,
            "timeline": [],
        }
        if http_status // 100 == 2 and task_id:
            active.add(name)
        print(
            f"create {name}: http={http_status} status={status} task_id={task_id} latency_s={elapsed}",
            flush=True,
        )

    # Submit one extra task and cancel it immediately while it should still be queued.
    cancel_name = "queued_cancel"
    cancel_dir = run_dir / cancel_name
    cancel_dir.mkdir()
    cancel_body = base_body(
        "S2.0-Mini",
        [text("写实湖面晨雾，镜头缓慢推进，无人物、文字或标志。")],
    )
    save_json(cancel_dir / "request.json", cancel_body)
    create_http, create_response = request_json("POST", API_URL, api_key, cancel_body)
    cancel_task_id = task_id_from(create_response)
    save_json(cancel_dir / "create-response.json", {"http_status": create_http, "response": create_response})
    delete_http, delete_response = (0, {"not_attempted": True})
    if cancel_task_id:
        delete_http, delete_response = request_json(
            "DELETE", API_URL, api_key, {"task_id": cancel_task_id}
        )
    save_json(cancel_dir / "cancel-response.json", {"http_status": delete_http, "response": delete_response})
    results[cancel_name] = {
        "kind": "cancel",
        "features": ["cancel-queued-task"],
        "create_http_status": create_http,
        "create_response": redact_signed_urls(create_response),
        "task_id": cancel_task_id,
        "cancel_http_status": delete_http,
        "cancel_response": redact_signed_urls(delete_response),
        "status": normalize_status(delete_response),
    }
    print(
        f"cancel {cancel_name}: create_http={create_http} task_id={cancel_task_id} "
        f"delete_http={delete_http} status={normalize_status(delete_response)}",
        flush=True,
    )

    # Validation tests should fail synchronously. Unexpectedly accepted tasks are
    # cancelled immediately to avoid unnecessary generation cost.
    for case in NEGATIVE_CASES:
        name = case["name"]
        case_dir = run_dir / f"negative-{name}"
        case_dir.mkdir()
        save_json(case_dir / "request.json", case["body"])
        http_status, response = request_json("POST", API_URL, api_key, case["body"])
        unexpected_task_id = task_id_from(response)
        record: dict[str, Any] = {
            "kind": "negative",
            "http_status": http_status,
            "response": redact_signed_urls(response),
            "rejected": http_status // 100 != 2 or not unexpected_task_id,
            "unexpected_task_id": unexpected_task_id,
        }
        save_json(case_dir / "response.json", record)
        if unexpected_task_id:
            cleanup_http, cleanup_response = request_json(
                "DELETE", API_URL, api_key, {"task_id": unexpected_task_id}
            )
            record["cleanup"] = {
                "http_status": cleanup_http,
                "response": redact_signed_urls(cleanup_response),
            }
            save_json(case_dir / "cleanup-response.json", record["cleanup"])
        results[f"negative_{name}"] = record
        print(
            f"negative {name}: http={http_status} rejected={record['rejected']} "
            f"unexpected_task_id={unexpected_task_id}",
            flush=True,
        )

    deadline = time.monotonic() + 40 * 60
    poll_number = 0
    while active and time.monotonic() < deadline:
        poll_number += 1
        for name in list(active):
            result = results[name]
            task_id = result["task_id"]
            query = urllib.parse.urlencode({"task_id": task_id})
            started = time.monotonic()
            http_status, response = request_json("GET", f"{API_URL}?{query}", api_key)
            elapsed = round(time.monotonic() - started, 3)
            status = normalize_status(response)
            event = {
                "poll": poll_number,
                "http_status": http_status,
                "latency_s": elapsed,
                "status": status,
            }
            result["timeline"].append(event)
            previous_status = result.get("status")
            result["status"] = status
            save_json(run_dir / name / "poll-timeline.json", result["timeline"])
            if http_status // 100 != 2:
                result["last_query_error"] = redact_signed_urls(response)
            else:
                result["final_response"] = redact_signed_urls(response)
            if status in TERMINAL:
                active.remove(name)
                save_json(run_dir / name / "final-response.json", response)
                print(f"terminal {name}: status={status} poll={poll_number}", flush=True)
            elif status != previous_status:
                print(f"status {name}: {previous_status} -> {status}", flush=True)
        save_json(run_dir / "live-results.json", results)
        if active:
            print(f"poll={poll_number} remaining={len(active)} names={','.join(sorted(active))}", flush=True)
            time.sleep(10)

    for name in active:
        results[name]["poll_timeout"] = True
        results[name]["status"] = "poll_timeout"
    active.clear()

    for case in POSITIVE_CASES:
        name = case["name"]
        result = results[name]
        if result.get("status") != "succeeded":
            continue
        payload = unwrap(result.get("final_response") or {})
        generation_result = payload.get("result") if isinstance(payload.get("result"), dict) else {}
        content = payload.get("content") or generation_result.get("content") or {}
        result["usage"] = payload.get("usage") or generation_result.get("usage")
        downloads: dict[str, Any] = {}
        video_url = content.get("video_url")
        if video_url:
            video_path = run_dir / name / "output.mp4"
            try:
                downloads["video"] = download(video_url, video_path)
                probe = ffprobe(video_path)
                save_json(run_dir / name / "ffprobe.json", probe)
                result["probe"] = probe
                result["media_checks"] = media_checks(case["body"], probe, content)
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
        save_json(run_dir / name / "media-validation.json", {"downloads": downloads, "checks": result.get("media_checks")})
        print(
            f"media {name}: video={bool(video_url)} checks={json.dumps(result.get('media_checks'), ensure_ascii=False)}",
            flush=True,
        )

    # Clean up all accepted positive tasks after artifacts are downloaded.
    for case in POSITIVE_CASES:
        name = case["name"]
        task_id = results[name].get("task_id")
        if not task_id:
            continue
        http_status, response = request_json("DELETE", API_URL, api_key, {"task_id": task_id})
        results[name]["cleanup"] = {
            "http_status": http_status,
            "response": redact_signed_urls(response),
        }
        save_json(run_dir / name / "cleanup-response.json", results[name]["cleanup"])
        print(f"cleanup {name}: http={http_status} status={normalize_status(response)}", flush=True)

    positive_successes = sum(results[case["name"]].get("status") == "succeeded" for case in POSITIVE_CASES)
    negative_rejections = sum(results[f"negative_{case['name']}"]["rejected"] for case in NEGATIVE_CASES)
    total_tokens = 0
    for case in POSITIVE_CASES:
        usage = results[case["name"]].get("usage") or {}
        total_tokens += usage.get("total_tokens") or 0
    summary = {
        "run_id": run_id,
        "definition_of_comprehensive": "each public capability/enum at least once; not Cartesian product",
        "positive_case_count": len(POSITIVE_CASES),
        "positive_succeeded_count": positive_successes,
        "negative_case_count": len(NEGATIVE_CASES),
        "negative_rejected_count": negative_rejections,
        "cancel_case_status": results[cancel_name].get("status"),
        "total_reported_tokens": total_tokens,
        "results": results,
    }
    save_json(run_dir / "summary.json", summary)
    print(
        "summary="
        + json.dumps(
            {
                "run_dir": str(run_dir),
                "positive_succeeded": f"{positive_successes}/{len(POSITIVE_CASES)}",
                "negative_rejected": f"{negative_rejections}/{len(NEGATIVE_CASES)}",
                "cancel_status": results[cancel_name].get("status"),
                "total_reported_tokens": total_tokens,
            },
            ensure_ascii=False,
        ),
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
