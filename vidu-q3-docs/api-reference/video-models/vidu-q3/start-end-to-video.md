> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 首尾帧生视频

<a id="api-q3-pro-create-start-end2video-1"></a>

## Q3 Pro 创建任务

```
POST /ent/v2/start-end2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-pro`：支持音画同步，支持智能切镜，旗舰模型；枚举值: `viduq3-pro` |
| `images` | `string` | 必填 | 首帧与尾帧图像，上传的第一张图片视作首帧图，第二张图片视作尾帧图，模型将以此参数中传入的图片来生成视频 注1：支持传入图片 Base64 编码或图片URL（确保可访问）； 注2：只支持输入 1 张图； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：首尾帧两张输入图的分辨率需相近，首帧图的分辨率/尾帧图的分辨率要在0.8～1.25之间，图片比例需要小于 1:4 或者 4:1 ； 注5：图片大小不超过 50 MB； 注6：请注意，http body 需要小于20M，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}` |
| `prompt` | `string` | 选填 | 文本提示词，生成视频的文本描述。 注1：字符长度不能超过 20000 个字符 |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频；默认值: `true`；枚举值: `true` / `false` |
| `duration` | `integer` | 选填 | 输出的视频时长；默认值: `5`；枚举值: `1 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代，手动设置则使用设置的种子；默认值: `0` |
| `resolution` | `string` | 选填 | 输出视频的分辨率参数；默认值: `720p`；枚举值: `540p` / `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数，不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰模式，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您也可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false`；枚举值: `true` / `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置，表示水印出现在图片的位置，可选项为： 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL，不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下 { "Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2" } 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-pro",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-1.jpeg","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-2.jpeg"],
            "prompt": "The camera zooms in on the bird, which then flies to the right. With its flight being smooth and natural, the bird soars in the sky. with a red light effect following and surrounding it from behind.",
            "duration": 5,
            "seed": 0,
            "resolution": "1080p"
        }' https://api.vidu.cn/ent/v2/start-end2video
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
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-1.jpeg","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-2.jpeg"],
          "prompt": "The camera zooms in on the bird, which then flies to the right. The bird's flight is smooth and natural, with a red light effect following and surrounding it from behind.",
          "duration": 5,
          "seed": random_number,
          "resolution": "1080p",
          "movement_amplitude": "auto",
          "payload":"",
          "off_peak": false,
          "credits":credits_number,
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

<a id="api-q3-turbo-create-start-end2video-3"></a>

## Q3 Turbo 创建任务

```
POST /ent/v2/start-end2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-turbo`：支持音画同步，支持智能切镜，对比`viduq3-pro`，生成速度更快；枚举值: `viduq3-turbo` |
| `images` | `string` | 必填 | 首帧与尾帧图像，上传的第一张图片视作首帧图，第二张图片视作尾帧图，模型将以此参数中传入的图片来生成视频 注1：支持传入图片 Base64 编码或图片URL（确保可访问）； 注2：只支持输入 1 张图； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：首尾帧两张输入图的分辨率需相近，首帧图的分辨率/尾帧图的分辨率要在0.8～1.25之间，图片比例需要小于 1:4 或者 4:1 ； 注5：图片大小不超过 50 MB； 注6：请注意，http body 需要小于20M，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `prompt` | `string` | 选填 | 文本提示词，生成视频的文本描述。 注1：字符长度不能超过 20000 个字符 |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频；默认值: `true`；枚举值: `true` / `false` |
| `duration` | `integer` | 选填 | 输出的视频时长；默认值: `5`；枚举值: `1 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代，手动设置则使用设置的种子 |
| `resolution` | `string` | 选填 | 输出视频的分辨率参数；默认值: `720p`；枚举值: `540p` / `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数，不做任何处理，仅数据传输 注：最多 1048576个字符 |
| `off_peak` | `boolean` | 选填 | 错峰模式，可选值： true：错峰生成视频； false：即时生成视频，默认值； 注1：错峰模式消耗的积分更低，具体请查看[产品定价](https://platform.vidu.cn/docs/pricing) 注2：错峰模式下提交的任务，会在48小时内生成，未能完成的任务会被自动取消，并返还该任务的积分； 注3：您也可以[手动取消](https://platform.vidu.cn/docs/cancel-task-api)错峰任务；默认值: `false`；枚举值: `true` / `false` |
| `watermark` | `boolean` | 选填 | 是否添加水印 true：添加水印，默认值； false：不添加水印； 注1：目前水印内容为固定，内容由AI生成，默认不加 注2：您可以通过watermarked_url参数获取带水印的视频内容，详情见[查询任务接口](https://platform.vidu.cn/docs/search-task-api)；默认值: `true`；枚举值: `true` / `false` |
| `wm_position` | `integer` | 选填 | 水印位置，表示水印出现在图片的位置，可选项为： 1：左上角 2：右上角 3：右下角，默认值 4：左下角；默认值: `3`；枚举值: `1` / `2` / `3` / `4` |
| `wm_url` | `string` | 选填 | 水印内容，此处为图片URL，不传时，使用默认水印：内容由AI生成 |
| `meta_data` | `string` | 选填 | 元数据标识，json格式字符串，透传字段，您可以 自定义格式 或使用 示例格式 ，示例如下 { "Label": "your_label","ContentProducer": "yourcontentproducer","ContentPropagator": "your_content_propagator","ProduceID": "yourproductid", "PropagateID": "your_propagate_id","ReservedCode1": "yourreservedcode1", "ReservedCode2": "your_reserved_code2" } 该参数为空时，默认使用vidu生成的元数据标识 |
| `callback_url` | `string` | 选填 | Callback 协议 需要您在创建任务时主动设置 callback_url，请求方法为 POST，当视频生成任务有状态变化时，Vidu 将向此地址发送包含任务最新状态的回调请求。回调请求内容结构与查询任务API的返回体一致 回调返回的"status"包括以下状态： processing 任务处理中 success 任务完成（如发送失败，回调三次） failed 任务失败（如发送失败，回调三次） Vidu采用回调签名算法进行认证，详情见：[回调签名算法](https://platform.vidu.cn/docs/callback-signature) |

### 请求示例

```shell
        curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
        {
            "model": "viduq3-turbo",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-1.jpeg","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-2.jpeg"],
            "prompt": "The camera zooms in on the bird, which then flies to the right. With its flight being smooth and natural, the bird soars in the sky. with a red light effect following and surrounding it from behind.",
            "duration": 5,
            "seed": 0,
            "resolution": "1080p
        }' https://api.vidu.cn/ent/v2/start-end2video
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
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-1.jpeg","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-2.jpeg"],
          "prompt": "The camera zooms in on the bird, which then flies to the right. The bird's flight is smooth and natural, with a red light effect following and surrounding it from behind.",
          "duration": 5,
          "seed": random_number,
          "resolution": "1080p",
          "payload":"",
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
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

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

