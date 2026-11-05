# Fire 系列「创建 / 查询视频生成任务」文档修正建议（FIRE-005）

**一句话**：两篇文档的「返回响应」写的是旧结构，与线上接口**实际返回不一致**；接口本身正常，只需**改文档**。已用真实接口逐项验证。

- 问题类型：响应**结构层级 / 状态枚举 / 时间戳单位**与实际不符
- 修改范围：**仅「返回响应」段**（字段、枚举、单位、示例），不动请求参数、不改接口
- 最快做法：**直接照 Fire2 对应文档**（创建 `Umszsytbn`、查询 `Imsztp5i9`）对齐
- 归属：**产品运营（改文档）**；可选研发统一状态大小写
- 涉及文档：
  - 创建：https://cloud.baidu.com/doc/qianfan-multimodal/s/amrysjm7y
  - 查询：https://cloud.baidu.com/doc/qianfan-multimodal/s/Xmrysjm9f
  - 列表：https://cloud.baidu.com/doc/qianfan-multimodal/s/4mrxfogv2

## 本文结构（三章）
1. **一、创建视频生成任务** —— 左右对比 → 逐处改 → 改后示例 → 改后完整字段结构
2. **二、查询视频生成任务** —— 左右对比 → 逐处改 → 改后示例 → 改后完整字段结构
3. **三、查询视频任务列表** —— 左右对比 → 逐处改 → 改后示例 → 改后完整字段结构

---

## 一、创建视频生成任务（amrysjm7y）

### 1. 左右对比（文档 vs 实际）

| 位置 | 📄 文档现在写的 | 📦 接口实际返回 |
| --- | --- | --- |
| 外层结构 | 字段直接在顶层 | 外层 `code`/`message`/`request_id` + **`data`（包一层）** |
| 任务号 | 顶层 `id` | **`data.task_id`** |
| 状态 | 顶层 `status`（无 `submitted`） | **`data.task_status` = `submitted`** |
| model/content/usage | 列为顶层返回字段 | **创建时不返回**（属查询接口） |
| 时间戳单位 | 秒（10 位） | **毫秒（13 位）**，且在 `data` 下 |

### 2. 照着改：从上到下逐处（「返回响应」参数表）

1. **表格最前面新增外层三字段**：`code`(integer，0 为成功)、`message`(string)、`request_id`(string)。
2. **新增 `data`(object)** 作为容器，下面的任务字段全部移进 `data`。
3. **原 `id` 行** → 移入 `data`，并改名为 **`data.task_id`**。
4. **原 `status` 行** → 移入 `data`，改名 **`data.task_status`**；枚举加入创建初始态 **`submitted`**。
5. **原 `model` / `content` / `usage` 行** → 从创建响应删除（创建不返回，改在查询接口描述）。
6. **在 `data` 下新增 `task_info`(object)**。
7. **原 `created_at` / `updated_at` 行** → 移入 `data`；单位由「秒」改为 **「毫秒」**。
8. **文末新增响应示例**（见下）。

### 3. 改完后的响应示例（建议贴进文档）
```json
{
  "code": 0,
  "message": "",
  "request_id": "as-unfi9347z4",
  "data": {
    "task_id": "6aab8ff436d05f09fb37ef2a",
    "task_status": "submitted",
    "created_at": 1789628404000,
    "updated_at": 1789628404000,
    "task_info": {}
  }
}
```

### 4. 改后完整字段结构（目标态 · 照此对齐即可）

**顶层**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 状态码，`0` 表示成功 |
| message | string | 提示信息，成功时为空串 |
| request_id | string | 本次请求 ID |
| data | object | 任务创建结果（见下） |

**`data` 对象**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| task_id | string | 视频生成任务 ID，用于后续查询 |
| task_status | string | 任务状态，创建后为 `submitted` |
| created_at | integer | 创建时间，Unix **毫秒**时间戳（13 位） |
| updated_at | integer | 更新时间，Unix **毫秒**时间戳 |
| task_info | object | 任务附加信息，创建时通常为空对象 `{}` |

> 层级速记：`code / message / request_id / data{ task_id, task_status, created_at, updated_at, task_info }`

---

## 二、查询视频生成任务（Xmrysjm9f）

### 1. 左右对比（文档 vs 实际）

| 位置 | 📄 文档现在写的 | 📦 接口实际返回 |
| --- | --- | --- |
| 状态值 | `queued`/`running`/`succeeded` | **`created`/`processing`/`success`/`failed`** |
| 结果位置 | 顶层 `content.video_url` | **`result.content.video_url`** |
| 失败信息 | 顶层 `error{code,message}` 对象 | **顶层扁平 `err_code`(string)** |
| 顶层字段 | 无 `log_id` | 多出 **`log_id`** |
| usage 子字段 | `completion_tokens`/`total_tokens` | **`duration`/`resolution`/`total_tokens`** |
| model/规格字段 | 列在顶层 | 实际在 **`result`** 下 |
| 时间戳单位 | 秒（10 位） | **毫秒（13 位）** |

