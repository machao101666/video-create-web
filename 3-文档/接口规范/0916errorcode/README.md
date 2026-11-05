# 火山引擎 Seedance 视频生成 · 报错码资料集

> 采集日期：2026-09-16　|　来源：火山方舟（Volcengine Ark）官方文档
> 仅整理与「视频生成 / Seedance」相关的报错机制与错误码，供本地 MaaS 调用台排障使用。

## 一、Seedance 的报错发生在哪里

Seedance 视频生成是**异步任务**：先 `POST /contents/generations/tasks` 创建，返回 `task_id`；再轮询 `GET /contents/generations/tasks/{id}` 查询。因此报错分两处：

1. **同步 / HTTP 报错**：创建或查询请求本身返回非 2xx，错误体在 HTTP 响应里（结构见下）。参数缺失、鉴权失败、限流、欠费、输入内容被风控命中，通常在这里返回。
2. **异步 / 任务级报错**：任务创建成功（HTTP 200，返回 task_id），但生成过程失败。此时查询接口返回 `status = failed`，并在 `error` 对象里给出 `error.code` 和 `error.message`。输出内容风控、任务类型不兼容（Seedance 2.5）等常在这里返回。

官方错误处理入口文档：`https://www.volcengine.com/docs/82379/1298454`（会重定向到「错误码」总表 `82379/1299023`）。

## 二、任务响应里的 error 字段

查询视频生成任务（`doc_1521309` / `doc_1521675`）返回结构中：

| 字段 | 类型 | 说明 |
|---|---|---|
| `error` | object | 任务成功时为 `null`；失败时返回错误数据 |
| `error.code` | string | 错误码，对应「错误码总表」里的 Code |
| `error.message` | string | 错误提示信息，仅供展示 |
| `status` | string | 任务状态：`queued` / `running` / `succeeded` / `failed` / `cancelled`；回调另有 `expired`（超过 `execution_expires_after`）|

> 注意：Seedance 2.5 在**视频编辑、首帧/首尾帧、视频延长**等特定任务类型下，需排队到任务被消费时才会返回报错信息（异步报错）。

## 三、Seedance 2.5 特有的「任务类型」报错机制

Seedance 2.5 的全模态参考生视频存在两种校验时机（源：`seedance25_tutorial.md`）：

- **同步报错（提交任务时）**：显式指定 `omni_reference_task_type` 为 `edit` 或 `extend` 时，接口前置校验特殊参数限制，不符合要求立即返回错误。
- **异步报错（任务启动后）**：
  - `omni_reference_task_type` 未传或为 `auto` 时，模型先判断实际任务类型再校验特殊参数限制，不符合时任务异步报错，错误码 `InvalidParameter.TaskTypeConstraint`。
  - 若模型判定的任务类型与你显式指定的不一致，触发 `InvalidParameter.TaskTypeMismatch`。
  - 首帧/首尾帧生视频参数不符合特殊限制时，同样异步报错。

规避建议：显式配置 `omni_reference_task_type`，把报错前置到创建阶段；并遵循各任务类型的提示词写法。

## 四、文件清单

| 文件 | 内容 |
|---|---|
| `README.md` | 本说明 |
| `seedance_video_error_codes.md` | 核心成果：按类别整理的视频生成相关错误码速查表（含 HTTP 状态码、Code、中英文含义、处置建议） |
| `errorcodes.md` | 火山方舟「错误码」总表原文（Markdown，官方 MDContent 原样保存，含推理/精调/Managed Agent/公共错误码） |
| `_infer_table.md` | 从总表中裁出的「推理错误码」表（视频生成走推理错误码这一段） |
| `seedance25_tutorial.md` | Doubao Seedance 2.5 教程原文，含「报错机制」章节 |
| `raw_1298454.html` | 错误处理入口页原始 HTML（会重定向） |
| `d_1299023.json` / `d_2607688.json` | 官方文档接口返回的原始 JSON（错误码总表 / Seedance 2.5 教程） |

## 五、来源链接

- 错误码总表：https://www.volcengine.com/docs/82379/1299023
- 错误处理入口：https://www.volcengine.com/docs/82379/1298454
- Seedance 2.5 教程（报错机制）：https://www.volcengine.com/docs/82379/2607688
- 创建视频生成任务：https://ark.volcengine.com/region:cn-beijing/docs/82379/1520757
- 查询视频生成任务：https://ark.volcengine.com/region:cn-beijing/docs/82379/1521309
- 公共错误码：https://www.volcengine.com/docs/6369/68677

> 说明：错误码总表为火山方舟全线接口共用，本资料集已挑出与视频生成实际相关的条目。精调、Managed Agent、MCP、Coding Plan 等与视频生成无关的条目保留在 `errorcodes.md` 原文中，未纳入速查表。
