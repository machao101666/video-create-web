# Vidu Q4 Preview 接入依据

核对日期：2026-10-30。通过浏览器加载官网 JavaScript 页面，读取渲染后的正文和请求示例；未调用上游接口或运行探针。

- 图生视频：https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/image-to-video
- 参考生视频：https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/reference-to-video

原厂模型标识为 `viduq4-preview`，鉴权为 `Authorization: Token <API Key>`。

| 操作 | 方法与路径 | 必选字段 | 可选字段 |
| --- | --- | --- | --- |
| 图生视频 | POST https://api.vidu.cn/ent/v2/img2video | model、images | prompt、is_rec、duration、resolution、audio、seed、payload、watermark、wm_position、wm_url、meta_data、callback_url |
| 参考生视频 | POST https://api.vidu.cn/ent/v2/reference2video | model、prompt、images | sounds、audio、duration、aspect_ratio、resolution、seed、payload、watermark、wm_position、wm_url、meta_data、callback_url |
| 查询生成物 | GET https://api.vidu.cn/ent/v2/tasks/{id}/creations | 路径 id | 无 |

## 字段细节

- duration：integer，3–16 秒，默认 5。
- resolution：`540p`、`720p`、`1080p`、`2K`、`4K`，默认 `720p`。使用原厂文档的大写 `4K`，不沿用千帆 V 系列的历史取值。
- prompt：最多 20000 字符；图生可选，参考生必选。
- 图生 images：仅 1 张；参考生 images：1–15 张。支持 URL 或完整 data URI Base64；png/jpeg/jpg/webp，单图最大 50 MB，请求体限制约 20 MB（图生文档写小于，参考生写不超过）。
- sounds：仅参考生视频，0–3 个 mp3，每个 3–12 秒、最大 50 MB。
- audio：boolean，默认 true；is_rec 仅图生视频，boolean，默认 true。
- aspect_ratio：仅参考生视频，`1:1`、`9:16`、`16:9`、`3:4`、`4:3`，默认 `16:9`。
- seed：integer，不传或 0 使用随机数。payload：string，最多 1048576 字符。
- wm_position：integer，1/2/3/4 分别为左上/右上/右下/左下，默认 3。wm_url 为水印图片 URL。
- meta_data 为 **JSON 格式的字符串**，请求中保留 string 类型。
- 图生页 watermark 的“默认值 true”与描述“默认不加”不一致；调用台默认留空不传，可显式选择 true/false，不自行推断默认行为。

## 页面与查询结果

二级 Tab `viduq4-preview` 包含图生视频、参考生视频、查询任务结果。未将文生视频或首尾帧接口归入此模型。

创建响应从 `task_id` 读取任务 ID；查询状态字段为 `state`，值为 `created / queueing / processing / success / failed`。结果 URL 从 `creations[].url` 读取，带水印 URL 为 `creations[].watermarked_url`，文档标注有效期 24 小时。

图片和音频列表每行一项，仅按换行分隔，以保留 Base64 data URI 与 URL 内的逗号。日志记录一级 `vidu`、二级 `viduq4-preview`；自动轮询继续沿用创建时的导航元数据。
