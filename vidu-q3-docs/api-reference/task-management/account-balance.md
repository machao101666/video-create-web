> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 查询账户余额

```
GET /ent/v2/credits
```

## 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将 `{your api key}` 替换为您的 token；示例值: `Token {your api key}` |

## Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `show_detail` | `boolean` | 必填 | 是否展示全部生效中的资源包详情 默认：false，枚举值：true、false |

## 请求示例

```shell
curl -X GET -H "Authorization: Token {your_api_key}" https://api.vidu.cn/ent/v2/credits
```

## 返回结果

### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `remaining_credits` | `array` | 选填 | 剩余可用积分总数 |
| ↳ `type` | `string` | 选填 | 资源包类型 可选值： `test` 测试资源包、 `metered` 积分资源包、 `concurrent` 并发资源包 |
| ↳ `credit_remain` | `integer` | 选填 | 该类型资源包剩余的总积分 |
| ↳ `concurrency_limit` | `integer` | 选填 | 可用并发数上限 |
| ↳ `current_concurrency` | `integer` | 选填 | 当前已使用并发数 |
| ↳ `queue_count` | `integer` | 选填 | 当前排队任务数 |
| `packages` | `array` | 选填 | 资源包详情 |
| ↳ `id` | `string` | 选填 | 资源包 id |
| ↳ `name` | `string` | 选填 | 资源包名称 |
| ↳ `type` | `string` | 选填 | 资源包类型 可选值： `test` 测试资源包、 `metered` 积分资源包、 `concurrent` 并发资源包 |
| ↳ `concurrency` | `integer` | 选填 | 并发数 |
| ↳ `credit_amount` | `integer` | 选填 | 积分总量 |
| ↳ `credit_remain` | `integer` | 选填 | 积分余量 |
| ↳ `created_at` | `string` | 选填 | 订单创建时间 |
| ↳ `purchase_at` | `string` | 选填 | 购买时间 |
| ↳ `valid_from` | `string` | 选填 | 生效时间 |
| ↳ `valid_to` | `string` | 选填 | 失效时间 |

```json
{
    "remains": [
        {
            "type": "your_package_type",
            "credit_remain": your_credit_remain,
            "concurrency_limit": your_concurrency_limit,
            "current_concurrency": your_current_concurrency,
            "queue_count": 20
        }
    ],
      "packages": [
        {
            "id": "your_packages_id",
            "name": "your_packages_name",
            "type": "your_package_type",
            "concurrency": your_package_concurrency_limit,
            "credit_amount": your_package_credit_total_amount,
            "credit_remain": your_package_credit_remain_amount,
            "created_at": "your_package_created_time",
            "purchase_at": "your_package_purchase_time",
            "valid_from": "your_package_valid_from",
            "valid_to": "your_package_valid_to"
        }
    ]
}
```
