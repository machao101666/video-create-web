"""Fire/Fire2 V1 请求和日志回归。HTTP 全部替换为 mock，禁止访问上游。"""
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch

WEB_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WEB_DIR))
spec = importlib.util.spec_from_file_location("maas_fire_split_tests", WEB_DIR / "app.py")
web = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = web
spec.loader.exec_module(web)


class FireSplitTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        fake = Mock(status_code=200)
        fake.json.return_value = {"data": {"task_id": "offline-task", "task_status": "submitted"}}
        for item in [
            patch.object(web, "LOG_DIR", directory.name),
            patch.object(web.qianfan_client, "_LOG_DIR", directory.name),
            patch.dict(web.CONFIG, {}, clear=True),
            patch("requests.sessions.Session.request", side_effect=AssertionError("禁止访问上游")),
        ]:
            item.start()
            self.addCleanup(item.stop)
        item = patch.object(web.qianfan_client.requests, "request", return_value=fake)
        self.http = item.start()
        self.addCleanup(item.stop)
        self.client = web.app.test_client()

    def post(self, action, payload):
        return self.client.post("/api/qianfan/" + action, json={
            **payload, "_auth": {"api_key": "offline-placeholder"},
            "_navigation": {"source": "qianfan_old", "section": "qianfan"},
        })

    def assert_create(self, action, payload):
        response = self.post(action, payload)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.http.call_args.args, ("POST", "https://qianfan.baidubce.com/beta/video/generations/qianfan-video/fireseries"))
        self.assertEqual(json.loads(self.http.call_args.kwargs["data"]), payload)
        record = response.get_json()
        self.assertEqual(record["action"], action)
        self.assertEqual(record["navigation"], {"source": "qianfan_old", "section": "qianfan"})
        with open(record["response"]["_log_file"], encoding="utf-8") as stream:
            self.assertEqual(json.load(stream)["navigation"], record["navigation"])

    def test_fire_documented_fields(self):
        self.assert_create("create_fire_task", {
            "model": "S2.0-Mini", "content": [{"type": "text", "text": "海面"}],
            "return_last_frame": False, "generate_audio": False, "tools": {"type": "web_search"},
            "resolution": "720p", "ratio": "16:9", "duration": 15, "watermark": False,
        })

    def test_fire2_documented_fields(self):
        self.assert_create("create_fire2_task", {
            "model": "S2.5", "content": [{"type": "video_url", "role": "reference_video",
                                        "video_url": {"url": "https://example.invalid/input.mov"}}],
            "return_last_frame": False, "execution_expires_after": 3600, "resolution": "1080p",
            "ratio": "adaptive", "duration": -1, "watermark": False, "generate_audio": False,
            "omni_reference_task_type": "edit", "output_format": "mov", "tools": {"type": "web_search"},
        })

    def test_optional_fields_remain_omitted(self):
        for action, model in [("create_fire_task", "S2.0"), ("create_fire2_task", "S2.5")]:
            with self.subTest(action=action):
                self.assert_create(action, {"model": model, "content": [{"type": "text", "text": "云海"}]})

    def test_models_and_undocumented_creation_arguments_do_not_cross(self):
        content = [{"type": "text", "text": "云海"}]
        for action, model, extra in [
            ("create_fire_task", "S2.5", {}), ("create_fire2_task", "S2.0", {}),
            ("create_fire_task", "S2.0", {"output_format": "mov"}),
            ("create_fire_task", "S2.0", {"execution_expires_after": 3600}),
            ("create_fire2_task", "S2.5", {"priority": 1}),
            ("create_fire2_task", "S2.5", {"seed": 0}),
        ]:
            with self.subTest(action=action, model=model, extra=extra):
                self.assertEqual(self.post(action, {"model": model, "content": content, **extra}).status_code, 400)
        self.http.assert_not_called()

    def test_fire2_list_keeps_filter_names_and_repeated_task_ids(self):
        response = self.post("list_fire2_tasks", {
            "page_num": 1, "page_size": 500, "filter_status": "running", "filter_model": "endpoint-demo",
            "model": "S2.5", "filter_service_tier": "flex", "filter_task_ids": ["task-a", "task-b"],
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.http.call_args.args, ("GET", "https://qianfan.baidubce.com/beta/video/generations/qianfan-video/fireseries/list"))
        self.assertCountEqual(self.http.call_args.kwargs["params"], [
            ("page_num", 1), ("page_size", 500), ("filter.status", "running"), ("filter.model", "endpoint-demo"),
            ("model", "S2.5"), ("filter.service_tier", "flex"), ("filter.task_ids", "task-a"), ("filter.task_ids", "task-b"),
        ])
        self.assertIsNone(self.http.call_args.kwargs["data"])

    def test_query_and_delete_use_shared_documented_transport(self):
        self.assertEqual(self.post("query_task", {"task_id": "task-a"}).status_code, 200)
        self.assertEqual(dict(self.http.call_args.kwargs["params"]), {"task_id": "task-a"})
        self.assertEqual(self.post("delete_task", {"task_id": "task-a"}).status_code, 200)
        self.assertEqual(self.http.call_args.args[0], "DELETE")
        self.assertEqual(json.loads(self.http.call_args.kwargs["data"]), {"task_id": "task-a"})


if __name__ == "__main__":
    unittest.main()
