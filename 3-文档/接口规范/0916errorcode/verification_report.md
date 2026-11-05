# Seedance 视频生成 · 全流程 & 全错误码实测报告

> 实测日期：2026-09-16　|　账号：本地 config.json 的 seedance(ARK) key
> 脚本：`tmp/verify_seedance_full.py`（负向用例为主，仅 1~4 个 480p/4s 真实生成，用完即删）
> 每次调用均由 seedance_client 自动落盘到 `log/2026-09-16/seedance_*/`。

## 一、结论速览

- 覆盖 2.0 与 2.5 两代模型的**创建→查询→轮询→删除**全流程。
- 参数类错误 **绝大多数统一返回 `400 InvalidParameter`**，真实原因写在 `message`，而非官方总表里的细分子码。
- 发现 **1 个文档未收录的错误码**：`409 InvalidAction.RunningTaskDeletion`（删除运行中任务）。
- 发现若干**文档写了限制、但实际未校验**的参数（4k、fps、未知参数、空提示词），被静默接受并真的生成。

## 二、实测明细（错误码 vs 文档）

| # | 场景 | 模型 | HTTP | 实测 code | 与文档/速查表是否一致 |
|---|---|---|---|---|---|
| 1 | 空 content | 2.0 | 400 | `InvalidParameter` | 一致（msg: content field cannot be empty）|
| 2 | 空文本节点 | 2.0 | 400 | `InvalidParameter` | 一致 |
| 3 | content type=document | 2.0 | 400 | `InvalidParameter` | 一致 |
| 4 | role=foobar | 2.0 | 400 | `InvalidParameter` | **文档细分码 InvalidArgumentError.UnknownRole 实际不返回** |
| 5 | ratio=999:1 | 2.0 | 400 | `InvalidParameter` | 一致（msg: not valid for model ... in t2v）|
| 6 | duration=0 | 2.0 | 400 | `InvalidParameter` | 一致 |
| 7 | duration=999 超范围 | 2.0 | 400 | `InvalidParameter` | 一致 |
| 8 | resolution=99k | 2.0 | 400 | `InvalidParameter` | 一致 |
| 9 | **resolution=4k** | 2.0 | **200** | 无 | **异常：2.0 文档标 4k，实际被接受并生成** |
| 10 | **framespersecond=7** | 2.0 | **200** | 无 | **异常：非法 fps 未被校验，静默接受** |
| 11 | execution_expires_after=1 | 2.0 | 400 | `InvalidParameter` | 一致（与你旧 log 相同）|
| 12 | 空图片 url | 2.0 | 400 | `InvalidParameter` | **文档细分码 InvalidImageURL.EmptyURL 不返回**（msg: url field cannot be empty）|
| 13 | 非法 base64 图 | 2.0 | 400 | `InvalidParameter` | **文档细分码 InvalidImageURL.InvalidFormat 不返回**（msg: Invalid base64 image_url）|
| 14 | service_tier=flex | 2.0 | 400 | `InvalidParameter` | **非 InvalidParameter.UnsupportedParameter**（msg: not supported for model ... must be empty）|
| 15 | seed="abc" | 2.0 | 400 | `InvalidParameter` | 一致 |
| 16 | **未知顶层参数 not_a_real_param** | 2.0 | **200** | 无 | **异常：未知参数被忽略、静默接受并生成** |
| 17 | duration 与 frames 同传 | 2.0 | 400 | `InvalidParameter` | 一致 |
| 18 | 不存在 model id | 2.0 | 404 | `InvalidEndpointOrModel.NotFound` | 一致 |
| 19 | **空 model** | — | 400 | `MissingParameter` | **补充：这是唯一真实返回 MissingParameter 的用例** |
| 20 | 查询不存在 task | — | 404 | `ResourceNotFound` | **修正：不是 NotFound.，是 ResourceNotFound** |
| 21 | 删除不存在 task | — | 404 | `ResourceNotFound` | 同上 |
| 22 | 格式非法 task_id | — | 404 | `ResourceNotFound` | 补充 |
| 23 | 错误 API Key | 2.0 | 401 | `AuthenticationError` | 一致（msg: API key format is incorrect）|
| 24 | 空 API Key | 2.0 | 401 | `AuthenticationError` | 一致（msg: missing or invalid）|
| 25 | Bearer 格式不符 | 2.0 | 401 | `AuthenticationError` | 一致 |
| 26 | 2.5 编辑任务 ratio=16:9 | 2.5 | 400 | `InvalidParameter.TaskTypeConstraint` | 一致（A 类实测确认）|
| 27 | 2.5 编辑任务 duration=10 | 2.5 | 400 | `InvalidParameter.TaskTypeConstraint` | 一致 |
| 28 | 2.5 延长任务 ratio=1:1 | 2.5 | 400 | `InvalidParameter.TaskTypeConstraint` | 一致 |
| 29 | 2.5 首帧任务 ratio=16:9 | 2.5 | 400 | `InvalidParameter.TaskTypeConstraint` | **补充：首帧任务 ratio 非 adaptive 也走此码** |
| 30 | 2.5 显式 edit 无参考视频 | 2.5 | 400 | `InvalidParameter.TaskTypeConstraint` | 补充 |
| 31 | 2.5 omni_reference_task_type 非法值 | 2.5 | 400 | `InvalidParameter` | 补充（非法枚举走通用码）|
| 32 | **空提示词+无素材（仅空格）** | 2.0 | **200** | 无 | **异常：空白提示词被接受并生成** |
| 33 | 删除运行中任务 | 2.0 | 409 | `InvalidAction.RunningTaskDeletion` | **文档未收录，实测确认** |
| 34 | 删除已完成任务 | 2.0 | 200 | — | 一致（succeeded 可删）|
| 35 | 全流程 create→poll→succeeded→delete | 2.0 | 200 | — | 成功链路验证通过 |

