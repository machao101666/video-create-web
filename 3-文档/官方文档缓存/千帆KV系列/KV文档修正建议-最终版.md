# 千帆 K 系列 / V 系列 接口文档修正（参数与结构）

**范围**：**只收录每个文档自身**在**参数名称 / 参数结构（入参、返回参数）**上的**错误**，共 **8 处**（**入参/结构 4 处** + **返回参数 4 处**），下文按文档名逐个列出。
**不在本文范围**：① 实现层问题（必填校验缺失、错误码规范等）；② 跨文档的命名/结构统一（各文档自身写对即不收录）。
**核验方式**：每一条均**双通道**核验 —— ① 千帆官方文档原文；② 真实接口请求 / 返回。所有探针均按"必错请求"构造，避免误建任务。
**测试路径**：`https://qianfan.baidubce.com/beta/video/generations/qianfan-video`

---

# K 系列 05-创建视频生成任务-OMNI

**问题**：`model` 枚举里的 `K3.0` **不存在**（应为 `K3O`）

**① 文档原文**（model 字段描述）：
> 模型ID。 支持模型: `KO1`、`K3O`、`K3.0`。

**② 真实接口**（用**合法 body** 提交，只换 `model`；无效 model 会 404，不会创建任务）：

| 请求 model | HTTP | 返回 |
|---|---|---|
| `K3.0` | **404** | `no_such_model` / `API name not exist`（见下方返回示例） |
| `K3O` | 200 | 正常受理（此前实测） |
| `KO1` | 200 | 正常受理（此前实测） |

❌ 请求 `K3.0`：
```json
{
  "model": "K3.0",
  "type": "omni-video",
  "model_parameters": {
    "prompt": "镜头推进",
    "image_list": [
      {
        "image_url": "https://.../a.jpg"
      }
    ],
    "duration": "3",
    "mode": "std"
  }
}
```

返回 404：
```json
{
  "error": {
    "code": "no_such_model",
    "message": "API name not exist",
    "type": "invalid_request_error"
  },
  "id": "as-havwqvaedm"
}
```

**照着改**：枚举改为 **`KO1`、`K3O`**（删除 `K3.0`）；注明 **`K3O` 末位是字母 O，不是数字 0**；请求示例同步改为 `K3O`。

---

# K 系列 11-查询主体列表

**问题**：`pageNum` 的**必填性**标注错误（对 `Custom-Elements` 取值时实际必填）

**① 文档原文**：Query 参数 `model`(必填) / `pageNum` / `pageSize`，其中
> `pageNum`：页码，**默认值为1**，取值范围：[1,1000]

**② 真实接口**：

| 请求 | HTTP | 结论 |
|---|---|---|
| `?model=Custom-Elements`（不传 pageNum） | **400** | 报 `page_number_error`（见下方返回示例） |
| `?model=Custom-Elements&pageNum=1&pageSize=5` | 200 | 正常返回 |
| 对照 `?model=Presets-Elements`（不传 pageNum） | 200 | 正常返回（说明并非所有取值都必填） |

❌ 不传 `pageNum`：
```http
GET /beta/video/generations/qianfan-video?model=Custom-Elements
```
```json
{
  "error": {
    "code": "page_number_error",
    "message": "page number illegal",
    "type": "invalid_request_error"
  },
  "id": "as-4h8cur1mb1"
}
```

✅ 传 `pageNum=1`：
```http
GET /beta/video/generations/qianfan-video?model=Custom-Elements&pageNum=1&pageSize=5
```
```json
{
  "message": "SUCCEED",
  "request_id": "a46174bd-8bfa-4426-aa2e-64ad86b051e0"
}
```

**照着改**：`pageNum` 标为**必填**，或注明"`Custom-*` 取值下必填"，不要写"默认值为1"。

---

# V 系列 02-创建视频生成任务-文生视频 / 03-图生视频 / 04-首尾帧生视频

**问题**：三篇的 **`model_parameters` 请求参数表**缺少实现**真实支持**的 `style`（三篇都缺）与 `movement_amplitude`（V03/V04 缺）

**① 文档原文**：三篇文档的 `model_parameters` **请求参数表**（已与线上 `cloud.baidu.com` 逐字段比对，本地摘录与线上一致）

| 文档 | 请求参数表列出的参数 |
|---|---|
| V02-文生视频 | `prompt`、`duration`、`seed`、`aspect_ratio`、`resolution`、`bgm`、`audio`（7 个） |
| V03-图生视频 | `images`、`prompt`、`audio`、`bgm`、`voice_id`、`duration`、`is_rec`、`resolution`、`seed`（9 个） |
| V04-首尾帧生视频 | `images`、`prompt`、`duration`、`is_rec`、`resolution`、`seed`、`bgm`、`audio`（8 个） |

