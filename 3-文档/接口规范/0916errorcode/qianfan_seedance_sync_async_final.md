# 千帆 Seedance 视频生成错误码 · 同步/异步分类与改造建议

## 需求背景

- 千帆视频生成底层调用火山 Seedance，对外包装为千帆能力，错误码需统一规范、不暴露底层。
- 现状问题：部分创建时就能判定的错误（参数/内容/素材/违规）被拖到查询接口才异步暴露；部分「查不到」的资源返回了 500 内部错误；部分错误 message 不清晰或含底层信息。
- 本文基于对千帆 fireseries 四接口（创建/查询/列表/删除）的实测，梳理每类错误的现状与改造建议。


## 一、需改造清单（汇总）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|
| B. 参数/内容校验 | B2-7 model 为空 | 同步 | 同步 | 创建 400 · `invalid_argument` / 列表 400 · `malformed_json` | 创建与列表两接口 code 不一致，统一为 `invalid_argument` | 创建/列表 |
| B. 参数/内容校验 | B3-2 content.type 非法 | 异步（千帆吞掉火山同步400、返回伪成功200） | **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400） | **千帆透传火山创建时的同步 400，勿吞成伪成功 task_id**；message 无模型名可直接透传 | 创建 |
| B. 参数/内容校验 | B3-3 role 非法 | 异步（千帆吞掉火山同步400） | **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400） | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| B. 参数/内容校验 | B3-5 媒体 url 为空（type=image/video/audio_url 时 url 条件必填） | 异步（千帆吞掉火山同步400） | **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400） | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| C. 内容违规 | C1 提示词内容违规（政治/色情/血腥/暴恐等，统一一类） | 异步（千帆吞掉火山同步400、返回伪成功200） | **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InputTextSensitiveContentDetected`（火山直连创建即 400） | **千帆透传火山创建时的同步 400，勿吞成伪成功 task_id**；message 无模型名可直接透传 | 创建 |
| D. 素材 | D1 图片 URL 404/不可达 | 异步（千帆吞掉火山同步400） | **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400） | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| D. 素材 | D2 URL 非图片格式 | 异步（千帆吞掉火山同步400） | **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter.UnsupportedImageFormat`（火山直连创建即 400） | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| D. 素材 | D3 素材 ID 不存在/未开通 Asset（视频任务 content 引用 `asset://`） | 同步 | 同步 | 创建 500 · `video_internal_error` | HTTP 400 · `invalid_video_generation_argument` · `asset not found` | 创建 |
| E. 任务管理 | E1 查询不存在 task | 同步 | 同步 | 查询 500 · `video_internal_error` | HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询 |
| E. 任务管理 | E2 删除不存在 task | 同步 | 同步 | 删除 500 · `video_internal_error` | HTTP 404 · `not_found` · `task not found` | 删除 |
| E. 任务管理 | E3 delete 后再查询同一 task | 同步 | 同步 | 查询 500 · `video_internal_error` | HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询 |
| F. 内部/透传 | F1 创建"透传 taskwall 错误" | 同步 | 同步 | HTTP 无规范 · 透传火山原始 code（**可能含 Seedance，待研发确认出现场景**）| 出站过滤，禁止透传火山原始 code/msg，补明确 HTTP（P0） | 创建 |
| F. 内部/透传 | F2 异步任务失败 error 透传 | 异步 | 异步（脱敏映射） | 查询 200，body error.code（透传火山，**可能含 Seedance/doubao，待研发确认出现场景**）| 查询接口对 error 出站映射为千帆码 + 脱敏 message（P0） | 查询 |
| H. 素材接口 | H1 创建组 name 为空 | 同步 | 同步 | 500 · `internal_error` | HTTP 400 · `invalid_video_generation_argument` · `asset_group_name cannot be empty` | 创建组 |
| H. 素材接口 | H4/H18 查询组/查询素材 id 不存在 | 同步 | 同步 | 400 · `malformed_json`（resource not found）| HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询组/查询素材 |
| H. 素材接口 | H9/H11/H22/H24 更新/删除 组/素材 id 不存在 | 同步 | 同步 | 400 · `malformed_json`（resource not found）| HTTP 404 · `not_found` · `resource not found` | 更新组/删除组/更新素材/删除素材 |

## 二、全量明细（按大类）

