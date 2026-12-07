> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 查询任务详情

```
GET /ent/v2/tasks/{id}/creations
```

## 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

## 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回；示例值: `{your_id}` |

## 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks/{your_id}/creations
```

## 返回结果

### 200 OK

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
