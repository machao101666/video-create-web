# MaaS 视频模型调用台 · V1.3

统一的多厂商视频模型调用台，覆盖千帆老/新链路、火山方舟 Seedance、可灵 Kling、Vidu、MiniMax、百度蒸汽机（妙想）原厂，以及原有供应商适配层。页面使用两级横向导航，接口字段与请求拼装共用官网核验目录，响应支持结构化查看和单字段复制。

## V1.3 更新

- 新增“百度蒸汽机（原厂）”一级 Tab，按在线文档接入妙影视频提交/任务查询、妙图文生图/图生图 4 个接口。
- 按文档实现 `gips-auth-v1` AK/SK 签名，Base URL / ADDR 保持可配置，不猜测内部服务地址。
- 文档核验记录见 [百度蒸汽机接口核验](3-文档/官方文档缓存/miaoxiang/README.md)。

## V1.2 更新

- 新增千帆新链路 K4.0，覆盖文生视频、图生视频、全能参考生视频、主体管理、音色管理五类 15 个接口。
- K4.0 使用千帆 V2 路径与复用的千帆 API Key；`settings.audio`、主体/音色资源结构和任务查询筛选字段按已核验文档暴露。
- K4.0 `contents`、`filters` 以及主体/音色嵌套对象支持完整 JSON 输入，避免误用旧链路字段。

## V1.1 更新

- 按 2026-11-05 官网更新千帆 V2 Fire 的创建、查询、列表三份文档；创建请求移除 `frames`，时长使用 `duration`。
- 页面字段、请求校验和独立 V2 客户端同步更新；旧请求携带 `frames` 时在本地报错，不发送上游。
- 同步新增的图片、视频、音频输入规格说明；响应字段树继续完整展示、复制实际返回的字段。
- 变更详情见 [CHANGELOG](CHANGELOG.md) 与 [V1.1 核验记录](3-文档/官方文档缓存/full-audit-2026-10-30/Fire-V2-V1.1更新核验.md)。

## 功能

- 八个一级来源：千帆老链路、千帆新链路、Seedance、Kling、Vidu、MiniMax、百度蒸汽机（原厂）、供应商。
- 按模型/功能拆分二级 Tab，千帆 Fire 与 Fire2、Vidu Q4 Preview、Kling 新模型等均有独立定义。
- 208 个已核验目录入口，以及 4 个百度蒸汽机原厂入口；字段、HTTP 方法和路径分别集中在 `verified_catalog.json` 与百度蒸汽机 schema。
- 响应只显示文本和字段树，不渲染视频或图片预览；日志支持一级、二级两个维度单独或组合筛选。
- 官网文档缓存、字段覆盖清单和冲突项位于 `3-文档/官方文档缓存/full-audit-2026-10-30/`。

## 本地运行

```bash
cd /path/to/maas
python3 -m venv .venv
source .venv/bin/activate
pip install -r 5-应用/web-主调用台/requirements.txt
python "5-应用/web-主调用台/app.py"
```

浏览器打开 <http://127.0.0.1:5000>。

`config.json` 是不含凭证的可提交模板。个人本地凭证放在被忽略的 `config.local.json`，其结构与 `config.json` 相同。也可以完全使用环境变量：

```bash
export QIANFAN_API_KEY="..."
export ARK_API_KEY="..."
export KLING_API_KEY="..."
export VIDU_API_KEY="..."
export MINIMAX_API_KEY="..."
export MIAOXIANG_AK="..."
export MIAOXIANG_SK="..."
export MIAOXIANG_BASE_URL="http://ip:port"
```

可选的 Base URL 环境变量为 `QIANFAN_BASE_URL`、`ARK_BASE_URL`、`KLING_BASE_URL`、`VIDU_BASE_URL`、`MINIMAX_BASE_URL`、`MIAOXIANG_BASE_URL`。百度蒸汽机的 `MIAOXIANG_BASE_URL` 对应在线文档示例中的 `ADDR`，需填实际 API 地址。供应商适配层对应 `TRANSFER_*` 和 `DAXIN_*` 变量，详见 `5-应用/web-主调用台/app.py` 的 `load_config()`。

## 部署到自己的服务器

服务器克隆仓库后安装依赖，再用 WSGI 服务启动：

```bash
pip install -r 5-应用/web-主调用台/requirements.txt
pip install gunicorn
gunicorn --chdir "5-应用/web-主调用台" app:app --bind 127.0.0.1:5000 --workers 2
```

前面建议使用 Nginx/Caddy 提供 HTTPS、访问认证、限流和日志策略。当前 V1.3 是自用调用台：页面会按既有需求显示已配置的 API Key，且没有内置用户登录/权限系统。**不要把它直接以匿名方式暴露到公网**；公网使用前应先加反向代理认证或改造为服务端密钥隔离模式。

## 安全边界

- 真实配置、环境文件、运行日志、历史排查归档、私有素材、视频和压缩包均不进入仓库。
- 客户端日志中的 Authorization 会脱敏；本仓库不包含当前本地 API Key。
- 公开仓库只保存代码、页面、核验目录、官方文档缓存和可复现的测试。
- 真实上游生成/查询请求不属于测试步骤；测试使用本地模拟响应。

## 目录

- `1-接口调用/`：各厂商客户端。
- `3-文档/`：官方文档缓存、接口规范、官网核验报告。
- `5-应用/web-主调用台/`：Flask 调用台、静态页面和离线测试。
- `6-工具/`：文档提取、目录构建和离线核验工具。

供应商部分按当前需求保留兼容代码，但没有纳入本轮官网核验范围。