## 分类总览
- **A. 鉴权 / 计费 / 配额**（平台统一处理，不改造）
- **B. 参数与内容校验**（千帆能校验）
- **C. 提示词内容风控**（千帆做不了，依赖火山）
- **D. 素材 / 供应商中转**
- **E. 任务管理**（查询/删除/不存在资源）
- **F. 内部错误**（透传治理）

---

## A. 鉴权 / 计费 / 配额（平台统一处理，本次不改造）

> 由千帆平台统一鉴权/计费层处理，所有产品线共用，视频模块不单独改造，仅登记备查。

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message | 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| A. 鉴权/计费/配额 | A1 鉴权/权限（Key 无效/缺失、账号对该模型无权限或未开通）| 同步 | 同步 | 401（平台统一）| The model does not exist or you do not have access to it. | ✅ | ❌ | | |
| A. 鉴权/计费/配额 | A2 计费 / 配额 | 同步 | 同步 | 平台统一（计费/配额码）| — | ✅ | ❌ | | |

## B. 参数与内容校验（千帆能校验）

### B1 请求格式（真正的解析失败）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| B. 参数/内容校验 | B1 请求体非法 JSON | 同步 | 同步 | 400 · `malformed_json` | （解析失败）| ✅ | ❌ | | |

### B2 参数取值非法（现状同步；message 均可定位，无需改造）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| B. 参数/内容校验 | B2-1 ratio 非法 | 同步 | 同步 | 400 · `malformed_json` | ratio incorrect | ✅ | ❌ | | |
| B. 参数/内容校验 | B2-2 duration 非法 | 同步 | 同步 | 400 · `malformed_json` | duration incorrect | ✅ | ❌ | | |
| B. 参数/内容校验 | B2-3 resolution 非法 | 同步 | 同步 | 400 · `malformed_json` | resolution incorrect | ✅ | ❌ | | |
| B. 参数/内容校验 | B2-4 output_format 非法 | 同步 | 同步 | 400 · `malformed_json` | output_format incorrect, supported values: mp4, mov | ✅ | ❌ | | |
| B. 参数/内容校验 | B2-5 S2.5 omni_reference_task_type 枚举非法 | 同步 | 同步 | 400 · `malformed_json` | omni_reference_task_type incorrect, supported values: auto, reference, edit, extend | ✅ | ❌ | | |
| B. 参数/内容校验 | B2-6 tools.type 非法（tools 为 array，type 值不对）| 同步 | 同步 | 400 · `malformed_json` | tools type incorrect | ✅ | ❌ | | |
| B. 参数/内容校验 | B2-7 model 为空 | 同步 | 同步 | 创建 400 · `invalid_argument` / 列表 400 · `malformed_json` | you must provide a model parameter | ✅ | ✅ | 创建与列表两接口 code 不一致，统一为 `invalid_argument` | 创建/列表 |
| B. 参数/内容校验 | B2-8 model 不存在 | 同步 | 同步 | 404 · `no_such_model` | API name not exist | ✅ | ❌ | | |

### B3 内容结构非法（火山异步返回，message 干净无模型名，改造=直接透传）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| B. 参数/内容校验 | B3-1 content 为空 | 同步 | 同步 | 400 · `malformed_json` | content is required | ✅ | ❌ | | |
| B. 参数/内容校验 | B3-2 content.type 非法 | 异步（千帆吞掉火山同步400、返回伪成功200）| **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400）| The parameter `content[0].type` specified in the request is not valid: invalid value: `document`, supported values are: `text`, `image_url`, `audio_url`, `video_url` and `draft_task`. | ✅ | ✅ | **千帆透传火山创建时的同步 400，勿吞成伪成功 task_id**；message 无模型名可直接透传 | 创建 |
| B. 参数/内容校验 | B3-3 role 非法 | 异步（千帆吞掉火山同步400）| **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400）| The parameter `content` specified in the request is not valid: invalid role specified for image content. | ✅ | ✅ | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| B. 参数/内容校验 | B3-4 text 超长（>2500）| 未拦截（创建200→查询success，照常生成计费）| — | 创建 200 → 查询 200 status=success（正常出片）| 无 | — | ❌ | 火山不拦截，千帆也不拦截 | |
| B. 参数/内容校验 | B3-5 媒体 url 为空（type=image/video/audio_url 时 url 条件必填）| 异步（千帆吞掉火山同步400）| **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400）| The parameter `content[0].image_url.url` specified in the request is not valid: url field cannot be empty. | ✅ | ✅ | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |

