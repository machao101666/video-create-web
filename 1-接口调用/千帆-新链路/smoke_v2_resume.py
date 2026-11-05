# coding: utf-8
"""续跑：补齐被中断的部分 + 用合法图片源重跑 5 个图片类用例。"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import smoke_v2 as S
from smoke_v2 import run_task, param_validation, asset_crud, liveness, contract_checks, logp
from qianfanv3_client import text_node, image_node, video_node, audio_node

EVID_PATH = os.path.join(S.OUT, "evidence.json")
S.EVID = json.load(open(EVID_PATH))  # 接着已有证据写

# 合法图片源（AI 生成帧，1112x834，无真人；替换掉之前过小/含真人的测试图）
GOOD_IMG = open("/tmp/good_img_url.txt").read().strip()
VIDEO_URL = S.EVID.get("media", {}).get("VIDEO_URL")
AUD = S.AUD
S.VIDEO_URL = VIDEO_URL

# 丢弃之前 5 个因测试图不合格而失败的记录，用合法图重跑
redo = {"first_last_frame_mini_4s", "multi_reference_image_mini_3x4",
        "image_first_frame_mini_16x9", "image_video_audio_mini_3x4", "image_audio_mini_9x16"}
S.EVID["video_matrix"] = [r for r in S.EVID["video_matrix"] if r.get("case") not in redo]
S.save()

logp("===== 续跑：用合法图片源重跑图片类用例 =====")
run_task("first_last_frame_mini_4s", dict(model="S2.0-Mini", resolution="480p", ratio="16:9", duration=4,
    content=[text_node("镜头推进"), image_node(GOOD_IMG, role="first_frame"), image_node(GOOD_IMG, role="last_frame")]))
run_task("multi_reference_image_mini_3x4", dict(model="S2.0-Mini", resolution="480p", ratio="3:4", duration=4,
    content=[text_node("参考风格生成"), image_node(GOOD_IMG, role="reference_image")]))
run_task("image_first_frame_mini_16x9", dict(model="S2.0-Mini", resolution="480p", ratio="16:9", duration=4,
    content=[text_node("缓慢平移"), image_node(GOOD_IMG, role="first_frame")]))
if VIDEO_URL:
    run_task("image_video_audio_mini_3x4", dict(model="S2.0-Mini", resolution="480p", ratio="3:4", duration=4,
        content=[text_node("三模态"), image_node(GOOD_IMG, role="reference_image"),
                 video_node(VIDEO_URL, role="reference_video"), audio_node(AUD, role="reference_audio")]))
run_task("image_audio_mini_9x16", dict(model="S2.0-Mini", resolution="480p", ratio="9:16", duration=4,
    content=[text_node("图配音"), image_node(GOOD_IMG, role="reference_image"), audio_node(AUD, role="reference_audio")]))

# s25 单独音频输入（上轮中断未记录）
if not any(r.get("case") == "s25_audio_only_720p_5s" for r in S.EVID["video_matrix"]):
    run_task("s25_audio_only_720p_5s", dict(model="S2.5", resolution="720p", ratio="16:9", duration=5,
        content=[text_node("根据音频生成画面"), audio_node(AUD, role="reference_audio")]))

# 补齐被中断的后四部分
param_validation()
asset_crud()
liveness()
contract_checks()

ok = sum(1 for r in S.EVID["video_matrix"] if r.get("terminal_status") == "succeeded")
tot = len([r for r in S.EVID["video_matrix"] if "terminal_status" in r])
logp("######## 续跑完成：视频成功 %d/%d ########" % (ok, tot))
