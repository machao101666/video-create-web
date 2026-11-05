# coding: utf-8
"""
千帆 Fire 新链路 V2 —— 全功能冒烟测试 harness（对标老链路 0914 报告方法论）。

覆盖：视频能力矩阵（4 模型 / 7 类输入 / 6 画幅 / 4 分辨率 / 时长边界 / 开关 / web_search / mov / S2.5 专有）
     + 参数校验（异常路径，意外入队即取消）+ 素材 CRUD（Image/Video/Audio 全生命周期）+ 真人认证 + 契约核对。
每个成功视频都会下载 + ffprobe 验真（流/时长/分辨率/音轨），取证后删除任务清理。

产物：smoke-v2/evidence.json（全量请求/响应/ffprobe）+ smoke-v2/progress.log（进度）。
跑法：/usr/bin/python3 "1-接口调用/千帆-新链路/smoke_v2.py"
"""
import json, os, sys, time, subprocess, urllib.request, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from qianfanv3_client import QianfanV3Client, text_node, image_node, video_node, audio_node  # noqa

def _ws():
    d = HERE
    while d != os.path.dirname(d):
        if os.path.exists(os.path.join(d, "config.json")):
            return d
        d = os.path.dirname(d)
QK = json.load(open(os.path.join(_ws(), "config.json")))["qianfan"]["api_key"]
FFPROBE = "/Users/machao/Library/Python/3.9/lib/python/site-packages/static_ffmpeg/bin/darwin_arm64/ffprobe"

OUT = os.path.join(HERE, "smoke-v2")
os.makedirs(OUT, exist_ok=True)
EVID = {"video_matrix": [], "param_validation": [], "assets": [], "liveness": [], "contract": [], "media": {}}
START = time.time()

c = QianfanV3Client(api_key=QK, link_version="v2")
ASSET_BASE = c.base_url + "/v2/mm/fire/assets"

# ---- 公网可达素材（经 http 探测/复用自生成）----
IMG1 = "https://www.baidu.com/img/PCfb_5bf082d29588c07f842ccde3f97243ea.png"
IMG2 = "https://static-test.manyani.cn/userUpload/1783498454197_20260708161414-92a7a22a3e1f414ab8c7b3bce98b9f81.jpg"
AUD = "https://static-test.manyani.cn/userUpload/1785915643246_20260805154043-25bf4c342cea4b4c865d883fa05c1880.mp3"
VIDEO_URL = None  # harness 启动时自生成一条短视频，取其 bos 公网地址

def logp(msg):
    line = "[+%ds] %s" % (int(time.time() - START), msg)
    print(line, flush=True)
    with open(os.path.join(OUT, "progress.log"), "a", encoding="utf-8") as f:
        f.write(line + "\n")

def save():
    with open(os.path.join(OUT, "evidence.json"), "w", encoding="utf-8") as f:
        json.dump(EVID, f, ensure_ascii=False, indent=2)

print("SMOKE_V2_HARNESS_LOADED")

TERMINAL = {"succeeded", "failed", "cancelled", "expired"}

def rb(rec):
    r = rec["response"]
    return r.get("http_status"), (r.get("body") if isinstance(r.get("body"), dict) else {})

def poll(task_id, cap=1100, interval=8):
    polls = []
    t0 = time.time()
    while True:
        st, b = rb(c.query_task(task_id))
        status = b.get("status")
        polls.append({"t": round(time.time() - t0, 1), "http": st, "status": status,
                      "has_video": bool((b.get("content") or {}).get("video_url"))})
        if status in TERMINAL or (time.time() - t0) > cap:
            return status, b, polls
        time.sleep(interval)

def ffprobe(url):
    try:
        fd, path = tempfile.mkstemp(suffix=".mp4")
        os.close(fd)
        urllib.request.urlretrieve(url, path)
        size = os.path.getsize(path)
        out = subprocess.check_output(
            [FFPROBE, "-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", path],
            timeout=60).decode()
        info = json.loads(out)
        v = next((s for s in info.get("streams", []) if s.get("codec_type") == "video"), {})
        a = next((s for s in info.get("streams", []) if s.get("codec_type") == "audio"), None)
        res = {"bytes": size,
               "duration": round(float(info.get("format", {}).get("duration", 0)), 3),
               "width": v.get("width"), "height": v.get("height"),
               "vcodec": v.get("codec_name"),
               "major_brand": info.get("format", {}).get("tags", {}).get("major_brand"),
               "has_audio": a is not None, "acodec": a.get("codec_name") if a else None}
        os.remove(path)
        return res
    except Exception as exc:
        return {"error": str(exc)}

