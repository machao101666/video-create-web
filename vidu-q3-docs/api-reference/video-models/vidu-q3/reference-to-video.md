> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 参考生视频

<a id="api-q3-create-reference2video-1"></a>

## Q3 创建任务

```
POST /ent/v2/reference2video
```

## 参考生视频（主体调用）

创建主体方法：https://platform.vidu.cn/docs/subjects

```plain
        POST https://api.vidu.cn/ent/v2/reference2video
```

## 请求体

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3`，支持智能切镜，多机位的一致性更出色，支持音画同出；枚举值: `viduq3` |
| `auto_subjects` | `boolean` | 选填 | 是否使用智能主体库能力，可选值： true：使用智能主体库能力。 false：不使用智能主体库能力，默认值。；默认值: `false`；枚举值: `true` / `false` |
| `subjects` | `array<object>` | 必填 | 参考主体信息 仅能使用图片主体和文字主体 最多不超过7个主体 |
| ↳ `name` | `string` | 必填 | 用户指定的主体名称（name），生成时可以通过`[@name]`的方式使用，例如：`[@图1]` |
| ↳ `images` | `array` | 必填 | 临时主体图片，每个主体最多3张图片 注1：支持传入图片 Base64 编码或图片URL（确保可访问） 注2：图片支持 png、jpeg、jpg、webp格式 注3：图片像素不能小于 128*128，且比例需要小于1:4或者4:1 注4：请注意，http请求的post body不超过**20MB**，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}` |
| ↳ `voice_id` | `string` | 选填 | 音色ID用来决定视频中的声音音色，为空时系统会自动推荐，可选枚举值参考列表： [新音色列表](https://shengshu.feishu.cn/sheets/EgFvs6DShhiEBStmjzccr5gonOg)，或者您可以使用[声音复刻API](https://platform.vidu.cn/docs/voice-clone)来复刻任意音色，voice_id可以互通 |
| ↳ `server_id` | `string` | 选填 | 通过创建主体API获取的 主体id 注：不传server_id时，本次创建任务时上传的图片会生成临时主体，系统不保存 |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注1：字符长度不能超过 20000 个字符 注2：通过`[@subjects_name]` 来表示主体内容，例如："@1 和 @2 在一起吃火锅，并且旁白音说火锅大家都爱吃。" |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频；默认值: `true`；枚举值: `true` / `false` |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `5`；枚举值: `3 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 视频比例参数，模型支持任意比例或 auto auto：根据输入图或视频自动推荐；默认值: `16:9`；枚举值: `1:1` / `16:9` / `9:16` / `3:4` / `4:3` / `auto` |
| `resolution` | `string` | 选填 | 视频分辨率参数；默认值: `720p`；枚举值: `540p` / `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰生成模式，可以降低您的生成成本，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false`；枚举值: `true` / `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api) |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

