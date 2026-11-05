# 05-创建视频生成任务-OMNI

> 来源: https://cloud.baidu.com/doc/qianfan-multimodal/s/Nmn5nik6g

{"headInfo":"","debugUrl":{"url":"https://qianfan.baidubce.com/beta/video/generations/qianfan-video","href":"","method":"POST"},"debugDesc":"本接口基于多模态输入创建视频生成或编辑任务，返回`task_id`用于后续查询结果。","authInfo":"## 权限说明\n\n调用本文API，需使用API Key鉴权方式。使用API Key鉴权调用API流程，具体调用流程，请查看[认证鉴权](https://cloud.baidu.com/doc/qianfan-api/s/ym9chdsy5)。","requestCode":"POST /beta/video/generations/qianfan-video HTTP/1.1\nHOST: qianfan.baidubce.com\nAuthorization: Bearer \nContent-Type: application/json\n{\n       \"model\": \"KO1\",\n       \"type\": \"omni-video\",\n       \"model_parameters\": {\n         \"prompt\": \"一只金毛猎犬在阳光下的草地上奔跑，电影质感，高分辨率，4k\",\n         \"mode\": \"std\",\n         \"aspect_ratio\": \"16:9\",\n         \"duration\": \"5\"\n       }\n}","requestHeader":false,"requestParam":{"url":false,"body":{"type":"object","required":["model","type","model_parameters"],"properties":{"type":{"type":"string","description":"任务类型。
固定值: `omni-video`"},"model":{"type":"string","description":"模型ID。
支持模型: `KO1`、`K3O`、`K3.0`。\n
注：具体模型支持情况请参考[能力地图](https://cloud.baidu.com/doc/qianfan-multimodal/s/ymn5s3qil)。"},"model_parameters":{"type":"object","required":["prompt"],"properties":{"mode":{"enum":["std","pro","4k"],"type":"string","default":"pro","description":"视频生成模式。默认值：`pro`。  \n* `std`（标准模式）：适合日常使用，性价比高，生成720P视频。\n* `pro`（专业模式）：适合对画质有较高要求的场景，生成视频质量更佳，生成1080P视频。  \n* `4k`（4K模式）：高表现（同pro），生成视频质量更佳，输出视频分辨率为4K。"},"sound":{"enum":["on","off"],"type":"string","default":"off","description":"生成视频时是否同时生成声音。
枚举值：`on`，`off`，默认`off`。"},"prompt":{"type":"string","maxLength":2500,"description":"文本提示词。包含正向描述与负向描述。\n长度限制：最大 2500 字符。  \nOmni模型可通过`Prompt`与主体、图片、视频等内容实现多种能力  \n通过>>的格式来指定某个主体、图片、视频，如：>>、>>、>>  \n可将提示词模板化以生成多镜头视频，模板格式为：`镜头n,m,words;镜头n,m,words;`（使用半角符号分隔），其中：
　n：分镜序号，最多支持 6 个分镜，最少支持 1 个分镜；
　m：分镜时长，每个分镜时长不小于 1 秒，所有分镜时长之和等于视频总时长；
　words：分镜提示词，最大长度 512 字符。
\n注：当 `multi_shot` 参数为 `false`，或 `multi_shot` 参数为 `true` 且 `shot_type` 参数为 `intelligence` 时，当前参数不得为空。"},"duration":{"enum":["3","4","5","6","7","8","9","10","11","12","13","14","15"],"type":"string","default":"5","description":"视频时长。
指定生成视频的时长，单位为秒（s）。默认5秒。   \n枚举值：3，4，5，6，7，8，9，10，11，12，13，14，15。  \n使用视频编辑功能时，输出结果与传入视频时长相同，此时当前参数无效，按输入视频时长向下取整计量计费。\n
注：具体模型支持情况请参考[能力地图](https://cloud.baidu.com/doc/qianfan-multimodal/s/ymn5s3qil)。"},"shot_type":{"enum":["customize","intelligence"],"type":"string","description":"分镜方式。
枚举值：`customize`（自定义分镜）、`intelligence`（智能分镜）。
注：当 `multi_shot` 参数为 `true` 时，当前参数必填。"},"image_list":{"type":"array","items":{"type":"object","required":["image_url"],"properties":{"type":{"enum":["first_frame","end_frame"],"type":"string","description":"定义图片是否为首尾帧：`first_frame` 为首帧，`end_frame` 为尾帧。"},"image_url":{"type":"string","description":"参考图片 URL 或 Base64 编码（公网可访问）"}}},"description":"参考图列表。包括主体、场景、风格等参考图片，也可作为首帧或尾帧生成视频。
● 暂时不支持仅尾帧，即有尾帧图时必须有首帧图。
● 使用首帧或首尾帧生成视频时，不能使用视频编辑功能。
● 图片格式支持 `.jpg` / `.jpeg` / `.png`。文件大小 ≤ 10MB，尺寸 ≥ 300px，比例在 1:2.5 ~ 2.5:1 之间。
● 有参考视频时，图片和主体数量之和不得超过 4；无参考视频时不得超过 7。
● 使用 `kling-video-o1` 模型时，数组中图片数量超过 2 张时，不支持设置首尾帧。"},"multi_shot":{"type":"boolean","default":false,"description":"是否生成多镜头视频。默认值：`false`。
● 当前参数为 `true` 时，`prompt` 参数无效。
● 当前参数为 `false` 时，`shot_type` 参数及 `multi_prompt` 参数无效。"},"video_list":{"type":"array","items":{"type":"object","required":["video_url"],"properties":{"video_url":{"type":"string","description":"参考视频 URL"},"refer_type":{"enum":["feature","base"],"type":"string","description":"`feature` 为特征参考视频，`base` 为待编辑视频（默认）。"},"keep_original_sound":{"enum":["yes","no"],"type":"string","description":"是否保留视频原声（对特征参考视频也生效）。  `yes`：保留， `no`：不保留。"}}},"maxItems":1,"description":"参考视频，通过 URL 方式获取。
通过`refer_type`参数区分参考视频类型：`feature`：特征参考视频，`base`：待编辑视频
● 参考视频为待编辑视频（`base`）时，不能定义视频首尾帧。
● 有参考视频时，外层 `sound` 参数值只能为 `off`。
● 视频格式仅支持 MP4/MOV，大小不超过 200MB。
● 时长不少于 3 秒，宽高尺寸介于 720px(含) 和 2160px(含) 之间，帧率 24fps~60fps（输出为 24fps）。
● 至多仅支持上传 1 段视频。"},"aspect_ratio":{"enum":["16:9","9:16","1:1"],"type":"string","description":"画面比例。
指定生成视频的宽高比。  \n支持：16:9（横屏）、9:16（竖屏）、1:1（方形）。  \n未使用首帧参考或视频编辑功能时，当前参数必填\n"},"element_list":{"type":"array","items":{"type":"object","required":["element_id"],"properties":{"element_id":{"type":"integer","description":"参考主体 ID。"}}},"maxItems":3,"description":"参考主体列表。基于主体库中主体的 ID 配置。
主体分为视频定制主体（简称：视频角色主体）和图片定制主体（简称：多图主体），适用范围不同，具体如下：
● 无参考视频：
　仅有视频角色主体：数量 ≤ 3；
　仅有多图主体：参考图片 + 多图主体数量 ≤ 7；
　同时有视频角色主体和多图主体：视频角色主体数量 ≤ 3，参考图片 + 多图主体数量 ≤ 4；
● 有参考视频：
　仅有多图主体：参考图片 + 多图主体数量 ≤ 4；
　不支持使用视频角色主体；
● 特殊模型限制：
　`kling-v3-omni` 模型：使用首帧或尾帧生成视频时，最多支持 3 个主体；
　`kling-video-o1` 模型：使用首尾帧生成视频时，不支持主体。"},"multi_prompt":{"type":"array","items":{"type":"object","required":["index","prompt","duration"],"properties":{"index":{"type":"integer","description":"分镜序号"},"prompt":{"type":"string","maxLength":512,"description":"该分镜的提示词内容。最大长度不超过 512 个字符。"},"duration":{"type":"string","description":"该分镜的时长，单位为秒（s）。"}}},"maxItems":6,"minItems":1,"description":"各分镜信息，如提示词、时长等。
● 最多支持 6 个分镜，最小支持 1 个分镜。
● 每个分镜相关内容的最大长度不超过 512字符。
● 每个分镜的时长不大于当前任务的总时长，不小于 1秒。
● 所有分镜的时长之和等于当前任务的总时长。
注：当 `multi_shot` 参数为 `true` 且 `shot_type` 参数为 `customize` 时，当前参数不得为空。"},"watermark_info":{"type":"object","properties":{"enabled":{"type":"boolean","description":"是否生成含水印结果。`true`：生成；`false`：不生成。"}},"description":"是否同时生成含水印的结果。
通过 `enabled` 参数定义，具体格式为：`\"watermark_info\":{ \"enabled\": boolean }`。
`true` 为生成，`false` 为不生成。
注：暂不支持自定义水印。"}},"description":"模型参数配置","propertyOrder":["multi_shot","shot_type","prompt","multi_prompt","image_list","element_list","video_list","sound","mode","aspect_ratio","duration","watermark_info"]}},"propertyOrder":["model","type","model_parameters"]},"query":false,"urlDesc":"","bodyDesc":"","queryDesc":""},"requestExampleCode":[{"scene":"基础调用","sceneDesc":"","languageTabs":[{"code":"curl -X POST \"https://qianfan.baidubce.com/beta/video/generations/qianfan-video\" \\\n  -H \"Authorization: Bearer bce-v3/ALTAK-******ZftZDTn7/125eeb1c5e9ddc8cf3edf18ef6d03f1517ec9408\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n       \"model\": \"KO1\",\n       \"type\": \"omni-video\",\n       \"model_parameters\": {\n         \"prompt\": \"一只金毛猎犬在阳光下的草地上奔跑，电影质感，高分辨率，4k\",\n         \"mode\": \"std\",\n         \"aspect_ratio\": \"16:9\",\n         \"duration\": \"5\"\n       }\n}'","lang":"curl","codeHtml":"
```
curl -X POST \"https://qianfan.baidubce.com/beta/video/generations/qianfan-video\" \\\n  -H \"Authorization: Bearer bce-v3/ALTAK-******ZftZDTn7/125eeb1c5e9ddc8cf3edf18ef6d03f1517ec9408\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n       \"model\": \"KO1\",\n       \"type\": \"omni-video\",\n       \"model_parameters\": {\n         \"prompt\": \"一只金毛猎犬在阳光下的草地上奔跑，电影质感，高分辨率，4k\",\n         \"mode\": \"std\",\n         \"aspect_ratio\": \"16:9\",\n         \"duration\": \"5\"\n       }\n}'
```
"}]}],"responseHeader":false,"responseBody":{"type":"object","required":["code","message","request_id","data"],"properties":{"code":{"type":"integer","description":"错误码。"},"data":{"type":"object","required":["task_id","task_status","created_at","updated_at","task_info"],"properties":{"task_id":{"type":"string","description":"任务ID。"},"task_info":{"type":"object","description":"任务详细信息。"},"created_at":{"type":"integer","description":"任务创建时间，Unix 时间戳（毫秒）。"},"updated_at":{"type":"integer","description":"任务更新时间，Unix 时间戳（毫秒）。"},"task_status":{"type":"string","description":"任务状态。  \n* `submitted`：已提交\n* `processing`：处理中\n* `succeed`：成功\n* `failed`：失败"}},"description":"返回数据体，包含任务相关信息。","propertyOrder":["task_id","task_status","created_at","updated_at","task_info"]},"message":{"type":"string","description":"错误信息。"},"request_id":{"type":"string","description":"请求ID。"}},"propertyOrder":["code","message","request_id","data"]},"responseExampleCode":[{"scene":"","sceneDesc":"","languageTabs":[{"code":"{\n  \"code\": 0,\n  \"message\": \"\",\n  \"request_id\": \"as-xxx\",\n  \"data\": {\n    \"task_id\": \"xxx\",\n    \"task_status\": \"submitted\",\n    \"created_at\": 1766393761000,\n    \"updated_at\": 1766393761000,\n    \"task_info\": {}\n  }\n}","lang":"json","codeHtml":"
```
{\n  \"code\": 0,\n  \"message\": \"\",\n  \"request_id\": \"as-xxx\",\n  \"data\": {\n    \"task_id\": \"xxx\",\n    \"task_status\": \"submitted\",\n    \"created_at\": 1766393761000,\n    \"updated_at\": 1766393761000,\n    \"task_info\": {}\n  }\n}
```
"}]}],"otherContent":"## 错误码\n\n如果调用失败并返回报错信息，请参见错误码进行解决。\n\n公共错误码：[查看公共错误码](https://cloud.baidu.com/doc/qianfan-api/s/Om9b4yj3w)\n\n\n### 视频模型通用错误码\n\n| HTTP状态码 | 错误码 | 错误信息 | 错误描述 |\n| :--- | :--- | :--- | :--- |\n| 500 | internal_error | video_genration_interal_error | video generation service interal error |\n| 400 | invalid_request_error | invalid_lipsync_argument | |\n| 429 | rate_limit_exceeded | video_genration_concurrency_exceeded | Rate limit reached for Concurrency |\n| 403 | unsafe_request | video_genration_prompt_unsafe | the content of prompt field is unsafe |"}

POST

https://qianfan.baidubce.com/beta/video/generations/qianfan-video

本接口基于多模态输入创建视频生成或编辑任务，返回`task_id`用于后续查询结果。

## 权限说明

调用本文API，需使用API Key鉴权方式。使用API Key鉴权调用API流程，具体调用流程，请查看认证鉴权。

## 请求参数

Headers 参数
除公共头域外，无其它特殊头域

Body 参数

model

string

模型ID。
支持模型: `KO1`、`K3O`、`K3.0`。

注：具体模型支持情况请参考能力地图。

必选

type

string

任务类型。
固定值: `omni-video`

必选

model_parameters

object {12}

模型参数配置

必选

显示子属性
隐藏子属性

multi_shot

boolean

是否生成多镜头视频。默认值：`false`。
● 当前参数为 `true` 时，`prompt` 参数无效。
● 当前参数为 `false` 时，`shot_type` 参数及 `multi_prompt` 参数无效。

可选

shot_type

string

分镜方式。
枚举值：`customize`（自定义分镜）、`intelligence`（智能分镜）。
注：当 `multi_shot` 参数为 `true` 时，当前参数必填。

可选

prompt

string

文本提示词。包含正向描述与负向描述。
长度限制：最大 2500 字符。

Omni模型可通过`Prompt`与主体、图片、视频等内容实现多种能力

通过<<<>>>的格式来指定某个主体、图片、视频，如：<<<element_1>>>、<<<image_1>>>、<<<video_1>>>

可将提示词模板化以生成多镜头视频，模板格式为：`镜头n,m,words;镜头n,m,words;`（使用半角符号分隔），其中：
　n：分镜序号，最多支持 6 个分镜，最少支持 1 个分镜；
　m：分镜时长，每个分镜时长不小于 1 秒，所有分镜时长之和等于视频总时长；
　words：分镜提示词，最大长度 512 字符。

注：当 `multi_shot` 参数为 `false`，或 `multi_shot` 参数为 `true` 且 `shot_type` 参数为 `intelligence` 时，当前参数不得为空。

必选

multi_prompt

array

各分镜信息，如提示词、时长等。
● 最多支持 6 个分镜，最小支持 1 个分镜。
● 每个分镜相关内容的最大长度不超过 512字符。
● 每个分镜的时长不大于当前任务的总时长，不小于 1秒。
● 所有分镜的时长之和等于当前任务的总时长。
注：当 `multi_shot` 参数为 `true` 且 `shot_type` 参数为 `customize` 时，当前参数不得为空。

可选

显示子属性
隐藏子属性

items

object {3}

显示子属性
隐藏子属性

index

integer

分镜序号

必选

prompt

string

该分镜的提示词内容。最大长度不超过 512 个字符。

必选

duration

string

该分镜的时长，单位为秒（s）。

必选

image_list

array

参考图列表。包括主体、场景、风格等参考图片，也可作为首帧或尾帧生成视频。
● 暂时不支持仅尾帧，即有尾帧图时必须有首帧图。
● 使用首帧或首尾帧生成视频时，不能使用视频编辑功能。
● 图片格式支持 `.jpg` / `.jpeg` / `.png`。文件大小 ≤ 10MB，尺寸 ≥ 300px，比例在 1:2.5 ~ 2.5:1 之间。
● 有参考视频时，图片和主体数量之和不得超过 4；无参考视频时不得超过 7。
● 使用 `kling-video-o1` 模型时，数组中图片数量超过 2 张时，不支持设置首尾帧。

可选

显示子属性
隐藏子属性

items

object {2}

显示子属性
隐藏子属性

type

string

定义图片是否为首尾帧：`first_frame` 为首帧，`end_frame` 为尾帧。

可选

image_url

string

参考图片 URL 或 Base64 编码（公网可访问）

必选

element_list

array

参考主体列表。基于主体库中主体的 ID 配置。
主体分为视频定制主体（简称：视频角色主体）和图片定制主体（简称：多图主体），适用范围不同，具体如下：
● 无参考视频：
　仅有视频角色主体：数量 ≤ 3；
　仅有多图主体：参考图片 + 多图主体数量 ≤ 7；
　同时有视频角色主体和多图主体：视频角色主体数量 ≤ 3，参考图片 + 多图主体数量 ≤ 4；
● 有参考视频：
　仅有多图主体：参考图片 + 多图主体数量 ≤ 4；
　不支持使用视频角色主体；
● 特殊模型限制：
　`kling-v3-omni` 模型：使用首帧或尾帧生成视频时，最多支持 3 个主体；
　`kling-video-o1` 模型：使用首尾帧生成视频时，不支持主体。

可选

显示子属性
隐藏子属性

items

object {1}

显示子属性
隐藏子属性

element_id

integer

参考主体 ID。

必选

video_list

array

参考视频，通过 URL 方式获取。
通过`refer_type`参数区分参考视频类型：`feature`：特征参考视频，`base`：待编辑视频
● 参考视频为待编辑视频（`base`）时，不能定义视频首尾帧。
● 有参考视频时，外层 `sound` 参数值只能为 `off`。
● 视频格式仅支持 MP4/MOV，大小不超过 200MB。
● 时长不少于 3 秒，宽高尺寸介于 720px(含) 和 2160px(含) 之间，帧率 24fps~60fps（输出为 24fps）。
● 至多仅支持上传 1 段视频。

可选

显示子属性
隐藏子属性

items

object {3}

显示子属性
隐藏子属性

video_url

string

参考视频 URL

必选

refer_type

string

`feature` 为特征参考视频，`base` 为待编辑视频（默认）。

可选

keep_original_sound

string

是否保留视频原声（对特征参考视频也生效）。  `yes`：保留， `no`：不保留。

可选

sound

string

生成视频时是否同时生成声音。
枚举值：`on`，`off`，默认`off`。

可选

mode

string

视频生成模式。默认值：`pro`。

- std（标准模式）：适合日常使用，性价比高，生成720P视频。

- pro（专业模式）：适合对画质有较高要求的场景，生成视频质量更佳，生成1080P视频。

- 4k（4K模式）：高表现（同pro），生成视频质量更佳，输出视频分辨率为4K。

可选

aspect_ratio

string

画面比例。
指定生成视频的宽高比。

支持：16:9（横屏）、9:16（竖屏）、1:1（方形）。

未使用首帧参考或视频编辑功能时，当前参数必填

可选

duration

string

视频时长。
指定生成视频的时长，单位为秒（s）。默认5秒。

枚举值：3，4，5，6，7，8，9，10，11，12，13，14，15。

使用视频编辑功能时，输出结果与传入视频时长相同，此时当前参数无效，按输入视频时长向下取整计量计费。

注：具体模型支持情况请参考能力地图。

可选

watermark_info

object {1}

是否同时生成含水印的结果。
通过 `enabled` 参数定义，具体格式为：`"watermark_info":{ "enabled": boolean }`。
`true` 为生成，`false` 为不生成。
注：暂不支持自定义水印。

可选

显示子属性
隐藏子属性

enabled

boolean

是否生成含水印结果。`true`：生成；`false`：不生成。

可选

请求结构

  
复制

```
POST /beta/video/generations/qianfan-video HTTP/1.1
HOST: qianfan.baidubce.com
Authorization: Bearer 
Content-Type: application/json
{
       "model": "KO1",
       "type": "omni-video",
       "model_parameters": {
         "prompt": "一只金毛猎犬在阳光下的草地上奔跑，电影质感，高分辨率，4k",
         "mode": "std",
         "aspect_ratio": "16:9",
         "duration": "5"
       }
}
```

## 示例代码

基础调用

  
复制

```
curl -X POST "https://qianfan.baidubce.com/beta/video/generations/qianfan-video" \
  -H "Authorization: Bearer bce-v3/ALTAK-******ZftZDTn7/125eeb1c5e9ddc8cf3edf18ef6d03f1517ec9408" \
  -H "Content-Type: application/json" \
  -d '{
       "model": "KO1",
       "type": "omni-video",
       "model_parameters": {
         "prompt": "一只金毛猎犬在阳光下的草地上奔跑，电影质感，高分辨率，4k",
         "mode": "std",
         "aspect_ratio": "16:9",
         "duration": "5"
       }
}'
```

## 返回响应

Headers 参数
除公共头域外，无其它特殊头域

返回参数

code

integer

错误码。

必选

message

string

错误信息。

必选

request_id

string

请求ID。

必选

data

object {5}

返回数据体，包含任务相关信息。

必选

显示子属性
隐藏子属性

task_id

string

任务ID。

必选

task_status

string

任务状态。

- submitted：已提交

- processing：处理中

- succeed：成功

- failed：失败

必选

created_at

integer

任务创建时间，Unix 时间戳（毫秒）。

必选

updated_at

integer

任务更新时间，Unix 时间戳（毫秒）。

必选

task_info

object

任务详细信息。

必选

显示子属性
隐藏子属性

json

  
复制

```
{
  "code": 0,
  "message": "",
  "request_id": "as-xxx",
  "data": {
    "task_id": "xxx",
    "task_status": "submitted",
    "created_at": 1766393761000,
    "updated_at": 1766393761000,
    "task_info": {}
  }
}
```

## 错误码

如果调用失败并返回报错信息，请参见错误码进行解决。

公共错误码：查看公共错误码

### 视频模型通用错误码

| HTTP状态码 | 错误码 | 错误信息 | 错误描述 |
| --- | --- | --- | --- |
| 500 | internal_error | video_genration_interal_error | video generation service interal error |
| 400 | invalid_request_error | invalid_lipsync_argument |  |
| 429 | rate_limit_exceeded | video_genration_concurrency_exceeded | Rate limit reached for Concurrency |
| 403 | unsafe_request | video_genration_prompt_unsafe | the content of prompt field is unsafe |
