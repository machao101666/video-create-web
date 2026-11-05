## 一、说明

**范围**：Fire 与 Fire2 共用的素材管控接口，共 10 个。

- 素材资产组合：`/beta/aigc/generations/qianfan-assets-group`（创建 / 查询 / 列表 / 更新 / 删除）
- 素材资产：`/beta/aigc/generations/qianfan-assets`（创建 / 查询 / 列表 / 更新 / 删除）

Fire 与 Fire2 共用同一套素材接口，路径中**没有 model 维度**，请求里也没有任何 model 参数。

**依据**：线上文档（cloud.baidu.com 千帆多模态）、内部实测文档（AssetGroup / Asset 章节）、2026-09-23 公网实测，三方交叉验证。

**图例**：`OK` 与实测一致 ｜ `缺` 文档缺失或标注不准 ｜ `错` 文档内容错误 ｜ `实现` 属于实现层契约问题，非文档问题

## 二、修正汇总

| 序号 | 接口 | 结论 | 需要改什么 |
| --- | --- | --- | --- |
| 01 | 创建素材资产组合 | OK | 可补充 GroupType 的默认值说明 |
| 02 | 查询素材资产组合信息 | 缺 | 说明 `ProjectName` 由网关透传、调用方不可指定；说明 `CreateTime` / `UpdateTime` 格式不固定；补充「查不到」时的响应 |
| 03 | 查询素材资产组合列表 | 缺 | 响应参数多了一层 `field` 包裹，需去掉该层级；响应示例补 `Title` 字段 |
| 04 | 更新素材资产组合信息 | 错 | 请求参数表错放成了响应字段，必须重写；响应参数同样多了一层 `field` 包裹 |
| 05 | 删除素材资产组合 | OK | 无需修改 |
| 06 | 创建素材资产 | 缺 | 必填栏为空，`GroupId` / `URL` / `AssetType` 需标必填 |
| 07 | 查询素材资产信息 | 缺 | 响应参数表缺 `Moderation`；需说明 `Processing` 阶段 `URL` 为空；需说明查不到时返回 200 且 `result` 为字符串 |
| 08 | 查询素材资产列表 | 缺 | `Filter.GroupType` 实际必填，需按必填标注 |
| 09 | 更新素材资产信息 | 缺 | `Name` 实际必填，需按必填标注 |
| 10 | 删除素材资产 | 错 | 参数位置错误：应为 body `Id`，不是 query `id` |

---

## 三、逐接口修正建议

每个接口按同一结构展开：**① 左右对比（文档 vs 实际）→ ② 照着改 → ③ 改完后的请求参数表 → ④ 改完后的响应参数表 → ⑤ 改完后的示例**。

图例：`📄 文档现在写的` = cloud.baidu.com 线上文档当前内容；`📦 接口实际` = 2026-09-23 公网实测结果。

---

### 01 创建素材资产组合

`POST /beta/aigc/generations/qianfan-assets-group`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 请求参数 | `Name` 必填，`Description`、`GroupType` 可选 | 一致 |
| `GroupType` 取值 | 可选值 `AIGC`（当前仅支持该类型） | 一致；不传时按 `AIGC` 处理（文档未写明） |
| 响应结构 | `code` / `message` / `request_id` / `result.id` | 一致 |

**2. 照着改：从上到下逐处**

1. 请求参数表、响应参数表**均无需修改**。
2. 仅在 `GroupType` 一行补一句：不传时按 `AIGC` 处理。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Name | string | 是 | 素材资产组合名，上限 64 字符 |
| Description | string | 否 | 素材资产组合描述，上限 300 字符 |
| GroupType | string | 否 | 组合类型，可选值 `AIGC`（虚拟人像，当前仅支持该类型）；不传时按 `AIGC` 处理 |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为空字符串 |
| request_id | string | 本次请求的 ID |
| result | object | 创建结果对象 |
| result.id | string | 新建的素材资产组合 Id |

**5. 改完后的示例**

```bash
curl -X POST 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets-group' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Name": "qf-testGroup-01", "Description": "test", "GroupType": "AIGC"}'
```