## 响应体

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `images` | `array` | 选填 | 本次调用的图像参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次调用时是否使用错峰模式 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3`，支持智能切镜，支持音画同出，多机位的一致性更出色；枚举值: `viduq3` |
| `images` | `array` | 必填 | 图像参考支持多张图片，模型将以此参数中传入的图片中的主题为参考生成具备主体一致的视频，具体要求如下: 注1：支持上传 1～7 张图片； 注2：支持传入图片 Base64 编码或图片URL（确保可访问）； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片像素不能小于 128*128，且比例需要小于1:4或者4:1； 注5：请注意，http请求的post body不超过20MB，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注：字符长度不能超过 20000 个字符。 |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频 注1：该参数为true时，voice_id参数才生效；默认值: `true`；枚举值: `true` / `false` |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `5`；枚举值: `3 - 16` |
| `seed` | `integer` | 选填 | 随机种子当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 视频比例参数，`auto` 指任意自定义比例；默认值: `16:9`；枚举值: `1:1` / `16:9` / `9:16` / `3:4` / `4:3` / `auto` |
| `resolution` | `string` | 选填 | 输出视频的分辨率参数；默认值: `720p`；枚举值: `540p` / `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰模式，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您也可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false`；枚举值: `true` / `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL，不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： { "Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2" } 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
            "prompt": "Santa Claus and the bear hug by the lakeside.",
            "duration": 5,
            "seed": 0,
            "aspect_ratio": "3:4",
            "resolution": "1080p"
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态 可选值： created 创建成功 queueing 任务排队中 processing 任务处理中 success 任务成功 failed 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `images` | `string` | 选填 | 本次调用的图像参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `bgm` | `boolean` | 选填 | 本次调用的背景音乐参数 |
| `movement_amplitude` | `string` | 选填 | 本次调用的镜头动态幅度参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次调用时是否使用错峰模式 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3",
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
          "prompt": "Santa Claus and the bear hug by the lakeside.",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "3:4",
          "resolution": "540p",
          "movement_amplitude": "auto",
          "payload":"",
          "off_peak": false,
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }

        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3",
          "images": [""],
          "prompt": "[@1]和[@2]在[@3]一起吃火锅",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "3:4",
          "resolution": "720p",
          "audio": true,
          "payload":"",
          "off_peak": false,
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-get-creations-2"></a>

## Q3 查询生成物

```
GET /ent/v2/tasks/{id}/creations
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回 |

### 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks/{your_id}/creations
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 任务ID |
| `state` | `string` | 选填 | 处理状态 可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `err_code` | `string` | 选填 | 错误码，具体见错误码表 |
| `credits` | `integer` | 选填 | 该任务消耗的积分数量，单位：积分 |
| `payload` | `string` | 选填 | 本次任务调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次任务调用是否使用错峰模式 |
| `creations` | `array` | 选填 | 生成物结果 |
| ↳ `id` | `string` | 选填 | 生成物id，用来标识不同的生成物 |
| ↳ `url` | `string` | 选填 | 生成物URL， 24小时有效期 |
| ↳ `cover_url` | `string` | 选填 | 生成物封面，24小时有效期 |
| ↳ `watermarked_url` | `string` | 选填 | 带水印的生成物url，24小时有效期 |

```json
{
  "id":"your_task_id",
  "state": "success",
  "err_code": "",
  "credits": 4,
  "payload": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url",
      "watermarked_url": "your_generated_results_watermarked_url"
    }
  ]
}
```

<a id="api-q3-turbo-create-reference2video-3"></a>

## Q3 Turbo 创建任务

```
POST /ent/v2/reference2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-turbo`：支持智能切镜，支持音画同出，生成速度更快，性价比高 |
| `images` | `array` | 选填 | 图像参考支持多张图片，模型将以此参数中传入的图片中的主题为参考生成具备主体一致的视频，具体要求如下: 注1：支持上传 1～7 张图片； 注2：支持传入图片 Base64 编码或图片URL（确保可访问）； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片像素不能小于 128*128，且比例需要小于1:4或者4:1； 注5：请注意，http请求的post body不超过20MB，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。注：字符长度不能超过 5000 个字符。 |
| `duration` | `integer` | 选填 | 视频时长参数，默认值依据模型而定`viduq3-turbo`：默认5秒，可选3 - 15 |
| `seed` | `integer` | 选填 | 随机种子当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子 |
| `aspect_ratio` | `string` | 选填 | 默认 `16:9`，可选值如下：1:1、9:16、16:9、3:4、4:3auto：根据输入图或视频自动推荐 |
| `resolution` | `string` | 选填 | 分辨率参数，默认值依据模型和视频时长而定：`viduq3-turbo`（3-16秒）：默认 720p, 可选：540p、720p、1080p |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰模式，默认为：false，可选值：- true：错峰生成视频；- false：即时生成视频；注1：错峰模式消耗的积分更低，具体请查看产品定价注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分；注3：您也可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务 |
| `watermark` | `boolean` | 选填 | 是否添加水印- true：添加水印；- false：不添加水印；注1：目前水印内容为固定，内容由AI生成，默认不加注2：您可以通过watermarked_url参数查询获取带水印的视频内容，详情见查询任务接口 |
| `wm_position` | `integer` | 选填 | 水印位置，表示水印出现在图片的位置，默认为：3，可选项为：1：左上角2：右上角3：右下角4：左下角 |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下：{"Label": "your_label","ContentProducer": "your_content_producer","ContentPropagator": "your_content_propagator","ProduceID": "your_product_id", "PropagateID": "your_propagate_id","ReservedCode1": "your_reserved_code1", "ReservedCode2": "your_reserved_code2"}该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。回调请求内容结构与查询任务API的返回体一致回调返回的"status"包括以下状态：- processing 任务处理中- success 任务完成（如发送失败，回调三次）- failed 任务失败（如发送失败，回调三次）Vidu采用回调签名算法进行认证，详情见：回调签名算法 |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-turbo",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
            "prompt": "Santa Claus and the bear hug by the lakeside.",
            "duration": 5,
            "seed": 0,
            "aspect_ratio": "3:4",
            "resolution": "1080p"
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态 可选值： created 创建成功 queueing 任务排队中 processing 任务处理中 success 任务成功 failed 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `images` | `string` | 选填 | 本次调用的图像参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `bgm` | `boolean` | 选填 | 本次调用的背景音乐参数 |
| `movement_amplitude` | `string` | 选填 | 本次调用的镜头动态幅度参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次调用时是否使用错峰模式 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3-turbo",
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
          "prompt": "Santa Claus and the bear hug by the lakeside.",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "3:4",
          "resolution": "540p",
          "movement_amplitude": "auto",
          "payload":"",
          "off_peak": false,
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }

        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3-turbo",
          "images": [""],
          "prompt": "[@1]和[@2]在[@3]一起吃火锅",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "3:4",
          "resolution": "720p",
          "audio": true,
          "payload":"",
          "off_peak": false,
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-turbo-get-creations-4"></a>

## Q3 Turbo 查询生成物

```
GET /ent/v2/tasks/{id}/creations
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回 |

