# coding: utf-8
"""
抓取千帆 Fire/Fire2 共用「素材管控」10 个接口的线上文档（结构化 API_DOC_DATA JSON）。
页面把接口定义嵌在 <script id="API_DOC_DATA" type="application/json"> 里，直接抽取即可。

产出：docs/千帆素材接口/<序号>-<标题>.json  + 摘要.md
"""
import json
import os
import re
import urllib.request

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "docs", "千帆素材接口")
BASE = "https://cloud.baidu.com/doc/qianfan-multimodal/s/"

PAGES = [
    ("01", "创建素材资产组合", "1mryofjn5"),
    ("02", "查询素材资产组合信息", "Fmrypfiml"),
    ("03", "查询素材资产组合列表", "Bmryomw71"),
    ("04", "更新素材资产组合信息", "Hmryqhw7m"),
    ("05", "删除素材资产组合", "mmryrtwae"),
    ("06", "创建素材资产", "ymryo7mgg"),
    ("07", "查询素材资产信息", "Emryp2g1z"),
    ("08", "查询素材资产列表", "wmryow5h2"),
    ("09", "更新素材资产信息", "wmryqbm92"),
    ("10", "删除素材资产", "4mryrkz24"),
]


def fetch(doc_id):
    req = urllib.request.Request(BASE + doc_id, headers={"User-Agent": "Mozilla/5.0"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    m = re.search(r'<script id="API_DOC_DATA"[^>]*>(.*?)</script>', html, re.S)
    if not m:
        return None, html
    return json.loads(m.group(1)), html


def summarize(title, doc_id, d):
    lines = ["## %s  (%s)" % (title, BASE + doc_id), ""]
    du = d.get("debugUrl") or {}
    lines.append("- %s `%s`" % (du.get("method"), du.get("url")))
    lines.append("- 说明：%s" % (d.get("debugDesc") or "").strip())
    rp = d.get("requestParam") or {}
    for loc, label in (("query", "Query"), ("body", "Body"), ("url", "Path"), ("header", "Header")):
        node = rp.get(loc)
        if not node:
            continue
        req = node.get("required") or []
        props = node.get("properties") or {}
        lines.append("\n**请求参数（%s）** 必填=%s" % (label, ",".join(req) or "无"))
        for k in (node.get("propertyOrder") or list(props)):
            v = props.get(k) or {}
            lines.append("  - `%s` (%s)%s %s" % (
                k, v.get("type", ""),
                " [必填]" if k in req else "",
                (v.get("description") or "").replace("\n", " ")))
    rb = d.get("responseBody") or {}
    props = rb.get("properties") or {}
    lines.append("\n**响应参数**")
    for k in (rb.get("propertyOrder") or list(props)):
        v = props.get(k) or {}
        lines.append("  - `%s` (%s) %s" % (k, v.get("type", ""),
                                           (v.get("description") or "").replace("\n", " ")))
    for key, label in (("requestExampleCode", "请求示例"), ("responseExampleCode", "响应示例")):
        for scene in (d.get(key) or []):
            for tab in (scene.get("languageTabs") or []):
                lines.append("\n**%s**\n```\n%s\n```" % (label, tab.get("code", "").strip()))
    return "\n".join(lines)


def main():
    os.makedirs(OUT, exist_ok=True)
    all_md = ["# 千帆 Fire/Fire2 共用素材管控接口 —— 线上文档摘录", "",
              "来源：cloud.baidu.com 千帆多模态文档（页面内嵌 API_DOC_DATA）", ""]
    for idx, title, doc_id in PAGES:
        try:
            d, _ = fetch(doc_id)
        except Exception as exc:
            print("!! %s %s 抓取失败: %s" % (idx, title, exc))
            continue
        if not d:
            print("!! %s %s 未找到 API_DOC_DATA" % (idx, title))
            continue
        with open(os.path.join(OUT, "%s-%s.json" % (idx, title)), "w", encoding="utf-8") as f:
            json.dump(d, f, ensure_ascii=False, indent=2)
        all_md.append(summarize("%s %s" % (idx, title), doc_id, d))
        all_md.append("\n---\n")
        du = d.get("debugUrl") or {}
        print("OK %s %-16s %s %s" % (idx, title, du.get("method"), du.get("url")))
    with open(os.path.join(OUT, "摘要.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(all_md))
    print("\n写入:", OUT)


if __name__ == "__main__":
    main()