```json
{
    "code": 0,
    "message": "",
    "request_id": "as-crrybm29ad",
    "result": {
        "id": "6ab39bcdf33764a7c585ab5e"
    }
}
```

---

### 02 查询素材资产组合信息

`GET /beta/aigc/generations/qianfan-assets-group?id=<素材资产组合 Id>`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 请求参数 | Query `id` 必填 | 一致 |
| 响应字段 | `Id` / `Name` / `Description` / `GroupType` / `ProjectName` / `CreateTime` / `UpdateTime` | 一致 |
| 时间格式 | 示例为 `2026-07-15T04:43:26Z`（带 `Z` 的 UTC） | **不稳定**：同一 Id 多次调用，`ProjectName` 会在 `default` / `hnhfy` 之间切换，`CreateTime` 随之在「不带 `Z` 的本地时间」和「带 `Z` 的 UTC」之间切换 |
| 查不到时的行为 | 未描述 | HTTP **400**，`error.code = malformed_json`，`error.message = "resource not found"`；**千帆不校验 Id 格式**，非法 Id 与合法但不存在的 Id 报同一个错 |

**2. 照着改：从上到下逐处**

1. 请求参数表**无需修改**。
2. `ProjectName` 行补充说明：该字段由网关透传上游，**调用方无法指定**，取值可能是 `default` 或 `hnhfy`。
3. `CreateTime` / `UpdateTime` 行补充说明：**格式不固定**。同一 Id 多次调用，可能返回 `2026-09-15T10:53:22`（本地时间，无 `Z`）或 `2026-09-15T02:53:22Z`（UTC，带 `Z`），两者是同一时刻。解析时不应强依赖时区后缀。
4. **新增「查不到时的响应」说明**：HTTP 400 + `error` 信封，`error.code = malformed_json`、`error.message = "resource not found"`。注意 `malformed_json` 字面含义是 JSON 解析失败，此处用于表达"资源不存在"，语义不符，建议服务端后续统一为 404 + `not_found`。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | string | 是 | 素材资产组合的 Id，即创建素材资产组合接口返回的 `Id` |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 查询结果对象 |
| result.Id | string | 素材资产组合 Id |
| result.Name | string | 素材资产组合名称 |
| result.Description | string | 素材资产组合描述 |
| result.GroupType | string | 素材资产组合类型，如 `AIGC` |
| result.ProjectName | string | 上游项目名，由网关透传，调用方不可指定；实测取值为 `default` 或 `hnhfy` |
| result.CreateTime | string | 创建时间。**格式不固定**：可能为 `2026-09-15T10:53:22`（本地时间）或 `2026-09-15T02:53:22Z`（UTC） |
| result.UpdateTime | string | 更新时间，格式同上 |

**5. 改完后的示例**

请求：

```bash
curl -X GET 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets-group?id=6aaf8a4036d05f09fb380e5a' -H 'Authorization: Bearer <API Key>'
```