→ 三篇的**请求参数表**均**未列出 `style`**；V03/V04 的**请求参数表**均**未列出 `movement_amplitude`**。

> ⚠️ **易误判点（必须说明）**：**线上 V03 页面**的「请求示例（curl）」与「返回参数」里**都出现了 `movement_amplitude`**（示例值 `"medium"`；返回项描述"设置的运动幅度"），但**请求参数表里没有**。所以只看页面会觉得"文档写了"，实际是**参数表缺列**、与自己的示例/返回不一致。V04 页面则**通篇不含** `movement_amplitude`；`style` 在三篇的参数表、示例、返回中**均未出现**。
> 线上 V03 请求示例原文（节选）：
> ```json
> {
>   "model_parameters": {
>     "images": [
>       "..."
>     ],
>     "prompt": "一条缓缓流淌的河流，电影级光影效果",
>     "duration": 5,
>     "resolution": "720p",
>     "movement_amplitude": "medium",
>     "seed": 12345,
>     "is_rec": true
>   }
> }
> ```

**② 真实接口三连验证**（请求经统一的 `CreateViduVideoRequest` 结构；下列探针均**新跑复核**，结果稳定可复现）

**(1) 非法值 → 被实现指名校验**（证明该字段真实存在，而非未知参数被忽略）

| 探针 | V02 文生 | V03 图生 | V04 首尾帧 |
|---|---|---|---|
| `style = "___X___"` / `"realistic"` | **400 `style is invalid, please check parameter`** | **400 同左** | **400 同左** |
| `movement_amplitude = "___X___"` / `"high"` | 200（**不适用**，被忽略） | **400 `movement_amplitude is invalid, please check parameter`** | **400 同左** |
| `movement_amplitude = 1`（数字） | 400 `...CreateViduVideoRequest.movement_amplitude of type string` | 同左 | 同左 |

→ `style` 在**三篇都**被枚举校验；`movement_amplitude` 三篇的 struct 里都有（类型 string），但**仅 V03/V04 做枚举校验**（V02 收到后忽略）。

**(2) 合法值 → 创建响应原样回显该参数**（证明被接收）

V02 传 `style`：
```json
{
  "task_id": "6aba18ab5bb0b94e9c2a92c1",
  "status": "created",
  "style": "anime",
  "prompt": "一只猫在草地上奔跑",
  "duration": 4,
  "resolution": "720p"
}
```
（`style=general` 同构，task_id `6aba18ab36d05f09fb385f7d`）

V03 传 `movement_amplitude`：
```json
{
  "task_id": "6aba18ac36d05f09fb385f7e",
  "status": "created",
  "movement_amplitude": "auto"
}
```
（同构：`small` → `6aba18acf33764a7c585dcd0`，`medium` → `6aba18acf33764a7c585dcd1`，`large` → `6aba18acf33764a7c585dcd2`，均 200 且回显）

**(3) 任务跑通到终态**（证明端到端可用）

```text
GET /beta/video/generations/qianfan-video?task_id=6aba18ab5bb0b94e9c2a92c1   → status: success（style=anime）
GET /beta/video/generations/qianfan-video?task_id=6aba18acf33764a7c585dcd2   → status: success（movement_amplitude=large）
→ creations[0].url = https://bj.bcebos.com/qianfan-modelbuilder/video/.../xxx.mp4
```

**③ 枚举值**（合法值实测 200 并回显，非法值实测 400 指名）

| 参数 | 合法取值（实测 200） | 实测不合法（400） | 校验范围 |
|---|---|---|---|
| `style` | **`anime`、`general`** | `realistic` / `3d` / `cartoon` / `auto` / `japanese` / `cinematic` / `film` | **V02、V03、V04 都校验** |
| `movement_amplitude` | **`auto`、`small`、`medium`、`large`** | `high` / `low` / `big` / `extreme` / 数字 | **仅 V03、V04 校验**（V02 忽略） |

**照着改（补进参数表）**

| 参数 | 类型 | 合法取值 | 适用文档 |
|---|---|---|---|
| `style` | string | `anime` / `general` | **V02、V03、V04**（三篇请求参数表都要补） |
| `movement_amplitude` | string | `auto` / `small` / `medium` / `large` | **V03、V04**（V02 不适用，不列是正确的） |

---