### 2. 照着改：从上到下逐处（「返回响应」参数表）

1. **表格最前面新增顶层 `log_id`(string)**（本次请求日志 ID）。
2. **原 `id` 行**：保留（顶层 `id` 实际存在）。
3. **原 `model` 行** → 移入 **`result.model`**。
4. **原 `status` 行**：枚举改为实际值 **`created` / `processing` / `success` / `failed`**（删除 `queued`/`running`/`succeeded`/`cancelled`/`expired`）。
   - `created`（刚提交/排队早期，约数秒）、`processing`（生成中）、`success`（成功）为**已实测确认**；
   - 注意：**`created` 连 Fire2 文档也漏了**，必须显式补上；
   - `failed`（失败态）**尚未实测到确切拼写/大小写**——列表接口用的是首字母大写 `Success`/`Failure`/`Running`/`Canceled`，故查询失败态是 `failed` 还是 `failure`/`Failed` **建议由研发确认**（失败时可结合 `err_code` 判断）。
5. **原 `error`(object) 行** → 改为顶层 **`err_code`(string)**（失败时返回错误码，成功为空串）。
6. **原 `content` 行** → 移入 **`result.content`**（含 `video_url`、`last_frame_url`）。
7. **原 `usage` 子字段** → 改为 **`duration`(string)/`resolution`(string)/`total_tokens`(integer)**（删除 `completion_tokens`）。
8. **原 `resolution`/`ratio`/`duration`/`generate_audio` 行** → 移入 **`result`** 下；并在 `result` 补 `seed`、`framespersecond`、`execution_expires_after`、`output_format`、`tools`。
9. **原 `created_at`/`updated_at` 行**：保留在顶层，单位由「秒」改为 **「毫秒」**。
10. **替换响应示例**（见下）。

### 3. 改完后的响应示例（替换文档现有示例）
```json
{
  "log_id": "as-zew3q2abh0",
  "id": "6aab8ff436d05f09fb37ef2a",
  "status": "success",
  "err_code": "",
  "usage": { "duration": "4", "resolution": "480p", "total_tokens": 40594 },
  "result": {
    "model": "S2.0-Mini",
    "content": {
      "video_url": "https://bj.bcebos.com/qianfan-modelbuilder/.../video.mp4?...",
      "last_frame_url": "https://.../xxx_last-frame.png?..."
    },
    "seed": 10353, "resolution": "480p", "ratio": "1:1", "duration": 4,
    "framespersecond": 24, "execution_expires_after": 172800,
    "generate_audio": false, "output_format": "mp4", "tools": null
  },
  "created_at": 1789628404000,
  "updated_at": 1789628650000
}
```

### 4. 改后完整字段结构（目标态 · 照此对齐即可）

**顶层**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| log_id | string | 本次请求日志 ID |
| id | string | 视频生成任务 ID（即 task_id） |
| status | string | 任务状态：`created` / `processing` / `success` / `failed` |
| err_code | string | 错误码，失败时返回，成功为空串 |
| usage | object | 用量信息（见下） |
| result | object | 任务结果信息（见下） |
| created_at | integer | 创建时间，Unix **毫秒**时间戳 |
| updated_at | integer | 更新时间，Unix **毫秒**时间戳 |

**`usage` 对象**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| duration | string | 生成视频时长（秒），**字符串**类型 |
| resolution | string | 分辨率 |
| total_tokens | integer | 本次消耗的总 token 数 |

**`result` 对象**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| model | string | 实际使用的模型 ID |
| content | object | 输出内容（见下） |
| seed | integer | 本次使用的随机种子 |
| resolution | string | 生成视频分辨率 |
| ratio | string | 生成视频宽高比 |
| duration | integer | 生成视频时长（秒） |
| framespersecond | integer | 帧率 |
| execution_expires_after | integer | 任务超时阈值（秒） |
| generate_audio | boolean | 是否包含同步音频 |
| output_format | string | 封装格式（`mp4` / `mov`） |
| tools | array | 实际使用的工具，未使用时为 `null` |

**`result.content` 对象**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| video_url | string | 生成视频 URL（有效期约 24h，请及时转存） |
| last_frame_url | string | 尾帧图 URL（创建时 `return_last_frame=true` 才返回） |

> 层级速记：`log_id / id / status / err_code / usage{...} / result{ ..., content{ video_url, last_frame_url } } / created_at / updated_at`

---

## 三、查询视频任务列表（4mrxfogv2）

### 1. 左右对比（文档 vs 实际）

