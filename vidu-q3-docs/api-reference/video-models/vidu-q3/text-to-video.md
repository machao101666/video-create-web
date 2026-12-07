> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 文生视频

<a id="api-q3-pro-create-text2video-1"></a>

## Q3 Pro 创建任务

```
POST /ent/v2/text2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-pro`，支持音画同步，支持视频分镜，旗舰模型；枚举值: `viduq3-pro` |
| `prompt` | `string` | 必填 | 生成视频的文本描述。 注：字符长度不能超过 20000 个字符 |
| `duration` | `integer` | 选填 | 视频时长参数；默认值: `5`；枚举值: `1 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代，手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 输出视频比例；默认值: `16:9`；枚举值: `1:1` / `16:9` / `9:16` / `4:3` / `3:4` |
| `resolution` | `string` | 选填 | 输出视频的分辨率参数；默认值: `720p`；枚举值: `540p` / `720p` / `1080p` |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：默认值，输出声音的视频（包括台词和音效） false：输出静音视频；默认值: `true`；枚举值: `true` / `false` |
| `payload` | `string` | 选填 | 透传参数，不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰生成模式，可以降低您的生成成本，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false`；枚举值: `true` / `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下： {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-pro",
            "prompt": "In an ultra-realistic fashion photography style featuring light blue and pale amber tones, an astronaut in a spacesuit walks through the fog. The background consists of enchanting white and golden lights, creating a minimalist still life and an impressive panoramic scene.",
            "duration": 5,
            "seed": 0,
            "aspect_ratio": "4:3",
            "resolution": "540p"
        }' https://api.vidu.cn/ent/v2/text2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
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
          "model": "viduq3-pro",
          "prompt": "In an ultra-realistic fashion photography style featuring light blue and pale amber tones, an astronaut in a spacesuit walks through the fog. The background consists of enchanting white and golden lights, creating a minimalist still life and an impressive panoramic scene.",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "4:3",
          "resolution": "540p",
          "payload":"",
          "credits": credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-pro-get-creations-2"></a>

## Q3 Pro 查询生成物

```
GET /ent/v2/tasks/{id}/creations
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 |  |

### Body 参数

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

<a id="api-q3-turbo-create-text2video-3"></a>

## Q3 Turbo 创建任务

```
POST /ent/v2/text2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-turbo`：支持音画同出，支持智能切镜，生成速度更快；枚举值: `viduq3-turbo` |
| `prompt` | `string` | 必填 | 文本提示词生成视频的文本描述。 注：字符长度不能超过 20000 个字符 |
| `duration` | `integer` | 选填 | 输出视频的时长参数；默认值: `5`；枚举值: `1 - 16` |
| `seed` | `integer` | 选填 | 随机种子当默认不传或者传0时，会使用随机数替代手动设置则使用设置的种子；默认值: `0` |
| `aspect_ratio` | `string` | 选填 | 输出视频比例；默认值: `16:9`；枚举值: `1:1` / `16:9` / `9:16` / `3:4` / `4:3` |
| `resolution` | `string` | 选填 | 输出视频的分辨率参数；默认值: `720p`；枚举值: `540p` / `720p` / `1080p` |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，默认为true，枚举值为：- false：不需要音视频直出，输出静音视频- true：需要音画同步，输出声音的视频（包括台词和音效） |
| `payload` | `string` | 选填 | 透传参数不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰生成模式，可以降低您的生成成本，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置， 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可 {"Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2"} 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。 回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-turbo",
            "prompt": "In an ultra-realistic fashion photography style featuring light blue and pale amber tones, an astronaut in a spacesuit walks through the fog. The background consists of enchanting white and golden lights, creating a minimalist still life and an impressive panoramic scene.",
            "duration": 5,
            "seed": 0,
            "aspect_ratio": "4:3",
            "resolution": "540p"
        }' https://api.vidu.cn/ent/v2/text2video
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu 生成的任务ID |
| `state` | `string` | 选填 | 处理状态，可选值： `created` 创建成功 `queueing` 任务排队中 `processing` 任务处理中 `success` 任务成功 `failed` 任务失败 |
| `model` | `string` | 选填 | 本次调用的模型名称 |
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
          "model": "viduq3-turbo",
          "prompt": "In an ultra-realistic fashion photography style featuring light blue and pale amber tones, an astronaut in a spacesuit walks through the fog. The background consists of enchanting white and golden lights, creating a minimalist still life and an impressive panoramic scene.",
          "duration": 5,
          "seed": random_number,
          "aspect_ratio": "4:3",
          "resolution": "540p"
          "payload":"",
          "credits": credits_number,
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
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 |  |

### Body 参数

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