# K 系列 17-K3.0-Turbo-创建视频生成任务-文生视频 / 18-图生视频

**问题**：`model_parameters` 里的 **`options` 不生效**（文档列了，但实现未接收；同文档的 `settings` 是有效的）

**① 文档原文**：

| 文档 | 文档列出的 `model_parameters` |
|---|---|
| K17-Turbo 文生视频 | `prompt`、`options`、`settings` |
| K18-Turbo 图生视频 | `contents`、`settings`、`options` |

**② 真实接口**（`prompt` / `settings` 均传**文档合法值**；只把探针字段按**文档给出的结构**填错类型，用"是否被指名报错"区分"被接收"与"未接收"）：

| 探针（按文档结构构造） | 结果 | 结论 |
|---|---|---|
| K17 `settings = "abc"`（应 object） | **400 指名** `CreateKlingText2VideoV2.settings` | `settings` **有效** ✅ |
| K17 `settings.duration = "abc"`（应 integer） | **400 指名** `Settings.settings.duration of type int64` | `settings` 子字段**被逐项校验** ✅ |
| K17 `settings.aspect_ratio = "___X___"`（非法枚举） | **400** `aspect_ratio is invalid` | `settings` 子字段**被逐项校验** ✅ |
| K17 `options.watermark_info.enabled = "abc"`（应 boolean） | **200（照常创建任务）** | `options` **未被接收** ❌ |
| K18 `settings = "abc"` | **400 指名** `CreateKlingImage2VideoV2.settings` | `settings` **有效** ✅ |
| K18 `options.watermark_info.enabled = "abc"` | **200（照常创建任务）** | `options` **未被接收** ❌ |

❌ 完全按文档结构填 `options`，只把内部值填错类型，仍被静默忽略：
```json
{
  "model": "k3.0-turbo",
  "type": "text2video",
  "model_parameters": {
    "prompt": "一只猫在草地上奔跑",
    "settings": {
      "resolution": "720p",
      "duration": 5,
      "aspect_ratio": "16:9"
    },
    "options": {
      "watermark_info": {
        "enabled": "abc"
      }
    }
  }
}
```
返回 200：
```json
{
  "code": 0,
  "message": "",
  "request_id": "as-wtnzrhekti",
  "data": {
    "task_id": "6aba15525bb0b94e9c2a9227",
    "status": "created"
  }
}
```
（K18 同构：task_id `6aba1553f33764a7c585dc16` —— 任务照常创建，`options` 及其子字段无任何作用）

✅ 对照 A：同结构的 `settings` 子字段 `duration` 填错类型 → 被逐项指名：
```json
{
  "model": "k3.0-turbo",
  "type": "text2video",
  "model_parameters": {
    "prompt": "...",
    "settings": {
      "duration": "abc"
    }
  }
}
```
返回 400：
```json
{
  "error": {
    "code": "malformed_json",
    "message": "json: cannot unmarshal string into struct field Settings.settings.duration of type int64",
    "type": "invalid_request_error"
  }
}
```

✅ 对照 B：`settings.aspect_ratio` 填非法枚举 → 被指名：
```json
{
  "model": "k3.0-turbo",
  "type": "text2video",
  "model_parameters": {
    "prompt": "...",
    "settings": {
      "aspect_ratio": "___X___"
    }
  }
}
```
返回 400：
```json
{
  "error": {
    "code": "...",
    "message": "aspect_ratio is invalid",
    "type": "invalid_request_error"
  }
}
```

> **关键点**：`settings` 的每个子字段都会被逐项类型/枚举校验并指名报错；而 `options` 即使按文档给出的 `watermark_info.enabled` 结构填充、内部填非法类型，也**既不报错也不生效** —— 说明该字段在当前实现中根本未进入解析。这排除了"只是探针值不合法"的可能。
> 注：`k3.0-turbo` 走的仍是 **K2.x 的请求结构**（`CreateKlingText2VideoV2` / `CreateKlingImage2VideoV2`），`contents` 在该结构下是有效字段（实测被指名）。

**照着改**：核实 `options` 的作用——**要么由研发接收该参数，要么从 K17/K18 文档的 `model_parameters` 中删除**；`settings` 保留。

---

# K 系列 06-创建视频生成任务-动作控制（返回参数）

**问题**：返回参数 `data` 的**结构写错**——文档写的是「查询任务」的响应（含 `task_result` / `task_status_msg`），实测「创建任务」返回的是 `{task_id, task_status, created_at, updated_at, task_info}`

**① 文档原文**：返回参数 `data`（object）= `created_at`、`task_id`、`task_result`、`task_status`、`task_status_msg`、`updated_at`

