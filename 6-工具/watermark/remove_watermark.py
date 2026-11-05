import json
import time
import datetime
import os
from qcloud_cos import CosConfig
from qcloud_cos import CosS3Client
from tencentcloud.common import credential
from tencentcloud.common.profile.http_profile import HttpProfile
from tencentcloud.common.profile.client_profile import ClientProfile
from tencentcloud.common.exception.tencent_cloud_sdk_exception import TencentCloudSDKException
from tencentcloud.mps.v20190612 import mps_client, models

# 配置信息
# pip install tencentcloud-sdk-python
# pip install -U cos-python-sdk-v5
ResourceUrl = os.getenv("WATERMARK_RESOURCE_URL", "")
SecretId = os.getenv("TENCENT_SECRET_ID", "")
SecretKey = os.getenv("TENCENT_SECRET_KEY", "")
Region = "ap-guangzhou"
Bucket = "qianfan-1435408679"
Scheme = "https"
Definition = 1831731  # 最新模板 1831731（编码格式更新）；历史模板：560006、560005
# 生成文件路径
datetimestr = datetime.datetime.now().strftime("%Y-%m-%d-%H-%M-%S")
OutputObjectPath = f"/2-test/{Definition}/{datetimestr}-output.mp4"      # 第一版,用mp4格式输出,没问题
# OutputObjectPath = f"/2-test/{Definition}/{datetimestr}-output.mov"    # 第二版,用mov格式输出,有问题
# ResourceId = "vts-2600029608-33678"  # 资源ID， 请保持不变
# OutputObjectPath = "/1-test/560006/2026-07-14-17-29-50-output.mp4"

try:
    missing = [name for name, value in (("WATERMARK_RESOURCE_URL", ResourceUrl),
                                        ("TENCENT_SECRET_ID", SecretId),
                                        ("TENCENT_SECRET_KEY", SecretKey)) if not value]
    if missing:
        raise RuntimeError("请先设置环境变量：" + ", ".join(missing))
    # 初始化
    cred = credential.Credential(SecretId, SecretKey)
    HttpProfile = HttpProfile()
    HttpProfile.endpoint = "mps.tencentcloudapi.com"
    clientProfile = ClientProfile()
    clientProfile.httpProfile = HttpProfile
    client = mps_client.MpsClient(cred, Region, clientProfile)
    # 创建去水印任务
    req = models.ProcessMediaRequest()
    params = {
        "InputInfo": {
            "Type": "URL",
            "UrlInputInfo": {
                "Url": ResourceUrl
            }
        },
        "OutputStorage": {
            "Type": "COS",
            "CosOutputStorage": {
                "Bucket": Bucket,
                "Region": Region
            }
        },
        "MediaProcessTask": {
            "TranscodeTaskSet": [
                {
                    "Definition": Definition,  # 填写模板id 560005
                    "OutputObjectPath": OutputObjectPath  # 指定输出路径和文件名，可选
                }
            ]
        },
        # "ResourceId": ResourceId,
        "SkipMateData": 1  # 设置跳过元信息探测，节省处理时间。
    }

    req.from_json_string(json.dumps(params))
    resp = client.ProcessMedia(req)
    jsonstr = json.loads(resp.to_json_string())
    print(jsonstr)

    taskId = jsonstr["TaskId"]

    print(taskId)
    # 查询任务状态
    req2 = models.DescribeTaskDetailRequest()
    params2 = {
        "TaskId": taskId
    }
    req2.from_json_string(json.dumps(params2))
    while True:
        resp2 = client.DescribeTaskDetail(req2)
        jsonstr2 = json.loads(resp2.to_json_string())
        print(jsonstr2)
        if jsonstr2["Status"] == "FINISH":
            break
        time.sleep(5)
    # 生成下载链接，如果COS开放公网读权限，可以使用这个方法生成链接
    config = CosConfig(Region=Region, SecretId=SecretId, SecretKey=SecretKey, Token=None, Scheme=Scheme)
    client = CosS3Client(config)
    url = client.get_object_url(Bucket=Bucket, Key=OutputObjectPath)
    print(url)
    # 如果COS不开放公网读权限，可以使用这个方法生成链接
    url = client.get_presigned_download_url(Bucket=Bucket, Key=OutputObjectPath, Expired=3600)
    print(url)


except Exception as err:
    # pass
    print(err)
