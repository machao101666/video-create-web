> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 取消任务

```
POST /ent/v2/tasks/{id}/cancel
```

## 响应体

成功示例

失败示例

## 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

## 路径参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 路径参数，任务的唯一标识（ID）。；示例值: `{your_id}` |

## Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 必填 | 任务id，由创建任务接口创建成功返回；示例值: `your_task_id_here` |

## 请求示例

```shell
curl -X POST -H "Authorization: Token {your_api_key}" -H "Content-Type: application/json" -d '
{
    "id": "your_task_id_here"
}' https://api.vidu.cn/ent/v2/tasks/{your_id}/cancel
```

## 返回结果

### 200 OK

```json
{}
```

### 200 OK

```json
{
    "code": 400,
    "reason": "BadRequest",
    "message": "task state is scheduled, can not cancel",
    "metadata": {
        "trace_id": "04e5c2fe159ff7c574acd0424e78c35f"
    }
}
```

## 取消任务接口

> 取消任务成功返回空值取消任务失败返回错误码，详情见：错误码