响应（成功）：

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-mpehrbfqyn",
    "result": {
        "Id": "6aaf8a4036d05f09fb380e5a",
        "Name": "testGroup-920",
        "Description": "test",
        "GroupType": "AIGC",
        "ProjectName": "hnhfy",
        "CreateTime": "2026-09-20T07:24:48Z",
        "UpdateTime": "2026-09-20T07:24:48Z"
    }
}
```

响应（查不到）：

```json
{
    "error": {
        "code": "malformed_json",
        "message": "resource not found",
        "type": "invalid_request_error"
    },
    "id": "as-br5ft68xqb"
}
```

---

### 03 查询素材资产组合列表

`POST /beta/aigc/generations/qianfan-assets-group/list`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 请求参数 | `Filter` / `PageNumber` / `PageSize` 必填，`SortBy` / `SortOrder` 可选 | 一致 |
| **响应参数表** | 首层多了一层名为 `field` 的包裹：页面「返回参数」只显示一行 `field (object{4})`，真正的字段折叠在它的「显示子属性」里 | 实际响应里**没有** `field` 这一层，顶层直接就是 `code` / `message` / `request_id` / `result` |
| `result` 子字段 | 表中缺失 | `TotalCount` / `Items` / `PageNumber` / `PageSize` |
| `Items[]` 子字段 | 示例中缺 `Title` | 实际每一项都返回 `Title`（连续 8 次调用共 40 条、另加 `GroupIds` 过滤与两套后端，`Title` 与 `ProjectName` 均 100% 出现） |

**2. 照着改：从上到下逐处**

1. **去掉多出来的包裹层**：把 `field` 下面的 4 个子属性 `code` / `message` / `request_id` / `result` 提升到顶层（`field` 不是真实存在的返回字段）。
2. `result` 下补 `TotalCount`(integer) / `Items`(array) / `PageNumber`(integer) / `PageSize`(integer)。
3. `result.Items[]` 下补 `Id` / `Name` / `Title` / `Description` / `GroupType` / `ProjectName` / `CreateTime` / `UpdateTime`。
4. `Filter` 对象补子字段说明：`GroupIds`(array) / `GroupType`(string) / `Name`(string)。
5. `PageSize` 标注上限 `100`；`SortBy` 标注仅 `CreateTime` / `UpdateTime`；`SortOrder` 标注仅 `Asc` / `Desc`。
6. 响应示例补 `Title` 字段。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Filter | object | 是 | 过滤条件 |
| Filter.GroupIds | array | 否 | 素材资产组合 Id 列表 |
| Filter.GroupType | string | 否 | 组合类型，可选值 `AIGC` / `LivenessFace` |
| Filter.Name | string | 否 | 组合名称，上限 64 字符 |
| PageNumber | integer | 是 | 页码，最小 `1` |
| PageSize | integer | 是 | 每页数量，范围 `1~100` |
| SortBy | string | 否 | 排序字段，可选值 `CreateTime` / `UpdateTime` |
| SortOrder | string | 否 | 排序方向，`Desc`（默认）/ `Asc` |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 查询结果对象 |
| result.TotalCount | integer | 满足条件的总数量 |
| result.Items | array | 素材资产组合列表 |
| result.Items[].Id | string | 素材资产组合 Id |
| result.Items[].Name | string | 素材资产组合名称 |
| result.Items[].Title | string | 组合标题；实测每个元素都会返回。取值有两种形态：**空字符串**，或与 `Name` 相同（规律未明，解析时不要假定它等于 `Name`） |
| result.Items[].Description | string | 素材资产组合描述 |
| result.Items[].GroupType | string | 素材资产组合类型，如 `AIGC` |
| result.Items[].ProjectName | string | 上游项目名，由网关透传，实测取值为 `default` 或 `hnhfy` |
| result.Items[].CreateTime | string | 创建时间 |
| result.Items[].UpdateTime | string | 更新时间 |
| result.PageNumber | integer | 当前页码 |
| result.PageSize | integer | 每页数量 |

**5. 改完后的示例**

请求（取一页 2 条，体现列表形态）：

```bash
curl -X POST 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets-group/list' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Filter": {"GroupType": "AIGC"}, "PageNumber": 1, "PageSize": 2}'
```

响应（`Items` 里两条，`TotalCount` 与 `PageSize` 一致）：

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-yvv53gqazq",
    "result": {
        "TotalCount": 2,
        "Items": [
            {
                "Id": "6aaf8a4036d05f09fb380e5a",
                "Name": "testGroup-920",
                "Title": "",
                "Description": "test",
                "GroupType": "AIGC",
                "ProjectName": "hnhfy",
                "CreateTime": "2026-09-20T07:24:48Z",
                "UpdateTime": "2026-09-20T07:24:48Z"
            },
            {
                "Id": "6aaa58fa36d05f09fb37df5f",
                "Name": "postman-delete-contract-test-20260916T085310Z",
                "Title": "",
                "Description": "temporary group for manual DELETE contract verification",
                "GroupType": "AIGC",
                "ProjectName": "hnhfy",
                "CreateTime": "2026-09-16T08:53:11Z",
                "UpdateTime": "2026-09-16T08:53:11Z"
            }
        ],
        "PageNumber": 1,
        "PageSize": 2
    }
}
```

---

### 04 更新素材资产组合信息