def run_task(case, create_kwargs, cap=1100):
    logp("▶ 视频用例 %s 创建中…" % case)
    st, b = rb(c.create_task(**create_kwargs))
    tid = b.get("id")
    rec = {"case": case, "request": create_kwargs, "create_http": st, "create_body": b, "task_id": tid}
    if not tid:
        rec["result"] = "创建失败"
        EVID["video_matrix"].append(rec); save()
        logp("  ✗ %s 创建失败 http=%s %s" % (case, st, b)); return rec
    status, final, polls = poll(tid, cap=cap)
    rec["terminal_status"] = status
    rec["final_body"] = final
    rec["poll_count"] = len(polls)
    rec["elapsed_s"] = polls[-1]["t"] if polls else None
    vurl = (final.get("content") or {}).get("video_url")
    if status == "succeeded" and vurl:
        rec["ffprobe"] = ffprobe(vurl)
        logp("  ✓ %s succeeded %ss, 媒体=%s" % (case, rec["elapsed_s"], rec["ffprobe"]))
    else:
        logp("  ⚠ %s 终态=%s %ss" % (case, status, rec["elapsed_s"]))
    # 清理：删除任务
    dst, db = rb(c.delete_task(tid))
    rec["cleanup_delete_http"] = dst
    EVID["video_matrix"].append(rec); save()
    return rec

def ensure_seed_video():
    """自生成一条短视频，取其 bos 公网地址做后续 reference_video / video+audio 的素材源。"""
    global VIDEO_URL
    logp("▶ 生成种子视频（S2.0-Fast 480p 4s，供 video 输入复用）…")
    st, b = rb(c.create_task(model="S2.0-Fast", content=[text_node("城市街景延时，车流穿梭")],
                             ratio="16:9", resolution="480p", duration=4, generate_audio=True))
    tid = b.get("id")
    if not tid:
        logp("  ✗ 种子视频创建失败，video 输入类用例将标记 blocked"); return
    status, final, _ = poll(tid, cap=1100)
    VIDEO_URL = (final.get("content") or {}).get("video_url")
    EVID["media"] = {"IMG1": IMG1, "IMG2": IMG2, "AUD": AUD, "VIDEO_URL": VIDEO_URL,
                     "seed_task": tid, "seed_status": status}
    save()
    c.delete_task(tid)
    logp("  ✓ 种子视频 %s -> %s" % (status, "有URL" if VIDEO_URL else "无URL"))