### 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks/{your_id}/creations
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 任务ID |
| `state` | `string` | 选填 | 处理状态 可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `err_code` | `string` | 选填 | 错误码，具体见错误码表 |
| `credits` | `integer` | 选填 | 该任务消耗的积分数量，单位：积分 |
| `payload` | `string` | 选填 | 本次任务调用时传入的透传参数 |
| `bgm` | `boolean` | 选填 | 本次任务调用是否使用bgm |
| `off_peak` | `boolean` | 选填 | 本次任务调用是否使用错峰模式 |
| `creations` | `array` | 选填 | 生成物结果 |
| ↳ `id` | `string` | 选填 | 生成物id，用来标识不同的生成物 |
| ↳ `url` | `string` | 选填 | 生成物URL， 24小时有效期 |
| ↳ `cover_url` | `string` | 选填 | 生成物封面，24小时有效期 |
| ↳ `watermarked_url` | `string` | 选填 | 带水印的生成物url，24小时有效期 |

```json
{
  "id":"your_task_id",
  "state": "success",
  "err_code": "",
  "credits": 4,
  "payload": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url",
      "watermarked_url": "your_generated_results_watermarked_url"
    }
  ]
}
```

<a id="api-q3-drama-create-reference2video-5"></a>

## Q3 Drama 创建任务