`PUT /beta/aigc/generations/qianfan-assets-group`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| **请求参数表** | 表里列的是 `code` / `message` / `request_id` / `result`——这是「响应」字段，整张表放错了 | 实际请求字段是 `Id`（必填）/ `Name` / `Description` |
| 请求参数表的必填标注 | 写 `required: ["Id"]`，但 `Id` 在表里找不到——它被错放进了 `result.Id` | `Id` 是真实必填项 |
| **响应参数表** | 同样多了一层 `field` 包裹：页面只显示一行 `field (object{4})` | 实际响应顶层直接是 `code` / `message` / `request_id` / `result.Id` |
| 路径与方法 | `PUT` + JSON body | 一致 |

**2. 照着改：从上到下逐处**

1. **把「请求参数」表整张换掉**：删除 `code` / `message` / `request_id` / `result` 四行，改为 `Id`(必填) / `Name` / `Description`。
2. 响应参数表去掉 `field` 包裹层：将 `code` / `message` / `request_id` / `result.Id` 提升到顶层。
3. 路径、方法、请求示例本身无误，**无需修改**。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Id | string | 是 | 需要更新的素材资产组合 Id |
| Name | string | 否 | 新名称，上限 64 字符；与 `Description` 至少要传一个 |
| Description | string | 否 | 新描述，上限 300 字符 |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 更新结果对象 |
| result.Id | string | 被更新的素材资产组合 Id |

**5. 改完后的示例**

```bash
curl -X PUT 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets-group' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Id": "6ab39bcdf33764a7c585ab5e", "Name": "qf-testGroup-01-v2", "Description": "updated"}'
```

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-s6x3asjz8e",
    "result": {
        "Id": "6ab39bcdf33764a7c585ab5e"
    }
}
```

---

### 05 删除素材资产组合

`DELETE /beta/aigc/generations/qianfan-assets-group`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 参数位置 | body `Id` 必填 | 一致 |
| 请求示例 | `-d '{"Id": "..."}'` | 一致，可直接使用 |
| 响应结构 | `code` / `message` / `request_id` / `result`（空对象） | 一致 |

**2. 照着改：从上到下逐处**

1. **无需修改**。
2. 建议补一句对照说明：本接口用 body `Id`，与「10 删除素材资产」的写法应当保持一致（后者文档写成了 query）。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Id | string | 是 | 需要删除的素材资产组合 Id |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 删除结果对象，删除成功时为空对象 `{}` |

**5. 改完后的示例**

```bash
curl -X DELETE 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets-group' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Id": "6ab39bcdf33764a7c585ab5e"}'
```

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-0d8xihruby",
    "result": {}
}
```

---

### 06 创建素材资产

`POST /beta/aigc/generations/qianfan-assets`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| **必填标注** | **"必填"栏为空，五个字段一个都没标** | `GroupId`、`URL`、`AssetType` 必填，`Name` 可选 |
| 缺 `GroupId` | 未描述 | HTTP 400，`error.code = invalid_video_generation_argument`，`error.message = "group_id cannot be empty"` |
| 缺 `URL` | 未描述 | HTTP 400，`error.message = "url cannot be empty"` |
| 格式约束 | 图片 300~6000px / 0.4~2.5 / <30MB；视频 mp4·mov / 2~15s / ≤50MB；音频 wav·mp3 / 2~15s / ≤15MB | 一致 |
| 响应结构 | `code` / `message` / `request_id` / `result.id` | 一致 |

**2. 照着改：从上到下逐处**

1. 把 `GroupId`、`URL`、`AssetType` 三行标为必填，`Name` 保持可选。
2. 在参数表下补一句错误说明：`GroupId` 为空报 `group_id cannot be empty`；`URL` 为空报 `url cannot be empty`（均为 400）。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| GroupId | string | **是** | 素材资产所属的素材资产组合 Id；为空报 `group_id cannot be empty` |
| URL | string | **是** | 上传素材的公共可访问地址；为空报 `url cannot be empty` |
| AssetType | string | **是** | 素材类型，可选值 `Image` / `Video` / `Audio` |
| Name | string | 否 | 素材资产名称，上限 64 字符 |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 错误信息，操作成功时为空字符串 |
| request_id | string | 本次请求的 ID |
| result | object | 创建结果对象 |
| result.id | string | 新建的素材资产 Id |

