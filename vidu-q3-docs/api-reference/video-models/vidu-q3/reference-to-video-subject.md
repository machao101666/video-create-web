> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 参考生视频-主体调用

<a id="api-q3-create-reference2video-1"></a>

## Q3 创建任务

```
POST /ent/v2/reference2video
```

## 参考生视频（主体调用）

创建主体方法：[https://platform.vidu.cn/docs/api-reference/task-management/subjects](https://platform.vidu.cn/docs/api-reference/task-management/subjects)

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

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

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3",
            "subjects": [
                {
                    "name": "1",
                    "images":["your_image1","your_image2"]
                },
                {
                    "name": "2",
                    "server_id": "321321"
                },
                {
                    "name": "3",
                    "server_id": "456456"
                }
            ],
            "prompt": "[@1]和[@2]在[@3]一起吃火锅",
            "duration": 8,
            "audio":true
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
| `bgm` | `boolean` | 选填 | 本次调用的背景音乐参数 |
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

<a id="api-q3-turbo-create-reference2video-3"></a>

## Q3 Turbo 创建任务

```
POST /ent/v2/reference2video
```

创建主体方法：[https://platform.vidu.cn/docs/api-reference/task-management/subjects](https://platform.vidu.cn/docs/api-reference/task-management/subjects)

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-turbo`：支持智能切镜，支持音画同出，生成速度更快，性价比高；枚举值: `viduq3-turbo` |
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

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-turbo",
            "subjects": [
                {
                    "name": "1",
                    "images":["your_image1","your_image2"]
                },
                {
                    "name": "2",
                    "server_id": "321321"
                },
                {
                    "name": "3",
                    "server_id": "456456"
                }
            ],
            "prompt": "[@1]和[@2]在[@3]一起吃火锅",
            "duration": 8,
            "audio":true
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `images` | `array` | 选填 | 本次调用的图像参数 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `bgm` | `boolean` | 选填 | 本次调用的背景音乐参数 |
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

<a id="api-q3-drama-create-reference2video-5"></a>

## Q3 Drama 创建任务

```
POST /ent/v2/reference2video
```

创建主体方法：[https://platform.vidu.cn/docs/api-reference/task-management/subjects](https://platform.vidu.cn/docs/api-reference/task-management/subjects)

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-drama`：**漫剧行业微调模型，为剧而生！**；枚举值: `viduq3-drama` |
| `auto_subjects` | `boolean` | 选填 | 是否使用智能主体库能力，可选值： true：使用智能主体库能力。 false：不使用智能主体库能力，默认值。；默认值: `false`；枚举值: `true` / `false` |
| `subjects` | `array<object>` | 必填 | 参考主体信息 仅能使用图片主体和文字主体 最多不超过7个主体 |
| ↳ `name` | `string` | 必填 | 用户指定的主体名称（name），生成时可以通过`[@name]`的方式使用，例如：`[@图1]` |
| ↳ `images` | `array` | 必填 | 临时主体图片，每个主体最多3张图片 注1：支持传入图片 Base64 编码或图片URL（确保可访问） 注2：图片支持 png、jpeg、jpg、webp格式 注3：图片像素不能小于 128*128，且比例需要小于1:4或者4:1 注4：请注意，http请求的post body不超过**20MB**，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}` |
| ↳ `voice_id` | `string` | 选填 | 音色ID用来决定视频中的声音音色，为空时系统会自动推荐，可选枚举值参考列表： [新音色列表](https://shengshu.feishu.cn/sheets/EgFvs6DShhiEBStmjzccr5gonOg)，或者您可以使用[声音复刻API](https://platform.vidu.cn/docs/voice-clone)来复刻任意音色，voice_id可以互通 |
| ↳ `server_id` | `string` | 选填 | 通过创建主体API获取的 主体id 注：不传server_id时，本次创建任务时上传的图片会生成临时主体，系统不保存 |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注1：字符长度不能超过 20000 个字符 注2：通过`[@subjects_name]` 来表示主体内容，例如："@1 和 @2 在一起吃火锅，并且旁白音说火锅大家都爱吃。" |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `8`；枚举值: `2 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 视频比例参数，模型支持任意比例或 auto auto：根据输入图或视频自动推荐；默认值: `16:9`；枚举值: `16:9` / `9:16` / `auto` |
| `resolution` | `string` | 选填 | 视频分辨率参数；默认值: `1080p`；枚举值: `720p` / `1080p` |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频；默认值: `true`；枚举值: `true` / `false` |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰生成模式，可以降低您的生成成本，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false`；枚举值: `true` / `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api) |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-drama",
            "subjects": [
                {
                    "name": "1",
                    "images":["your_image1","your_image2"]
                },
                {
                    "name": "2",
                    "server_id": "321321"
                },
                {
                    "name": "3",
                    "server_id": "456456"
                }
            ],
            "prompt": "[@1]和[@2]在[@3]一起吃火锅",
            "duration": 8,
            "audio":true
        }' https://api.vidu.cn/ent/v2/reference2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
| `images` | `array` | 选填 | 本次调用的图像参数 |
| `prompt` | `string` | 选填 | 本次调用的提示词参数 |
| `duration` | `integer` | 选填 | 本次调用的视频时长参数 |
| `seed` | `integer` | 选填 | 本次调用的随机种子参数 |
| `aspect_ratio` | `string` | 选填 | 本次调用的 比例 参数 |
| `resolution` | `string` | 选填 | 本次调用的分辨率参数 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `off_peak` | `boolean` | 选填 | 本次调用时是否使用错峰模式 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |
| `watermark` | `boolean` | 选填 | 本次提交任务是否使用水印 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
        {
          "task_id": "your_task_id_here",
          "state": "created",
          "model": "viduq3-drama",
          "images": [""],
          "prompt": "[@1]和[@2]在[@3]一起吃火锅",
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