### B4 参数被忽略/漏校验（火山不拦截，千帆也不拦截）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message | 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| B. 参数/内容校验 | B4-1 frames 非法（含负数）| 未拦截（200→success）| — | 创建 200 → 查询 200 status=success | 无 | — | ❌ | 火山不拦截，千帆也不拦截（实测 frames 传 1/负数均被忽略，固定按默认 5 秒生成、照常计费）| |
| B. 参数/内容校验 | B4-2 列表 pageNum/pageSize 非法（0/9999/非整数）| 未拦截（200）| — | 列表 200 | 无 | — | ❌ | 火山不拦截，千帆也不拦截 | |

### B5 任务类型约束（S2.5）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| B. 参数/内容校验 | B5 S2.5 edit/extend/首尾帧参数冲突 | 同步 | 同步（保持）| 400 · `invalid_video_generation_argument` | omni_reference_task_type=edit requires ratio to be adaptive | ✅ | ❌ | 现状已同步，message 无模型名；如个别场景含 Seedance 再脱敏 | |

## C. 提示词内容违规（内容风控，依赖火山审核）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| C. 内容违规 | C1 提示词内容违规（政治/色情/血腥/暴恐等，统一一类）| 异步（千帆吞掉火山同步400、返回伪成功200）| **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InputTextSensitiveContentDetected`（火山直连创建即 400）| The request failed because the input text 'content[0]' may contain sensitive information. | ✅ | ✅ | **千帆透传火山创建时的同步 400，勿吞成伪成功 task_id**；message 无模型名可直接透传 | 创建 |

> 备注：**实测火山直连创建接口对违规提示词同步返回 400**（`InputTextSensitiveContentDetected`），并非生成阶段才判。千帆当前把该同步 400 吞掉、返回伪成功 task_id，才拖成查询异步 failed。改造＝千帆创建接口透传火山的同步响应即可，无需自建审核。

## D. 素材 / 供应商中转

> D1/D2 与 B3-5 同属 content 媒体输入问题，处理一致（改为创建时同步报错、透传火山原文）；此处按“素材可达性/格式”维度单列，不与 B3 冲突。

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| D. 素材 | D1 图片 URL 404/不可达 | 异步（千帆吞掉火山同步400）| **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter`（火山直连创建即 400）| The parameter `content[0].image_url` specified in the request is not valid: resource not found. | ✅ | ✅ | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| D. 素材 | D2 URL 非图片格式 | 异步（千帆吞掉火山同步400）| **同步** | 创建 200（伪成功）→ 查询 200，body status=failed、err_code=`InvalidParameter.UnsupportedImageFormat`（火山直连创建即 400）| The request failed because the image format is not supported by the API. | ✅ | ✅ | **千帆透传火山创建时的同步 400，勿吞成伪成功**；message 无模型名可直接透传 | 创建 |
| D. 素材 | D3 素材 ID 不存在/未开通 Asset（视频任务 content 引用 `asset://`）| 同步 | 同步 | 创建 500 · `video_internal_error` | video internal error | ❌ | ✅ | HTTP 400 · `invalid_video_generation_argument` · `asset not found` | 创建 |

## E. 任务管理（查询 / 删除 / 不存在资源）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| E. 任务管理 | E1 查询不存在 task | 同步 | 同步 | 查询 500 · `video_internal_error` | video internal error | ❌ | ✅ | HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询 |
| E. 任务管理 | E2 删除不存在 task | 同步 | 同步 | 删除 500 · `video_internal_error` | video internal error | ❌ | ✅ | HTTP 404 · `not_found` · `task not found` | 删除 |
| E. 任务管理 | E3 delete 后再查询同一 task | 同步 | 同步 | 查询 500 · `video_internal_error` | video internal error | ❌ | ✅ | HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询 |
| E. 任务管理 | E4 删除空 task_id | 同步 | 同步 | 删除 400 · `invalid_argument` | Unknown delete type | ✅ | ❌ | | |
| E. 任务管理 | E5 删除运行中任务 | 同步 | 同步 | 删除 400 · `invalid_argument`（运行中不可删；排队态可删）| Running tasks cannot be cancelled or deleted | ✅ | ❌ | | |
| E. 任务管理 | E6 重复删除已终止任务 | 同步 | 同步 | 删除 400 · `invalid_argument` | Terminated and cancelled tasks cannot be deleted again | ✅ | ❌ | | |
| E. 任务管理 | E7 查询未传 task_id/external_task_id | 同步 | 同步 | 查询 400 · `invalid_video_generation_argument` | task_id is invalid, please check parameter | ✅ | ❌ | | |

