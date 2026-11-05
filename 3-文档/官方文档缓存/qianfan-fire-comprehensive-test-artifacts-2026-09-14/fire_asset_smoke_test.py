#!/usr/bin/env python3
"""End-to-end CRUD smoke test for Qianfan Fire/Fire2 asset management APIs."""

from __future__ import annotations

import json
import os
import sys
import time
import urllib.parse
from datetime import datetime, timezone
from pathlib import Path

from fire_smoke_test import redact_signed_urls, request_json


BASE_URL = "https://qianfan.baidubce.com/beta/aigc/generations"
GROUP_URL = f"{BASE_URL}/qianfan-assets-group"
ASSET_URL = f"{BASE_URL}/qianfan-assets"
SOURCES = {
    "Image": "https://picsum.photos/id/29/1280/720",
    "Video": "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
    "Audio": "https://samplelib.com/lib/preview/mp3/sample-3s.mp3",
}


def main() -> int:
    api_key = os.environ.get("BAIDU_QIANFAN_API_KEY")
    if not api_key:
        print("BAIDU_QIANFAN_API_KEY is required", file=sys.stderr)
        return 2

    run_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    run_dir = Path("fire-asset-smoke-results") / run_id
    run_dir.mkdir(parents=True, exist_ok=False)
    print(f"run_dir={run_dir}", flush=True)

    events: list[dict] = []
    group_id: str | None = None
    asset_ids: dict[str, str] = {}
    cleanup_errors: list[str] = []

    def call(step: str, method: str, url: str, body: dict | None = None) -> dict:
        started = time.monotonic()
        http_status, response = request_json(method, url, api_key, body)
        elapsed = round(time.monotonic() - started, 3)
        safe_response = redact_signed_urls(response)
        (run_dir / f"{len(events) + 1:02d}-{step}.json").write_text(
            json.dumps(
                {"request": body, "http_status": http_status, "latency_s": elapsed, "response": safe_response},
                ensure_ascii=False,
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )
        code = response.get("code")
        ok = http_status // 100 == 2 and (code is None or code == 0)
        event = {"step": step, "ok": ok, "http_status": http_status, "code": code, "latency_s": elapsed}
        events.append(event)
        print(f"{step}: http={http_status} code={code} latency_s={elapsed} ok={ok}", flush=True)
        if not ok:
            raise RuntimeError(f"{step} failed: http={http_status} response={safe_response}")
        return response

    def get_id(response: dict) -> str:
        result = response.get("result") or response.get("data") or {}
        value = result.get("id") or result.get("Id")
        if not value:
            raise RuntimeError(f"response has no resource id: {redact_signed_urls(response)}")
        return value

    try:
        stamp = run_id.replace("T", "-").replace("Z", "")
        group_name = f"codex-fire-smoke-{stamp}"
        response = call(
            "create-group",
            "POST",
            GROUP_URL,
            {"Name": group_name, "Description": "temporary Fire asset CRUD smoke test", "GroupType": "AIGC"},
        )
        group_id = get_id(response)
        print(f"group_id={group_id}", flush=True)

        call("get-group", "GET", f"{GROUP_URL}?{urllib.parse.urlencode({'id': group_id})}")
        call(
            "list-groups",
            "POST",
            f"{GROUP_URL}/list",
            {"Filter": {"GroupIds": [group_id], "GroupType": "AIGC"}, "PageNumber": 1, "PageSize": 10},
        )
        updated_group_name = f"codex-fire-smoke-updated-{stamp}"
        call(
            "update-group",
            "PUT",
            GROUP_URL,
            {"Id": group_id, "Name": updated_group_name, "Description": "updated temporary Fire asset smoke test"},
        )
        verify_group = call("verify-updated-group", "GET", f"{GROUP_URL}?{urllib.parse.urlencode({'id': group_id})}")
        if (verify_group.get("result") or {}).get("Name") != updated_group_name:
            raise RuntimeError("group name update was not observable")

        for asset_type, source_url in SOURCES.items():
            response = call(
                f"create-{asset_type.lower()}",
                "POST",
                ASSET_URL,
                {
                    "GroupId": group_id,
                    "URL": source_url,
                    "Name": f"codex-fire-{asset_type.lower()}-{stamp}",
                    "AssetType": asset_type,
                },
            )
            asset_id = get_id(response)
            asset_ids[asset_type] = asset_id
            print(f"asset_type={asset_type} asset_id={asset_id}", flush=True)

        pending = set(asset_ids)
        poll_number = 0
        deadline = time.monotonic() + 10 * 60
        while pending and time.monotonic() < deadline:
            poll_number += 1
            for asset_type in list(pending):
                asset_id = asset_ids[asset_type]
                response = call(
                    f"poll-{asset_type.lower()}-{poll_number}",
                    "GET",
                    f"{ASSET_URL}?{urllib.parse.urlencode({'id': asset_id})}",
                )
                result = response.get("result") or {}
                status = result.get("Status") or result.get("status")
                print(f"asset_type={asset_type} status={status}", flush=True)
                if status == "Active":
                    pending.remove(asset_type)
                elif status == "Failed":
                    raise RuntimeError(f"{asset_type} preprocessing failed: {result.get('Error')}")
            if pending:
                time.sleep(5)
        if pending:
            raise RuntimeError(f"asset preprocessing timed out: {sorted(pending)}")

        list_response = call(
            "list-assets",
            "POST",
            f"{ASSET_URL}/list",
            {"Filter": {"GroupIds": [group_id], "GroupType": "AIGC"}, "PageNumber": 1, "PageSize": 10},
        )
        listed_ids = {item.get("Id") for item in (list_response.get("result") or {}).get("Items", [])}
        missing = set(asset_ids.values()) - listed_ids
        if missing:
            raise RuntimeError(f"created assets missing from list: {sorted(missing)}")

        for asset_type, asset_id in asset_ids.items():
            updated_name = f"codex-fire-{asset_type.lower()}-updated-{stamp}"
            call(
                f"update-{asset_type.lower()}",
                "PUT",
                ASSET_URL,
                {"Id": asset_id, "Name": updated_name},
            )
            update_deadline = time.monotonic() + 3 * 60
            update_poll = 0
            while time.monotonic() < update_deadline:
                update_poll += 1
                verify = call(
                    f"verify-updated-{asset_type.lower()}-{update_poll}",
                    "GET",
                    f"{ASSET_URL}?{urllib.parse.urlencode({'id': asset_id})}",
                )
                verify_result = verify.get("result") or {}
                observed_name = verify_result.get("Name")
                observed_status = verify_result.get("Status")
                print(
                    f"asset_type={asset_type} updated_name_visible={observed_name == updated_name} "
                    f"status={observed_status}",
                    flush=True,
                )
                if observed_name == updated_name and observed_status == "Active":
                    break
                if observed_status == "Failed":
                    raise RuntimeError(f"{asset_type} update reprocessing failed: {verify_result.get('Error')}")
                time.sleep(3)
            else:
                raise RuntimeError(f"{asset_type} name update was not observable within 3 minutes")

        created_asset_ids = dict(asset_ids)
        for asset_type, asset_id in list(asset_ids.items()):
            call(
                f"delete-{asset_type.lower()}",
                "DELETE",
                ASSET_URL,
                {"Id": asset_id},
            )
            del asset_ids[asset_type]

        delete_deadline = time.monotonic() + 2 * 60
        delete_poll = 0
        while time.monotonic() < delete_deadline:
            delete_poll += 1
            post_delete_assets = call(
                f"list-assets-after-delete-{delete_poll}",
                "POST",
                f"{ASSET_URL}/list",
                {
                    "Filter": {"GroupIds": [group_id], "GroupType": "AIGC"},
                    "PageNumber": 1,
                    "PageSize": 10,
                },
            )
            remaining_listed_ids = {
                item.get("Id") for item in (post_delete_assets.get("result") or {}).get("Items", [])
            }
            if not (set(created_asset_ids.values()) & remaining_listed_ids):
                break
            time.sleep(2)
        else:
            raise RuntimeError("deleted assets remained visible in list API for more than 2 minutes")

        created_group_id = group_id
        call("delete-group", "DELETE", GROUP_URL, {"Id": group_id})
        group_id = None
        group_delete_deadline = time.monotonic() + 2 * 60
        group_delete_poll = 0
        while time.monotonic() < group_delete_deadline:
            group_delete_poll += 1
            post_delete_groups = call(
                f"list-groups-after-delete-{group_delete_poll}",
                "POST",
                f"{GROUP_URL}/list",
                {
                    "Filter": {"GroupIds": [created_group_id], "GroupType": "AIGC"},
                    "PageNumber": 1,
                    "PageSize": 10,
                },
            )
            remaining_group_ids = {
                item.get("Id") for item in (post_delete_groups.get("result") or {}).get("Items", [])
            }
            if created_group_id not in remaining_group_ids:
                break
            time.sleep(2)
        else:
            raise RuntimeError("deleted group remained visible in list API for more than 2 minutes")

        summary = {
            "overall": "passed",
            "tested_asset_types": list(SOURCES),
            "created_group_id": created_group_id,
            "created_asset_ids": created_asset_ids,
            "steps": events,
            "cleanup": "all temporary assets and group deleted",
        }
        (run_dir / "summary.json").write_text(
            json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        print("overall=passed cleanup=complete", flush=True)
        return 0
    except Exception as error:  # noqa: BLE001 - retain diagnostics and clean temporary resources
        print(f"failure={error}", flush=True)
        for asset_type, asset_id in list(asset_ids.items()):
            try:
                call(
                    f"cleanup-delete-{asset_type.lower()}",
                    "DELETE",
                    ASSET_URL,
                    {"Id": asset_id},
                )
                del asset_ids[asset_type]
            except Exception as cleanup_error:  # noqa: BLE001
                cleanup_errors.append(f"asset {asset_id}: {cleanup_error}")
        if group_id:
            try:
                call("cleanup-delete-group", "DELETE", GROUP_URL, {"Id": group_id})
                group_id = None
            except Exception as cleanup_error:  # noqa: BLE001
                cleanup_errors.append(f"group {group_id}: {cleanup_error}")
        summary = {
            "overall": "failed",
            "error": str(error),
            "remaining_group_id": group_id,
            "remaining_asset_ids": asset_ids,
            "cleanup_errors": cleanup_errors,
            "steps": events,
        }
        (run_dir / "summary.json").write_text(
            json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
