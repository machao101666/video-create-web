# 6-工具

一次性/辅助脚本与工具。

- `fetch_qianfan_assets_docs.py` — 抓取千帆素材接口官方文档，输出到 `3-文档/接口规范/千帆素材接口/`（注意：脚本内输出路径按旧结构 `docs/千帆素材接口` 写死，重跑前需改）。
- `watermark/` — 腾讯云 MPS 去水印：`remove_watermark.py` / `run_remove_watermark.py`。
  - 凭证只从 `TENCENT_SECRET_ID`、`TENCENT_SECRET_KEY` 环境变量读取；输入资源 URL 使用 `WATERMARK_RESOURCE_URL`，不会写入仓库。