## F. 内部错误（透传治理）

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message | 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| F. 内部/透传 | F1 创建"透传 taskwall 错误" | 同步 | 同步 | HTTP 无规范 · 透传火山原始 code | 火山原文（**可能含 Seedance，待研发确认出现场景**）| ❌ | ✅ | 出站过滤，禁止透传火山原始 code/msg，补明确 HTTP（P0）| 创建 |
| F. 内部/透传 | F2 异步任务失败 error 透传 | 异步 | 异步（脱敏映射）| 查询 200，body error.code（透传火山）| 火山原文（**可能含 Seedance/doubao，待研发确认出现场景**）| ❌ | ✅ | 查询接口对 error 出站映射为千帆码 + 脱敏 message（P0）| 查询 |
| F. 内部/透传 | F3 真内部错误（Redis/listSeedance/无供应商）| 同步/异步 | 同步/异步 | 500 · `internal_error` / `video_internal_error` | video internal error | ✅ | ❌ | | |


## G. 未纳入改造（登记备查）

| 问题大类 | 问题类型 | 现状时机 | 千帆 HTTP·code（现状/文档）| 定位是否清晰 | 是否改造 | 说明 | 涉及接口 |
|---|---|---|---|---|---|---|---|
| G. 未纳入改造 | G1 流控（TPM/RPM/并发）| 同步 | 429 · `*_rate_limit_exceeded` | ✅ | ❌ | 平台统一流控，未实测（不占配额/不花钱前提下无法触发），本次不改造 | 创建/查询/列表 |
| G. 未纳入改造 | G3 删除 voice_id 与 task_id 均为空 | 同步 | 400 · `invalid_argument`（实测：message `Unknown delete type`）| ✅ | ❌ | 参数缺失、同步 400、message 可定位；同 E4。`voice_id`/`KlingCustomVoice` 为该接口除 Seedance 外支持的另一类对象（文档出现，是否为“可灵语音”**待确认**），与本次治理无关 | 删除 |


## H. 素材接口（素材分组 / 素材，均同步返回）

> 素材分组 `/aigc/generations/qianfan-assets-group`、素材 `/aigc/generations/qianfan-assets` 为纯管理接口（增删改查），全部同步返回，不涉及异步生成。下表为实测结果。