文档响应示例：
```json
{
  "code": 0,
  "data": {
    "created_at": 1751439431473,
    "task_id": "xxxxxxx",
    "task_result": {
      "videos": [
        {
          "duration": "5.354",
          "id": "xxxx",
          "url": "xxxx"
        }
      ]
    },
    "task_status": "succeed",
    "task_status_msg": "",
    "updated_at": 1751439613759
  },
  "message": "SUCCEED",
  "request_id": "as-xxxx"
}
```

**② 真实返回**（`POST /qianfan-video`，`type=motion-control`，合法请求）：

```json
{
  "code": 0,
  "message": "",
  "request_id": "as-sgbgygvj4e",
  "data": {
    "task_id": "6aba1aacf33764a7c585dcf3",
    "task_status": "submitted",
    "created_at": 1790581420000,
    "updated_at": 1790581420000,
    "task_info": {}
  }
}
```

→ 实测 `data` = `{task_id, task_status, created_at, updated_at, task_info}`：
- **没有** `task_result`、`task_status_msg`（这俩是「查询任务」接口才有的）
- **多出** `task_info`
- 创建时 `task_status = "submitted"`，不是示例里的 `"succeed"`

**照着改**：把 K06 的返回参数 `data` 改为与 K 家族**创建类**一致 —— `{task_id, task_status, created_at, updated_at, task_info}`；响应示例的 `task_status` 改为 `submitted`，删除 `task_result` / `task_status_msg`（若要看结果，请用「查询视频生成任务状态」接口）。

---

# K 系列 14-查询自定义音色生成任务列表状态（返回参数）

**问题**：返回参数 `data` 的**类型写错**——文档参数表标为 `object`，实测（以及文档自己的示例）都是 **`array`**

**① 文档原文**：返回参数 `data` 标注为 **object** `{task_id, task_info, task_result, task_status, task_status_msg, created_at, updated_at, usage}`

但**同一篇文档的响应示例是数组**：
```json
{
  "code": 0,
  "data": [
    {
      "task_id": "69d5ca3xxxxxxb3e6de48be8",
      "task_result": {
        "voices": [
          {
            "owned_by": "",
            "status": "succeed",
            "trial_url": "https://xxxxxx",
            "voice_id": "87069xxxxxx7645332",
            "voice_name": "qatestxxx"
          }
        ]
      },
      "task_info": {},
      "task_status": "succeed",
      "task_status_msg": "",
      "usage": {
        "mode": "std",
        "credits": 0.05
      },
      "created_at": "……",
      "updated_at": "……"
    }
  ],
  "message": "",
  "request_id": "as-xxxx"
}
```
→ 参数表（object）与示例（array）**自相矛盾**，实际是 **array**。

**② 真实返回**（`GET /qianfan-video/list?model=Custom-Voice&pageNum=1&pageSize=2`）：

```json
{
  "code": 0,
  "data": [
    {
      "task_id": "6aba1a9bf33764a7c585dcf0",
      "task_result": {},
      "task_info": {},
      "task_status": "failed",
      "task_status_msg": "The effective voice duration in the audio is too short. Please upload audio containing longer human voice.",
      "usage": {
        "mode": "",
        "credits": 0
      },
      "created_at": 1790581403939,
      "updated_at": 1790581470890
    }
  ],
  "message": "",
  "request_id": "as-b7hxvdy67t"
}
```

**照着改**：`data` 的类型由 `object` 改为 **`array<object>`**（数组元素的字段不变）；让参数表与示例都写成数组。

---

# K 系列 15-查询预置音色生成任务状态（返回参数）

**问题**：同 K14 —— 返回参数 `data` 的类型写错（文档参数表 `object`，实测是 **`array`**）

**① 文档原文**：`data` 标注为 **object** `{task_id, task_status, task_info, task_result, created_at, updated_at}`；但该篇的响应示例同样是**数组**。

**② 真实返回**（`GET /qianfan-video?model=Presets-Voices&pageNum=1&pageSize=1`）：

```json
{
  "message": "SUCCEED",
  "request_id": "as-gjt2n3bfz0",
  "data": [
    {
      "task_id": "891487897458069536",
      "task_status": "succeed",
      "task_info": {},
      "task_result": {
        "voices": [
          {
            "voice_id": "891487937987624987",
            "voice_name": "视频原声",
            "trial_url": "https://v4-kling.kechuangai.com/.../xxx.quality.wav?x-kcdn-pid=112452",
            "status": "succeed"
          }
        ]
      },
      "created_at": 1780575796587,
      "updated_at": 1780575806346
    }
  ]
}
```

