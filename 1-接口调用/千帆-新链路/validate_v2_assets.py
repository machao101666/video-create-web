# coding: utf-8
"""新链路 V2 素材/真人 12 接口：按 /v2/mm/fire/assets 实跑，逐接口比对文档 Result.* 字段名。"""
import json, urllib.request, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
def ws():
    d = HERE
    while d != os.path.dirname(d):
        if os.path.exists(os.path.join(d, "config.json")): return d
        d = os.path.dirname(d)
QK = json.load(open(os.path.join(ws(), "config.json")))["qianfan"]["api_key"]
BASE = "https://qianfan.baidubce.com/v2/mm/fire/assets"
IMG = "https://picsum.photos/id/29/640/360"

def act(action, body):
    url = BASE + "?Action=" + action
    req = urllib.request.Request(url, data=json.dumps(body).encode(),
        headers={"Authorization": "Bearer " + QK, "Content-Type": "application/json"}, method="POST")
    try:
        r = urllib.request.urlopen(req, timeout=40); return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try: return e.code, json.loads(e.read().decode())
        except Exception: return e.code, {}
    except Exception as e:
        return None, {"_err": str(e)}

def check(name, action, body, doc_keys, item_keys=None):
    st, resp = act(action, body)
    res = (resp or {}).get("Result")
    meta = (resp or {}).get("ResponseMetadata") or {}
    print("\n[%s] Action=%s  HTTP %s" % (name, action, st))
    print("  请求参数名: %s" % sorted(body.keys()))
    envelope_ok = "ResponseMetadata" in (resp or {}) and "Result" in (resp or {})
    print("  信封: ResponseMetadata+Result ->", "一致" if envelope_ok else ("实际:"+str(sorted((resp or {}).keys()))))
    if isinstance(res, dict):
        if doc_keys is not None:
            act_keys = set(res.keys())
            print("  Result 字段:", sorted(act_keys))
            print("    文档有-实际无:", sorted(set(doc_keys)-act_keys) or "无")
            print("    实际有-文档无:", sorted(act_keys-set(doc_keys)) or "无")
        if item_keys is not None and res.get("Items"):
            ik = set(res["Items"][0].keys())
            print("  Items[] 字段:", sorted(ik))
            print("    文档有-实际无:", sorted(set(item_keys)-ik) or "无")
            print("    实际有-文档无:", sorted(ik-set(item_keys)) or "无")
        if res == {}:
            print("  Result = {} （与文档删除成功一致）")
    else:
        print("  resp:", json.dumps(resp, ensure_ascii=False)[:200])
    return res if isinstance(res, dict) else {}

# ========== 素材组 5 ==========
g = check("创建素材资产组合", "CreateAssetGroup",
          {"Name": "qa-grp", "Description": "d", "GroupType": "AIGC"}, {"Id"})
gid = g.get("Id")
check("查询素材资产组合信息", "GetAssetGroup", {"Id": gid},
      {"Id", "Name", "GroupType", "Description", "CreateTime", "UpdateTime"})
check("查询素材资产组合列表", "ListAssetGroups",
      {"PageNumber": 1, "PageSize": 10, "Filter": {"GroupType": "AIGC"},
       "SortBy": "CreateTime", "SortOrder": "Desc"},
      {"Items", "TotalCount", "PageNumber", "PageSize"},
      item_keys={"Id", "Name", "GroupType", "Description", "CreateTime", "UpdateTime"})
check("更新素材资产组合信息", "UpdateAssetGroup", {"Id": gid, "Name": "qa-grp-2"}, {"Id"})

# ========== 素材 5 ==========
a = check("创建素材资产", "CreateAsset",
          {"GroupId": gid, "URL": IMG, "AssetType": "Image", "Name": "qa-img"}, {"Id"})
aid = a.get("Id")
check("查询素材资产信息", "GetAsset", {"Id": aid},
      {"Id", "GroupId", "Name", "AssetType", "Status", "URL", "CreateTime", "UpdateTime"})
check("查询素材资产列表", "ListAssets",
      {"PageNumber": 1, "PageSize": 10, "Filter": {"GroupIds": [gid]},
       "SortBy": "CreateTime", "SortOrder": "Desc"},
      {"Items", "TotalCount", "PageNumber", "PageSize"},
      item_keys={"Id", "GroupId", "Name", "AssetType", "Status", "URL", "CreateTime", "UpdateTime"})
check("更新素材资产信息", "UpdateAsset", {"Id": aid, "Name": "qa-img-2"}, {"Id"})
check("删除素材资产", "DeleteAsset", {"Id": aid}, set())

# ========== 真人认证 2 ==========
s = check("建立真人认证会话", "CreateVisualValidateSession",
          {"Name": "qa-liveness", "Description": "d"}, {"GroupId", "H5Link"})
lgid = s.get("GroupId")
if lgid:
    check("查询真人认证结果", "GetVisualValidateResult", {"GroupId": lgid}, {"GroupId", "Status"})

# ========== 清理 ==========
if gid:
    check("删除素材资产组合", "DeleteAssetGroup", {"Id": gid}, set())
if lgid:
    check("清理真人组", "DeleteAssetGroup", {"Id": lgid}, set())
