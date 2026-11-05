# coding: utf-8
"""0923 底噪问题 taskN：批量对生成的视频做「去暗水印」（腾讯云 MPS 转码）。

输入：0923底噪问题/task<N>/summary.json 里全部 video_url（默认 task1，共 10 个）
输出：0923底噪问题/task<N>-remove-watermark/task-01 … task-10/
        submit-request.json   本次提交的 MPS 参数
        submit-response.json  提交响应（含 TaskId）
        task-detail.json      终态任务详情
        download-url.txt      输出的临时下载链接
        output.mp4            去水印后的视频

用法：
    python watermark/run_remove_watermark.py          # 默认处理 task1
    python watermark/run_remove_watermark.py task2     # 处理 task2
"""
import datetime
import json
import os
import sys
import time
import urllib.request

from qcloud_cos import CosConfig, CosS3Client
from tencentcloud.common import credential
from tencentcloud.common.profile.client_profile import ClientProfile
from tencentcloud.common.profile.http_profile import HttpProfile
from tencentcloud.mps.v20190612 import mps_client, models

# ---------------- 配置（腾讯云） ----------------
SecretId = os.getenv("TENCENT_SECRET_ID", "")
SecretKey = os.getenv("TENCENT_SECRET_KEY", "")
Region = "ap-guangzhou"
Bucket = "qianfan-1435408679"
Scheme = "https"
Definition = 560006          # 去水印转码模板 ID（560005 / 560006）
MPS_ENDPOINT = "mps.tencentcloudapi.com"

ROOT = os.getenv("WATERMARK_WORK_ROOT", os.path.join(os.getcwd(), "0923底噪问题"))
POLL_INTERVAL = 5
TIMEOUT_S = 30 * 60


def w(path, obj):
    with open(path, "w", encoding="utf-8") as f:
        if isinstance(obj, str):
            f.write(obj)
        else:
            json.dump(obj, f, ensure_ascii=False, indent=2)


