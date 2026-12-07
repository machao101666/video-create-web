"""百度蒸汽机客户端离线契约测试：只验证签名、路径和字段透传，不访问真实上游。"""
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch


ROOT = Path(__file__).resolve().parents[3]
CLIENT_PATH = ROOT / "1-接口调用" / "原厂直连" / "miaoxiang" / "miaoxiang_client.py"
spec = importlib.util.spec_from_file_location("miaoxiang_test_client", CLIENT_PATH)
client_module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = client_module
spec.loader.exec_module(client_module)


class MiaoxiangClientTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.log_patch = patch.object(client_module, "_LOG_DIR", self.temp.name)
        self.log_patch.start()
        self.addCleanup(self.log_patch.stop)
        self.fake = Mock(status_code=200)
        self.fake.json.return_value = {"err_no": 0, "data": {"task_id": "offline-task"}}
        self.http_patch = patch.object(client_module.requests, "request", return_value=self.fake)
        self.http = self.http_patch.start()
        self.addCleanup(self.http_patch.stop)
        self.time_patch = patch.object(client_module.time, "time", return_value=1700000000)
        self.time_patch.start()
        self.addCleanup(self.time_patch.stop)
        self.client = client_module.MiaoxiangClient(
            ak="ak-demo", sk="sk-demo", base_url="http://miaoxiang.invalid")

    def body(self):
        return json.loads(self.http.call_args.kwargs["data"])

    def test_document_signature_and_video_submission(self):
        self.client.create_video_task(
            "Shadow-t2v", "offline prompt", video_ratio="16:9",
            duration=8, need_watermark=False, request_id=12)
        headers = self.http.call_args.kwargs["headers"]
        expected_crc = client_module.zlib.crc32(b"ak-demo1700000000sk-demo") & 0xffffffff
        self.assertEqual(headers["Authorization"],
                         f"gips-auth-v1/ak-demo/1700000000/1702592000/{expected_crc}")
        self.assertEqual(self.http.call_args.args[:2],
                         ("POST", "http://miaoxiang.invalid/api/v2/miaoying"))
        self.assertEqual(self.body(), {
            "model_name": "Shadow-t2v", "prompt": "offline prompt",
            "video_ratio": "16:9", "duration": 8,
            "need_watermark": False, "request_id": 12,
        })

    def test_all_four_document_paths_and_arrays(self):
        self.client.query_video_task("task-1", request_id=9)
        self.assertEqual(self.http.call_args.args[1],
                         "http://miaoxiang.invalid/api/v2/miaoyingQuery")
        self.client.create_text_to_image("draw", image_quality="high", not_need_url=True)
        self.assertEqual(self.http.call_args.args[1],
                         "http://miaoxiang.invalid/api/v2/imagecreate")
        self.client.create_image_to_image(
            "edit", image_arr=["data:image/png;base64,a,b"],
            image_arr_url=["http://gips.invalid/a.png"], request_id=0)
        self.assertEqual(self.http.call_args.args[1],
                         "http://miaoxiang.invalid/api/v2/imageEdit")
        self.assertEqual(self.body()["image_arr"], ["data:image/png;base64,a,b"])
        self.assertEqual(self.body()["request_id"], 0)

    def test_missing_addr_is_reported_before_transport(self):
        client = client_module.MiaoxiangClient(ak="a", sk="s", base_url="")
        with self.assertRaises(ValueError):
            client.query_video_task("task-1")
        self.http.assert_not_called()


if __name__ == "__main__":
    unittest.main()

