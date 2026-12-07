> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 声音复刻

<a id="create-task"></a>

## 创建任务

```
POST /ent/v2/audio-clone
```

## **注意：**

产出的快速复刻音色为临时音色，若希望永久保留某复刻音色，请于 168 小时（7 天）内在[语音合成](https://platform.vidu.cn/docs/api-reference/audio-generation/text-to-speech)接口中调用该音色（不包含本接口内的试听行为），若超过时限，该音色将被删除，复刻所消耗的积分不会退还。

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将`{token}`替换为提供给您的token；示例值: `Token {your api key}` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `audio_url` | `string` | 必填 | 原音频 URL（需要确保可访问） 模型将以此参数中传入的音频音色为示例对音色进行复刻 注1：视频仅支持格式：mp3、m4a、wav； 注2：上传的音频文件的时长最少应不低于 10 秒，最长应不超过 5 分钟； 注3：上传的音频文件大小需不超过20mb； 注4：音频内容免涉版权，否则会被下架或销毁；示例值: `your_audio_url` |
| `voice_id` | `string` | 必填 | 自定义的声音ID，，用户进行自定义 voice_id 时需注意：normal自定义的 voice_id 长度范围\[8,256\]bulletnormal首字符必须为英文字母bulletnormal允许数字、字母、横线、下划线bulletnormal末位字符不可为 -、\_\*bulletnormalvoice_id 不可与已有 id 重复，否则会报错bulletnormal；示例值: `vidu01` |
| `prompt_audio_url` | `string` | 选填 | 音色复刻示例音频 提供本参数将有助于增强语音合成的音色相似度和稳定性，若使用本参数，需同时上传一小段示例音频。 注1：视频仅支持格式：mp3、m4a、wav； 注2：上传的音频文件的时长最少应小于 8 秒； 注3：上传的音频文件大小需不超过20mb |
| `prompt_text` | `string` | 选填 | 示例音频对应的文本内容 需确保和音频内容一致，句末需有标点符号做结尾 |
| `text` | `string` | 必填 | 复刻试听参数 限制 1000 字符以内，模型将使用复刻后的音色朗读本段文本内容，并返回试听音频链接。 注：试听将根据字符数正常收取语音合成费用；示例值: `你好，欢迎使用vidu开放平台` |
| `payload` | `string` | 选填 | 透传参数 不做任何处理，仅数据传输 注：最多 1048576个字符 |

### 请求示例

```shell
curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
{
    "audio_url": "your_audio_url",
    "voice_id": "your_voice_id",
    "text":"你好，欢迎使用vidu开放平台"
}'https://api.vidu.cn/ent/v2/audio-clone
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `task_id` | `string` | 选填 | Vidu生成的任务ID |
| `state` | `string` | 选填 | 处理状态 可选值： `queueing` 任务排队中 `success` 任务成功 `failed` 任务失败 |
| `voice_id` | `string` | 选填 | 用户自定义的 voice_id，如果任务失败则不返回 |
| `demo_audio` | `string` | 选填 | 如果请求体中传入了试听文本 text，那么本参数将以链接形式返回试听音频，否则本参数为空值 |
| `payload` | `string` | 选填 | 本次调用时传入的透传参数 |
| `created_at` | `string` | 选填 | 任务创建时间 |

```json
{
  "task_id": "your_task_id_here",
  "state": "success",
  "voice_id": "your_voice_id_here",
  "demo_audio": "your_demo_audio_here",
  "payload":"",
  "created_at": "2025-01-01T15:41:31.968916Z"
}
```

该接口可用于复刻真人音色，并使用该音色朗读指定文本。

该接口是同步接口，不需要回调。

<a id="query-creations"></a>

## 查询生成物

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
| `id` | `string` | 必填 | 路径参数，任务的唯一标识（ID）。；示例值: `{your_id}` |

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
| `state` | `string` | 选填 | 处理状态 可选值： created 创建成功 queueing 任务排队中 processing 任务处理中 success 任务成功 failed 任务失败 |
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
