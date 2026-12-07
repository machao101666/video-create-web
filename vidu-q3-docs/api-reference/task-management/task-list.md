> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 查询任务列表

```
GET /ent/v2/tasks
```

## 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | Replace {} with your API key；示例值: `Token {your api key}` |

## Query 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `created_at.from` | `string` | 选填 | 查询任务列表的开始时间，默认7天 |
| `created_at.to` | `string` | 选填 | 查询任务列表的结束时间，默认7天 |
| `task_ids` | `array` | 选填 | 查询的任务id列表 |
| `templates` | `array` | 选填 | 查询的模板 |
| `model_versions` | `array` | 选填 | 查询任务的模型版本 q1、q2 |
| `resolutions` | `array` | 选填 | 查询任务的分辨率 |
| `states` | `array` | 选填 | 查询任务的状态，默认为all created processing queueing success failed |
| `pager.page` | `integer` | 选填 | 页码，默认从第0页开始 |
| `pager.pagesz` | `integer` | 选填 | 每页的条数默认10，最大100 |
| `pager.page_token` | `string` | 选填 | 下一次查询的起始token |

## 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/tasks
```

## 返回结果

### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `next_page_token` | `string` | 选填 | 传 next_page_token，查询下一页 |
| `tasks` | `array` | 选填 | 任务列表信息 |
| ↳ `id` | `string` | 选填 | 任务id |
| ↳ `key_id` | `string` | 选填 | 创建任务时使用的key_id |
| ↳ `template` | `string` | 选填 | 该任务使用的模板枚举值（仅type=template时返回） |
| ↳ `model` | `string` | 选填 | 该任务使用的模型 |
| ↳ `prompt` | `string` | 选填 | 本次任务使用的提示词 |
| ↳ `images` | `array` | 选填 | 本次任务使用的图片 |
| ↳ `duration` | `integer` | 选填 | 本次任务的生成时长 |
| ↳ `resolution` | `string` | 选填 | 本次任务的分辨率 |
| ↳ `aspect_ratio` | `string` | 选填 | 本次任务的比例 |
| ↳ `creations` | `object` | 选填 | 本次任务的生成物信息 |
| ↳ `creations.id` | `string` | 选填 | 生成物ID |
| ↳ `creations.url` | `string` | 选填 | 生成物URL（不带水印），24小时有效 |
| ↳ `creations.watermarked_url` | `string` | 选填 | 生成物URL（带水印），24小时有效 |
| ↳ `creations.cover_url` | `string` | 选填 | 生成物封面，24小时有效 |
| ↳ `creations.video` | `object` | 选填 | 本次任务生成的视频信息 |
| ↳ `creations.video.duration` | `number` | 选填 | 当前视频的时长 |
| ↳ `creations.video.fps` | `integer` | 选填 | 当前视频的帧率 |
| ↳ `creations.video.resolution` | `object` | 选填 | 当前的清晰度信息 |
| ↳ `creations.video.resolution.width` | `integer` | 选填 | 当前视频的宽度（px） |
| ↳ `creations.video.resolution.height` | `integer` | 选填 | 当前视频的高度（px） |
| ↳ `state` | `string` | 选填 | 处理状态： queueing 任务排队中 processing 任务处理中 success 任务成功 failed 任务失败（创建失败、生成失败） |
| ↳ `created_at` | `string` | 选填 | 本次任务的创建时间 |
| ↳ `credits` | `integer` | 选填 | 本次任务消耗的积分 |

```json
{
  "next_page_token": "string",
  "tasks": [
    {
      "id": "string",
      "key_id": "string",
      "type": "unspecified",
      "template": "string",
      "model": "string",
      "prompt": "string",
      "images": [
        "string"
      ],
      "duration": 0,
      "resolution": "string",
      "aspect_ratio": "string",
      "state": "created",
      "creations": [
        {
          "id": "string",
          "url": "string",
          "cover_url": "string",
          "watermarked_url": "string",
          "moderation_url": [
            "string"
          ],
          "video": {
            "duration": 0,
            "fps": 0,
            "resolution": {
              "width": 0,
              "height": 0
            }
          }
        }
      ],
      "created_at": "2019-08-24T14:15:22Z",
      "credits": 0
    }
  ]
}
```
