# 中转站·星枢无极 · Seedance 2.0 API

## 概述

Seedance 2.0 提供视频生成、素材管理和真人认证能力，接口完全对齐火山引擎标准格式。

| 项目 | 说明 |
|------|------|
| 请求方式 | HTTPS POST / GET |
| 数据格式 | JSON |
| 字符编码 | UTF-8 |

---

## 目录

- [鉴权](#鉴权)
- [1. 视频生成](#1-视频生成)
  - [POST /contents/generations/tasks — 创建视频任务](#post-contentsgenerationstasks--创建视频任务)
  - [GET /contents/generations/tasks/{id} — 查询任务状态](#get-contentsgenerationstasksid--查询任务状态)
  - [DELETE /contents/generations/tasks/{id} — 取消/删除任务](#delete-contentsgenerationstasksid--取消删除任务)
  - [GET /contents/models — 获取模型列表](#get-contentsmodels--获取模型列表)
- [2. 素材库](#2-素材库)
  - [2.1 素材组](#21-素材组)
    - [POST CreateAssetGroup — 创建素材组](#post-createassetgroup--创建素材组)
    - [POST ListAssetGroups — 查询素材组列表](#post-listassetgroups--查询素材组列表)
    - [POST GetAssetGroup — 获取素材组详情](#post-getassetgroup--获取素材组详情)
    - [POST UpdateAssetGroup — 更新素材组](#post-updateassetgroup--更新素材组)
    - [POST DeleteAssetGroup — 删除素材组](#post-deleteassetgroup--删除素材组)
  - [2.2 素材](#22-素材)
    - [POST CreateAsset — 创建/上传素材](#post-createasset--创建上传素材)
    - [POST ListAssets — 查询素材列表](#post-listassets--查询素材列表)
    - [POST GetAsset — 获取素材详情](#post-getasset--获取素材详情)
    - [POST UpdateAsset — 更新素材](#post-updateasset--更新素材)
    - [POST DeleteAsset — 删除素材](#post-deleteasset--删除素材)
    - [POST GetAssetUrl — 获取素材访问 URL](#post-getasseturl--获取素材访问-url)
- [3. 真人认证](#3-真人认证)
  - [POST CreateVisualValidateSession — 创建认证会话](#post-createvisualvalidatesession--创建认证会话)
  - [POST GetVisualValidateResult — 查询认证结果](#post-getvisualvalidateresult--查询认证结果)
- [附A：Java Demo 示例](#附ajava-demo-示例)
  - [A.1 创建视频任务（Bearer Token）](#a1-创建视频任务bearer-token-鉴权)
  - [A.2 取消/删除视频任务（Bearer Token）](#a2-取消删除视频任务bearer-token-鉴权)
  - [A.3 查询视频任务（Bearer Token）](#a3-查询视频任务bearer-token-鉴权)
  - [A.4 素材组 — 全部操作（HMAC-SHA256 V4）](#a4-素材组--全部操作hmac-sha256-v4-签名鉴权)
  - [A.5 素材 — 全部操作（HMAC-SHA256 V4）](#a5-素材--全部操作hmac-sha256-v4-签名鉴权)
- [附B：PHP Demo 示例](#附bphp-demo-示例)
  - [B.1 素材组 — 全部操作（HMAC-SHA256 V4）](#b1-素材组--全部操作hmac-sha256-v4-签名鉴权)
  - [B.2 素材 — 全部操作（HMAC-SHA256 V4）](#b2-素材--全部操作hmac-sha256-v4-签名鉴权)
- [附C：Python Demo 示例](#附cpython-demo-示例)
  - [C.1 创建视频任务（Bearer Token）](#c1-创建视频任务bearer-token-鉴权)
  - [C.2 取消/删除视频任务（Bearer Token）](#c2-取消删除视频任务bearer-token-鉴权)
  - [C.3 查询视频任务（Bearer Token）](#c3-查询视频任务bearer-token-鉴权)
  - [C.4 素材组 — 全部操作（HMAC-SHA256 V4）](#c4-素材组--全部操作hmac-sha256-v4-签名鉴权)
  - [C.5 素材 — 全部操作（HMAC-SHA256 V4）](#c5-素材--全部操作hmac-sha256-v4-签名鉴权)
- [附：content 素材类型说明](#附content-素材类型说明)

---

## 鉴权

### 视频生成（Bearer Token）

在请求头中携带 Token：

```
Authorization: Bearer {your_token}
```

Token 由平台分配，请妥善保管。

### 素材库 & 真人认证（HMAC-SHA256 签名）

使用火山引擎 V4 签名方案，签名服务名为 `ark`，区域为 `cn-beijing`。

```
Authorization: HMAC-SHA256 Credential={AK}/{date}/cn-beijing/ark/request, SignedHeaders=..., Signature=...
```

签名所需 AK/SK 由平台分配。

---

## 1. 视频生成

Base URL: `{host}/contents`

### POST /contents/generations/tasks — 创建视频任务

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| model | string | 是 | 模型名称，通过模型列表接口获取 |
| content | object[] | 是 | 内容数组，支持文本、图片、视频、音频素材，详见[附：content 素材类型说明](#附content-素材类型说明) |
| duration | int | 否 | 视频时长（秒），默认 5 |
| ratio | string | 否 | 画面比例，如 "16:9"、"9:16"，默认 "16:9" |
| resolution | string | 否 | 分辨率，如 "720p"、"1080p" |
| generate_audio | bool | 否 | 是否生成音频，默认 false |
| callback_url | string | 否 | 任务完成回调地址，任务结束后 POST 通知 |
| return_last_frame | bool | 否 | 是否返回尾帧图，用于生成连续视频，默认 false |
| service_tier | string | 否 | 服务等级：default（在线）/ flex（离线，价格50%），默认 "default" |
| execution_expires_after | int | 否 | 执行超时时间（秒），范围 [3600, 259200]，默认 172800 |
| priority | int | 否 | 优先级 0~9，默认 0 |
| watermark | bool | 否 | 是否含"AI生成"水印，默认 false |

**content 元素类型**

| type | role | 说明 |
|------|------|------|
| text | - | 文本提示词 |
| image_url | first_frame | 首帧图片（控制视频起始画面） |
| image_url | last_frame | 尾帧图片（控制视频结束画面） |
| image_url | reference_image | 参考图片（提供风格/内容参考） |
| video_url | reference_video | 参考视频 |
| audio_url | reference_audio | 参考音频 |

> **注意**：首尾帧（first_frame / last_frame）与参考素材不可在同一请求中混用。

**图片 URL 支持两种格式：**

| 格式 | 示例 |
|------|------|
| 公网 URL | `{"url": "https://cdn.example.com/img.jpg"}` |
| 素材库 ID | `{"url": "asset://asset-xxx"}` |

**请求示例**

```json
{
  "model": "doubao-seedance-2-0",
  "duration": 5,
  "ratio": "16:9",
  "resolution": "1080p",
  "generate_audio": true,
  "callback_url": "https://your-domain.com/callback",
  "content": [
    {
      "type": "text",
      "text": "创建一杯果茶宣传视频，展示鲜切现摇的制作过程"
    },
    {
      "type": "image_url",
      "role": "first_frame",
      "image_url": {"url": "asset://asset-xxxxxxxxxxxx-xxxxx"}
    },
    {
      "type": "image_url",
      "role": "last_frame",
      "image_url": {"url": "https://cdn.example.com/end.jpg"}
    }
  ]
}
```

**响应参数**

| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 任务 ID，用于后续查询任务状态 |

**响应示例**

```json
{"id": "cgt-xxxxxxxxxxxx-xxxxx"}
```

---

### GET /contents/generations/tasks/{id} — 查询任务状态

**路径参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 创建任务返回的任务 ID |

**响应参数**

| 参数 | 类型 | 说明 |
|------|------|------|
| id | string | 任务 ID |
| model | string | 模型名称 |
| status | string | 任务状态：queued（排队中）/ running（处理中）/ succeeded（成功）/ failed（失败）/ cancelled（已取消）/ expired（已过期） |
| content | object | 状态为 succeeded/running 时返回 |
| content.video_url | string | 视频文件 URL，succeeded 时有效 |
| content.last_frame_url | string | 尾帧图片 URL（开启 return_last_frame 时返回） |
| usage | object | Token 用量信息 |
| usage.total_tokens | int | 总 Token 消耗 |
| usage.completion_tokens | int | 生成消耗 Token |
| usage.tool_usage | object | 工具用量（保留字段） |
| error | object | 状态为 failed 时返回 |
| error.code | string | 错误码 |
| error.message | string | 错误描述 |
| seed | int | 随机种子 |
| resolution | string | 分辨率，如 "720p"、"1080p" |
| ratio | string | 画面比例，如 "16:9"、"9:16" |
| duration | int | 视频时长（秒） |
| frames | int | 总帧数 |
| framespersecond | int | 帧率 |
| generate_audio | bool | 是否生成音频 |
| draft | bool | 是否为草稿 |
| draft_task_id | string | 草稿关联任务 ID |
| priority | int | 任务优先级 |
| service_tier | string | 服务等级，默认 "default" |
| execution_expires_after | int | 执行超时时间（秒） |
| tools | object[] | 工具配置（如 web_search） |
| safety_identifier | string | 终端用户唯一标识 |
| created_at | int | 创建时间（Unix 时间戳，秒） |
| updated_at | int | 更新时间（Unix 时间戳，秒） |

**响应示例 — running**

```json
{
  "id": "cgt-xxxxxxxxxxxx-xxxxx",
  "model": "doubao-seedance-2-0",
  "status": "running",
  "content": {
    "video_url": "",
    "last_frame_url": ""
  },
  "usage": {
    "total_tokens": 0,
    "completion_tokens": 0,
    "tool_usage": {}
  },
  "seed": 0,
  "resolution": "",
  "ratio": "",
  "duration": 0,
  "frames": 0,
  "framespersecond": 0,
  "generate_audio": false,
  "draft": false,
  "draft_task_id": "",
  "priority": 0,
  "service_tier": "default",
  "execution_expires_after": 0,
  "created_at": 1752135400,
  "updated_at": 1752135400
}
```

**响应示例 — succeeded**

```json
{
  "id": "cgt-xxxxxxxxxxxx-xxxxx",
  "model": "doubao-seedance-2-0",
  "status": "succeeded",
  "content": {
    "video_url": "https://cdn.example.com/output.mp4",
    "last_frame_url": "https://cdn.example.com/last_frame.png"
  },
  "usage": {
    "total_tokens": 1250,
    "completion_tokens": 1250,
    "tool_usage": {}
  },
  "seed": 0,
  "resolution": "720p",
  "ratio": "16:9",
  "duration": 5,
  "frames": 120,
  "framespersecond": 24,
  "generate_audio": true,
  "draft": false,
  "draft_task_id": "",
  "priority": 0,
  "service_tier": "default",
  "execution_expires_after": 0,
  "created_at": 1760000000,
  "updated_at": 1760000100
}
```

**响应示例 — failed**

```json
{
  "id": "cgt-xxxxxxxxxxxx-xxxxx",
  "model": "doubao-seedance-2-0",
  "status": "failed",
  "error": {
    "code": "error",
    "message": "视频生成失败：内容审核未通过"
  },
  "seed": 0,
  "resolution": "",
  "ratio": "",
  "duration": 0,
  "frames": 0,
  "framespersecond": 0,
  "generate_audio": false,
  "draft": false,
  "draft_task_id": "",
  "priority": 0,
  "service_tier": "default",
  "execution_expires_after": 0,
  "created_at": 1760000000,
  "updated_at": 1760000100
}
```

---

### DELETE /contents/generations/tasks/{id} — 取消/删除任务

**路径参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 创建任务返回的任务 ID |

**行为说明**

| 任务状态 | 行为 | 新状态 |
|----------|------|--------|
| queued | 向厂商发起取消排队 | cancelled |
| running | 不支持取消，返回错误 | - |
| succeeded | 删除视频生成任务记录，后续不支持查询 | - |
| failed | 删除视频生成任务记录，后续不支持查询 | - |
| cancelled | 不支持重复取消，返回错误 | - |
| expired | 删除视频生成任务记录，后续不支持查询 | - |

**响应参数**

| 参数 | 类型 | 说明 |
|------|------|------|
| (空对象) | object | 删除成功返回空 JSON 对象 `{}` |

**响应示例 — 成功**

```json
{}
```

---

### GET /contents/models — 获取模型列表

**响应参数**

| 参数 | 类型 | 说明 |
|------|------|------|
| object | string | 固定值 "list" |
| data | object[] | 模型列表 |
| data[].id | string | 模型名称，创建任务时传入 model 字段 |
| data[].object | string | 固定值 "model" |
| data[].created | int | 创建时间（Unix 时间戳） |
| data[].owned_by | string | 模型提供方 |

**响应示例**

```json
{
  "object": "list",
  "data": [
    {
      "id": "doubao-seedance-2-0",
      "object": "model",
      "created": 1760000200,
      "owned_by": "bytedance"
    }
  ]
}
```

---

## 2. 素材库

所有素材接口均为 Action-based 调用，URL 路径为 `/?Action={Action}&Version=2024-01-01`。

**统一响应格式**

```json
{
  "ResponseMetadata": {
    "RequestId": "xxx",
    "Action": "CreateAssetGroup",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": { ... }
}
```

### 2.1 素材组

#### POST CreateAssetGroup — 创建素材组

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Name | string | 是 | 素材组名称 |
| Description | string | 否 | 素材组描述 |
| GroupType | string | 否 | 素材组类型，如 "AIGC" |
| ProjectName | string | 否 | 项目名称，默认 "default" |

**请求示例**

```json
{
  "Name": "我的素材组",
  "Description": "视频生成素材",
  "GroupType": "AIGC",
  "ProjectName": "default"
}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| Id | string | 素材组 ID |

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "CreateAssetGroup",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {"Id": "group-xxxxxxxxxxxx-xxxxx"}
}
```

---

#### POST ListAssetGroups — 查询素材组列表

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Filter | object | 否 | 筛选条件 |
| Filter.GroupType | string | 否 | 按素材组类型筛选，如 "AIGC" |
| Filter.Name | string | 否 | 按素材组名称模糊搜索 |
| Filter.GroupIds | string[] | 否 | 按素材组 ID 列表筛选 |
| PageNumber | int | 否 | 页码，从 1 开始，默认 1 |
| PageSize | int | 否 | 每页数量，默认 20 |

**请求示例**

```json
{
  "Filter": {
    "GroupType": "AIGC",
    "Name": "我的"
  },
  "PageNumber": 1,
  "PageSize": 20
}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| Items | object[] | 素材组列表 |
| Items[].Id | string | 素材组 ID |
| Items[].Name | string | 素材组名称 |
| Items[].Description | string | 素材组描述 |
| Items[].GroupType | string | 素材组类型 |
| Items[].ProjectName | string | 项目名称 |
| Items[].CreateTime | string | 创建时间（ISO 8601 UTC） |
| Items[].UpdateTime | string | 更新时间（ISO 8601 UTC） |
| TotalCount | int | 总数量 |
| PageNumber | int | 当前页码 |
| PageSize | int | 每页数量 |

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "ListAssetGroups",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {
    "Items": [
      {
        "Id": "group-xxx",
        "Name": "我的素材组",
        "Description": "视频生成素材",
        "GroupType": "AIGC",
        "ProjectName": "default",
        "CreateTime": "2026-01-01T00:00:00Z",
        "UpdateTime": "2026-01-01T00:00:00Z"
      }
    ],
    "TotalCount": 10,
    "PageNumber": 1,
    "PageSize": 20
  }
}
```

---

#### POST GetAssetGroup — 获取素材组详情

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材组 ID |

**请求示例**

```json
{"Id": "group-xxx"}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| Id | string | 素材组 ID |
| Name | string | 素材组名称 |
| Description | string | 素材组描述 |
| GroupType | string | 素材组类型 |
| ProjectName | string | 项目名称 |
| CreateTime | string | 创建时间（ISO 8601 UTC） |
| UpdateTime | string | 更新时间（ISO 8601 UTC） |

---

#### POST UpdateAssetGroup — 更新素材组

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材组 ID |
| Name | string | 是 | 新名称 |
| Description | string | 否 | 新描述 |

**请求示例**

```json
{
  "Id": "group-xxx",
  "Name": "新名称",
  "Description": "新描述"
}
```

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "UpdateAssetGroup",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {"Id": "group-xxx"}
}
```

---

#### POST DeleteAssetGroup — 删除素材组

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材组 ID |

**请求示例**

```json
{"Id": "group-xxx"}
```

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "DeleteAssetGroup",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {"Id": "group-xxx"}
}
```

---

### 2.2 素材

#### POST CreateAsset — 创建/上传素材

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| GroupId | string | 是 | 所属素材组 ID |
| URL | string | 是 | 素材文件公网 URL |
| AssetType | string | 否 | 素材类型：Image / Video / Audio，默认 Image |
| Name | string | 否 | 素材名称 |
| ProjectName | string | 否 | 项目名称，默认 "default" |

**请求示例**

```json
{
  "GroupId": "group-xxx",
  "URL": "https://cdn.example.com/photo.jpg",
  "AssetType": "Image",
  "Name": "首帧图片",
  "ProjectName": "default"
}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| Id | string | 素材 ID |

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "CreateAsset",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {"Id": "asset-xxxxxxxxxxxx-xxxxx"}
}
```

---

#### POST ListAssets — 查询素材列表

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Filter | object | 否 | 筛选条件 |
| Filter.GroupIds | string[] | 否 | 按素材组 ID 列表筛选 |
| Filter.GroupType | string | 否 | 按素材组类型筛选，如 "AIGC" |
| Filter.Name | string | 否 | 按素材名称模糊搜索 |
| Filter.Statuses | string[] | 否 | 按状态筛选，如 ["Active"] |
| PageNumber | int | 否 | 页码，从 1 开始，默认 1 |
| PageSize | int | 否 | 每页数量，默认 20 |
| SortBy | string | 否 | 排序字段：CreateTime / UpdateTime / GroupId，默认 CreateTime |
| SortOrder | string | 否 | 排序方向：Asc / Desc，默认 Desc |
| ProjectName | string | 否 | 项目名称，默认 "default" |

**请求示例**

```json
{
  "Filter": {
    "GroupIds": ["group-xxx"],
    "GroupType": "AIGC"
  },
  "PageNumber": 1,
  "PageSize": 20
}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| Items | object[] | 素材列表 |
| Items[].Id | string | 素材 ID |
| Items[].GroupId | string | 所属素材组 ID |
| Items[].Name | string | 素材名称 |
| Items[].AssetType | string | 素材类型：Image / Video / Audio |
| Items[].URL | string | 素材访问 URL（有时效性） |
| Items[].Status | string | 素材状态：Active / Processing / Failed |
| Items[].Moderation | object | 审核信息 |
| Items[].Moderation.Strategy | string | 审核策略，默认 "Default" |
| Items[].ProjectName | string | 项目名称 |
| Items[].CreateTime | string | 创建时间（ISO 8601 UTC） |
| Items[].UpdateTime | string | 更新时间（ISO 8601 UTC） |
| TotalCount | int | 总数量 |
| PageNumber | int | 当前页码 |
| PageSize | int | 每页数量 |

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "ListAssets",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {
    "Items": [
      {
        "Id": "asset-xxx",
        "GroupId": "group-xxx",
        "Name": "首帧图片",
        "AssetType": "Image",
        "URL": "https://cdn.example.com/photo.jpg",
        "Status": "Active",
        "Moderation": {"Strategy": "Default"},
        "ProjectName": "default",
        "CreateTime": "2026-01-01T00:00:00Z",
        "UpdateTime": "2026-01-01T00:00:00Z"
      }
    ],
    "TotalCount": 1,
    "PageNumber": 1,
    "PageSize": 20
  }
}
```

---

#### POST GetAsset — 获取素材详情

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材 ID |

**请求示例**

```json
{"Id": "asset-xxx"}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| Id | string | 素材 ID |
| GroupId | string | 所属素材组 ID |
| Name | string | 素材名称 |
| AssetType | string | 素材类型 |
| URL | string | 素材访问 URL |
| Status | string | 素材状态 |
| Moderation | object | 审核信息 |
| ProjectName | string | 项目名称 |
| CreateTime | string | 创建时间（ISO 8601 UTC） |
| UpdateTime | string | 更新时间（ISO 8601 UTC） |

---

#### POST UpdateAsset — 更新素材

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材 ID |
| Name | string | 是 | 新名称 |

**请求示例**

```json
{
  "Id": "asset-xxx",
  "Name": "新名称"
}
```

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "UpdateAsset",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {"Id": "asset-xxx"}
}
```

---

#### POST DeleteAsset — 删除素材

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材 ID |

**请求示例**

```json
{"Id": "asset-xxx"}
```

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "DeleteAsset",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {}
}
```

---

#### POST GetAssetUrl — 获取素材访问 URL

单独获取素材的可访问 URL，无需包装在完整素材详情中。

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| Id | string | 是 | 素材 ID |

**请求示例**

```json
{"Id": "asset-xxx"}
```

**响应示例**

```json
{"URL": "https://cdn.example.com/photo.jpg"}
```

> 注意：此接口返回格式与其他素材接口不同，不包装 ResponseMetadata，直接返回 URL。

---

## 3. 真人认证

### POST CreateVisualValidateSession — 创建认证会话

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| CallbackURL | string | 否 | 认证结果回调地址 |

**请求示例**

```json
{"CallbackURL": "https://your-domain.com/callback"}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| BytedToken | string | 认证令牌，用于查询认证结果 |
| H5Link | string | 认证 H5 页面链接，用户打开此链接进行人脸认证 |
| CallbackURL | string | 回调地址 |

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "CreateVisualValidateSession",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {
    "BytedToken": "your_byted_token_here",
    "H5Link": "https://verify.example.com/session/xxx",
    "CallbackURL": "https://your-domain.com/callback"
  }
}
```

---

### POST GetVisualValidateResult — 查询认证结果

**请求参数**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| BytedToken | string | 是 | 创建认证会话返回的认证令牌 |

**请求示例**

```json
{"BytedToken": "your_byted_token_here"}
```

**响应参数（Result）**

| 参数 | 类型 | 说明 |
|------|------|------|
| GroupId | string | 认证通过后自动创建的真人认证素材组 ID |

**响应示例**

```json
{
  "ResponseMetadata": {
    "RequestId": "abc123",
    "Action": "GetVisualValidateResult",
    "Version": "2024-01-01",
    "Service": "ark",
    "Region": "cn-beijing"
  },
  "Result": {"GroupId": "group-xxx"}
}
```

> 认证通过后会创建一个真人认证素材组，返回的 GroupId 可用于后续创建素材和视频生成。

---

## 附A：Java Demo 示例

### A.1 创建视频任务（Bearer Token 鉴权）

```java
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Seedance 2.0 创建视频任务 Demo（Bearer Token 鉴权）
 *
 * 使用前修改：HOST、TOKEN
 */
public class CreateVideoTaskDemo {

    private static final String HOST = "https://mintel.591ll.com/render/api";
    private static final String TOKEN = "your_token_here";

    public static void main(String[] args) throws Exception {
        // 模型 ID
        final String modelId = "doubao-seedance-2-0";
        // 文本提示词
        final String prompt = "参考素材 创建一个以第三人称视角果茶宣传广告，seedance牌「苹苹安安」苹果果茶限定款；"
                + "首帧为图片1，你的手摘下一颗带晨露的阿克苏红苹果，轻脆的苹果碰撞声；"
                + "2-4 秒：快速切镜，你的手将苹果块投入雪克杯，加入冰块与茶底，用力摇晃，"
                + "冰块碰撞声与摇晃声卡点轻快鼓点，背景音：「鲜切现摇」；"
                + "4-6 秒：第一人称成品特写，分层果茶倒入透明杯，"
                + "你的手轻挤奶盖在顶部铺展，在杯身贴上粉红包标，"
                + "镜头拉近看奶盖与果茶的分层纹理；"
                + "6-8 秒：第一人称手持举杯，将果茶举到镜头前，"
                + "杯身标签清晰可见，背景音「来一口鲜爽」，尾帧定格为图片2。"
                + "背景声音统一为女生音色。";

        // 素材 URL（支持公网 URL 和 asset:// 素材库 ID）
        final String refImage1 = "asset://asset-xxx-1";
        final String refImage2 = "asset://asset-xxx-2";
        final String refVideo = "asset://asset-xxx-3";
        final String refAudio = "asset://asset-xxx-4";

        // 输出视频参数
        final boolean generateAudio = true;
        final String videoRatio = "16:9";
        final long videoDuration = 8L;
        final String resolution = "1080p";

        System.out.println("----- create request -----");

        String contentJson = "["
                + "{\"type\":\"text\",\"text\":\"" + escapeJson(prompt) + "\"},"
                + "{\"type\":\"image_url\",\"role\":\"reference_image\","
                + "\"image_url\":{\"url\":\"" + refImage1 + "\"}},"
                + "{\"type\":\"image_url\",\"role\":\"reference_image\","
                + "\"image_url\":{\"url\":\"" + refImage2 + "\"}},"
                + "{\"type\":\"video_url\",\"role\":\"reference_video\","
                + "\"video_url\":{\"url\":\"" + refVideo + "\"}},"
                + "{\"type\":\"audio_url\",\"role\":\"reference_audio\","
                + "\"audio_url\":{\"url\":\"" + refAudio + "\"}}"
                + "]";

        String body = "{"
                + "\"model\":\"" + modelId + "\","
                + "\"duration\":" + videoDuration + ","
                + "\"ratio\":\"" + videoRatio + "\","
                + "\"resolution\":\"" + resolution + "\","
                + "\"generate_audio\":" + generateAudio + ","
                + "\"content\":" + contentJson
                + "}";

        HttpURLConnection conn = (HttpURLConnection) new URL(
                HOST + "/contents/generations/tasks").openConnection();
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Content-Type", "application/json");
        conn.setRequestProperty("Authorization", "Bearer " + TOKEN);
        conn.setDoOutput(true);
        try (OutputStream os = conn.getOutputStream()) {
            os.write(body.getBytes(StandardCharsets.UTF_8));
        }

        int code = conn.getResponseCode();
        InputStream is = (code >= 200 && code < 300)
                ? conn.getInputStream() : conn.getErrorStream();
        String resp = new String(is.readAllBytes());
        System.out.println("HTTP " + code);
        System.out.println(resp);
    }

    static String escapeJson(String s) {
        return s.replace("\\", "\\\\").replace("\"", "\\\"")
                .replace("\n", "\\n").replace("\r", "\\r");
    }
}
```

### A.2 取消/删除视频任务（Bearer Token 鉴权）

```java
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Seedance 2.0 取消/删除视频任务 Demo（Bearer Token 鉴权）
 *
 * 使用前修改：HOST、TOKEN、TASK_ID
 */
public class DeleteVideoTaskDemo {

    private static final String HOST = "https://mintel.591ll.com/render/api";
    private static final String TOKEN = "your_token_here";
    private static final String TASK_ID = "cgt-2025xxxx";   // 替换为实际 taskId

    public static void main(String[] args) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(
                HOST + "/contents/generations/tasks/" + TASK_ID).openConnection();
        conn.setRequestMethod("DELETE");
        conn.setRequestProperty("Authorization", "Bearer " + TOKEN);

        int code = conn.getResponseCode();
        InputStream is = (code >= 200 && code < 300)
                ? conn.getInputStream() : conn.getErrorStream();
        String resp = new String(is.readAllBytes());
        System.out.println("HTTP " + code);
        System.out.println(resp);
    }
}
```

### A.3 查询视频任务（Bearer Token 鉴权）

```java
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Seedance 2.0 查询视频任务 Demo（Bearer Token 鉴权）
 *
 * 使用前修改：HOST、TOKEN、TASK_ID
 */
public class QueryVideoTaskDemo {

    private static final String HOST = "https://mintel.591ll.com/render/api";
    private static final String TOKEN = "your_token_here";
    private static final String TASK_ID = "cgt-2025xxxx";   // 替换为实际 taskId

    public static void main(String[] args) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(
                HOST + "/contents/generations/tasks/" + TASK_ID).openConnection();
        conn.setRequestProperty("Authorization", "Bearer " + TOKEN);

        int code = conn.getResponseCode();
        InputStream is = (code >= 200 && code < 300)
                ? conn.getInputStream() : conn.getErrorStream();
        String resp = new String(is.readAllBytes());
        System.out.println(resp);
    }
}
```

### A.4 素材组 — 全部操作（HMAC-SHA256 V4 签名鉴权）

> 以下为完整的签名基础类 `AssetApiDemo`，包含了 HMAC-SHA256 V4 签名和 HTTP 请求发送逻辑。所有素材组和素材操作均复用此类的 `doRequest()` 方法。

```java
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.ByteBuffer;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.text.SimpleDateFormat;
import java.util.*;

/**
 * Seedance 2.0 素材库 Demo（HMAC-SHA256 V4 签名鉴权）
 *
 * 使用前修改：AK、SK
 */
public class AssetApiDemo {

    private static final BitSet URLENCODER = new BitSet(256);
    private static final String CONST_ENCODE = "0123456789ABCDEF";
    public static final Charset UTF_8 = StandardCharsets.UTF_8;

    private final String region;
    private final String service;
    private final String schema;
    private final String host;
    private final String path;
    private final String ak;
    private final String sk;

    static {
        int i;
        for (i = 97; i <= 122; ++i) URLENCODER.set(i);
        for (i = 65; i <= 90; ++i) URLENCODER.set(i);
        for (i = 48; i <= 57; ++i) URLENCODER.set(i);
        URLENCODER.set('-');
        URLENCODER.set('_');
        URLENCODER.set('.');
        URLENCODER.set('~');
    }

    public AssetApiDemo(String region, String service, String schema,
                         String host, String path, String ak, String sk) {
        this.region = region;
        this.service = service;
        this.host = host;
        this.schema = schema;
        this.path = path;
        this.ak = ak;
        this.sk = sk;
    }

    /**
     * 统一的 API 请求方法，自动完成 HMAC-SHA256 V4 签名和 HTTP 调用
     */
    public void doRequest(String method, Map<String, String> queryList, byte[] body,
                          Date date, String action, String version) throws Exception {
        if (body == null) body = new byte[0];
        String xContentSha256 = hashSHA256(body);
        SimpleDateFormat sdf = new SimpleDateFormat("yyyyMMdd'T'HHmmss'Z'");
        sdf.setTimeZone(TimeZone.getTimeZone("GMT"));
        String xDate = sdf.format(date);
        String shortXDate = xDate.substring(0, 8);
        String contentType = "application/json";
        String signHeader = "content-type;host;x-content-sha256;x-date";

        SortedMap<String, String> realQueryList = new TreeMap<>(queryList);
        realQueryList.put("Action", action);
        realQueryList.put("Version", version);
        StringBuilder querySB = new StringBuilder();
        for (String key : realQueryList.keySet()) {
            querySB.append(signStringEncoder(key)).append("=")
                   .append(signStringEncoder(realQueryList.get(key))).append("&");
        }
        querySB.deleteCharAt(querySB.length() - 1);

        String canonicalStringBuilder = method + "\n" + path + "\n" + querySB + "\n" +
                "content-type:" + contentType + "\n" +
                "host:" + host + "\n" +
                "x-content-sha256:" + xContentSha256 + "\n" +
                "x-date:" + xDate + "\n" +
                "\n" +
                signHeader + "\n" +
                xContentSha256;

        String hashcanonicalString = hashSHA256(canonicalStringBuilder.getBytes());
        String credentialScope = shortXDate + "/" + region + "/" + service + "/request";
        String signString = "HMAC-SHA256" + "\n" + xDate + "\n" + credentialScope
            + "\n" + hashcanonicalString;

        byte[] signKey = genSigningSecretKeyV4(sk, shortXDate, region, service);
        String signature = HexFormat.of().formatHex(hmacSHA256(signKey, signString));

        URL url = new URL(schema + "://" + host + path + "?" + querySB);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod(method);
        conn.setRequestProperty("Host", host);
        conn.setRequestProperty("X-Date", xDate);
        conn.setRequestProperty("X-Content-Sha256", xContentSha256);
        conn.setRequestProperty("Content-Type", contentType);
        conn.setRequestProperty("Authorization", "HMAC-SHA256" +
                " Credential=" + ak + "/" + credentialScope +
                ", SignedHeaders=" + signHeader +
                ", Signature=" + signature);
        if (!Objects.equals(conn.getRequestMethod(), "GET")) {
            conn.setDoOutput(true);
            try (OutputStream os = conn.getOutputStream()) {
                os.write(body);
                os.flush();
            }
        }
        conn.connect();

        int responseCode = conn.getResponseCode();
        InputStream is = (responseCode >= 200 && responseCode < 300)
            ? conn.getInputStream() : conn.getErrorStream();
        String responseBody = new String(is.readAllBytes());
        is.close();

        System.out.println("HTTP " + responseCode + " " + method
            + " /?Action=" + action);
        System.out.println("响应内容:\n" + responseBody);
    }

    private String signStringEncoder(String source) {
        if (source == null) return null;
        StringBuilder buf = new StringBuilder(source.length());
        ByteBuffer bb = UTF_8.encode(source);
        while (bb.hasRemaining()) {
            int b = bb.get() & 0xFF;
            if (URLENCODER.get(b)) buf.append((char) b);
            else if (b == 32) buf.append("%20");
            else {
                buf.append('%');
                buf.append(CONST_ENCODE.charAt(b >> 4));
                buf.append(CONST_ENCODE.charAt(b & 0xF));
            }
        }
        return buf.toString();
    }

    public static String hashSHA256(byte[] content) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        return HexFormat.of().formatHex(md.digest(content));
    }

    public static byte[] hmacSHA256(byte[] key, String content) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(key, "HmacSHA256"));
        return mac.doFinal(content.getBytes(UTF_8));
    }

    private byte[] genSigningSecretKeyV4(String secretKey, String date,
                                          String region, String service) throws Exception {
        byte[] kDate = hmacSHA256(secretKey.getBytes(UTF_8), date);
        byte[] kRegion = hmacSHA256(kDate, region);
        byte[] kService = hmacSHA256(kRegion, service);
        return hmacSHA256(kService, "request");
    }
}
```

**素材组全部操作入口示例：**

```java
public static void main(String[] args) throws Exception {
    String AccessKeyID = "your_access_key_id";
    String SecretAccessKey = "your_secret_access_key";

    AssetApiDemo api = new AssetApiDemo(
        "cn-beijing", "ark", "https", "mintel.591ll.com/render/api",
        "/assets/", AccessKeyID, SecretAccessKey);

    String version = "2024-01-01";

    // 1. 创建素材组
    api.doRequest("POST", new HashMap<>(),
        "{\"Name\":\"test-group\",\"Description\":\"test\",\"GroupType\":\"AIGC\"}".getBytes(),
        new Date(), "CreateAssetGroup", version);

    // 2. 查询素材组列表
    api.doRequest("POST", new HashMap<>(),
        "{\"Filter\":{\"GroupType\":\"AIGC\"},\"PageNumber\":1,\"PageSize\":20}".getBytes(),
        new Date(), "ListAssetGroups", version);

    // 3. 获取素材组详情
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"group-xxx\"}".getBytes(),
        new Date(), "GetAssetGroup", version);

    // 4. 更新素材组
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"group-xxx\",\"Name\":\"new-name\",\"Description\":\"new-desc\"}".getBytes(),
        new Date(), "UpdateAssetGroup", version);

    // 5. 删除素材组
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"group-xxx\"}".getBytes(),
        new Date(), "DeleteAssetGroup", version);
}
```

### A.5 素材 — 全部操作（HMAC-SHA256 V4 签名鉴权）

> 复用 [A.4](#a4-素材组--全部操作hmac-sha256-v4-签名鉴权) 中的 `AssetApiDemo` 基类，所有素材操作的签名逻辑完全相同，仅 Action 和参数不同。

```java
public static void main(String[] args) throws Exception {
    String AccessKeyID = "your_access_key_id";
    String SecretAccessKey = "your_secret_access_key";

    AssetApiDemo api = new AssetApiDemo(
        "cn-beijing", "ark", "https", "mintel.591ll.com/render/api",
        "/assets/", AccessKeyID, SecretAccessKey);

    String version = "2024-01-01";

    // 1. 创建素材
    api.doRequest("POST", new HashMap<>(),
        "{\"GroupId\":\"group-xxx\",\"URL\":\"https://cdn.example.com/photo.jpg\","
        + "\"AssetType\":\"Image\",\"Name\":\"demo\",\"ProjectName\":\"default\"}".getBytes(),
        new Date(), "CreateAsset", version);

    // 2. 查询素材列表
    api.doRequest("POST", new HashMap<>(),
        "{\"Filter\":{\"GroupIds\":[\"group-xxx\"]},\"PageNumber\":1,\"PageSize\":20}".getBytes(),
        new Date(), "ListAssets", version);

    // 3. 获取素材详情
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"asset-xxx\"}".getBytes(),
        new Date(), "GetAsset", version);

    // 4. 获取素材访问 URL
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"asset-xxx\"}".getBytes(),
        new Date(), "GetAssetUrl", version);

    // 5. 更新素材
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"asset-xxx\",\"Name\":\"new-name\"}".getBytes(),
        new Date(), "UpdateAsset", version);

    // 6. 删除素材
    api.doRequest("POST", new HashMap<>(),
        "{\"Id\":\"asset-xxx\"}".getBytes(),
        new Date(), "DeleteAsset", version);
}
```

---

## 附B：PHP Demo 示例

> 需要 Composer 安装 GuzzleHTTP 依赖：`composer require guzzlehttp/guzzle:^7.0`

### B.1 素材组 — 全部操作（HMAC-SHA256 V4 签名鉴权）

```php
<?php
/**
 * 素材组 API 基础类 — 封装 HMAC-SHA256 V4 签名与请求
 * 所有素材组操作复用此基类的 request() 函数
 */
require 'vendor/autoload.php';

use GuzzleHttp\Client;
use GuzzleHttp\Exception\GuzzleException;

$Service = "ark";
$Version = "2024-01-01";
$Region = "cn-beijing";
$Host = "mintel.591ll.com/render/api";
$ContentType = "application/json";

function request($method, $query, $header, $ak, $sk, $action, $body)
{
    global $Service, $Region, $Host, $Version, $ContentType;

    $credential = [
        'accessKeyId' => $ak,
        'secretKeyId' => $sk,
        'service' => $Service,
        'region' => $Region,
    ];

    $query = array_merge($query, ['Action' => $action, 'Version' => $Version]);
    ksort($query);

    $requestParam = [
        'body' => $body,
        'host' => $Host,
        'path' => '/assets/',
        'method' => $method,
        'contentType' => $ContentType,
        'date' => gmdate('Ymd\THis\Z'),
        'query' => $query
    ];

    $xDate = $requestParam['date'];
    $shortXDate = substr($xDate, 0, 8);
    $xContentSha256 = hash('sha256', $requestParam['body']);

    $signResult = [
        'Host' => $requestParam['host'],
        'X-Content-Sha256' => $xContentSha256,
        'X-Date' => $xDate,
        'Content-Type' => $requestParam['contentType']
    ];

    $signedHeaderStr = join(';', ['content-type', 'host', 'x-content-sha256', 'x-date']);
    $canonicalRequestStr = join("\n", [
        $requestParam['method'],
        $requestParam['path'],
        http_build_query($requestParam['query']),
        join("\n", [
            'content-type:' . $requestParam['contentType'],
            'host:' . $requestParam['host'],
            'x-content-sha256:' . $xContentSha256,
            'x-date:' . $xDate
        ]),
        '',
        $signedHeaderStr,
        $xContentSha256
    ]);

    $hashedCanonicalRequest = hash("sha256", $canonicalRequestStr);
    $credentialScope = join('/', [
        $shortXDate, $credential['region'], $credential['service'], 'request'
    ]);
    $stringToSign = join("\n", [
        'HMAC-SHA256', $xDate, $credentialScope, $hashedCanonicalRequest
    ]);

    $kDate = hash_hmac("sha256", $shortXDate, $credential['secretKeyId'], true);
    $kRegion = hash_hmac("sha256", $credential['region'], $kDate, true);
    $kService = hash_hmac("sha256", $credential['service'], $kRegion, true);
    $kSigning = hash_hmac("sha256", 'request', $kService, true);
    $signature = hash_hmac("sha256", $stringToSign, $kSigning);

    $signResult['Authorization'] = sprintf(
        "HMAC-SHA256 Credential=%s, SignedHeaders=%s, Signature=%s",
        $credential['accessKeyId'] . '/' . $credentialScope,
        $signedHeaderStr,
        $signature
    );
    $header = array_merge($header, $signResult);

    $client = new Client([
        'base_uri' => 'https://' . $requestParam['host'],
        'timeout' => 120.0,
    ]);
    return $client->request($method,
        'https://' . $requestParam['host'] . $requestParam['path'], [
        'headers' => $header,
        'query' => $requestParam['query'],
        'body' => $requestParam['body']
    ]);
}
```

```php
<?php
// 素材组操作示例：创建、查询列表、获取详情、更新、删除
// 复用上方 AssetApi 类的 request() 函数（需将函数定义包含在同一文件中）

$AK = ''; // 请替换为真实的 AccessKeyID
$SK = ''; // 请替换为真实的 SecretAccessKey

try {
    // 1. 创建素材组
    $response = request("POST", [], [], $AK, $SK, "CreateAssetGroup",
        json_encode(["Name" => "test-group", "Description" => "test", "GroupType" => "AIGC"]));
    echo "CreateAssetGroup: " . $response->getBody()->getContents() . "\n";

    // 2. 查询素材组列表
    $response = request("POST", [], [], $AK, $SK, "ListAssetGroups",
        json_encode(["Filter" => ["GroupType" => "AIGC"], "PageNumber" => 1, "PageSize" => 20]));
    echo "ListAssetGroups: " . $response->getBody()->getContents() . "\n";

    // 3. 获取素材组详情
    $response = request("POST", [], [], $AK, $SK, "GetAssetGroup",
        json_encode(["Id" => "group-xxx"]));
    echo "GetAssetGroup: " . $response->getBody()->getContents() . "\n";

    // 4. 更新素材组
    $response = request("POST", [], [], $AK, $SK, "UpdateAssetGroup",
        json_encode(["Id" => "group-xxx", "Name" => "new-name", "Description" => "new-desc"]));
    echo "UpdateAssetGroup: " . $response->getBody()->getContents() . "\n";

    // 5. 删除素材组
    $response = request("POST", [], [], $AK, $SK, "DeleteAssetGroup",
        json_encode(["Id" => "group-xxx"]));
    echo "DeleteAssetGroup: " . $response->getBody()->getContents() . "\n";

} catch (GuzzleException $e) {
    echo "请求异常:\n" . $e->getMessage() . "\n";
}
?>
```

### B.2 素材 — 全部操作（HMAC-SHA256 V4 签名鉴权）

> 复用 [B.1](#b1-素材组--全部操作hmac-sha256-v4-签名鉴权) 中的 `request()` 函数，所有素材操作的签名逻辑完全相同，仅 Action 和参数不同。

```php
<?php
// 素材操作示例：创建、查询列表、获取详情、获取URL、更新、删除
// 需包含 B.1 中的 request() 函数定义

$AK = ''; // 请替换为真实的 AccessKeyID
$SK = ''; // 请替换为真实的 SecretAccessKey

try {
    // 1. 创建素材
    $response = request("POST", [], [], $AK, $SK, "CreateAsset",
        json_encode([
            "GroupId" => "group-xxx",
            "URL" => "https://cdn.example.com/photo.jpg",
            "AssetType" => "Image",
            "Name" => "demo",
            "ProjectName" => "default"
        ]));
    echo "CreateAsset: " . $response->getBody()->getContents() . "\n";

    // 2. 查询素材列表
    $response = request("POST", [], [], $AK, $SK, "ListAssets",
        json_encode([
            "Filter" => ["GroupIds" => ["group-xxx"]],
            "PageNumber" => 1,
            "PageSize" => 20
        ]));
    echo "ListAssets: " . $response->getBody()->getContents() . "\n";

    // 3. 获取素材详情
    $response = request("POST", [], [], $AK, $SK, "GetAsset",
        json_encode(["Id" => "asset-xxx"]));
    echo "GetAsset: " . $response->getBody()->getContents() . "\n";

    // 4. 获取素材访问 URL
    $response = request("POST", [], [], $AK, $SK, "GetAssetUrl",
        json_encode(["Id" => "asset-xxx"]));
    echo "GetAssetUrl: " . $response->getBody()->getContents() . "\n";

    // 5. 更新素材
    $response = request("POST", [], [], $AK, $SK, "UpdateAsset",
        json_encode(["Id" => "asset-xxx", "Name" => "new-name"]));
    echo "UpdateAsset: " . $response->getBody()->getContents() . "\n";

    // 6. 删除素材
    $response = request("POST", [], [], $AK, $SK, "DeleteAsset",
        json_encode(["Id" => "asset-xxx"]));
    echo "DeleteAsset: " . $response->getBody()->getContents() . "\n";

} catch (GuzzleException $e) {
    echo "请求异常:\n" . $e->getMessage() . "\n";
}
?>
```

---

## 附C：Python Demo 示例

> 需要安装 requests 库：`pip install requests`

### C.1 创建视频任务（Bearer Token 鉴权）

```python
# coding:utf-8
import json
import requests

HOST = "https://mintel.591ll.com/render/api"
TOKEN = "your_token_here"           # 替换为真实的 Token

# 模型 ID
model_id = "doubao-seedance-2-0"
# 文本提示词
prompt = ("全程使用视频1的第一视角构图，全程使用音频1作为背景音乐。"
          "第一人称视角果茶宣传广告，seedance牌「苹苹安安」苹果果茶限定款；"
          "首帧为图片1，你的手摘下一颗带晨露的阿克苏红苹果，轻脆的苹果碰撞声；"
          "2-4 秒：快速切镜，你的手将苹果块投入雪克杯，加入冰块与茶底，用力摇晃，"
          "冰块碰撞声与摇晃声卡点轻快鼓点，背景音：「鲜切现摇」；"
          "4-6 秒：第一人称成品特写，分层果茶倒入透明杯，"
          "你的手轻挤奶盖在顶部铺展，在杯身贴上粉红包标，"
          "镜头拉近看奶盖与果茶的分层纹理；"
          "6-8 秒：第一人称手持举杯，将果茶举到镜头前，"
          "杯身标签清晰可见，背景音「来一口鲜爽」，尾帧定格为图片2。"
          "背景声音统一为女生音色。")

# 素材 URL（支持公网 URL 和 asset:// 素材库 ID）
ref_image1 = "asset://asset-xxx-1"
ref_image2 = "asset://asset-xxx-2"
ref_video = "asset://asset-xxx-3"
ref_audio = "asset://asset-xxx-4"

# 输出视频参数
generate_audio = True
video_ratio = "16:9"
video_duration = 8
resolution = "1080p"

if __name__ == "__main__":
    print("----- create request -----")
    body = {
        "model": model_id,
        "duration": video_duration,
        "ratio": video_ratio,
        "resolution": resolution,
        "generate_audio": generate_audio,
        "content": [
            {"type": "text", "text": prompt},
            {"type": "image_url", "role": "reference_image",
             "image_url": {"url": ref_image1}},
            {"type": "image_url", "role": "reference_image",
             "image_url": {"url": ref_image2}},
            {"type": "video_url", "role": "reference_video",
             "video_url": {"url": ref_video}},
            {"type": "audio_url", "role": "reference_audio",
             "audio_url": {"url": ref_audio}},
        ],
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + TOKEN,
    }
    resp = requests.post(
        HOST + "/contents/generations/tasks",
        json=body, headers=headers
    )
    print("HTTP", resp.status_code)
    print(resp.text)
```

### C.2 取消/删除视频任务（Bearer Token 鉴权）

```python
# coding:utf-8
import os
import requests

HOST = "https://mintel.591ll.com/render/api"
TOKEN = "your_token_here"           # 替换为真实的 Token
TASK_ID = "cgt-2025xxxx"            # 替换为实际 taskId

if __name__ == "__main__":
    headers = {"Authorization": "Bearer " + TOKEN}
    resp = requests.delete(
        HOST + "/contents/generations/tasks/" + TASK_ID,
        headers=headers
    )
    print("HTTP", resp.status_code)
    print(resp.text)
```

### C.3 查询视频任务（Bearer Token 鉴权）

```python
# coding:utf-8
import json
import requests

HOST = "https://mintel.591ll.com/render/api"
TOKEN = "your_token_here"           # 替换为真实的 Token
TASK_ID = "cgt-2025xxxx"            # 替换为实际 taskId

if __name__ == "__main__":
    headers = {"Authorization": "Bearer " + TOKEN}
    resp = requests.get(
        HOST + "/contents/generations/tasks/" + TASK_ID,
        headers=headers
    )
    print(resp.text)
```

### C.4 素材组 — 全部操作（HMAC-SHA256 V4 签名鉴权）

```python
# coding:utf-8
import datetime
import hashlib
import hmac
import json
from urllib.parse import quote
import requests

SERVICE = "ark"
VERSION = "2024-01-01"
REGION = "cn-beijing"
HOST = "mintel.591ll.com/render/api"
CONTENT_TYPE = "application/json"
PATH = "/assets/"

AK = ""  # 请替换为真实的 AccessKeyID
SK = ""  # 请替换为真实的 SecretAccessKey


def norm_query(params: dict) -> str:
    """规范化查询参数（Query String）"""
    query = ""
    for key in sorted(params.keys()):
        if isinstance(params[key], list):
            for k in params[key]:
                query += quote(key, safe="-_.~") + "=" + quote(str(k), safe="-_.~") + "&"
        else:
            query += quote(key, safe="-_.~") + "=" + quote(str(params[key]), safe="-_.~") + "&"
    return query[:-1].replace("+", "%20")


def hmac_sha256(key: bytes, content: str) -> bytes:
    """HMAC-SHA256 签名"""
    return hmac.new(key, content.encode("utf-8"), hashlib.sha256).digest()


def hash_sha256(content: str) -> str:
    """SHA256 哈希"""
    return hashlib.sha256(content.encode("utf-8")).hexdigest()


def request_api(method: str, date: datetime.datetime, query: dict,
                header: dict, ak: str, sk: str, action: str,
                body: str = "") -> requests.Response:
    """封装对 OpenAPI 的签名计算和请求调用过程"""
    credential = {
        "access_key_id": ak,
        "secret_access_key": sk,
        "service": SERVICE,
        "region": REGION,
    }

    final_query = {"Action": action, "Version": VERSION}
    if query:
        final_query.update(query)

    request_param = {
        "body": body if body else "",
        "host": HOST,
        "path": PATH,
        "method": method.upper(),
        "content_type": CONTENT_TYPE,
        "date": date,
        "query": final_query,
    }

    x_date = request_param["date"].strftime("%Y%m%dT%H%M%SZ")
    short_x_date = x_date[:8]
    x_content_sha256 = hash_sha256(request_param["body"])

    sign_result = {
        "Host": request_param["host"],
        "X-Content-Sha256": x_content_sha256,
        "X-Date": x_date,
        "Content-Type": request_param["content_type"],
    }

    signed_headers_str = ";".join([
        "content-type", "host", "x-content-sha256", "x-date"
    ])

    canonical_request_str = "\n".join([
        request_param["method"],
        request_param["path"],
        norm_query(request_param["query"]),
        "\n".join([
            "content-type:" + request_param["content_type"],
            "host:" + request_param["host"],
            "x-content-sha256:" + x_content_sha256,
            "x-date:" + x_date,
        ]),
        "",
        signed_headers_str,
        x_content_sha256,
    ])

    hashed_canonical_request = hash_sha256(canonical_request_str)
    credential_scope = "/".join([
        short_x_date, credential["region"], credential["service"], "request"
    ])
    string_to_sign = "\n".join([
        "HMAC-SHA256", x_date, credential_scope, hashed_canonical_request
    ])

    k_date = hmac_sha256(credential["secret_access_key"].encode("utf-8"), short_x_date)
    k_region = hmac_sha256(k_date, credential["region"])
    k_service = hmac_sha256(k_region, credential["service"])
    k_signing = hmac_sha256(k_service, "request")
    signature = hmac_sha256(k_signing, string_to_sign).hex()

    sign_result["Authorization"] = \
        "HMAC-SHA256 Credential={}, SignedHeaders={}, Signature={}".format(
            credential["access_key_id"] + "/" + credential_scope,
            signed_headers_str,
            signature,
        )

    final_headers = header.copy() if header else {}
    final_headers.update(sign_result)

    response = requests.request(
        method=request_param["method"],
        url="https://{}{}".format(request_param["host"], request_param["path"]),
        headers=final_headers,
        params=request_param["query"],
        data=request_param["body"]
    )
    return response
```

```python
# 素材组操作示例：创建、查询列表、获取详情、更新、删除
# 复用上方的 request_api() 函数

def main():
    date = datetime.datetime.utcnow()

    # 1. 创建素材组
    resp = request_api("POST", date, {}, {}, AK, SK, "CreateAssetGroup",
        json.dumps({"Name": "test-group", "Description": "test", "GroupType": "AIGC"}))
    print("CreateAssetGroup:", resp.status_code)
    print(resp.text)

    # 2. 查询素材组列表
    resp = request_api("POST", date, {}, {}, AK, SK, "ListAssetGroups",
        json.dumps({"Filter": {"GroupType": "AIGC"}, "PageNumber": 1, "PageSize": 20}))
    print("ListAssetGroups:", resp.status_code)
    print(resp.text)

    # 3. 获取素材组详情
    resp = request_api("POST", date, {}, {}, AK, SK, "GetAssetGroup",
        json.dumps({"Id": "group-xxx"}))
    print("GetAssetGroup:", resp.status_code)
    print(resp.text)

    # 4. 更新素材组
    resp = request_api("POST", date, {}, {}, AK, SK, "UpdateAssetGroup",
        json.dumps({"Id": "group-xxx", "Name": "new-name", "Description": "new-desc"}))
    print("UpdateAssetGroup:", resp.status_code)
    print(resp.text)

    # 5. 删除素材组
    resp = request_api("POST", date, {}, {}, AK, SK, "DeleteAssetGroup",
        json.dumps({"Id": "group-xxx"}))
    print("DeleteAssetGroup:", resp.status_code)
    print(resp.text)

if __name__ == '__main__':
    main()
```

### C.5 素材 — 全部操作（HMAC-SHA256 V4 签名鉴权）

> 复用 [C.4](#c4-素材组--全部操作hmac-sha256-v4-签名鉴权) 中的 `request_api()` 签名函数，所有素材操作的签名逻辑完全相同，仅 Action 和参数不同。

```python
# coding:utf-8
import datetime
import json

# 需包含 C.4 中的常量定义（SERVICE/VERSION/REGION/HOST/CONTENT_TYPE/PATH/AK/SK）
# 和签名辅助函数（norm_query/hmac_sha256/hash_sha256/request_api）


def main():
    """素材操作示例：创建、查询列表、获取详情、获取URL、更新、删除"""
    date = datetime.datetime.utcnow()

    # 1. 创建素材
    resp = request_api("POST", date, {}, {}, AK, SK, "CreateAsset",
        json.dumps({
            "GroupId": "group-xxx",
            "URL": "https://cdn.example.com/photo.jpg",
            "AssetType": "Image",
            "Name": "demo",
            "ProjectName": "default"
        }))
    print("CreateAsset:", resp.status_code)
    print(resp.text)

    # 2. 查询素材列表
    resp = request_api("POST", date, {}, {}, AK, SK, "ListAssets",
        json.dumps({
            "Filter": {"GroupIds": ["group-xxx"]},
            "PageNumber": 1,
            "PageSize": 20
        }))
    print("ListAssets:", resp.status_code)
    print(resp.text)

    # 3. 获取素材详情
    resp = request_api("POST", date, {}, {}, AK, SK, "GetAsset",
        json.dumps({"Id": "asset-xxx"}))
    print("GetAsset:", resp.status_code)
    print(resp.text)

    # 4. 获取素材访问 URL
    resp = request_api("POST", date, {}, {}, AK, SK, "GetAssetUrl",
        json.dumps({"Id": "asset-xxx"}))
    print("GetAssetUrl:", resp.status_code)
    print(resp.text)

    # 5. 更新素材
    resp = request_api("POST", date, {}, {}, AK, SK, "UpdateAsset",
        json.dumps({"Id": "asset-xxx", "Name": "new-name"}))
    print("UpdateAsset:", resp.status_code)
    print(resp.text)

    # 6. 删除素材
    resp = request_api("POST", date, {}, {}, AK, SK, "DeleteAsset",
        json.dumps({"Id": "asset-xxx"}))
    print("DeleteAsset:", resp.status_code)
    print(resp.text)


if __name__ == '__main__':
    main()
```

---

## 附：content 素材类型说明

视频生成接口中 `content` 数组的每个元素为一个素材节点，通过 `type` 字段区分类型。

| type | 必填字段 | 可选字段 | 说明 |
|------|----------|----------|------|
| text | text | - | 文本提示词，描述视频内容 |
| image_url | image_url.url | role | 图片素材，role 为 first_frame/last_frame/reference_image |
| video_url | video_url.url | role | 视频素材，role 为 reference_video |
| audio_url | audio_url.url | role | 音频素材，role 为 reference_audio |

**image_url 完整结构**

```json
{
  "type": "image_url",
  "role": "first_frame",
  "image_url": {
    "url": "https://cdn.example.com/img.jpg"
  }
}
```

**video_url 完整结构**

```json
{
  "type": "video_url",
  "role": "reference_video",
  "video_url": {
    "url": "https://cdn.example.com/ref.mp4"
  }
}
```

**audio_url 完整结构**

```json
{
  "type": "audio_url",
  "role": "reference_audio",
  "audio_url": {
    "url": "https://cdn.example.com/audio.mp3"
  }
}
```

> **URL 格式说明**：所有素材 URL 支持两种格式 — 公网可访问的 HTTP/HTTPS 地址，或 `asset://{assetId}` 格式引用素材库中已上传的素材。