**5. 改完后的示例**

```bash
curl -X POST 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"GroupId": "6ab39bcdf33764a7c585ab5e", "URL": "https://example.com/image.jpg", "Name": "qf-test-asset-01", "AssetType": "Image"}'
```

```json
{
    "code": 0,
    "message": "",
    "request_id": "as-1pgz5vjdcd",
    "result": {
        "id": "6ab39bd1f33764a7c585ab61"
    }
}
```

---

### 07 查询素材资产信息

`GET /beta/aigc/generations/qianfan-assets?id=<素材资产 Id>`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 请求参数 | Query `id` 必填 | 一致 |
| `result` 字段 | `Id` / `Name` / `URL` / `AssetType` / `GroupId` / `Status` / `Error` / `CreateTime` / `UpdateTime` | 一致，但还多返回 `Moderation`（文档表里没有） |
| `URL` 何时有值 | 未说明 | `Status = Processing` 时为**空字符串**，需轮询到 `Active` 后才有值 |
| **查不到时的行为** | 未描述 | HTTP 200 + `code: 0` + `message: "success"`，但 `result` 是一个字符串 `"Resource not found"`（不是对象） |

**2. 照着改：从上到下逐处**

1. `result` 下新增 `Moderation`(object) 行。
2. `URL` 行补一句：素材处于 `Processing` 时为**空字符串**，轮询到 `Active` 后才有值。
3. **新增「查不到时的响应」说明**：本接口查不到资源时**不返回错误码**，而是 HTTP 200 + `code: 0`，把"资源不存在"放在 `result` 里以**字符串**形式返回。这与「02 查询素材资产组合信息」返回 400 的行为不一致，强烈建议服务端统一为 404 + `not_found`。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | string | 是 | 素材资产的 Id，即创建素材资产接口返回的 `id` |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 查询结果对象；查不到时为字符串 `"Resource not found"` |
| result.Id | string | 素材资产 Id |
| result.Name | string | 素材资产名称 |
| result.URL | string | 素材访问地址；`Status = Processing` 时为空字符串 |
| result.AssetType | string | 素材类型，可选值 `Image` / `Video` / `Audio` |
| result.GroupId | string | 所属素材资产组合 Id |
| result.Status | string | 素材状态，可选值 `Processing` / `Active` / `Failed` |
| result.Moderation | object | 审核信息，实测返回 `{"Strategy": "Default"}` |
| result.Error | object | 处理失败时的错误信息，含 `Code` / `Message` |
| result.CreateTime | string | 创建时间 |
| result.UpdateTime | string | 更新时间 |

**5. 改完后的示例**

请求：

```bash
curl -X GET 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets?id=6ab39bd1f33764a7c585ab61' -H 'Authorization: Bearer <API Key>'
```

响应（成功）：

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-isxhjht20k",
    "result": {
        "Id": "6ab39bd1f33764a7c585ab61",
        "Name": "qf-test-asset-01",
        "URL": "https://bj.bcebos.com/qianfan-assets/2100088896/xxx.jpg?xxx",
        "AssetType": "Image",
        "GroupId": "6ab39bcdf33764a7c585ab5e",
        "Status": "Active",
        "Moderation": {
            "Strategy": "Default"
        },
        "Error": {
            "Code": "",
            "Message": ""
        },
        "CreateTime": "2026-09-23T09:28:49Z",
        "UpdateTime": "2026-09-23T09:28:52Z"
    }
}
```

响应（查不到）：

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-72ci4it40z",
    "result": "Resource not found"
}
```

---

### 08 查询素材资产列表

`POST /beta/aigc/generations/qianfan-assets/list`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 请求参数必填 | `Filter` / `PageNumber` / `PageSize` | 一致 |
| `Filter.GroupType` | **标为可选** | **实际必填**：只传 `GroupIds` 会报 HTTP 400 `group_type must be AIGC or LivenessFace` |
| `Filter.Statuses` 枚举 | `Active` / `Processing` / `Failed` | 一致（传非法值报 `statuses must be Active or Processing or Failed`） |
| 响应结构 | `code` / `message` / `request_id` / `result.TotalCount` / `Items` / `PageNumber` / `PageSize` | 一致 |

