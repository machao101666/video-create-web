# 千帆 K 系列 / V 系列 文档修正建议

**测试方法**：对每个接口的每个参数做"非法值 / 缺省"探测——若服务端返回 400 且**错误信息指名该字段**，说明参数名被识别；若返回 200，说明该参数被**忽略**。这样几乎不产生任务、不耗额度。
（错误信息直接暴露了千帆内部结构名：`CreateKlingText2VideoV2`、`CreateKlingImage2VideoV2`、`CreateKlingO1V2`、`CreateKlingMotionControlV2`、`CreateViduVideoRequest` —— 印证 **K 系列 = 封装可灵 Kling，V 系列 = 封装 Vidu**。）

> 参考：
> - 可灵 Kling：https://www.klingai.com/document-api/（域名 `https://api-beijing.klingai.com`，Bearer API Key）
> - Vidu：https://platform.vidu.cn/docs/（域名 `https://api.vidu.cn`，`Authorization: Token <key>`）

---

## 一、文档需要修改的点

### 1) K 创建自定义音色：model 名称文档内不一致（P2）
- 《创建自定义音色任务》文档：model 固定值 **`Custom-Voices`**（复数）
- 《查询自定义音色生成任务状态》/《…列表》文档：model 固定值 **`Custom-Voice`**（单数）
- **实测**：查询/列表 用 `Custom-Voice`（单数）→ 200；用 `Custom-Voices` → 400 `Unknown model`。
- **建议**：统一为一套命名；查询侧以 **`Custom-Voice`（单数）** 为准（实测可用），创建侧核实后同步。

### 2) K OMNI：model 枚举 `K3.0` 实测不存在（P1）
- 文档：model 支持 `KO1`、`K3O`、`K3.0`。
- **实测**：`model=K3.0` + `type=omni-video` → **404 `no_such_model`（API name not exist）**；`model=KO1` → 正常（缺 prompt 时报字段错误）。
- **建议**：核对 `K3O` 与 `K3.0` 写法（疑文档两者混用/笔误），给出实际可用枚举。

### 3) K 动作控制：`keep_original_sound` 被实现忽略（P2）
- 文档列出 `keep_original_sound`（`yes`/`no`）。
- **实测**：其余参数合法、`keep_original_sound` 传非法值 → **返回 200 并创建任务**（未被校验/接收）。
- **建议**：要么在实现中接收该参数，要么从文档移除。

### 4) V 文生视频：文档缺少 `style` 参数（P2）
- 文档 model_parameters 仅列：`bgm/seed/audio/prompt/duration/resolution/aspect_ratio`。
- **实测**：传 `style=___X___` → **400 `style is invalid`** → 实现**支持** `style`（枚举 `general`/`anime`），但文档未写。
- **建议**：文档补上 `style`。

### 5) V 图生视频 / 首尾帧：文档缺少 `movement_amplitude`（P2）
- **实测**：`V 首尾帧` 传 `movement_amplitude=___X___` → **400 指名该字段**；`V 图生` 同样支持。
- 但两份文档均**未列** `movement_amplitude`（Vidu 原厂该参数为 `auto/small/medium/large`）。
- **建议**：文档补上 `movement_amplitude`（枚举以实现为准）。
- 另：`V 首尾帧` 实测也支持 `style`（400 指名），文档同样未列。

### 6) V 文生视频不支持 `off_peak`（文档未列，建议注明）
- **实测**：V 文生视频传 `off_peak` → **200（被忽略）**。
- Vidu 原厂有 `off_peak`（错峰模式），千帆未开放。
- **建议**：文档可不列，但建议注明"千帆未开放错峰"。

---

## 二、实现（非文档）问题

### 7) 必填参数校验缺失（P2）
以下请求**缺必填参数仍返回 200 并创建任务**（任务随后 `failed`）：
| 接口 | 缺失参数 | 结果 |
| --- | --- | --- |
| K 图生视频 | `image` | 200 建任务 |
| K K3.0-Turbo 图生视频 | `contents` | 200 建任务 |
| V 文生视频 | `prompt` | 200 建任务 |

**建议**：创建阶段对必填参数返回明确 4xx（参照 K 文生视频缺 prompt 会正确报 `prompt is invalid`）。

### 8) 响应格式不一致（P2）
- **K 查询任务**：同一接口出现两种格式——
  - `{log_id, id, status, err_code, err_msg}`
  - `{code, data:{task_id, task_status, task_result, task_info, created_at(毫秒), updated_at}}`
- **V 查询任务**：`{log_id, id, status, err_code, creations:[], usage:{}}`
- **K 列表**：`{message:"SUCCEED", request_id, data}`（与 Fire/V 都不同）
**建议**：统一同族接口的响应结构/状态字段命名。

---

## 三、参数名识别结论（好消息）

对 K/V 主要参数做非法值探测，**参数名基本都被正确识别**（400 且指名该字段），例如：
- K 文生视频：`negative_prompt` / `mode` / `aspect_ratio` / `duration` / `sound` / `multi_shot` / `shot_type` / `multi_prompt` ✅
- K 图生视频：`image_tail` / `element_list` / `multi_prompt` / `dynamic_masks` / `voice_list` ✅
- K OMNI：`mode` / `image_list` / `video_list` / `watermark_info` ✅
- K 动作控制：`character_orientation` / `element_list` ✅；`keep_original_sound` ❌（见问题 3）
- V 文生视频：`style` / `aspect_ratio` / `resolution` / `audio` / `bgm` / `seed` ✅；`off_peak` ❌（见问题 6）
- V 图生视频：`voice_id` / `is_rec` / `movement_amplitude` ✅
- V 首尾帧：`is_rec` / `resolution` / `movement_amplitude` / `style` ✅

→ **文档的参数命名整体没问题**，问题集中在**个别枚举/model 名称、缺失参数、校验与响应格式**。

---

## 四、归属

- **产运改文档**：问题 4、5、6（补/删参数说明），问题 1（统一命名）。
- **研发修改**：问题 2（model 枚举）、3（参数未接收）、7（校验缺失）、8（响应格式统一）。
