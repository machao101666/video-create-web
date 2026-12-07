# 百度蒸汽机（原厂）接口核验

核验来源：百度蒸汽机 API 文档页（内部文档，链接已脱敏）

核验方式：使用浏览器打开页面并读取页面渲染后的 API 文档正文（API 文档页的四个接口按钮逐一查看）。未通过探针、试请求或接口猜测补充字段。

## 鉴权

页面 Python 示例给出的签名逻辑：

```python
ts = int(time.time())
expire = ts + 2592000
tk = zlib.crc32((AK + str(ts) + SK).encode()) & 0xffffffff
Authorization = "gips-auth-v1/{}/{}/{}/{}".format(AK, ts, expire, tk)
```

文档示例中的 `ADDR` 是调用方需要填写的 `<ip:port>`，因此调用台暴露 `AK`、`SK`、`Base URL / ADDR` 三个配置，不把文档站点地址猜作 API 服务地址。

## 接口清单

### `POST /api/v2/miaoying` — 妙影2 · 视频提交

入参：`model_name`（`Shadow-t2v` / `Shadow-i2v` / `Shadow-r2v`）、`prompt`、`image_url`、`image_last_url`、`image_ref_url[]`、`audio_ref_url[]`、`video_ratio`（`16:9` / `9:16` / `1:1` / `3:4` / `4:3` / `21:9`）、`duration`（5~15 秒）、`need_watermark`、`recv_addr`、`request_id`。

返回：`err_no`、`err_msg`、`data.task_id`、`request_id`。

### `POST /api/v2/miaoyingQuery` — 妙影2 · 任务查询

入参：`task_id`、`request_id`。

返回：`err_no`、`err_msg`、`data.video_url`、`data.cover_url`、`data.cover_width`、`data.cover_height`、`data.duration`、`data.status`、`request_id`。状态枚举为 `SUBMITTED`、`RUNNING`、`SUCCESS`、`FAIL`。

### `POST /api/v2/imagecreate` — 妙图 · 文生图

入参：`prompt`、`image_ratio`（`1:1` / `16:9` / `9:16` / `4:3` / `3:4`）、`image_quality`（`middle` / `high`）、`need_watermark`、`not_need_url`、`request_id`。

返回：`err_no`、`err_msg`、`data.result[]`，以及每项的 `img_url`、`width`、`height`、`img_b64`（`not_need_url=true` 时返回）、`request_id`。

### `POST /api/v2/imageEdit` — 妙图 · 图生图

入参：`prompt`、`image_arr[]`、`image_arr_url[]`、`image_ratio`（`1:1` / `16:9` / `9:16` / `4:3` / `3:4` / `3:2` / `2:3`）、`need_watermark`、`not_need_url`、`request_id`。`image_arr` 与 `image_arr_url` 至少提供一个，输入图至少 1 张、最多 4 张。

返回结构与文生图一致。

## HTTP 状态码

文档列出 `200`（成功）、`400`（参数或 Header 错误）、`403`（鉴权失败或流控超限）、`503`（服务器内部错误）。

