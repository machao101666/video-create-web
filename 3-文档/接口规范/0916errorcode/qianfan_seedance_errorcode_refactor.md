# 千帆 Seedance 视频生成错误码 · 细化改造建议（按接口）

> 视角：千帆侧 PM。底层调用火山 Seedance，对外包装为千帆能力，**不得暴露 Seedance/火山**。
> 输入：火山错误码（实测，见 verification_report.md / realworld_scenarios.md / seedance_video_error_codes.md）+ 千帆现状（内部文档 ku RuJ7eo2HBqYkPu「第四部分 fireseries」）。
> 组织方式：**按千帆 4 个接口分节**（创建 / 查询 / 列表 / 删除），每节完整列出该接口全部错误码，与千帆文档逐行对应，不漏行。
> 列说明：千帆 HTTP · 千帆 code · 含义/是什么问题 · 火山 HTTP · 火山 code（实测）· 是否改造 · 改造后建议。建议 code 为拟定名，供评审。

## 改造总原则
- **透传**：纯用户输入问题、不含底层信息 → 保留区分度，给专门子码。
- **改造**：语义有用但 message 带 `Seedance`/`doubao-seedance`/`in t2v`/火山 request id → 保留码语义，重写 message 脱敏。
- **归并/屏蔽**：暴露内部架构、对用户无意义 → 大类兜底，中性化。
- **HTTP 语义尽量正确**：能用 409/404/429 表达的不要都塌成 400。

---

## 接口一：POST 创建 `/video/generations/qianfan-video/fireseries`

| 千帆 HTTP | 千帆 code | 含义 / 是什么问题 | 火山 HTTP | 火山 code（实测）| 是否改造 | 改造后建议 |
|---|---|---|---|---|---|---|
| 400 | `malformed_json` | 请求体读取失败或不是合法 JSON（解析阶段就失败）| 400 | `InvalidParameter`（无专门解析码）| 否 | 保持 `malformed_json`；仅表示"真正的 JSON 解析失败"，字段级错误应移出（见下） |
| 400 | `invalid_argument` | model 参数为空 | 400 | `MissingParameter`（缺 model）| 否 | 保持 400 · `invalid_argument`。**注意与列表接口的 model 空不一致（那边是 malformed_json），建议统一** |
| 500 | `internal_error` | 千帆内部查 model 失败（Redis 异常）| / | / | 归并 | 保持 500 · `internal_error`；中性 message（千帆侧内部问题，火山无对应）|
| 404 | `no_such_model` | 模型名不存在（checkModel 未命中）| 404 | `InvalidEndpointOrModel.NotFound`（msg 带 doubao-seedance/endpoint）| 已改造，保持 | 404 · `no_such_model`；message 只用千帆名 S2.0/S2.5，不出现 doubao-seedance/endpoint |
| 401 | **空（遗留问题）** | API Key 无效/缺失或无该模型访问权限 | 401 | `AuthenticationError` | **是（修 bug）** | 401 · `unauthorized`；中性 message。**P0 确定性修复** |
| 400 | `malformed_json` | content 为空：整个输入数组为空，未提供任何内容 | 400 | `InvalidParameter`（content field cannot be empty）| **是（细化）** | 400 · `invalid_content.empty`；「至少提供一个 text 或素材节点」 |
| 400 | `malformed_json` | text 超长：提示词超过 2500 字符 | /（未实测；2000 字通过）| / | **是（细化）** | 400 · `invalid_content.text_too_long`；「提示词不超过 2500 字符」 |
| 400 | `malformed_json` | image_url / video_url / audio_url 为 nil：声明了对应 type 但未提供媒体对象（结构缺失）| 400 | `InvalidParameter`（url field cannot be empty 类）| **是（细化）** | 400 · `invalid_content.missing_media`；「补齐对应的 image_url/video_url/audio_url 对象」 |
| 400 | `malformed_json` | tools 的 type 不正确 | —（未测，我方未构造 tools）| 未知 | **是（细化）** | 400 · `invalid_parameter.tools`；单独成码，便于用户定位 |
| 400 | `malformed_json` | resolution 不合法（S2.5 仅 480p/720p/1080p；1080p/4k 仅 S2.0）| 400 | `InvalidParameter` | **是（细化+脱敏）** | 400 · `invalid_parameter.resolution` |
| 400 | `malformed_json` | ratio 不合法 | 400 | `InvalidParameter`（msg 带 doubao-seedance/in t2v）| **是（细化+脱敏）** | 400 · `invalid_parameter.ratio`；去模型名 |
| 400 | `malformed_json` | duration 不合法（<4 且 !=-1，或 >15/30）| 400 | `InvalidParameter` | **是（细化）** | 400 · `invalid_parameter.duration` |
| 400 | `malformed_json` | output_format 非 mp4/mov | 400 | `InvalidParameter` | **是（细化）** | 400 · `invalid_parameter.output_format` |
| 400 | `malformed_json` | S2.5 omni_reference_task_type 枚举非法（非 auto/reference/edit/extend）| 400 | `InvalidParameter` | **是（细化）** | 400 · `invalid_parameter.task_type_value` |
| 400 | `invalid_video_generation_argument` | S2.5 edit/extend 缺 reference_video、ratio 非 adaptive、duration 非 -1；首尾帧 ratio 非 adaptive | 400 | `InvalidParameter.TaskTypeConstraint` / `.TaskTypeMismatch`（msg 含 Seedance）| **是（重写 message 脱敏）** | 400 · `invalid_task_type.constraint` / `.mismatch`；**严禁透传含 Seedance 原文** |
| 500 | `video_internal_error` | 无带 video_qps 的供应商 / 无素材映射 | / | / | **是（脱敏）** | 对外 500 · `internal_error`；内部码留监控，对外话术不体现供应商/素材映射（千帆侧内部问题，火山无对应）|
| 429 | `*_rate_limit_exceeded` | 调用频率/token/并发超配额 | 429 | `RateLimitExceeded.*`（未复现）| 已改造，保持 | 429 · `rate_limit_exceeded`，可细分 .rpm/.tpm/.concurrency |
| `-`（无规范）| **透传 taskwall 错误** | 创建任务时下游任务系统返回的错误被原样透传 | 视火山 | 火山原始 code+msg（带 Seedance）| **是（P0 透传治理）** | 补明确 HTTP；**加出站过滤，绝不透传火山原始 code/msg** |

