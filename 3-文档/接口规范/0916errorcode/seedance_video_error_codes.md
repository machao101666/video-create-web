# Seedance 视频生成 · 报错码速查表

> 来源：火山方舟错误码总表（`82379/1299023`）「推理错误码」段 + Seedance 2.5 教程报错机制。
> 采集日期：2026-09-16。视频生成走**推理错误码**通道；下表已按排障场景重排，`{id}` / `%s` / `{Parameter}` 为占位符。

## A. 任务级 / 异步报错（Seedance 2.5 任务类型不兼容）

任务创建成功后，查询接口返回 `status=failed`，`error.code` 为下列值。

| HTTP | Code | Message（英） | 含义与处置 |
|---|---|---|---|
| 400 | `InvalidParameter.TaskTypeConstraint` | The parameter(s) {Parameter} ... not valid. {task type description}. Issues: [0] {detail}... | 参数与模型判定的任务类型不兼容（全模态参考生视频 auto、首帧/首尾帧等）。按 Issues 提示改参数后重试；建议显式传 `omni_reference_task_type` 前置校验。 |
| 400 | `InvalidParameter.TaskTypeMismatch` | You requested the {requested task type} task type, but Seedance classified your task as {identified task type} based on your prompt and input. | 你指定的任务类型与模型据提示词判定的不一致。调整提示词/输入素材，或遵循该任务类型的提示词写法。 |

## B. 请求参数错误（创建任务同步返回 400）

| HTTP | Code | Message（英） | 含义与处置 |
|---|---|---|---|
| 400 | `MissingParameter` | The request failed because it is missing one or multiple required parameters. Request ID: {id}. | 缺少必填参数（如 `model` / `content`）。补齐后重试。 |
| 400 | `MissingParameter.` | The required parameter {Parameter} is missing. | 指定必填参数缺失。 |
| 400 | `InvalidParameter` | One or more parameters specified in the request are not valid. Request ID: {id}. | 通用非法参数，查阅 API 文档。 |
| 400 | `InvalidParameter` | The parameter `execution_expires_after` specified ... does not support content generation. | 实测：`execution_expires_after=1` 太小不被支持。设为合理超时秒数。（本地 log 实测）|
| 400 | `InvalidParameter` | The parameter `content[0].type` ... invalid value: `document`, supported values are: `text`, `image_url`, `audio_url`, `video_url` and `draft_task`. | 实测：content 节点 `type` 只支持 text/image_url/audio_url/video_url/draft_task，传了 document 会报错。（本地 log 实测）|
| 400 | `InvalidParameter.` | The specified parameter {Parameter} is invalid. | 指定参数值不合法。 |
| 400 | `InvalidParameter.UnsupportedParameter` | The parameter(s) {Parameter} ... are not supported by this endpoint. / service_tier=flex ... not supported by this model version. | 该接入点/模型版本不支持此参数（如 `service_tier=flex`）。删掉该参数或换支持的模型版本。 |
| 400 | `InvalidParameter.TosURLInvalid` | TOS URI invalid. url:%s. | 传入的 TOS 素材 URL 不合法。 |
| 400 | `InvalidArgumentError` | MissingRole：Invalid message: {Message}. | content/messages 里的节点缺少 `role` 字段。 |
| 400 | `InvalidArgumentError.UnknownRole` | Unknown the role of message: {Role}. / The Inference role not found: {Role}. | `role` 取值不支持（合法：first_frame/last_frame/reference_image/reference_video/reference_audio 等）。 |
| 400 | `InvalidArgumentError.InvalidImageDetail` | Invalid image detail: {Parameter}. | image_url 的 `detail` 只接受 auto/high/low。 |
| 400 | `InvalidArgumentError.InvalidPixelLimit` | Customized min_pixels ... is greater than max_pixels ... | 自定义像素范围非法（min_pixels > max_pixels 或越界）。 |
| 400 | `InvalidImageURL.EmptyURL` | Empty base64 image url | 传入的图片 URL 为空。 |
| 400 | `InvalidImageURL.InvalidFormat` | Invalid base64 image url | 图片无法解析：Base64 格式不对、数据损坏或格式不支持。 |
| 400 | `OutofContextError` | Total tokens of image and text exceed max message tokens. | 图文编码后的总 token 超过模型上下文上限。精简输入。 |
| 400 | `Duplicate.Tags.Key` | The specified object of tags contains duplicate keys. | tags 存在重复 Key。 |

## C. 内容安全 / 风控（输入侧，400）

命中即拒绝，需更换输入素材或提示词。

