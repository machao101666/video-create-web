# 1-接口调用

所有视频生成模型的接口客户端，按"接入路径"分类。

## 子目录

- `千帆-老链路/` — 千帆现网接口（`qianfan.baidubce.com`）：Fire/Fire2（`qianfan_client.py`）、K 系列（`qianfan_k_client.py`）、V 系列（`qianfan_v_client.py`）。
- `千帆-新链路/` — 千帆 Fire V3、V4 与 K4.0 V2（`qianfanv3_client.py` / `qianfanv4max_client.py` / `qianfan_k40_client.py`），含主调用台与官网文档。详见其内 README。
- `供应商中转/` — 第三方中转：`达信数科/`、`中转站-星枢无极/`。
- `原厂直连/` — 直连厂商官方域，不经过千帆：`seedance/`（火山 ark）、`可灵-kling/`、`vidu/`、`miaoxiang/`（百度蒸汽机）。

## 同一厂商的两条接入路径（勿混淆）

同一个模型厂商可能既有"千帆封装版"又有"原厂直连版"，两者域名和模型名都不同：

- **可灵**：千帆封装 = K 系列（千帆-老链路）；原厂直连 = `可灵-kling/`（api-beijing.klingai.com）。
- **Vidu**：千帆封装 = V 系列（千帆-老链路）；原厂直连 = `vidu/`（api.vidu.cn）。
- **Seedance**：千帆封装 = Fire 系列（千帆-老/新链路）；原厂直连 = `seedance/`（火山 ark）。

## 约定

- 每个厂商/系列一个 `*_client.py`（一个文件服务该系列的多个模型），模型清单见各子目录 README。
- 客户端只负责构造请求、落日志；api_key 由调用方（web 应用或脚本）传入，取自根 `config.json`。
- 新增厂商/系列：在对应分类下加一个 `*_client.py` 或子目录，并更新本 README 与分类 README。