## 接口二：GET 查询 `QueryQianfanVideoV2`

| 千帆 HTTP | 千帆 code | 含义 / 是什么问题 | 火山 HTTP | 火山 code（实测）| 是否改造 | 改造后建议 |
|---|---|---|---|---|---|---|
| 400 | `invalid_video_generation_argument` | task_id 与 external_task_id 均为空（未指定要查的任务）| 404 | `ResourceNotFound`（task 不存在/格式错）| **是（HTTP 语义）** | task_id 缺失→400 `invalid_argument`；task 不存在→建议 404 `task_not_found`（当前千帆一律 400，语义不准，待评审）|
| 429 | `*_rate_limit_exceeded` | 查询频率超配额 | 429 | `RateLimitExceeded.*` | 已改造，保持 | 429 · `rate_limit_exceeded` |
| 500 | 透传 / `internal_error` | 底层查询失败或未知 model 类型 | —（未测）| `InternalServiceError` | **是（脱敏）** | 统一 500 · `internal_error`；**"透传"分支必须出站过滤，不带火山原文** |

## 接口三：GET 列表 `ListQianfanVideoV2`

| 千帆 HTTP | 千帆 code | 含义 / 是什么问题 | 火山 HTTP | 火山 code（实测）| 是否改造 | 改造后建议 |
|---|---|---|---|---|---|---|
| 400 | `malformed_json` | pageNum/pageSize 非整数或不在 1~1000 | —（未测分页越界）| 未知 | **是（细化）** | 400 · `invalid_parameter.pagination`；分页错误不应叫 malformed_json |
| 400 | `malformed_json` | model 为空 | 400 | `MissingParameter`（缺 model）| **是（统一）** | **与创建接口不一致**：创建是 `invalid_argument`，列表是 `malformed_json`。建议**统一为 `invalid_argument`** |
| 429 | `*_rate_limit_exceeded` | 列表查询频率超配额 | 429 | `RateLimitExceeded.*` | 已改造，保持 | 429 · `rate_limit_exceeded` |
| 400 | `invalid_argument` | model 非 S2.0/S2.0-Fast/S2.0-Mini/S2.5 及非 KlingCustomVoice（Unknown model）| 400 | `InvalidParameter`（近似，火山 model 不存在）| 已改造，保持 | 400 · `invalid_argument`；message 用千帆模型名 |
| 500 | `video_internal_error` | 底层任务列表查询失败（listSeedanceTasks）| / | / | **是（脱敏）** | 对外 500 · `internal_error`；不体现 listSeedance/供应商（千帆侧内部问题，火山无对应）|

## 接口四：DELETE 删除 `DeleteQianfanVideoV2`