## 三、重点发现

### 1. 文档未说明、但真实存在的错误码
- **`409 InvalidAction.RunningTaskDeletion`**：删除 running 任务时返回。官方错误码总表（1299023）和删除任务接口文档（1521720）都**只描述了「running 不支持删除」的行为，未给出该错误码**。本次多次稳定复现。

### 2. 文档写了限制、但实际未校验（静默接受，会真的生成、产生费用）
- **resolution=4k**（2.0）：文档未把 4k 列为 2.0 常规档，但实际接受。
- **framespersecond=7**：非法 fps 未报错。
- **未知顶层参数**（not_a_real_param）：被忽略，不报 `InvalidParameter.UnsupportedParameter`。
- **纯空格提示词**：未报「缺少内容」，直接生成。

> 风险提示：这些「本该报错却成功」的情况会真实触发生成并计费。上面第 9/10/16/32 号用例各创建了 1 个 480p/4s 任务，已全部删除。

### 3. 官方「细分错误码」在视频接口基本不返回
总表里的 `InvalidImageURL.*`、`InvalidArgumentError.*`、`InvalidParameter.UnsupportedParameter` 等，在视频生成接口实测**统一降级为 `InvalidParameter`**，差异只体现在 `message`。这些细分码应属于对话/多模态理解等其他接口。**排障应以 `message` 为准，不要依赖细分 code。**

### 4. 得到实测确认的码
`InvalidParameter`(400)、`MissingParameter`(400, 仅缺 model)、`InvalidParameter.TaskTypeConstraint`(400, 2.5)、`InvalidEndpointOrModel.NotFound`(404)、`ResourceNotFound`(404)、`AuthenticationError`(401)、`InvalidAction.RunningTaskDeletion`(409)。

## 四、尚未复现（需额外成本/条件）
- **429 限流全家桶**（RPM/TPM/并发）：需真实高频调用，本次未触发，避免烧钱与占配额。
- **内容风控 400**（`InputXxxSensitiveContentDetected`）：上一轮已用敏感文本触发过 `InputTextSensitiveContentDetected`；本轮按你要求未再使用敏感词。
- **欠费类 403**（AccountOverdueError / ServiceOverdue）：取决于账户余额状态，无法主动构造。
- **5xx / 499**：服务端偶发，无法稳定复现。

## 五、成本说明
本次真实生成共 5 个 480p/4s/2.0 任务（4 个来自「本应报错却成功」的用例 + 1 个 PAID 全流程用例），均为最低档且已全部删除；其余 30+ 用例在校验阶段被拒，不产生生成费用。
