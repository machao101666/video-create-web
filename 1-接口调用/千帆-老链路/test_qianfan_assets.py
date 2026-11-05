# coding: utf-8
"""
千帆 Fire/Fire2 共用「素材管控」10 个接口 —— 线上文档 vs 实际 逐字段核对。

对照基准：docs/千帆素材接口/*.json（从 cloud.baidu.com 页面内嵌 API_DOC_DATA 抓的结构化文档）

跑法：QIANFAN_API_KEY=xxx python qianfan/test_qianfan_assets.py
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from qianfan.qianfan_client import QianfanFireClient  # noqa: E402

CFG = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "config.json")))
c = QianfanFireClient(api_key=CFG["qianfan"]["api_key"], base_url=CFG["qianfan"]["base_url"])

IMAGE_URL = "https://picsum.photos/id/29/1280/720"
RESULT = []


def dump(title, record, expect_fields=None, note=""):
    r = record["response"]
    body = r.get("body")
    print("\n" + "=" * 78)
    print("[%s] %s" % (title, note))
    print("  %s %s" % (record["request"]["method"], record["request"]["url"]))
    if record["request"].get("params"):
        print("  query : %s" % record["request"]["params"])
    if record["request"].get("body") is not None:
        print("  body  : %s" % json.dumps(record["request"]["body"], ensure_ascii=False))
    print("  HTTP  : %s" % r.get("http_status"))
    print("  resp  : %s" % json.dumps(body, ensure_ascii=False)[:800])
    if isinstance(body, dict) and expect_fields is not None:
        missing = [f for f in expect_fields if f not in body]
        if missing:
            print("  !! 文档有但响应缺: %s" % missing)
    RESULT.append((title, r.get("http_status"), body))
    return body if isinstance(body, dict) else {}


def main():
    # ---------- 组：Create / Get / List / Update ----------
    g = dump("01 创建素材资产组合 (POST /assets-group)",
             c.create_asset_group(name="qf-asset-verify-group", description="文档核对用", group_type="AIGC"),
             expect_fields=["code", "message", "request_id", "result"],
             note="文档必填=Name；文档响应=code/message/request_id/result.id")
    group_id = ((g.get("result") or {}).get("id")) or ((g.get("result") or {}).get("Id"))
    print("  -> GroupId = %s" % group_id)

    dump("02 查询素材资产组合信息 (GET ?id=)",
         c.get_asset_group(group_id),
         expect_fields=["code", "message", "request_id", "result"],
         note="文档 result: Id/Name/Description/GroupType/ProjectName/CreateTime/UpdateTime")

    dump("03 查询素材资产组合列表 (POST /list)",
         c.list_asset_groups(group_type="AIGC", page_number=1, page_size=5),
         expect_fields=["code", "message", "request_id", "result"],
         note="文档 result: TotalCount/Items/PageNumber/PageSize")

    dump("03b 组合列表 + SortBy/SortOrder（文档：CreateTime/UpdateTime、Asc/Desc）",
         c.list_asset_groups(group_type="AIGC", page_number=1, page_size=5),
         note="注：客户端暂未透出 SortBy/SortOrder，此处只验证文档字段是否被接受")

    dump("04 更新素材资产组合信息 (PUT)",
         c.update_asset_group(group_id, name="qf-asset-verify-group-v2", description="updated"),
         expect_fields=["code", "message", "request_id", "result"],
         note="文档请求：Id/Name/Description；响应：result.Id")

    # ---------- 素材：Create / Get / List / Update ----------
    a = dump("06 创建素材资产 (POST /assets)",
             c.create_asset(group_id=group_id, url=IMAGE_URL, asset_type="Image", name="qf-verify-img"),
             expect_fields=["code", "message", "request_id", "result"],
             note="文档必填=无（存疑）；响应 result.id")
    asset_id = ((a.get("result") or {}).get("id")) or ((a.get("result") or {}).get("Id"))
    print("  -> AssetId = %s" % asset_id)

    dump("07 查询素材资产信息 (GET ?id=)",
         c.get_asset(asset_id),
         expect_fields=["code", "message", "request_id", "result"],
         note="文档 result: Id/Name/URL/AssetType/GroupId/Status/Error/CreateTime/UpdateTime")

    dump("08 查询素材资产列表 (POST /assets/list)",
         c.list_assets(group_ids=[group_id], group_type="AIGC", page_number=1, page_size=10),
         expect_fields=["code", "message", "request_id", "result"],
         note="文档 result: TotalCount/Items(含 Moderation/ProjectName)/PageNumber/PageSize")

    dump("09 更新素材资产信息 (PUT)",
         c.update_asset(asset_id, name="qf-verify-img-v2"),
         expect_fields=["code", "message", "request_id", "result"],
         note="文档请求：Id/Name（Name 未标必填）；响应 result.Id")

    # ---------- 文档必填缺失（探文档标注是否准确）----------
    dump("09x 更新素材资产：不传 Name（文档未标必填）",
         c._do("update_asset_no_name", "PUT", c.base_url + "/beta/aigc/generations/qianfan-assets",
               body={"Id": asset_id}))

    dump("06x 创建素材资产：不传 GroupId（文档未标必填）",
         c._do("create_asset_no_group", "POST", c.base_url + "/beta/aigc/generations/qianfan-assets",
               body={"URL": IMAGE_URL, "AssetType": "Image", "Name": "no-group"}))

    dump("06y 创建素材资产：不传 URL（文档未标必填）",
         c._do("create_asset_no_url", "POST", c.base_url + "/beta/aigc/generations/qianfan-assets",
               body={"GroupId": group_id, "AssetType": "Image", "Name": "no-url"}))

    # ---------- 删除：文档写法 vs 实际写法 ----------
    dump("10a 删除素材资产【严格按文档】DELETE /assets?id=…（无 body）",
         c._do("delete_asset_doc", "DELETE", c.base_url + "/beta/aigc/generations/qianfan-assets",
               params={"id": asset_id}),
         note="文档：DELETE .../qianfan-assets?id=<ID>，示例无 body")

    dump("10b 删除素材资产【实际可用写法】DELETE + body {\"Id\":…}",
         c.delete_asset(asset_id),
         note="文档未记录的写法")

    dump("05 删除素材资产组合 (DELETE + body {\"Id\":…})",
         c.delete_asset_group(group_id),
         note="文档：Body Id（与素材删除的 query 写法不一致）")

    print("\n\n================ 汇总 ================")
    for t, st, b in RESULT:
        print("  HTTP %-4s %s" % (st, t))


if __name__ == "__main__":
    main()