| 问题大类 | 问题类型 | 现状时机 | 期望时机 | 千帆 HTTP·code（现状）| message（实测）| 定位是否清晰 | 是否改造 | 改造动作 | 涉及接口 |
|---|---|---|---|---|---|---|---|---|---|
| H. 素材接口 | H1 创建组 name 为空 | 同步 | 同步 | 500 · `internal_error` | Internal error | ❌ | ✅ | HTTP 400 · `invalid_video_generation_argument` · `asset_group_name cannot be empty` | 创建组 |
| H. 素材接口 | H2 创建组 name 超 64 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | asset_group_name length cannot be greater than 64 | ✅ | ❌ | | 创建组 |
| H. 素材接口 | H3 查询组 id 为空 | 同步 | 同步 | 400 · `malformed_json` | asset group id is empty | ✅ | ❌ | | 查询组 |
| H. 素材接口 | H4 查询组 id 不存在 | 同步 | 同步 | 400 · `malformed_json` | resource not found | ❌ | ✅ | HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询组 |
| H. 素材接口 | H5 列表组 group_type 非法 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | group_type must be AIGC or LivenessFace | ✅ | ❌ | | 列表组 |
| H. 素材接口 | H6 列表组 page_number<1 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | page_number must be greater than 0 | ✅ | ❌ | | 列表组 |
| H. 素材接口 | H7 列表组 page_size 越界 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | page_size must be between 1 and 100 | ✅ | ❌ | | 列表组 |
| H. 素材接口 | H8 更新组 id 为空 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | asset_group_id cannot be empty | ✅ | ❌ | | 更新组 |
| H. 素材接口 | H9 更新组 id 不存在 | 同步 | 同步 | 400 · `malformed_json` | resource not found | ❌ | ✅ | HTTP 404 · `not_found` · `resource not found` | 更新组 |
| H. 素材接口 | H10 删除组 id 为空 | 同步 | 同步 | 400 · `malformed_json` | asset group id is empty | ✅ | ❌ | | 删除组 |
| H. 素材接口 | H11 删除组 id 不存在 | 同步 | 同步 | 400 · `malformed_json` | invalid request params, resource not found | ❌ | ✅ | HTTP 404 · `not_found` · `invalid request params, resource not found` | 删除组 |
| H. 素材接口 | H12 创建素材 group_id 为空 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | group_id cannot be empty | ✅ | ❌ | | 创建素材 |
| H. 素材接口 | H13 创建素材 group_id 不存在 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | group_id not exist | ✅ | ❌ | | 创建素材 |
| H. 素材接口 | H14 创建素材 url 为空 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | url cannot be empty | ✅ | ❌ | | 创建素材 |
| H. 素材接口 | H15 创建素材 asset_type 非法 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | asset_type must be Image or Video or Audio | ✅ | ❌ | | 创建素材 |
| H. 素材接口 | H16 创建素材 name 超 64 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | asset_name length cannot be greater than 64 | ✅ | ❌ | | 创建素材 |
| H. 素材接口 | H17 查询素材 id 为空 | 同步 | 同步 | 400 · `malformed_json` | asset id is empty | ✅ | ❌ | | 查询素材 |
| H. 素材接口 | H18 查询素材 id 不存在 | 同步 | 同步 | 400 · `malformed_json` | resource not found | ❌ | ✅ | HTTP 200 · `0`（无 error）· body 内说明 `resource not found` | 查询素材 |
| H. 素材接口 | H19 列表素材 group_type 非法 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | group_type must be AIGC or LivenessFace | ✅ | ❌ | | 列表素材 |
| H. 素材接口 | H20 列表素材 statuses 非法 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | statuses must be Active or Processing or Failed | ✅ | ❌ | | 列表素材 |
| H. 素材接口 | H21 更新素材 id 为空 | 同步 | 同步 | 400 · `invalid_video_generation_argument` | asset_id cannot be empty | ✅ | ❌ | | 更新素材 |
| H. 素材接口 | H22 更新素材 id 不存在 | 同步 | 同步 | 400 · `malformed_json` | resource not found | ❌ | ✅ | HTTP 404 · `not_found` · `resource not found` | 更新素材 |
| H. 素材接口 | H23 删除素材 id 为空 | 同步 | 同步 | 400 · `malformed_json` | asset id is empty | ✅ | ❌ | | 删除素材 |
| H. 素材接口 | H24 删除素材 id 不存在 | 同步 | 同步 | 400 · `malformed_json` | invalid request params, resource not found | ❌ | ✅ | HTTP 404 · `not_found` · `invalid request params, resource not found` | 删除素材 |


---

## 核心结论（给排期用）

原则：**火山不拦截的，千帆也不拦截**；能同步判定的改同步；**查询查不到用 200+not found，更新/删除的 id 不存在仍要报错**；透传前确认无 Seedance/模型名。

1. **异步改同步（核心）**：B3-2 type、B3-3 role、B3-5 空 url、D1 图片404、D2 非图片格式——现状创建 200 伪成功、查询才 failed；改为创建时同步报错，message 无模型名可直接透传火山原文。
2. **提示词内容违规（C1）**：实测火山创建接口对违规提示词同步返回 400（`InputTextSensitiveContentDetected`），千帆当前吞成伪成功 200 才拖成查询异步 failed；改为千帆透传火山创建时的同步 400，无需自建审核。已合并政治/色情/血腥/暴恐为一类。
3. **查不到的处理分读写**：查询类（E1、E3、H4、H18）查不到 → 改 200 + not found；更新/删除类（E2、H9、H11、H22、H24）id 不存在 → 仍报错，改为 404（现状 500/`malformed_json` 语义不对，message 保持现有风格）。D3（视频任务引用素材不存在）现状报 500，改为同步 400 明确素材错误。
4. **泄密通道（P0）**：F1 创建透传 taskwall、F2 异步 error 透传，**可能**外泄 Seedance/doubao（具体出现场景待研发确认），需出站脱敏。
5. **一致性**：B2-7 model 空，创建 `invalid_argument`、列表 `malformed_json`，统一为 `invalid_argument`。
6. **火山不拦、千帆也不拦（不改造）**：B3-4 text 超长、B4-1 frames 非法（含负数，被忽略、固定 5 秒生成）、B4-2 列表分页非法。
7. **现状 OK、不改造**：A1/A2、B1、B2-1~B2-6、B2-8、B3-1、B5、E4、E5、E6、F3、G1~G3。
