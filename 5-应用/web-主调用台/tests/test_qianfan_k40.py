"""千帆 K4.0 V2 五类接口的离线契约回归。"""
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch


WEB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WEB))
spec = importlib.util.spec_from_file_location("maas_k40_tests", WEB / "app.py")
web = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = web
spec.loader.exec_module(web)
import verified_api


class QianfanK40Tests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        fake = Mock(status_code=200)
        fake.json.return_value = {"task_id": "offline-task", "status": "submitted"}
        patches = [
            patch.object(web, "LOG_DIR", self.temp.name),
            patch.object(web.qianfan_k40_client, "_LOG_DIR", self.temp.name),
            patch.dict(web.CONFIG, {}, clear=True),
            patch("requests.sessions.Session.request", side_effect=AssertionError("禁止访问上游")),
        ]
        for item in patches:
            item.start()
            self.addCleanup(item.stop)
        http_patch = patch.object(web.qianfan_k40_client.requests, "request", return_value=fake)
        self.http = http_patch.start()
        self.addCleanup(http_patch.stop)
        self.client = web.app.test_client()

    def post(self, action, payload):
        return self.client.post("/api/qianfan_k40/" + action, json={
            **payload,
            "_auth": {"api_key": "offline-placeholder"},
            "_navigation": {"source": "qianfan_new", "section": "qianfan_k40"},
        })

    def body(self):
        raw = self.http.call_args.kwargs.get("data")
        return json.loads(raw) if raw is not None else None

    def test_catalog_contains_all_five_k40_capabilities(self):
        actions = verified_api.load_catalog()["providers"]["qianfan_k40"]["actions"]
        self.assertEqual(len(actions), 15)
        self.assertEqual(actions["create_text_to_video"]["path"], "/v2/mm/k/text-to-video/k-4-0")
        self.assertEqual(actions["create_image_to_video"]["path"], "/v2/mm/k/image-to-video/k-4-0")
        self.assertEqual(actions["create_omni_video"]["path"], "/v2/mm/k/omni-video/k-4-0")
        self.assertEqual(actions["create_element"]["path"], "/v2/mm/k/general/advanced-custom-elements")
        self.assertEqual(actions["create_voice"]["path"], "/v2/mm/k/general/custom-voices")

    def test_video_create_preserves_nested_fields_and_false(self):
        response = self.post("create_omni_video", {
            "contents": [
                {"type": "prompt", "text": "镜头从窗边推近"},
                {"type": "feature_video", "url": "https://example.invalid/a.mp4", "id": "video_1"},
                {"type": "voice", "voice_id": "voice-1", "id": "voice_1"},
            ],
            "settings_audio": "native",
            "settings_resolution": "1080p",
            "settings_aspect_ratio": "adaptive",
            "settings_duration": 5,
            "options_watermark_info_enabled": False,
        })
        self.assertEqual(response.status_code, 200, response.get_json())
        self.assertEqual(self.http.call_args.args[:2], (
            "POST", "https://qianfan.baidubce.com/v2/mm/k/omni-video/k-4-0"))
        body = self.body()
        self.assertEqual(body["settings"], {
            "audio": "native", "resolution": "1080p",
            "aspect_ratio": "adaptive", "duration": 5,
        })
        self.assertIs(body["options"]["watermark_info"]["enabled"], False)
        self.assertEqual(body["contents"][1]["id"], "video_1")

    def test_task_query_uses_csv_and_cursor_list_uses_json_body(self):
        response = self.post("query_tasks", {"task_ids": ["a", "b"]})
        self.assertEqual(response.status_code, 200, response.get_json())
        self.assertEqual(self.http.call_args.args[:2], ("GET", "https://qianfan.baidubce.com/v2/mm/k/tasks"))
        self.assertEqual(self.http.call_args.kwargs["params"], [("task_ids", "a,b")])
        self.assertIsNone(self.http.call_args.kwargs["data"])

        response = self.post("list_tasks", {
            "start_time": "1781193600000", "limit": 500,
            "filters": [{"key": "product_type", "values": ["video"]}],
        })
        self.assertEqual(response.status_code, 200, response.get_json())
        self.assertEqual(self.body(), {
            "start_time": "1781193600000", "limit": 500,
            "filters": [{"key": "product_type", "values": ["video"]}],
        })

    def test_subject_and_voice_paths_quote_ids_and_enforce_one_of(self):
        response = self.post("get_element", {"task_id": "a/b ?"})
        self.assertEqual(response.status_code, 200, response.get_json())
        self.assertTrue(self.http.call_args.args[1].endswith("/a%2Fb%20%3F"))

        response = self.post("create_voice", {"voice_name": "旁白", "voice_url": "https://example.invalid/a.mp3"})
        self.assertEqual(response.status_code, 200, response.get_json())
        self.assertEqual(self.body(), {"voice_name": "旁白", "voice_url": "https://example.invalid/a.mp3"})

        self.http.reset_mock()
        response = self.post("create_voice", {"voice_name": "旁白"})
        self.assertEqual(response.status_code, 400)
        self.http.assert_not_called()
        response = self.post("create_voice", {
            "voice_name": "旁白", "voice_url": "a", "video_id": "b",
        })
        self.assertEqual(response.status_code, 400)
        self.http.assert_not_called()


if __name__ == "__main__":
    unittest.main()