<a id="api-q3-pro-fast-create-start-end2video-5"></a>

## Q3 Pro Fast 创建任务

```
POST /ent/v2/start-end2video
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 {your api key} 替换为您的 token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `model` | `string` | 必填 | 模型名称，可选值：`viduq3-pro-fast`，高效生成优质音视频内容，生成速度更快，性价比高；枚举值: `viduq3-pro-fast` |
| `images` | `string` | 必填 | 首帧与尾帧图像，上传的第一张图片视作首帧图，第二张图片视作尾帧图，模型将以此参数中传入的图片来生成视频 注1：支持传入图片 Base64 编码或图片URL（确保可访问）； 注2：只支持输入 1 张图； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：首尾帧两张输入图的分辨率需相近，首帧图的分辨率/尾帧图的分辨率要在0.8～1.25之间，图片比例需要小于 1:4 或者 4:1 ； 注5：图片大小不超过 50 MB； 注6：请注意，http body 需要小于20M，且编码必须包含适当的内容类型字符串，例如：`data:image/png;base64,{base64_encode}`；示例值: `data:image/png` |
| `prompt` | `string` | 选填 | 文本提示词，生成视频的文本描述。 注1：字符长度不能超过 20000 个字符 |
| `audio` | `boolean` | 选填 | 是否使用音视频直出能力，枚举值为： true：输出带台词以及背景音的视频，默认值 false：输出静音视频 |
| `duration` | `integer` | 选填 | 输出的视频时长；默认值: `5`；枚举值: `1 - 16` |
| `seed` | `integer` | 选填 | 随机种子，当默认不传或者传0时，会使用随机数替代，手动设置则使用设置的种子 |
| `resolution` | `string` | 选填 | 输出视频的分辨率参数；默认值: `720p`；枚举值: `720p` / `1080p` |
| `payload` | `string` | 选填 | 透传参数，不做任何处理，仅数据传输 注：最多 1048576个字符 |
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
            "model": "viduq3-pro-fast",
            "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-1.jpeg","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-2.jpeg"],
            "prompt": "The camera zooms in on the bird, which then flies to the right. With its flight being smooth and natural, the bird soars in the sky. with a red light effect following and surrounding it from behind.",
            "duration": 5,
            "seed": 0,
            "resolution": "1080p"
        }' https://api.vidu.cn/ent/v2/start-end2video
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
          "model": "viduq3-pro-fast",
          "images": ["https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-1.jpeg","https://prod-ss-images.s3.cn-northwest-1.amazonaws.com.cn/vidu-maas/template/startend2video-2.jpeg"],
          "prompt": "The camera zooms in on the bird, which then flies to the right. The bird's flight is smooth and natural, with a red light effect following and surrounding it from behind.",
          "duration": 5,
          "seed": random_number,
          "resolution": "1080p",
          "payload":"",
          "credits":credits_number,
          "created_at": "2025-01-01T15:41:31.968916Z"
        }
```

<a id="api-q3-pro-fast-get-creations-6"></a>

## Q3 Pro Fast 查询生成物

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