| 位置 | 📄 文档现在写的 | 📦 接口实际返回 |
| --- | --- | --- |
| 外层结构 | `total` / `items` | **`code` / `data`（数组） / `message` / `request_id`** |
| 列表项-任务号 | `items[].id` | **`data[].task_id`** |
| 列表项-状态 | `items[].status`（`succeeded` 等小写） | **`data[].task_status` = `Success` / `Failure` / `Running` / `Canceled`（首字母大写）** |
| 结果位置 | `items[].content.video_url` | **`data[].task_result.result.content.video_url`**（多包 `task_result`、`result` 两层） |
| 用量 | `items[].usage{completion_tokens,total_tokens}` | **`data[].task_result.usage{duration,resolution,total_tokens}`** |
| model/规格字段 | 列在 `items[]` 顶层 | 实际在 **`data[].task_result.result`** 下 |
| 时间戳单位 | 秒（10 位） | **毫秒（13 位）**，且在 `task_result` 下 |

### 2. 照着改：从上到下逐处（「返回响应」参数表）

1. **外层**由 `total` / `items` 改为 **`code`(integer) / `message`(string) / `request_id`(string) / `data`(array)**。
2. **列表项 `id` 行** → 改名 **`data[].task_id`**；并新增 **`external_task_id`(string)**。
3. **列表项 `status` 行** → 改名 **`task_status`**；枚举改为实际的 **`Success` / `Failure` / `Running` / `Canceled`（首字母大写）**（注意与单任务查询的小写 `success` 不一致）。
4. **列表项新增 `task_result`(object) 容器**，把 model / usage / result / 时间戳等全部移入。
5. **`task_result.usage` 子字段** → 改为 **`duration`(string) / `resolution`(string) / `total_tokens`(integer)**（删除 `completion_tokens`）。
6. **结果层级**：`content` → **`task_result.result.content`**（`result` 下还含 `model`/`seed`/`resolution`/`ratio`/`duration`/`framespersecond`/`execution_expires_after`/`generate_audio`/`tools` 等）。
7. **`task_result` 下补 `error_code`(integer) / `error_msg`(string)**（失败时用）。
8. **`created_at`/`updated_at`** → 移入 `task_result`；单位由「秒」改为 **「毫秒」**。
9. **替换响应示例**（见下）。

### 3. 改完后的响应示例（替换文档现有示例）
```json
{
  "code": 0,
  "message": "",
  "request_id": "as-xxxxxxxxxx",
  "data": [
    {
      "task_id": "6aa7ccdf36d05f09fb37be82",
      "task_status": "Success",
      "external_task_id": "",
      "task_result": {
        "model": "S2.0",
        "error_code": 0,
        "error_msg": "",
        "usage": { "duration": "5", "resolution": "480p", "total_tokens": 50638 },
        "result": {
          "model": "S2.0",
          "content": { "video_url": "https://.../video.mp4?...", "last_frame_url": "" },
          "seed": 81293, "resolution": "480p", "ratio": "16:9", "duration": 5,
          "framespersecond": 24, "execution_expires_after": 172800,
          "generate_audio": true, "tools": null
        },
        "created_at": 1789381855000,
        "updated_at": 1789382082000
      }
    }
  ]
}
```

### 4. 改后完整字段结构（目标态 · 照此对齐即可）

**顶层**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 状态码，`0` 表示成功 |
| message | string | 提示信息，成功时为空串 |
| request_id | string | 本次请求 ID |
| data | array | 任务列表；每个元素见下 |

**`data[]` 列表项**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| task_id | string | 视频生成任务 ID |
| task_status | string | 任务状态：`Success` / `Failure` / `Running` / `Canceled`（首字母大写） |
| external_task_id | string | 外部任务 ID（未使用时为空串） |
| task_result | object | 任务结果（见下） |

**`task_result` 对象**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| model | string | 使用的模型 |
| error_code | integer | 错误码，成功为 `0` |
| error_msg | string | 错误信息，成功为空串 |
| usage | object | 用量：`duration`(string) / `resolution`(string) / `total_tokens`(integer) |
| result | object | 生成结果（见下） |
| created_at | integer | 创建时间，Unix **毫秒**时间戳 |
| updated_at | integer | 更新时间，Unix **毫秒**时间戳 |

**`task_result.result` 对象**
| 字段 | 类型 | 说明 |
| --- | --- | --- |
| model | string | 实际底层模型 |
| content | object | 输出内容：`video_url` / `last_frame_url` |
| seed | integer | 随机种子 |
| resolution | string | 分辨率 |
| ratio | string | 宽高比 |
| duration | integer | 时长（秒） |
| framespersecond | integer | 帧率 |
| execution_expires_after | integer | 超时阈值（秒） |
| generate_audio | boolean | 是否含音频 |
| tools | array | 实际使用的工具，未用为 `null` |

> 层级速记：`code / message / request_id / data[]{ task_id, task_status, external_task_id, task_result{ model, error_code, error_msg, usage{...}, result{ ..., content{ video_url, last_frame_url } }, created_at, updated_at } }`





