# 千帆 K4.0 V2 核验记录

核验日期：2026-11-13

## 来源

- 用户提供的内部知识库入口（链接与文档 ID 已脱敏）
- K4.0 接口地址对照页：`千帆 K4.0`
- K4.0 上线 SOP
- K 系列 V2 产品需求
- 原厂与 PRD 校验
- 可灵原厂渲染文档：
  - <https://klingai.com/document-api/api/video/4-0/text-to-video>
  - <https://klingai.com/document-api/api/video/4-0/image-to-video>
  - <https://klingai.com/document-api/api/video/4-0/video-omni>
  - <https://klingai.com/document-api/api/video/4-0/elements>
  - <https://klingai.com/document-api/api/video/4-0/voice-customization>

知识库中的 K4.0 地址对照页确认千帆路径、模型段和方法；K 系列 V2 产品需求确认创建请求参数与原厂 Kling 4.0 对齐，并明确千帆前缀为 `/v2/mm/k`、模型段为 `k-4-0`。原厂页面通过浏览器渲染后的完整文档核对请求体、枚举、嵌套字段及限制。

## 已接入地址

| 类型 | 方法 | 千帆路径 |
| --- | --- | --- |
| 文生视频 | POST | `/v2/mm/k/text-to-video/k-4-0` |
| 图生视频 | POST | `/v2/mm/k/image-to-video/k-4-0` |
| 全能参考生视频 | POST | `/v2/mm/k/omni-video/k-4-0` |
| 查询任务（按 ID） | GET | `/v2/mm/k/tasks` |
| 查询任务（按游标） | POST | `/v2/mm/k/tasks` |
| 主体创建 | POST | `/v2/mm/k/general/advanced-custom-elements` |
| 主体单个查询 | GET | `/v2/mm/k/general/advanced-custom-elements/{id}` |
| 主体列表 | GET | `/v2/mm/k/general/advanced-custom-elements` |
| 官方主体列表 | GET | `/v2/mm/k/general/advanced-presets-elements` |
| 主体删除 | POST | `/v2/mm/k/general/delete-advanced-elements` |
| 音色创建 | POST | `/v2/mm/k/general/custom-voices` |
| 音色单个查询 | GET | `/v2/mm/k/general/custom-voices/{id}` |
| 音色列表 | GET | `/v2/mm/k/general/custom-voices` |
| 官方音色列表 | GET | `/v2/mm/k/general/presets-voices` |
| 音色删除 | POST | `/v2/mm/k/general/delete-voices` |

## 输入字段核对

- 文生视频：`prompt`；`settings.resolution`（`720p`/`1080p`）；`settings.aspect_ratio`（`21:9`/`16:9`/`9:16`/`1:1`）；`settings.duration`（整数 3~30）；`options.callback_url`、`options.external_task_id`、`options.watermark_info.enabled`。
- 图生视频：`contents` 必须是完整 JSON 数组，元素类型为 `prompt`、`first_frame`、`middle_frame`、`last_frame`，图片对象字段为 `url`/`id`；另有 `settings.resolution`、`settings.duration` 和同一组 `options`。
- 全能参考生视频：`contents` 支持上述帧类型以及 `refer_image`、`feature_video`、`base_video`、`element(element_id)`、`voice(voice_id)`；`settings.audio`（`native`/`original`）、`settings.resolution`、`settings.aspect_ratio`（含 `adaptive`）、`settings.duration`；同一组 `options`。
- 任务查询：按 ID 使用 `task_ids` 或 `external_task_ids` 二选一，支持逗号批量；游标查询使用 `start_time`、`end_time`、`cursor`、`limit`、`filters[{key,values}]`。
- 主体管理：`element_name`、`element_description`、`reference_type`、`element_image_list`、`element_video_list`、`element_voice_id`、`tag_list`、`callback_url`、`external_task_id`；主体单个查询的路径 ID 使用 `task_id`/`external_task_id` 二选一。
- 音色管理：`voice_name`、`voice_url`/`video_id` 二选一、`callback_url`、`external_task_id`；音色单个查询同样使用 `task_id`/`external_task_id` 二选一。

前端对 `contents`、`filters`、主体参考对象和标签保留完整 JSON 编辑，避免将原厂嵌套结构降级为旧链路字段。后端目录在发送前拒绝未登记字段、检查枚举和数字类型，并对路径 ID 做 URL 编码。

## 返回口径

K 系列 V2 需求确认任务创建为异步，创建响应返回 `task_id`，查询接口返回 `outputs` 联合结构；全能参考生视频额外返回 `usage.input_duration`。原厂与 PRD 校验确认 `settings.audio`、`owned_by`、`references`、`usage` 等字段保留。千帆侧鉴权和错误外层遵循千帆规范，能力相关错误按 K4.0 约定透传业务结构。

## 可读性说明

用户提供入口下标为“文生视频、图生视频、全能参考生视频、主体管理、音色管理”的五个子页在当前认证会话中均渲染为 `0 个字` 空文档；没有从空页面推断字段。可读字段来自同一知识库的 K4.0 地址对照页、SOP、产品需求/校验页，以及浏览器渲染后的原厂五篇文档。
