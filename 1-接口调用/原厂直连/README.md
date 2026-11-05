# 原厂直连

直连模型厂商官方域名，不经过千帆或中转。

## 子目录

- `seedance/` — 火山引擎 ark Seedance。`seedance_client.py`（创建/查询/列表/删除任务）+ 官方文档缓存 `doc_*.md`。模型：Seedance 1.0-Pro / 1.5-Pro / 2.0 / 2.0-Fast / 2.0-Mini / 2.5。
- `可灵-kling/` — 可灵官方。`kling_client.py`，域名 `api-beijing.klingai.com`。模型：kling-2.5-turbo / 2.6 / 3.0 / 3.0-turbo / video-o1；含文生/图生视频、数字人、音频、音色。
- `vidu/` — Vidu 官方。`vidu_client.py`，域名 `api.vidu.cn`，`Authorization: Token <key>`。模型：viduq1 / q2 / q3-pro / q3-turbo；文生/图生/首尾帧。

## 备注

可灵/Vidu/Seedance 同时有"千帆封装版"（见 `../千帆-老链路/` 的 K/V 系列、`../千帆-新链路/` 的 Fire）。选哪条取决于计费与功能需求。