**2. 照着改：从上到下逐处**

1. 把 `Filter.GroupType` 标为**必填**，或明确写出「即使只按 `GroupIds` 过滤，也必须同时传 `GroupType`」。
2. `Filter.Statuses` 保持枚举 `Active` / `Processing` / `Failed` 不变。
3. 其余参数与响应结构**无需修改**。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Filter | object | 是 | 过滤条件 |
| Filter.GroupType | string | **是** | 组合类型，可选值 `AIGC` / `LivenessFace`；**必传**，只按 `GroupIds` 过滤时也要传 |
| Filter.GroupIds | array | 否 | 所属素材资产组合 Id 列表 |
| Filter.Statuses | array | 否 | 素材状态，可选值 `Active` / `Processing` / `Failed` |
| Filter.Name | string | 否 | 素材名称，上限 64 字符 |
| PageNumber | integer | 是 | 页码，最小 `1` |
| PageSize | integer | 是 | 每页数量，范围 `1~100` |
| SortBy | string | 否 | 排序字段，可选值 `CreateTime` / `UpdateTime` |
| SortOrder | string | 否 | 排序方向，`Desc`（默认）/ `Asc` |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 查询结果对象 |
| result.TotalCount | integer | 满足条件的总数量 |
| result.Items | array | 素材资产列表 |
| result.Items[].Id | string | 素材资产 Id |
| result.Items[].Name | string | 素材资产名称 |
| result.Items[].URL | string | 素材访问地址 |
| result.Items[].GroupId | string | 所属素材资产组合 Id |
| result.Items[].AssetType | string | 素材类型 |
| result.Items[].Status | string | 素材状态 |
| result.Items[].Moderation | object | 审核信息 |
| result.Items[].Error | object | 错误信息 |
| result.Items[].ProjectName | string | 上游项目名，由网关透传 |
| result.Items[].CreateTime | string | 创建时间 |
| result.Items[].UpdateTime | string | 更新时间 |
| result.PageNumber | integer | 当前页码 |
| result.PageSize | integer | 每页数量 |

**5. 改完后的示例**

```bash
curl -X POST 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets/list' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Filter": {"GroupIds": ["6ab39bcdf33764a7c585ab5e"], "GroupType": "AIGC", "Statuses": ["Active"]}, "PageNumber": 1, "PageSize": 10}'
```

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-8c48atfu5q",
    "result": {
        "TotalCount": 1,
        "Items": [
            {
                "Id": "6ab39bd1f33764a7c585ab61",
                "Name": "qf-test-asset-01",
                "URL": "https://bj.bcebos.com/qianfan-assets/2100088896/xxx.jpg?xxx",
                "GroupId": "6ab39bcdf33764a7c585ab5e",
                "AssetType": "Image",
                "Status": "Active",
                "Moderation": {
                    "Strategy": "Default"
                },
                "Error": {
                    "Code": "",
                    "Message": ""
                },
                "ProjectName": "default",
                "CreateTime": "2026-09-23T09:28:49Z",
                "UpdateTime": "2026-09-23T09:28:52Z"
            }
        ],
        "PageNumber": 1,
        "PageSize": 10
    }
}
```

---

### 09 更新素材资产信息

`PUT /beta/aigc/generations/qianfan-assets`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| 请求参数 | `Id` 必填，`Name` **未标必填** | `Name` **实际必填**：不传报 HTTP 400 `asset_name cannot be empty` |
| 路径与方法 | `PUT` + JSON body | 一致 |
| 响应结构 | `code` / `message` / `request_id` / `result.Id` | 一致 |

**2. 照着改：从上到下逐处**

1. 把 `Name` 标为**必填**。
2. 补一句错误说明：`Name` 为空报 `asset_name cannot be empty`（400）。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Id | string | 是 | 需要更新的素材资产 Id |
| Name | string | **是** | 新的素材资产名称，上限 64 字符；为空报 `asset_name cannot be empty` |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 更新结果对象 |
| result.Id | string | 被更新的素材资产 Id |

**5. 改完后的示例**

```bash
curl -X PUT 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Id": "6ab39bd1f33764a7c585ab61", "Name": "qf-test-asset-01-v2"}'
```

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-6vtasyc17a",
    "result": {
        "Id": "6ab39bd1f33764a7c585ab61"
    }
}
```

