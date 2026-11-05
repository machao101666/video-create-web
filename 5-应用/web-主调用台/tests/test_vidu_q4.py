"""Q4 请求拼装和日志回归测试：HTTP 全部替换为 mock，不访问上游。"""
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch


WEB_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WEB_DIR))
spec = importlib.util.spec_from_file_location("maas_web_q4_tests", WEB_DIR / "app.py")
web = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = web
spec.loader.exec_module(web)


class ViduQ4Tests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        patches = [
            patch.object(web, "LOG_DIR", directory.name),
            patch.object(web.vidu_client, "_LOG_DIR", directory.name),
            patch.dict(web.CONFIG, {}, clear=True),
            patch("requests.sessions.Session.request", side_effect=AssertionError("禁止访问上游")),
        ]
        for item in patches:
            item.start()
            self.addCleanup(item.stop)
        fake = Mock(status_code=200)
        fake.json.return_value = {"task_id": "offline-task", "state": "created"}
        http = patch.object(web.vidu_client.requests, "request", return_value=fake)
        self.http = http.start()
        self.addCleanup(http.stop)
        self.client = web.app.test_client()

    def post(self, action, payload, section="viduq4-preview"):
        return self.client.post("/api/vidu/" + action, json={
            **payload,
            "_auth": {"api_key": "offline-placeholder", "base_url": "https://api.vidu.cn"},
            "_navigation": {"source": "vidu", "section": section},
        })

    def assert_request(self, path, payload):
        args, kwargs = self.http.call_args
        self.assertEqual(args, ("POST", "https://api.vidu.cn" + path))
        self.assertEqual(json.loads(kwargs["data"]), payload)
        self.assertEqual(kwargs["headers"]["Authorization"], "Token offline-placeholder")

    def test_image_all_documented_fields_keep_wire_types(self):
        payload = {
            "model": "viduq4-preview", "images": ["data:image/png;base64,QUJD"],
            "prompt": "图生视频", "is_rec": False, "duration": 16, "resolution": "4K",
            "audio": False, "seed": 0, "payload": "opaque", "watermark": False,
            "wm_position": 4, "wm_url": "https://example.invalid/wm.png",
            "meta_data": '{"Label":"q4"}', "callback_url": "https://example.invalid/callback",
        }
        response = self.post("create_q4_img2video", payload)
        self.assertEqual(response.status_code, 200)
        self.assert_request("/ent/v2/img2video", payload)
        record = response.get_json()
        self.assertEqual(record["navigation"], {"source": "vidu", "section": "viduq4-preview"})
        with open(record["response"]["_log_file"], encoding="utf-8") as stream:
            self.assertEqual(json.load(stream)["navigation"], record["navigation"])

    def test_image_optional_fields_stay_omitted(self):
        payload = {"model": "viduq4-preview", "images": ["https://example.invalid/first.png"]}
        self.assertEqual(self.post("create_q4_img2video", payload).status_code, 200)
        self.assert_request("/ent/v2/img2video", payload)

    def test_reference_all_documented_fields(self):
        payload = {
            "model": "viduq4-preview", "prompt": "参考图1使用参考音频1说话",
            "images": ["https://example.invalid/a.png", "https://example.invalid/b.png"],
            "sounds": ["https://example.invalid/a.mp3"], "audio": True,
            "duration": 3, "aspect_ratio": "9:16", "resolution": "2K", "seed": 0,
            "payload": "reference", "watermark": True, "wm_position": 1,
            "wm_url": "https://example.invalid/wm.png", "meta_data": '{"Label":"reference"}',
            "callback_url": "https://example.invalid/callback",
        }
        self.assertEqual(self.post("create_q4_reference2video", payload).status_code, 200)
        self.assert_request("/ent/v2/reference2video", payload)

    def test_q4_rejects_undeclared_action_arguments(self):
        payload = {"model": "viduq4-preview", "images": ["https://example.invalid/a.png"]}
        self.assertEqual(self.post("create_q4_img2video", {**payload, "bgm": True}).status_code, 400)
        self.assertEqual(self.post("create_q4_reference2video", payload).status_code, 400)
        self.http.assert_not_called()

    def test_legacy_image_request_is_unchanged(self):
        payload = {"model": "viduq3-pro", "images": ["https://example.invalid/a.png"], "bgm": True}
        self.assertEqual(self.post("create_img2video", payload, "viduq3-pro").status_code, 200)
        self.assert_request("/ent/v2/img2video", payload)

    def test_query_and_both_log_filter_dimensions(self):
        response = self.post("query_task", {"task_id": "offline-task"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.http.call_args.args,
                         ("GET", "https://api.vidu.cn/ent/v2/tasks/offline-task/creations"))
        self.assertIsNone(self.http.call_args.kwargs["data"])
        self.post("query_task", {"task_id": "offline-legacy"}, "viduq3-pro")
        self.assertEqual(len(self.client.get("/api/logs?source=vidu").get_json()["files"]), 2)
        for query in ["section=viduq4-preview", "source=vidu&section=viduq4-preview"]:
            self.assertEqual(len(self.client.get("/api/logs?" + query).get_json()["files"]), 1)
        self.assertEqual(self.client.get("/api/logs?source=kling&section=viduq4-preview").get_json()["files"], [])


if __name__ == "__main__":
    unittest.main()