| HTTP | Code | 含义 |
|---|---|---|
| 400 | `SensitiveContentDetected` | 输入文本可能包含敏感信息，换 prompt。 |
| 400 | `SensitiveContentDetected.Violence` | 输入文本可能含激进/暴力信息。 |
| 400 | `SensitiveContentDetected.SevereViolation` | 输入文本可能含严重违规信息。 |
| 400 | `InputTextSensitiveContentDetected` | 输入文本可能含敏感信息，请更换。 |
| 400 | `InputTextSensitiveContentDetected.PolicyViolation` | 输入文本可能涉及版权限制。 |
| 400 | `InputImageSensitiveContentDetected` | 输入图像可能含敏感信息。 |
| 400 | `InputImageSensitiveContentDetected.PolicyViolation` | 输入图片可能涉及版权限制。 |
| 400 | `InputImageSensitiveContentDetected.PrivacyInformation` | 输入图片可能包含真人（隐私）。 |
| 400 | `InputVideoSensitiveContentDetected` | 输入视频可能含敏感信息。 |
| 400 | `InputVideoSensitiveContentDetected.PolicyViolation` | 输入视频可能涉及版权限制。 |
| 400 | `InputVideoSensitiveContentDetected.PrivacyInformation` | 输入视频可能包含真人（隐私）。 |
| 400 | `InputAudioSensitiveContentDetected` | 输入音频可能含敏感信息。 |
| 400 | `InputAudioSensitiveContentDetected.PolicyViolation` | 输入音频可能涉及版权限制。 |
| 400 | `InputTextRiskDetection` | 风险识别产品检测到输入文本敏感（附 CSDRequestId/Label）。 |
| 400 | `InputImageRiskDetection` | 风险识别产品检测到输入图片敏感。 |

## D. 内容安全 / 风控（输出侧，400）

生成结果被判敏感，通常需更换输入内容重试。

| HTTP | Code | 含义 |
|---|---|---|
| 400 | `OutputTextSensitiveContentDetected` | 生成文字可能含敏感信息。 |
| 400 | `OutputImageSensitiveContentDetected` | 生成图像可能含敏感信息。 |
| 400 | `OutputImageSensitiveContentDetected.DeepFake` | 输出图片可能涉及伪造证件/凭证风险。 |
| 400 | `OutputVideoSensitiveContentDetected` | 生成视频可能含敏感信息。 |
| 400 | `OutputVideoSensitiveContentDetected.PolicyViolation` | 生成视频可能涉及版权限制。 |
| 400 | `OutputAudioSensitiveContentDetected` | 生成音频可能含敏感信息。 |
| 400 | `OutputAudioSensitiveContentDetected.PolicyViolation` | 生成音频可能涉及版权限制。 |
| 400 | `OutputTextRiskDetection` | 风险识别产品检测到输出文本敏感。 |
| 400 | `OutputImageRiskDetection` | 风险识别产品检测到输出图片敏感。 |
| 400 | `ContentSecurityDetectionError` | 风险识别产品请求失败（内部错误）。可重试。 |

## E. 鉴权 / 权限 / 账户（401 / 403）

| HTTP | Code | 含义与处置 |
|---|---|---|
| 401 | `AuthenticationError` | API Key 或 AK/SK 校验失败。检查鉴权凭证。 |
| 401 | `InvalidAccountStatus` | 账号状态异常，联系平台管理员。 |
| 403 | `AccessDenied` | 无该资源访问权限。检查权限设置或加白名单。 |
| 403 | `AccountOverdueError` | 账号欠费（余额<0）。前往费用中心充值。 |
| 403 | `OperationDenied.ServiceNotOpen` | 模型服务未激活。前往方舟控制台激活对应模型服务。 |
| 403 | `OperationDenied.ServiceOverdue` | 账单逾期。前往费用中心充值。 |
| 403 | `OperationDenied.TosAccessDenied` | 无权访问 TOS 素材 bucket。确认账户/项目权限。 |
| 403 | `OperationDenied.ArkAccessRoleNotFound` | 未对 TOS 资源授权。方舟项目配置→项目授权后重试。 |
| 403 | `OperationDenied.PermissionDenied` | 无权访问基础模型配置。 |

## F. 模型 / 接入点不存在（404）

| HTTP | Code | 含义与处置 |
|---|---|---|
| 404 | `InvalidEndpointOrModel.NotFound` | 模型或推理接入点不存在或无权访问。检查 model / endpoint id。 |
| 404 | `ModelNotOpen` | 账号未开通该模型服务。前往控制台开通。 |
| 404 | `InvalidEndpointOrModel.ModelIDAccessDisabled` | 账号不允许用 Model ID 调用，请改用推理接入点 ID（ep-xxx）。 |
| 404 | `NotFound.` | 指定资源找不到。确认参数后重试。 |

## G. 限流 / 配额（429）

大多可退避后重试。