---

### 10 删除素材资产

`DELETE /beta/aigc/generations/qianfan-assets`

**1. 左右对比（文档 vs 实际）**

| 位置 | 📄 文档现在写的 | 📦 接口实际 |
| --- | --- | --- |
| **参数位置** | Query 参数 `?id=<素材资产 Id>`，请求示例没有 body | 必须是 body `{"Id": "..."}` |
| 按文档调用 | 未描述 | HTTP 400，`error.code = malformed_json`，`error.message = "unexpected end of JSON input"`（无 body 导致 JSON 解析失败） |
| 正确写法 | 未记录 | body `{"Id": "..."}`，返回 200 |
| 同族接口 | 05 删除组合用 body `Id` | 内部实测文档该接口也用 body `Id`，三处应统一 |

**2. 照着改：从上到下逐处**

1. 把 `id` 从 Query 参数移到 body，并改名为 `Id`（首字母大写，与同族接口一致）。
2. **替换请求示例**：由 `-X DELETE '...?id=xxx'` 改为 `-X DELETE '...' -d '{"Id": "xxx"}'`。
3. 响应参数表**无需修改**。
4. 建议与「05 删除素材资产组合」的写法统一。

**3. 改完后的请求参数表**

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| Id | string | 是 | 需要删除的素材资产 Id，即创建素材资产接口返回的 `id`。**注意：放在 body 里，不是 Query** |

**4. 改完后的响应参数表**

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| code | integer | 错误码，`0` 表示操作成功 |
| message | string | 请求结果信息，成功时为 `success` |
| request_id | string | 本次请求的 ID |
| result | object | 删除结果对象，删除成功时为空对象 `{}` |

**5. 改完后的示例**

请求（改后）：

```bash
curl -X DELETE 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets' -H 'Authorization: Bearer <API Key>' -H 'Content-Type: application/json' -d '{"Id": "6ab39bd1f33764a7c585ab61"}'
```

响应：

```json
{
    "code": 0,
    "message": "success",
    "request_id": "as-gy4675xr2b",
    "result": {}
}
```

按文档旧写法（Query）实际返回的错误，供对照：

```json
{
    "error": {
        "code": "malformed_json",
        "message": "unexpected end of JSON input",
        "type": "invalid_request_error"
    },
    "id": "as-8xdz2jh3f4"
}
```

---

---

---

## 四、附：实现层契约问题（非文档问题，需研发确认）

以下问题**不是文档写错**，是服务端行为本身不一致，建议一并修复。列在这里供参考，文档侧无法通过改文字解决。

1. **资源不存在时行为不统一**：查询已删除的素材资产组合返回 `400 malformed_json / resource not found`；查询已删除的素材资产却返回 `200 + code:0 + result:"Resource not found"`（字符串）。同族两个接口一个 400 一个 200，建议统一为 404。

2. **同一资源两种时间格式**：`GET` 组合返回不带 `Z` 的本地时间（`2026-09-23T17:28:44`），列表接口返回同一资源时是带 `Z` 的 UTC（`2026-09-23T09:28:45Z`）。

3. **无结果时响应结构退化**：用已删除的组合 Id 过滤组合列表，返回 `200` 且 `result` 为 `{}`，`TotalCount` / `Items` / `PageNumber` / `PageSize` 全部缺失。

4. **已删除组合 Id 过滤素材列表返回 500**：返回 `500 internal_error`，而非空列表。

5. **列表结果不稳定**：同一请求连续调用，出现过排序反转，且 `ProjectName` 在 `default` 与 `hnhfy` 两套值之间漂移，疑似存在多后端数据视图不一致。

6. **成功与失败信封不同**：成功为 `{"code":0,"message":...,"request_id":...,"result":...}`；失败为 `{"error":{code,message,type},"id":...}`，且失败时字段名是 **`id`** 而不是 `request_id`。文档只描述了成功信封，建议补充失败信封说明。

---

*本文依据 2026-09-23 公网实测结果整理，实测环境为 qianfan.baidubce.com 公网域名。*
