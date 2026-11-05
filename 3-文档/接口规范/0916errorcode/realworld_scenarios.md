# Seedance 视频生成 · 真实用户场景报错实测

> 实测日期：2026-09-16　|　脚本：`tmp/verify_seedance_realworld.py`
> 模拟普通用户最常踩的坑，验证「是否报错、报什么码、message 说了什么」。
> 本轮真实创建 7 个 480p/4s 任务，均已轮询到终态后删除，无残留。

## 一、能正常报错的真实场景（信息清晰，整理到位）

| 场景 | HTTP | Code | message 关键信息 |
|---|---|---|---|
| 图片 URL 404 / 不可达 | 400 | `InvalidParameter` | `content[0].image_url ... resource not found` |
| URL 指向 HTML 不是图片 | 400 | `InvalidParameter.UnsupportedImageFormat` | image format is not supported（**文档总表未收录的码**）|
| 非图片大文件当图片 | 400 | `InvalidParameter` | `resource download failed` |
| 素材 ID 不存在 asset:// | 400 | `InvalidParameter` | 账号未开通 Asset Service，需到控制台激活 |
| 只给 last_frame 不给 first_frame | 400 | `InvalidParameter` | last frame 不能与 first frame / reference image 混用或单独使用 |
| 2.5 首尾帧但 ratio=16:9 | 400 | `InvalidParameter.TaskTypeConstraint` | 首帧/首尾帧生成时 ratio 跟随首帧图 |
| frames 传给 2.0 t2v | 400 | `InvalidParameter` | frames must be empty for model ... in t2v |
| seed 超大值 | 400 | `InvalidParameter` | seed 必须 ≤ **4294967296**（文档未写此上限）|
| watermark 传字符串 | 400 | `InvalidParameter` | watermark 参数非法 |
| 2.5 编辑无参考视频只给文字 | 400 | `InvalidParameter.TaskTypeConstraint` | omni_reference_task_type 仅用于多模态参考场景 |
| 2.5 延长任务参考视频不可达 | 400 | `InvalidParameter` | `content[1].video_url.url ... resource not found` |
| 1.5pro 模型（本账号未开通）| 404 | `InvalidEndpointOrModel.NotFound` | 模型不存在或无权访问 |

## 二、⚠ 该报错却静默成功并生成（会真实计费，需重点提醒用户）

以下输入违反了官方文档写明的限制，但接口**未校验、返回 200 并真的生成视频**：

| 场景 | 文档限制 | 实际行为 |
|---|---|---|
| 图片 20×20 | 单张图片 ≥ 300px | 静默接受并生成 |
| 图片 3000×200 | 宽高比 [0.4, 2.5] | 静默接受并生成 |
| 参考图 6 张 | 数量有上限 | 静默接受并生成 |
| 提示词 2000 字 | 建议 ≤ 500 字（中文）| 静默接受并生成 |
| 纯 emoji 提示词 | — | 静默接受并生成 |
| 2.0 误传 omni_reference_task_type | 2.5 专用 | 2.0 忽略并生成（2.5 才会报 TaskTypeConstraint）|
| callback_url 非法 | 应为合法 URL | 静默接受并生成 |

> 结论：**图片尺寸/宽高比、提示词字数、参考数量等「文档软限制」实际不做强校验**。用户传了不合规输入不会被拦截，而是照常扣费。前端最好自己校验，避免无意义的付费生成。

## 三、本轮新增/确认的错误码

- **`InvalidParameter.UnsupportedImageFormat`（400）** —— 官方错误码总表未收录，URL 非图片格式时返回。
- 其余参数错误仍统一归 `InvalidParameter`，真实原因看 message。
- 素材 ID 场景暴露「未开通 Asset Service」这一真实前置条件。

## 四、累计已实测确认的视频生成错误码（截至本轮）

| HTTP | Code | 是否在官方总表 |
|---|---|---|
| 400 | `InvalidParameter` | 是 |
| 400 | `InvalidParameter.TaskTypeConstraint` | 是 |
| 400 | `InvalidParameter.UnsupportedImageFormat` | **否（实测发现）** |
| 400 | `MissingParameter` | 是（仅缺 model）|
| 401 | `AuthenticationError` | 是 |
| 404 | `InvalidEndpointOrModel.NotFound` | 是 |
| 404 | `ResourceNotFound` | 是 |
| 409 | `InvalidAction.RunningTaskDeletion` | **否（实测发现）** |