```
POST /ent/v2/reference2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-drama`：**漫剧行业微调模型，为剧而生！** |
| `images` | `array` | 选填 | 图像参考支持多张图片，模型将以此参数中传入的图片中的主题为参考生成具备主体一致的视频，具体要求如下: 注1：支持上传 1～7 张图片； 注2：支持传入图片 Base64 编码或图片URL（确保可访问）； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片像素不能小于 128*128，且比例需要小于1:4或者4:1； 注5：请注意，http请求的post body不超过20MB，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `sounds` | `array` | 选填 | 支持上传 0～3 个音频，模型将以此参数中传入的音频作为参考，生成具备主体一致的视频。 注1：每个参考音频的时长范围 3-12s； 注2：音频支持 mp3格式； 注3：每个音频文件大小不超过50M； 注4：http请求的post body不超过20MB，且编码必须包含适当的内容类型字符串，例如：`data:video/mp3;base64,{base64_encode}`；示例值: `data:video/mp3` |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注：字符长度不能超过 20000 个字符。 |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `8`；枚举值: `2 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 视频比例参数，模型支持任意比例或 auto auto：根据输入图或视频自动推荐；枚举值: `16:9` / `9:16` / `auto` |
| `resolution` | `string` | 选填 | 视频分辨率参数；默认值: `1080p`；枚举值: `720p` / `1080p` |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频；默认值: `true`；枚举值: `true` / `false` |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-drama",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
            "prompt": "Santa Claus and the bear hug by the lakeside.",
            "duration": 5,
            "aspect_ratio": "16:9",
            "resolution": "720p"
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `images` | `string` | 选填 | 本次调用的图像参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3-drama",
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
          "prompt": "Santa Claus and the bear hug by the lakeside.",
          "duration": 5,
          "aspect_ratio": "16:9",
          "resolution": "720p",
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-drama-get-creations-6"></a>

## Q3 Drama 查询生成物

```
GET /ent/v2/tasks/{id}/creations
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回 |

### 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks/{your_id}/creations
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `err_code` | `string` | 选填 | 错误码，具体见错误码表 |
| `credits` | `integer` | 选填 | 该任务消耗的积分数量，单位：积分 |
| `payload` | `string` | 选填 | 本次任务调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次任务调用是否使用错峰模式 |
| `creations` | `array` | 选填 | 生成物结果 |
| ↳ `id` | `string` | 选填 | 生成物id，用来标识不同的生成物 |
| ↳ `url` | `string` | 选填 | 生成物URL， 24小时有效期 |
| ↳ `cover_url` | `string` | 选填 | 生成物封面，24小时有效期 |
| ↳ `watermarked_url` | `string` | 选填 | 带水印的生成物url，24小时有效期 |

```json
{
  "id":"your_task_id",
  "state": "success",
  "err_code": "",
  "credits": 4,
  "payload": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url",
      "watermarked_url": "your_generated_results_watermarked_url"
    }
  ]
}
```

<a id="api-q3-mix-create-reference2video-7"></a>

## Q3 Mix 创建任务

```
POST /ent/v2/reference2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-mix`：画面质感强，支持智能切镜，支持音画同出，**动态效果好，均衡性强**；枚举值: `viduq3-mix` |
| `images` | `array` | 选填 | 图像参考支持多张图片，模型将以此参数中传入的图片中的主题为参考生成具备主体一致的视频，具体要求如下: 注1：支持上传 1～7 张图片； 注2：支持传入图片 Base64 编码或图片URL（确保可访问）； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片像素不能小于 128*128，且比例需要小于1:4或者4:1； 注5：请注意，http请求的post body不超过20MB，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注：字符长度不能超过 20000 个字符。 |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `5`；枚举值: `3 - 15` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子 |
| `aspect_ratio` | `string` | 选填 | 视频比例参数，模型支持任意比例或 auto auto：根据输入图或视频自动推荐；默认值: `16:9`；枚举值: `1:1` / `16:9` / `9:16` / `3:4` / `4:3` / `auto` |
| `resolution` | `string` | 选填 | 视频分辨率参数；默认值: `720p`；枚举值: `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-mix",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
            "prompt": "Santa Claus and the bear hug by the lakeside.",
            "duration": 5,
            "seed": 0,
            "aspect_ratio": "3:4",
            "resolution": "720p"
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `images` | `array` | 选填 | 本次调用的图像参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3-mix",
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
          "prompt": "Santa Claus and the bear hug by the lakeside.",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "3:4",
          "resolution": "720p",
          "payload":"",
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-mix-get-creations-8"></a>

## Q3 Mix 查询生成物

```
GET /ent/v2/tasks/{id}/creations
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回 |