def download(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": "mps-dewatermark/1.0"})
    with urllib.request.urlopen(req, timeout=300) as r, open(path, "wb") as f:
        f.write(r.read())
        return r.headers.get("Content-Type"), os.path.getsize(path)


def main(task_name="task1"):
    if not SecretId or not SecretKey:
        raise RuntimeError("请先设置环境变量 TENCENT_SECRET_ID 和 TENCENT_SECRET_KEY")
    src_summary = os.path.join(ROOT, task_name, "summary.json")
    out_root = os.path.join(ROOT, "%s-remove-watermark-%d" % (task_name, Definition))
    os.makedirs(out_root, exist_ok=True)

    summary = json.load(open(src_summary, encoding="utf-8"))
    src_tasks = summary["tasks"]
    print("== 读取 %s：%d 个 video_url ==" % (src_summary, len(src_tasks)), flush=True)

    # COS 输入映射（源 URL 过期时用本地上传到 COS 的文件作为输入）
    cos_inputs = {}
    cos_map_path = os.path.join(ROOT, "cos-inputs.json")
    if os.path.exists(cos_map_path):
        cos_inputs = json.load(open(cos_map_path, encoding="utf-8"))
        print("  已加载 COS 输入映射：%d 条" % len(cos_inputs), flush=True)

    cred = credential.Credential(SecretId, SecretKey)
    http_profile = HttpProfile()
    http_profile.endpoint = MPS_ENDPOINT
    client_profile = ClientProfile()
    client_profile.httpProfile = http_profile
    client = mps_client.MpsClient(cred, Region, client_profile)

    stamp = datetime.datetime.now().strftime("%Y-%m-%d-%H-%M-%S")
    tasks = []

    print("== 提交去水印任务 ==", flush=True)
    for i, src in enumerate(src_tasks, start=1):
        d = os.path.join(out_root, "task-%02d" % i)
        os.makedirs(d, exist_ok=True)
        cos_obj = cos_inputs.get("%s#%02d" % (task_name, i))
        if not src.get("video_url") and not cos_obj:
            rec = {"idx": i, "dir": d, "src_task_id": src.get("task_id"),
                   "src_status": src.get("status"), "src_video_url": None,
                   "output_key": None, "mps_task_id": None,
                   "status": "skipped_no_video", "timeline": []}
            print("  task-%02d 跳过（源任务 %s，无 video_url）" % (i, src.get("status")), flush=True)
            tasks.append(rec)
            continue
        output_key = "/%s-remove-watermark-%d/task-%02d-%s-output.mp4" % (task_name, Definition, i, stamp)
        if cos_obj:
            input_info = {"Type": "COS",
                          "CosInputInfo": {"Bucket": Bucket, "Region": Region, "Object": cos_obj}}
            in_desc = "COS://%s" % cos_obj
        else:
            input_info = {"Type": "URL", "UrlInputInfo": {"Url": src["video_url"]}}
            in_desc = "URL"
        params = {
            "InputInfo": input_info,
            "OutputStorage": {"Type": "COS",
                              "CosOutputStorage": {"Bucket": Bucket, "Region": Region}},
            "MediaProcessTask": {"TranscodeTaskSet": [
                {"Definition": Definition, "OutputObjectPath": output_key}]},
            "SkipMateData": 1,
        }
        w(os.path.join(d, "submit-request.json"), params)
        rec = {"idx": i, "dir": d, "src_task_id": src.get("task_id"),
               "src_video_url": src.get("video_url"), "input": in_desc, "output_key": output_key,
               "mps_task_id": None, "status": "submitted", "timeline": []}
        try:
            req = models.ProcessMediaRequest()
            req.from_json_string(json.dumps(params))
            resp = client.ProcessMedia(req)
            body = json.loads(resp.to_json_string())
            w(os.path.join(d, "submit-response.json"), body)
            rec["mps_task_id"] = body.get("TaskId")
            print("  task-%02d 已提交 MPS TaskId=%s" % (i, rec["mps_task_id"]), flush=True)
        except Exception as e:
            rec["status"] = "submit_failed"
            rec["error"] = str(e)
            print("  task-%02d 提交失败: %s" % (i, e), flush=True)
        tasks.append(rec)

    print("== 轮询 MPS 任务 ==", flush=True)
    deadline = time.monotonic() + TIMEOUT_S
    pending = [t for t in tasks if t["mps_task_id"]]
    poll = 0
    while pending and time.monotonic() < deadline:
        poll += 1
        for t in list(pending):
            req2 = models.DescribeTaskDetailRequest()
            req2.from_json_string(json.dumps({"TaskId": t["mps_task_id"]}))
            try:
                detail = json.loads(client.DescribeTaskDetail(req2).to_json_string())
            except Exception as e:
                t["timeline"].append({"poll": poll, "error": str(e)})
                print("  task-%02d 查询异常: %s" % (t["idx"], e), flush=True)
                continue
            st = detail.get("Status")
            t["timeline"].append({"poll": poll, "status": st})
            if st in ("FINISH", "FAIL"):
                t["status"] = st
                w(os.path.join(t["dir"], "task-detail.json"), detail)
                pending.remove(t)
                print("  task-%02d 终态=%s" % (t["idx"], st), flush=True)
        if pending:
            print("  poll #%d 剩余 %d" % (poll, len(pending)), flush=True)
            time.sleep(POLL_INTERVAL)

    print("== 生成下载链接并落盘 ==", flush=True)
    cos = CosS3Client(CosConfig(Region=Region, SecretId=SecretId, SecretKey=SecretKey,
                                Token=None, Scheme=Scheme))
    for t in tasks:
        if t["status"] != "FINISH":
            continue
        key = t["output_key"].lstrip("/")
        # 优先用任务详情里返回的实际输出路径
        try:
            detail = json.load(open(os.path.join(t["dir"], "task-detail.json"), encoding="utf-8"))
            rs = detail.get("MediaProcessResultSet") or []
            for item in rs:
                out = (item.get("TranscodeTask") or {}).get("Output") or {}
                if out.get("Path"):
                    key = out["Path"].lstrip("/")
                    break
        except Exception:
            pass
        try:
            url = cos.get_presigned_download_url(Bucket=Bucket, Key=key, Expired=3600)
            w(os.path.join(t["dir"], "download-url.txt"), url)
            ct, size = download(url, os.path.join(t["dir"], "output.mp4"))
            t["output_object"] = key
            t["content_type"] = ct
            t["bytes"] = size
            print("  task-%02d 已下载 %s (%.1f MB)" % (t["idx"], ct, size / 1048576.0), flush=True)
        except Exception as e:
            t["download_error"] = str(e)
            print("  task-%02d 下载失败: %s" % (t["idx"], e), flush=True)

    out_summary = {
        "source": src_summary,
        "definition": Definition,
        "bucket": Bucket,
        "region": Region,
        "stamp": stamp,
        "tasks": [{"idx": t["idx"], "src_task_id": t["src_task_id"],
                   "mps_task_id": t["mps_task_id"], "status": t["status"],
                   "polls": len(t["timeline"]), "output_object": t.get("output_object"),
                   "bytes": t.get("bytes"), "error": t.get("error") or t.get("download_error")}
                  for t in tasks],
    }
    w(os.path.join(out_root, "summary.json"), out_summary)
    print("完成，输出目录：%s" % out_root, flush=True)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "task1")
