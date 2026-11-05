# 千帆-老链路

千帆现网视频接口，域名 `https://qianfan.baidubce.com`。

## 文件

- `qianfan_client.py` — Fire / Fire2 系列。视频接口 `/beta/video/generations/qianfan-video/fireseries`，含 10 个素材管控接口（素材组 / 素材 CRUD）与真人认证（`real-person-verify`）。
  - 模型：Fire = `S2.0` / `S2.0-Fast` / `S2.0-Mini`；Fire2 = `S2.5`。
- `qianfan_k_client.py` — K 系列（千帆封装的可灵）。模型：`K2.5-Turbo` / `K2.6` / `K3.0` / `KO1` / `K3O`，另含对口型、人脸识别、自定义主体/音色等。
- `qianfan_v_client.py` — V 系列（千帆封装的 Vidu）。模型：`VQ2` / `VQ3-Pro` / `VQ3-Turbo` / `VQ4`（图生/参考生视频）。
- `test_qianfan_assets.py` — 素材接口逐条自测脚本。

## 备注

- K/V 是千帆对可灵/Vidu 的封装；对应的**原厂直连**版在 `../原厂直连/`。
- 真人认证（LivenessFace 组）相关链路的已知问题见 `2-排查与日志/排查归档/20261019-真人认证链路/`。
