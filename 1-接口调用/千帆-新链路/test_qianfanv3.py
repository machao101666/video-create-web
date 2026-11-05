# coding: utf-8
"""
千帆 Fire V3（新链路）16 个接口连通性 + 字段冒烟。

对照基准：docs/FireV3官网文档/**（ku 知识本《Qianfan-Video-Fire-V3官网文档》全文镜像）

跑法：
    /usr/bin/python3 "1-接口调用/千帆-新链路/test_qianfanv3.py"
    # 换端点（V3 未在公开千帆域上线时）：
    QIANFANV3_BASE_URL=https://xxx /usr/bin/python3 "1-接口调用/千帆-新链路/test_qianfanv3.py"
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from qianfanv3_client import QianfanV3Client, text_node, image_node  # noqa: E402


def _ws_root():
    d = HERE
    while d != os.path.dirname(d):
        if os.path.exists(os.path.join(d, "config.json")):
            return d
        d = os.path.dirname(d)
    raise SystemExit("找不到 config.json")


CFG = json.load(open(os.path.join(_ws_root(), "config.json")))
c = QianfanV3Client(
    api_key=os.getenv("QIANFANV3_API_KEY") or CFG["qianfan"]["api_key"],
    base_url=os.getenv("QIANFANV3_BASE_URL") or CFG["qianfan"]["base_url"],
    link_version=os.getenv("QIANFANV3_LINK", "v3"))  # v2=桌面文档路径(线上已通) / v3=如流文档路径

IMAGE_URL = "https://picsum.photos/id/29/1280/720"
RESULT = []


def dump(title, record):
    req, r = record["request"], record["response"]
    body = r.get("body")
    print("\n" + "=" * 78)
    print("[%s]" % title)
    print("  %s %s" % (req["method"], req["url"]))
    if req.get("params"):
        print("  query : %s" % req["params"])
    if req.get("body") is not None:
        print("  body  : %s" % json.dumps(req["body"], ensure_ascii=False))
    print("  HTTP  : %s" % r.get("http_status", r.get("error")))
    print("  resp  : %s" % json.dumps(body, ensure_ascii=False)[:900])
    RESULT.append((title, r.get("http_status"), body))
    return body if isinstance(body, dict) else {}


def result_of(body):
    """素材/真人系列成功体在 Result；HTTP 200 也可能带 ResponseMetadata.Error。"""
    if not isinstance(body, dict):
        return {}
    err = (body.get("ResponseMetadata") or {}).get("Error")
    if err:
        print("  !! ResponseMetadata.Error = %s" % json.dumps(err, ensure_ascii=False))
    return body.get("Result") or {}


print("base_url = %s" % c.base_url)
print("link = %s | video_path = %s | asset_path = %s" % (c.link_version, c.video_path, c.asset_path))


# ---------- 素材组 5 个 ----------
grp = result_of(dump("05 CreateAssetGroup 创建素材资产组合",
                     c.create_asset_group(name="v3-smoke-group", description="冒烟", group_type="AIGC")))
group_id = grp.get("Id")

dump("07 ListAssetGroups 查询素材资产组合列表",
     c.list_asset_groups(group_type="AIGC", page_number=1, page_size=10))

if group_id:
    dump("06 GetAssetGroup 查询素材资产组合信息", c.get_asset_group(group_id))
    dump("08 UpdateAssetGroup 更新素材资产组合信息",
         c.update_asset_group(group_id, name="v3-smoke-group-2"))

# ---------- 素材 5 个 ----------
asset_id = None
if group_id:
    ast = result_of(dump("10 CreateAsset 创建素材资产",
                         c.create_asset(group_id, IMAGE_URL, asset_type="Image", name="v3-smoke-image")))
    asset_id = ast.get("Id")

dump("12 ListAssets 查询素材资产列表",
     c.list_assets(group_ids=[group_id] if group_id else None, page_number=1, page_size=10))

if asset_id:
    dump("11 GetAsset 查询素材资产信息", c.get_asset(asset_id))
    dump("13 UpdateAsset 更新素材资产信息", c.update_asset(asset_id, name="v3-smoke-image-2"))

# ---------- 真人认证 2 个 ----------
sess = result_of(dump("15 CreateVisualValidateSession 建立真人认证会话",
                      c.create_visual_validate_session(name="v3-smoke-liveness")))
if sess.get("GroupId"):
    dump("16 GetVisualValidateResult 查询真人认证结果（Status=running/completed）",
         c.get_visual_validate_result(sess["GroupId"]))

# ---------- 视频生成 4 个 ----------
content = [text_node("一只柯基在草地上奔跑，阳光明媚")]
if asset_id:
    content.append(image_node("asset://" + asset_id, role="first_frame"))

task = dump("01 CreateTask 创建视频生成任务",
            c.create_task(model="S2.0", content=content,
                          ratio="16:9", resolution="480p", duration=5))
task_id = task.get("id") if isinstance(task, dict) else None

dump("03 ListTasks 查询视频生成任务列表", c.list_tasks(page_num=1, page_size=10))

if task_id:
    dump("02 QueryTask 查询视频生成任务", c.query_task(task_id))
    dump("04 DeleteTask 取消/删除视频生成任务", c.delete_task(task_id))

# ---------- 清理 ----------
if asset_id:
    dump("14 DeleteAsset 删除素材资产", c.delete_asset(asset_id))
if group_id:
    dump("09 DeleteAssetGroup 删除素材资产组合", c.delete_asset_group(group_id))

print("\n" + "=" * 78)
print("汇总（%d 次调用）" % len(RESULT))
for title, status, body in RESULT:
    code = ""
    if isinstance(body, dict):
        code = ((body.get("ResponseMetadata") or {}).get("Error") or {}).get("Code") \
            or (body.get("error") or {}).get("code") or body.get("code") or ""
    print("  HTTP %-5s %-18s %s" % (status, code, title))