def video_matrix():
    logp("===== 第一部分：视频能力矩阵 =====")
    img1 = lambda role="reference_image": image_node(IMG1, role=role)
    cases = [
        ("text_only_fast_1x1_4s", dict(model="S2.0-Fast", resolution="480p", ratio="1:1", duration=4,
            content=[text_node("一只柯基在草地奔跑，阳光明媚")])),
        ("text_audio_wm_lastframe_s20_7s", dict(model="S2.0", resolution="720p", ratio="4:3", duration=7,
            generate_audio=True, watermark=True, return_last_frame=True,
            content=[text_node("海边日落，海浪拍打礁石，电影质感")])),
        ("first_last_frame_mini_4s", dict(model="S2.0-Mini", resolution="480p", ratio="16:9", duration=4,
            content=[text_node("镜头推进"), image_node(IMG1, role="first_frame"), image_node(IMG2, role="last_frame")])),
        ("multi_reference_image_mini_3x4", dict(model="S2.0-Mini", resolution="480p", ratio="3:4", duration=4,
            content=[text_node("参考风格生成"), image_node(IMG1, role="reference_image"), image_node(IMG2, role="reference_image")])),
        ("image_first_frame_mini_16x9", dict(model="S2.0-Mini", resolution="480p", ratio="16:9", duration=4,
            content=[text_node("缓慢平移"), image_node(IMG2, role="first_frame")])),
        ("s20_1080p_1x1_4s", dict(model="S2.0", resolution="1080p", ratio="1:1", duration=4,
            content=[text_node("微距花朵绽放")])),
        ("s20_4k_16x9_4s", dict(model="S2.0", resolution="4k", ratio="16:9", duration=4,
            content=[text_node("航拍雪山云海")])),
        ("duration_15s_mini_16x9", dict(model="S2.0-Mini", resolution="480p", ratio="16:9", duration=15,
            content=[text_node("森林溪流四季流转")])),
        ("web_search_mini_9x16", dict(model="S2.0-Mini", resolution="480p", ratio="9:16", duration=4,
            content=[text_node("今天的热点新闻画面")], tools=[{"type": "web_search"}])),
        ("s25_text_720p_5s", dict(model="S2.5", resolution="720p", ratio="16:9", duration=5,
            content=[text_node("赛博朋克城市夜景，霓虹闪烁")])),
        ("s25_mov_720p_5s", dict(model="S2.5", resolution="720p", ratio="21:9", duration=5, output_format="mov",
            content=[text_node("专业调色测试，宽银幕空镜")])),
    ]
    for name, kw in cases:
        run_task(name, kw)
    # 需要 video / audio 素材源的用例
    if VIDEO_URL:
        run_task("reference_video_mini_16x9", dict(model="S2.0-Mini", resolution="480p", ratio="16:9", duration=4,
            content=[text_node("参考该视频运动"), video_node(VIDEO_URL, role="reference_video")]))
        run_task("video_audio_mini_4x3", dict(model="S2.0-Mini", resolution="480p", ratio="4:3", duration=4,
            content=[text_node("视频配音"), video_node(VIDEO_URL, role="reference_video"), audio_node(AUD, role="reference_audio")]))
        run_task("image_video_audio_mini_3x4", dict(model="S2.0-Mini", resolution="480p", ratio="3:4", duration=4,
            content=[text_node("三模态"), image_node(IMG1, role="reference_image"), video_node(VIDEO_URL, role="reference_video"), audio_node(AUD, role="reference_audio")]))
    else:
        for n in ("reference_video_mini_16x9", "video_audio_mini_4x3", "image_video_audio_mini_3x4"):
            EVID["video_matrix"].append({"case": n, "result": "blocked: 无可用公网视频源"}); save()
    run_task("image_audio_mini_9x16", dict(model="S2.0-Mini", resolution="480p", ratio="9:16", duration=4,
        content=[text_node("图配音"), image_node(IMG2, role="reference_image"), audio_node(AUD, role="reference_audio")]))
    run_task("s25_audio_only_720p_5s", dict(model="S2.5", resolution="720p", ratio="16:9", duration=5,
        content=[text_node("根据音频生成画面"), audio_node(AUD, role="reference_audio")]))

def param_validation():
    logp("===== 第二部分：参数校验（异常路径）=====")
    txt = [text_node("测试")]
    cases = [
        ("missing_model", dict(content=txt)),
        ("bad_model", dict(model="S9.9", content=txt)),
        ("missing_content", dict(model="S2.0")),
        ("empty_content", dict(model="S2.0", content=[])),
        ("duration_too_small", dict(model="S2.0", content=txt, duration=1)),
        ("duration_too_big", dict(model="S2.0", content=txt, duration=99)),
        ("bad_ratio", dict(model="S2.0", content=txt, ratio="2:1")),
        ("bad_resolution", dict(model="S2.0", content=txt, resolution="360p")),
        ("overlong_prompt", dict(model="S2.0", content=[text_node("长" * 2600)])),
        ("bad_content_type", dict(model="S2.0", content=[{"type": "document", "text": "x"}], extra={})),
        ("web_search_object_form", dict(model="S2.0", content=txt, tools={"type": "web_search"})),
    ]
    for name, kw in cases:
        try:
            st, b = rb(c.create_task(**kw))
        except Exception as exc:
            EVID["param_validation"].append({"case": name, "error": str(exc)}); save(); continue
        tid = b.get("id")
        rec = {"case": name, "http": st, "body": b, "accepted": bool(tid)}
        if tid:
            dst, _ = rb(c.delete_task(tid))
            rec["note"] = "意外入队，已删除"; rec["cleanup_http"] = dst
        EVID["param_validation"].append(rec); save()
        logp("  %s -> http=%s accepted=%s" % (name, st, bool(tid)))

def _res(rec):
    st, b = rb(rec)
    return st, (b.get("Result") if isinstance(b.get("Result"), dict) else {}), b