### 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks/{your_id}/creations
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `err_code` | `string` | 选填 | 错误码，具体见错误码表 |
| `credits` | `integer` | 选填 | 该任务消耗的积分数量，单位：积分 |
| `payload` | `string` | 选填 | 本次任务调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次任务调用是否使用错峰模式 |
| `creations` | `array` | 选填 | 生成物结果 |
| ↳ `id` | `string` | 选填 | 生成物id，用来标识不同的生成物 |
| ↳ `url` | `string` | 选填 | 生成物URL， 24小时有效期 |
| ↳ `cover_url` | `string` | 选填 | 生成物封面，24小时有效期 |
| ↳ `watermarked_url` | `string` | 选填 | 带水印的生成物url，24小时有效期 |

```json
{
  "id":"your_task_id",
  "state": "success",
  "err_code": "",
  "credits": 4,
  "payload": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url",
      "watermarked_url": "your_generated_results_watermarked_url"
    }
  ]
}
```

<a id="api-q3-ad-create-reference2video-9"></a>

## Q3 Ad 创建任务

```
POST /ent/v2/reference2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-ad`：**广告行业微调模型，为广告而生！**；枚举值: `viduq3-ad` |
| `images` | `array` | 选填 | 图像参考支持多张图片，模型将以此参数中传入的图片中的主题为参考生成具备主体一致的视频，具体要求如下: 注1：支持上传 1～7 张图片； 注2：支持传入图片 Base64 编码或图片URL（确保可访问）； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片像素不能小于 128*128，且比例需要小于1:4或者4:1； 注5：请注意，http请求的post body不超过20MB，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注：字符长度不能超过 20000 个字符。 |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `5`；枚举值: `3 - 15` |
| `seed` | `integer` | 选填 | 随机种子,当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 输出视频比例参数 auto：根据输入图或视频自动推荐；默认值: `16:9`；枚举值: `1:1` / `16:9` / `9:16` / `3:4` / `4:3` / `auto` |
| `resolution` | `string` | 选填 | 输出视频分辨率参数；默认值: `720p`；枚举值: `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-ad",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
            "prompt": "Santa Claus and the bear hug by the lakeside.",
            "duration": 5,
            "seed": 0,
            "aspect_ratio": "16:9",
            "resolution": "720p"
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态 可选值： created 创建成功 queueing 任务排队中 processing 任务处理中 success 任务成功 failed 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `images` | `string` | 选填 | 本次调用的图像参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3-ad",
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-1.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-2.png","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/reference2video-3.png"],
          "prompt": "Santa Claus and the bear hug by the lakeside.",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "16:9",
          "resolution": "720p",
          "payload":"",
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-ad-get-creations-10"></a>

## Q3 Ad 查询生成物

```
GET /ent/v2/tasks/{id}/creations
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回 |

### 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks/{your_id}/creations
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `err_code` | `string` | 选填 | 错误码，具体见错误码表 |
| `credits` | `integer` | 选填 | 该任务消耗的积分数量，单位：积分 |
| `payload` | `string` | 选填 | 本次任务调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次任务调用是否使用错峰模式 |
| `creations` | `array` | 选填 | 生成物结果 |
| ↳ `id` | `string` | 选填 | 生成物id，用来标识不同的生成物 |
| ↳ `url` | `string` | 选填 | 生成物URL， 24小时有效期 |
| ↳ `cover_url` | `string` | 选填 | 生成物封面，24小时有效期 |
| ↳ `watermarked_url` | `string` | 选填 | 带水印的生成物url，24小时有效期 |

```json
{
  "id":"your_task_id",
  "state": "success",
  "err_code": "",
  "credits": 4,
  "payload": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url",
      "watermarked_url": "your_generated_results_watermarked_url"
    }
  ]
}
```