**照着改**：`data` 的类型由 `object` 改为 **`array<object>`**。

---

# V 系列 02-文生视频 / 03-图生视频 / 04-首尾帧生视频（返回参数）

**问题**：**三篇的返回参数表都漏列 `bgm`**（以及 `style`）——这些字段只在**请求里传了特定值**时才会回显

**实测规律**：V 系列返回体是**请求参数的回显**——
- `seed` / `resolution` / `duration` / `aspect_ratio` / `movement_amplitude` / `style` 等：**传入即回显**；
- `bgm`：**仅当 `bgm=true` 时回显**（传 `false` 或不传则不出现）；
- `audio`：`VQ2` 系列不回显（`audio` 仅 `VQ3` 支持）。

**① 文档原文**（三篇返回参数表**都没有** `bgm`）：

| 文档 | 文档列出的返回参数 |
|---|---|
| V02 | `log_id`、`task_id`、`status`、`model`、`prompt`、`duration`、`seed`、`resolution`、`aspect_ratio`、`created_at` |
| V03 | `log_id`、`task_id`、`status`、`model`、`images`、`prompt`、`duration`、`seed`、`resolution`、`movement_amplitude`、`created_at` |
| V04 | `log_id`、`task_id`、`status`、`model`、`images`、`prompt`、`duration`、`seed`、`resolution`、`created_at` |

**② 真实返回**

V02（带 `seed` / `aspect_ratio` / `bgm=true`）：
```json
{
  "log_id": "as-e4evvsmk4x",
  "task_id": "6aba1b17f33764a7c585dd0b",
  "status": "created",
  "model": "VQ2",
  "prompt": "一只猫在草地上奔跑",
  "duration": 4,
  "seed": 12345,
  "resolution": "720p",
  "aspect_ratio": "16:9",
  "bgm": true,
  "created_at": "1790581527000"
}
```

V03（带 `bgm=true`）：
```json
{
  "log_id": "as-yxqine226g",
  "task_id": "6aba1dd25bb0b94e9c2a936d",
  "status": "created",
  "model": "VQ2-Pro",
  "images": [
    "https://picsum.photos/id/29/1280/720"
  ],
  "prompt": "镜头推进",
  "duration": 4,
  "seed": 111,
  "resolution": "720p",
  "bgm": true,
  "created_at": "1790582226000"
}
```

V04（带 `seed` / `bgm=true`）：
```json
{
  "log_id": "as-71x4tshw47",
  "task_id": "6aba1b18f33764a7c585dd0c",
  "status": "created",
  "model": "VQ2-Pro",
  "images": [
    "https://picsum.photos/id/29/1280/720",
    "https://picsum.photos/id/29/1280/720"
  ],
  "prompt": "镜头推进",
  "duration": 4,
  "seed": 777,
  "resolution": "720p",
  "bgm": true,
  "created_at": "1790581527000"
}
```

对照（同一接口 `bgm=false`，均**不回显** `bgm`）：

V02：
```json
{
  "log_id": "...",
  "model": "VQ2",
  "prompt": "x",
  "duration": 4,
  "resolution": "720p",
  "created_at": "..."
}
```

V04：
```json
{
  "log_id": "...",
  "model": "VQ2-Pro",
  "images": [
    "...",
    "..."
  ],
  "prompt": "x",
  "duration": 4,
  "resolution": "720p",
  "created_at": "..."
}
```

→ 三篇**都会**回显 `bgm`（仅在 `true` 时）；V02 传 `style` 时还会回显 `style`（回显值为 `anime`）。

**照着改**：三篇返回参数表都补上 `bgm`（可选，boolean，注明"仅 `true` 时回显"）；V02 另补 `style`（可选，string）。或统一加一句说明——**返回体是请求参数的回显，回显哪些字段随 `model` 与传入值变化**。

---

> **附：未取得 200 样本、暂未实测的 2 个接口**（如实说明，供后续补测）
> - **K 系列 08-创建视频生成任务-对口型**：需 `K07` 返回的有效 `session_id`；测试视频均未过人脸检测（K07 返回 `"The model did not detect a human"`），无法构造 200。文档声明的返回结构与 K 家族创建类一致。
> - **K 系列 16-删除自定义音色任务**：需一个**真实存在**的 `voice_id` 才能 200；创建的音色任务失败、无对象可删，传任意 id 均 `400 voice_id not exist`。文档声明 `data{task_id, task_status}`。