def poll_asset(asset_id, cap=90):
    t0 = time.time()
    last = {}
    while True:
        st, res, _ = _res(c.get_asset(asset_id))
        last = res
        if res.get("Status") in ("Active", "Failed") or time.time() - t0 > cap:
            return res.get("Status"), last, round(time.time() - t0, 1)
        time.sleep(5)

def asset_crud():
    logp("===== 第三部分：素材 CRUD（Image/Video/Audio 全生命周期）=====")
    st, grp, _ = _res(c.create_asset_group(name="smoke-v2-grp", description="冒烟", group_type="AIGC"))
    gid = grp.get("Id")
    block = {"create_group_http": st, "group_id": gid, "items": []}
    sources = [("Image", IMG1), ("Video", VIDEO_URL), ("Audio", AUD)]
    for atype, url in sources:
        item = {"asset_type": atype, "url": url}
        if not url:
            item["result"] = "blocked: 无素材源"; block["items"].append(item); continue
        cst, ares, _ = _res(c.create_asset(gid, url, asset_type=atype, name="smoke-%s" % atype))
        aid = ares.get("Id")
        item["create_http"] = cst; item["asset_id"] = aid
        if aid:
            status, detail, el = poll_asset(aid)
            item["active_status"] = status; item["active_s"] = el; item["get_detail"] = detail
            lst, lres, _ = _res(c.list_assets(group_ids=[gid], page_number=1, page_size=10))
            item["list_http"] = lst; item["list_total"] = lres.get("TotalCount")
            ust, _, _ = _res(c.update_asset(aid, name="smoke-%s-2" % atype)); item["update_http"] = ust
            dst, dres, _ = _res(c.delete_asset(aid)); item["delete_http"] = dst; item["delete_result"] = dres
        block["items"].append(item)
        logp("  素材 %s -> active=%s" % (atype, item.get("active_status")))
    # 级联清理组
    gdst, gdres, _ = _res(c.delete_asset_group(gid))
    block["delete_group_http"] = gdst; block["delete_group_result"] = gdres
    EVID["assets"].append(block); save()

def liveness():
    logp("===== 第四部分：真人认证会话 =====")
    st, res, _ = _res(c.create_visual_validate_session(name="smoke-v2-liveness"))
    gid = res.get("GroupId")
    rec = {"create_http": st, "create_result": res}
    if gid:
        qst, qres, _ = _res(c.get_visual_validate_result(gid))
        rec["query_http"] = qst; rec["query_result"] = qres
        dst, _, _ = _res(c.delete_asset_group(gid)); rec["cleanup_http"] = dst
    EVID["liveness"].append(rec); save()
    logp("  真人会话 -> %s / query=%s" % (st, rec.get("query_result")))

def contract_checks():
    """从已采集证据里抽取契约核对结论（状态枚举 / 时间格式 / 文档外字段等）。"""
    logp("===== 第五部分：契约核对 =====")
    notes = []
    # 视频终态里见到的 status 枚举
    seen = sorted({r.get("terminal_status") for r in EVID["video_matrix"] if r.get("terminal_status")})
    notes.append({"item": "视频任务终态枚举（实测）", "value": seen,
                  "doc": ["queued", "running", "succeeded", "failed", "cancelled"]})
    # 素材时间格式
    for blk in EVID["assets"]:
        for it in blk.get("items", []):
            d = it.get("get_detail") or {}
            if d.get("CreateTime"):
                notes.append({"item": "素材 CreateTime 实际格式", "value": d.get("CreateTime"),
                              "doc_example": "2026-09-17 12:02:00（无 Z）"})
                notes.append({"item": "GetAsset 是否含文档外字段 Moderation",
                              "value": "Moderation" in d, "moderation": d.get("Moderation")})
                break
    EVID["contract"] = notes; save()


def main():
    logp("######## 千帆 Fire V2 全功能冒烟 开始 ########")
    ensure_seed_video()
    video_matrix()
    param_validation()
    asset_crud()
    liveness()
    contract_checks()
    ok = sum(1 for r in EVID["video_matrix"] if r.get("terminal_status") == "succeeded")
    logp("######## 完成：视频成功 %d/%d，证据 -> %s ########"
         % (ok, len([r for r in EVID["video_matrix"] if "terminal_status" in r]),
            os.path.join(OUT, "evidence.json")))


if __name__ == "__main__":
    main()