| 千帆 HTTP | 千帆 code | 含义 / 是什么问题 | 火山 HTTP | 火山 code（实测）| 是否改造 | 改造后建议 |
|---|---|---|---|---|---|---|
| 400 | `malformed_json` | 请求体读取失败或 JSON 解析失败 | 400 | `InvalidParameter` | 否 | 保持 `malformed_json`（仅解析失败）|
| 401 | **空（遗留问题）** | 鉴权失败/无权限 | 401 | `AuthenticationError` | **是（修 bug）** | 401 · `unauthorized`。P0 |
| 400 | `invalid_argument` | voice_id 与 task_id 均为空（无法识别删除对象，Unknown delete type）| / | / | 千帆特有，保留 | 属千帆混入的 KlingCustomVoice 逻辑，与 Seedance 无关（千帆侧特有，火山无对应）|
| 400 | `invalid_argument` | 删除正在运行中的任务（运行中不可删/取消）| **409** | `InvalidAction.RunningTaskDeletion`（**火山总表未收录，实测确认**）| **是（决策点）** | 建议 409 · `task_running_conflict`（REST 语义准）；若坚持统一 400 需拍板 |
| 400 | `invalid_argument` | 对已终止/已取消的任务重复删除 | —（未测）| — | 是 | 400/409 · `task_already_terminated` |

---

## 附：异步任务失败的 error（千帆文档第四部分未覆盖，必须补）

| 千帆 HTTP | 千帆 code | 含义 / 是什么问题 | 火山 HTTP | 火山 code/字段（实测）| 是否改造 | 改造后建议 |
|---|---|---|---|---|---|---|
| 未覆盖 | 未覆盖 | 任务创建成功但生成失败，失败原因在查询结果的 error 里 | 200 查询体内 | `status=failed` + `error.code`/`error.message`（大量带 Seedance/doubao-seedance）| **是（P0 出站映射）** | 查询接口对 error 出站映射 → 千帆自有码 `generation_failed` + 中性原因（内容风控/超时/内部错误），message 脱敏 |

## 附：内容风控（千帆第四部分未列，但火山实测存在，建议补）

| 千帆 HTTP | 千帆 code | 含义 / 是什么问题 | 火山 HTTP | 火山 code（实测）| 是否改造 | 改造后建议 |
|---|---|---|---|---|---|---|
| 未列出 | — | 输入内容命中风控（敏感/违规/版权/真人隐私）| 400 | `InputTextSensitiveContentDetected` 及 Input/Output×模态×PolicyViolation/PrivacyInformation 族 | **是（补空白）** | 400 · `content_moderation.{input/output}.{modal}`；中性 message，去除 CSDRequestId/火山风控产品名 |

---

## 与千帆文档第四部分的行对应核对

- **创建 16 行**：全部收录（含此前遗漏的 `tools type`）。
- **查询 3 行**：全部收录（补充了"查询失败"分支的脱敏要求）。
- **列表 5 行**：全部收录（补充了 `pageNum/pageSize 非法`；并标出"列表 model 空=malformed_json"与创建接口的不一致）。
- **删除 5 行**：全部收录。
- **额外补充**：异步失败 error、内容风控（第四部分未列但真实存在）。

## 发现的千帆自身不一致（建议一并治理）
1. **model 为空**：创建接口返回 `invalid_argument`，列表接口返回 `malformed_json` —— 同语义两个码，建议统一。
2. **`malformed_json` 名不副实**：既表示真正的 JSON 解析失败，又兜了 content 空、字段非法、分页越界等——建议只保留"解析失败"，字段级错误拆到 `invalid_content` / `invalid_parameter.*`。
3. **401 返回空 code**：文档已标注遗留问题，需修。

## 优先级建议
| 优先级 | 事项 | 理由 |
|---|---|---|
| P0 | 透传治理（创建"透传 taskwall"、查询"透传"、异步 error）| 唯一直接泄密 Seedance 的通道 |
| P0 | 修 401 空 code | 确定性缺陷 |
| P1 | 参数取值细分（resolution/ratio/duration/output_format/tools/分页）+ 任务类型 message 脱敏 | 用户自查 + 脱敏 |
| P1 | 内容风控补全 | 高频且敏感，当前空白 |
| P1 | 统一"model 空"的 code（创建 vs 列表）| 消除自身矛盾 |
| P2 | task 管理 HTTP 语义（查询 404、删除 409 决策）| 语义正确性，需拍板 |

## 待你拍板的决策点
1. **细化粒度**：参数类用二级子码（`invalid_parameter.ratio`）还是统一大类 + message？本文按二级子码给建议。
2. **删除运行中任务**：保留 409（REST 语义准）还是维持千帆现状 400（体系统一）？
3. **未开通模型**：单列 `model_not_activated`（403/400）还是并入 `no_such_model`？
4. **`malformed_json` 拆分**：是否把字段级错误从 `malformed_json` 摘出，使其只表示真正的解析失败？