| HTTP | Code | 含义 |
|---|---|---|
| 429 | `RateLimitExceeded.EndpointRPMExceeded` | 接入点 RPM 超限。 |
| 429 | `RateLimitExceeded.EndpointTPMExceeded` | 接入点 TPM 超限。 |
| 429 | `RateLimitExceeded.EndpointFlexTPMExceeded` | 接入点 Flex TPM 超限。 |
| 429 | `ModelAccountRpmRateLimitExceeded` | 账号×模型 RPM 超限。 |
| 429 | `ModelAccountTpmRateLimitExceeded` | 账号×模型 TPM 超限。 |
| 429 | `ModelAccountFlexTpmRateLimitExceeded` | 账号×模型 Flex TPM 超限。 |
| 429 | `ModelAccountIpmRateLimitExceeded` | 账号×模型 IPM（每分钟图片数）超限。 |
| 429 | `APIAccountRpmRateLimitExceeded` | 账号在该接口的 RPM 超限。 |
| 429 | `AccountRateLimitExceeded` | 请求过于频繁（RPM/TPM）。降低频率。 |
| 429 | `RequestBurstTooFast` | 突增流量触发系统保护（doubao-seed-2.0+）。缓慢增长流量。 |
| 429 | `ServerOverloaded` | 服务过载。稍后重试。 |
| 429 | `InflightBatchsizeExceeded` | 达到当前充值额度下的最大并发数。充值或降并发。 |

## H2. 任务状态冲突（409）

对已在运行的任务做删除/取消等操作时返回。

| HTTP | Code | Message（英） | 含义与处置 |
|---|---|---|---|
| 409 | `InvalidAction.RunningTaskDeletion` | Cannot delete task `{task_id}` because it is currently running. Request id: {id}. | **本地 log 实测**：任务处于 running 时不能删除。等任务结束（succeeded/failed/cancelled）后再删，或先取消。此子码官方错误码总表未收录，仅在删除视频任务接口出现。 |
| 409 | `Conflict` / `ResourceConflict` | The request conflicts with the current state of the resource. | 请求与资源当前状态冲突（如重复操作）。刷新状态后重试。 |

## H. 服务端 / 网络（408 / 499 / 5xx）

| HTTP | Code | 含义与处置 |
|---|---|---|
| 499 | `RequestCanceled` | 响应前请求被客户端取消（断连或超时）。 |
| 500 | `InternalServiceError` | 内部系统异常。可重试；持续复现带 Request ID 提工单。 |
| 503 | `ServiceUnavailable` | 服务暂不可用（如维护/过载）。稍后重试。 |

> 说明：499/500/503 的具体码名以实际响应为准；`InternalServiceError` 在总表中确有列出，503 类为公共错误码，见 `errorcodes.md` 与公共错误码文档。

## 处置速记

- **400 参数类**：查 body 是否缺 `model`/`content`、`role` 取值、图片格式、TOS URL；Seedance 2.5 注意任务类型约束。
- **400 风控类**：更换素材或提示词，输出侧命中也要改输入。
- **401/403**：查 Key、权限、开通状态、欠费、TOS 授权。
- **404**：查 model/endpoint id，是否用 ep-xxx。
- **409**：任务运行中不能删除（`InvalidAction.RunningTaskDeletion`），等任务结束或先取消。
- **429**：指数退避重试，或申请提额、错峰、降并发。
- **5xx/499**：重试；持续失败带 Request ID 提工单。


---

## 实测校准（2026-09-16，详见 verification_report.md）

> 用 `tmp/verify_seedance_full.py` 对 2.0/2.5 全流程实测后的修正，**排障以本节为准**。

**要点：视频生成接口的参数错误几乎都返回通用 `400 InvalidParameter`，真实原因在 `message`。** 总表里的 `InvalidImageURL.*` / `InvalidArgumentError.*` / `InvalidParameter.UnsupportedParameter` 等细分码在视频接口**实测不返回**（属其他接口）。

已实测确认的码：

| HTTP | Code | 触发场景（实测）|
|---|---|---|
| 400 | `InvalidParameter` | 空 content、非法 type/role/ratio/duration/resolution、空 url、非法 base64、service_tier=flex、seed 非法、duration+frames 同传、2.5 非法 omni 枚举 |
| 400 | `MissingParameter` | **仅**「完全不传 model」时 |
| 400 | `InvalidParameter.TaskTypeConstraint` | 2.5 编辑/延长/首帧任务参数违反 adaptive/-1 约束 |
| 401 | `AuthenticationError` | key 错误/为空/格式不符 |
| 404 | `InvalidEndpointOrModel.NotFound` | model id 不存在 |
| 404 | `ResourceNotFound` | 查询/删除不存在或格式非法的 task_id |
| 409 | `InvalidAction.RunningTaskDeletion` | 删除 running 任务（**文档未收录**）|

实测发现的「本应报错却被静默接受并生成」（注意计费）：

- `resolution=4k`（2.0）、`framespersecond=7`、未知顶层参数、纯空格提示词 —— 均返回 200 并真实生成。

尚未复现：429 限流、403 欠费、5xx（需特定条件/成本）。

