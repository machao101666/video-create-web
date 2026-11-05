
# ===== text-to-video =====

## [POST] /text-to-video/kling-4.0  —— 创建任务
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `prompt` (string, 必填) —— 文本提示词，可包含正向描述和负向描述
    · - 文本提示词内容长度与字符类型有关。如为纯英文，内容长度不超过26,000个字符；如为纯非英文，内容长度不能超过11,000个字符；如为英文&非英文混合输入，需保持英文字符数 ÷ 26,000 + 非英文字符数 ÷ 11,000 ≤ 1。
    · [说明块]
- `settings` (object, 选填) —— 输出配置相关参数，如清晰度、时长等
  - `resolution` (string, 选填) 枚举=['720p', '1080p'] 默认="1080p" —— 生成视频的清晰度
      · - 720p：输出清晰度为 720P 的视频
      · - 1080p：输出清晰度为 1080P 的视频
  - `aspect_ratio` (string, 选填) 枚举=['21:9', '16:9', '9:16', '1:1'] 默认="16:9" —— 生成视频的画面纵横比（宽:高）
  - `duration` (int, 选填) 枚举=['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'] 默认="10" —— 生成视频时长，单位 s
      · - 传入该参数时，以参数指定的时长为准。
      · - 未传入该参数时，模型会识别并遵循 Prompt 中的时长意图，例如“生成一段 15 秒的视频”。
      · - 如若 Prompt 中未识别到明确的时长意图，使用默认时长 10 秒。
- `options` (object, 选填) —— 通用配置，如回调地址、是否含水印等
  - `callback_url` (string, 选填) —— 本次任务结果回调通知地址
      · - 如果配置，服务端会在任务状态发生变更时主动通知
      · - 具体通知的消息 schema 见 [Callback 协议](/document-api/api/get-started/callbacks)
  - `external_task_id` (string, 选填) —— 自定义任务ID
      · - 传入不会覆盖系统生成的任务ID，但支持通过该ID进行任务查询
      · - 请注意，单用户下需要保证唯一性
  - `watermark_info` (object, 选填) —— 是否同时生成含水印的结果
      · 通过 enabled 参数定义： [json示例]
      · - 暂不支持自定义水印
    - `enabled` (boolean, 选填) 默认="false" —— true 为生成，false 为不生成

## [GET] /tasks  —— 查询任务（按任务ID）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `task_ids` (string, 选填) —— 需要查询的系统定义的任务ID
    · - 查询参数，请将值填写在 URL query string 中
    · - 查询任务时，task_ids 与 external_task_ids 两种 ID 至少且只能选择一种，不可同时使用
    · - 支持批量查询，用 "," 分隔
- `external_task_ids` (string, 选填) —— 需要查询的自定义任务ID
    · - 查询参数，请将值填写在 URL query string 中
    · - 查询任务时，task_ids 与 external_task_ids 两种 ID 至少且只能选择一种，不可同时使用
    · - 支持批量查询，用 "," 分隔

## [POST] /tasks  —— 查询任务（按游标查询）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `start_time` (string, 选填) 默认={"en": "end_time - 30 days", "zh": "end_time - 30 天"} —— 任务创建筛选的开始时间
    · - Unix 时间戳，单位 ms
    · - 默认值为 end_time - 30 天
    · - 开始时间需早于结束时间
- `end_time` (string, 选填) 默认={"en": "current time", "zh": "当前时间"} —— 任务创建筛选的结束时间
    · - 默认值为当前时间
    · - Unix 时间戳，单位 ms
    · - 结束时间需晚于开始时间
- `cursor` (string, 选填) —— 续页游标，即查询起点
    · - 参数值来自上次查询时返回的 next_cursor 参数
    · - 当前参数不为空时，优先基于当前参数值查询，此时开始时间和结束时间参数将失效
- `limit` (int, 选填) 默认="100" —— 查询任务数量
    · - 最大值 500；当数量不足 500 时有多少展示多少
- `filters` (array, 选填) —— 查询任务筛选条件，如任务状态、功能类型
    · 通过 key/value 的方式设置查询条件： [json示例]
  - `key` (string, 选填) 枚举=['status', 'product_type'] —— 筛选维度
      · - status：按任务状态筛选 - product_type：按功能类型筛选
  - `values` (array, 选填) —— 筛选维度对应条件
      · - status：submitted、processing、succeeded、failed，依次为已提交、生成中、生成成功、生成失败
      · - product_type：video、image、try_on，依次为视频、图像、虚拟试穿

# ===== image-to-video =====

## [POST] /image-to-video/kling-4.0  —— 创建任务
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `contents` (array, 必填) —— 参考素材合集，如提示词、图片等
    · - 参考格式如下，参数说明详见下文：
    · [json示例]
  - `type` (string, 必填) 枚举=['prompt', 'first_frame', 'middle_frame', 'last_frame'] —— 素材类型，支持：提示词、首帧图、中间帧图、尾帧图
      ◦ [prompt] 文本提示词，可包含正向描述和负向描述 格式:{ "type": "prompt", // 素材类型，固定参数值：prompt；必填 "text": "string" // 文本提示词内容；必填 }
          · - 文本提示词内容长度与字符类型有关。如为纯英文，内容长度不超过26,000个字符；如为纯非英文，内容长度不能超过11,000个字符；如为英文&非英文混合输入，需保持英文字符数 ÷ 26,000 + 非英文字符数 ÷ 11,000 ≤ 1。
          · - 通过JSON的格式定义，具体如下：
      ◦ [first_frame / middle_frame / last_frame] 图片参考素材，包括首帧图、中间帧图、尾帧图 格式:{ "type": "string", // 帧图素材标识，对应枚举值：first_frame、middle_frame、last_frame；必填 "url": "string", // 素材内容，支持通过url或base64的方式提供；必填 "id": "string" // 素材索引ID，用于在prompt中指定，同任务中当前参数不得重复；选填 }
          · - 通过JSON的格式定义，具体如下：
          · - 图片格式支持.jpg / .jpeg / .png。
          · - 图片文件大小不能超过30MB。
          · - 图片宽高尺寸不小于300px，图片宽高比要在2:5 ~ 5:2之间。
          · - 图片数量不得超过10。
- `settings` (object, 选填) —— 输出配置相关参数，如清晰度、时长等
  - `resolution` (string, 选填) 枚举=['720p', '1080p'] 默认="1080p" —— 生成视频的清晰度
      · - 720p：输出清晰度为 720P 的视频
      · - 1080p：输出清晰度为 1080P 的视频
  - `duration` (int, 选填) 枚举=['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'] 默认="10" —— 生成视频时长，单位 s
      · - 传入该参数时，以参数指定的时长为准。
      · - 未传入该参数时，模型会识别并遵循 Prompt 中的时长意图，例如“生成一段 15 秒的视频”。
      · - 如若 Prompt 中未识别到明确的时长意图，使用默认时长 10 秒。
- `options` (object, 选填) —— 通用配置，如回调地址、是否含水印等
  - `callback_url` (string, 选填) —— 本次任务结果回调通知地址
      · - 如果配置，服务端会在任务状态发生变更时主动通知
      · - 具体通知的消息 schema 见 [Callback 协议](/document-api/api/get-started/callbacks)
  - `external_task_id` (string, 选填) —— 自定义任务ID
      · - 传入不会覆盖系统生成的任务ID，但支持通过该ID进行任务查询
      · - 请注意，单用户下需要保证唯一性
  - `watermark_info` (object, 选填) —— 是否同时生成含水印的结果
      · 通过 enabled 参数定义： [json示例]
      · - 暂不支持自定义水印
    - `enabled` (boolean, 选填) 默认="false" —— true 为生成，false 为不生成

## [GET] /tasks  —— 查询任务（按任务ID）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `task_ids` (string, 选填) —— 需要查询的系统定义的任务ID
    · - 查询参数，请将值填写在 URL query string 中
    · - 查询任务时，task_ids 与 external_task_ids 两种 ID 至少且只能选择一种，不可同时使用
    · - 支持批量查询，用 "," 分隔
- `external_task_ids` (string, 选填) —— 需要查询的自定义任务ID
    · - 查询参数，请将值填写在 URL query string 中
    · - 查询任务时，task_ids 与 external_task_ids 两种 ID 至少且只能选择一种，不可同时使用
    · - 支持批量查询，用 "," 分隔

## [POST] /tasks  —— 查询任务（按游标查询）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `start_time` (string, 选填) 默认={"en": "end_time - 30 days", "zh": "end_time - 30 天"} —— 任务创建筛选的开始时间
    · - Unix 时间戳，单位 ms
    · - 默认值为 end_time - 30 天
    · - 开始时间需早于结束时间
- `end_time` (string, 选填) 默认={"en": "current time", "zh": "当前时间"} —— 任务创建筛选的结束时间
    · - 默认值为当前时间
    · - Unix 时间戳，单位 ms
    · - 结束时间需晚于开始时间
- `cursor` (string, 选填) —— 续页游标，即查询起点
    · - 参数值来自上次查询时返回的 next_cursor 参数
    · - 当前参数不为空时，优先基于当前参数值查询，此时开始时间和结束时间参数将失效
- `limit` (int, 选填) 默认="100" —— 查询任务数量
    · - 最大值 500；当数量不足 500 时有多少展示多少
- `filters` (array, 选填) —— 查询任务筛选条件，如任务状态、功能类型
    · 通过 key/value 的方式设置查询条件： [json示例]
  - `key` (string, 选填) 枚举=['status', 'product_type'] —— 筛选维度
      · - status：按任务状态筛选 - product_type：按功能类型筛选
  - `values` (array, 选填) —— 筛选维度对应条件
      · - status：submitted、processing、succeeded、failed，依次为已提交、生成中、生成成功、生成失败
      · - product_type：video、image、try_on，依次为视频、图像、虚拟试穿

# ===== elements =====

## [POST] /v1/general/advanced-custom-elements  —— 创建主体
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `element_name` (string, 必填) —— 主体名称
    · 不能超过20个字符
- `element_description` (string, 必填) —— 主体描述
    · 不能超过100个字符
- `reference_type` (string, 必填) 枚举=['video_refer', 'image_refer'] —— 主体参考方式
    · video_refer: 视频角色主体，此时将参考element_video_list定义主体外表
    · image_refer: 多图主体，此时将参考element_image_list定义主体外表
    · 通过视频定制的主体和通过图片定制的主体的可用范围不同，详见能力地图和参数说明。
- `element_image_list` (object, 选填) 默认="None" —— 主体参考图，可通过多张图片设定主体及其细节
    · 包括正面参考图和其他角度或特写参考图，其中：至少包括1张正面参考图，由frontal_image参数定义；需包括1～3张其他参考图，需与正面参考图有差异，由image_url参数定义
    · 用key:value承载，如下：
    · [json示例]
    · 支持传入图片Base64编码或图片URL（确保可访问）
    · 图片格式支持.jpg / .jpeg / .png。图片文件大小不能超过10MB，图片宽高尺寸不小于300px，图片宽高比要在1:2.5 ~ 2.5:1之间
    · reference_type参数值为 image_refer 时，当前参数必填
- `element_video_list` (object, 选填) 默认="None" —— 主体参考视频，可通过视频设定主体及其细节
    · 可上传有声视频，有声视频包含人声则触发音色定制（定制+入音色库+与主体绑定）
    · 暂时仅支持通过视频定制写实风格的人形形象
    · 参考视频时当前参数必填，参考图片时当前参数无效
    · 用key:value承载。视频格式仅支持MP4/MOV。仅支持时长介于3s～8s之间、宽高比例需为16:9或9:16的1080P视频。至多仅支持上传1段视频，视频大小不超过200MB。video_url参数值不得为空
    · [json示例]
    · 视频定制的主体仅支持用于 kling-video-o3 及之后的模型
- `element_voice_id` (string, 选填) 默认="None" —— 主体音色ID，可绑定音色库中已有音色
    · - 当前参数为空时，当前主体不绑定音色
    · - 为多图主体绑定音色时，仅支持人物形象主体或类人形象主体
    · - 可通过音色相关API获取ID，详见[点此查看](/document-api/api/video/3-0-omni/voice-customization)
- `tag_list` (array, 选填) 默认="None" —— 为主体配置标签，一个主体可以配置多个标签
    · 用key:value承载。tag的ID与名称：o_101 热梗, o_102 人物, o_103 动物, o_104 道具, o_105 服饰, o_106 场景, o_107 特效, o_108 其他
    · [json示例]
    · tag和tag_id的对应关系如下：  | tag_id | tag_name |  | ------- | -------- |  | o_101   | 热梗     |  | o_102   | 人物     |  | o_103   | 动物     |  | o_104   | 道具     |  | o_105   | 服饰     |  | o_106   | 场景     |  | o_107   | 特效     |  | o_108   | 其他     |
- `callback_url` (string, 选填) —— 本次任务结果回调通知地址，如果配置，服务端会在任务状态发生变更时主动通知
    · - 具体通知的消息schema见 [Callback协议](/document-api/api/get-started/callbacks)
- `external_task_id` (string, 选填) —— 自定义任务ID。用户自定义任务ID，传入不会覆盖系统生成的任务ID，但支持通过该ID进行任务查询。请注意，单用户下需要保证唯一性

## [GET] /v1/general/advanced-custom-elements/{id}  —— 查询自定义主体（单个）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### pathParams
- `task_id` (string, 选填) —— 创建主体任务时返回的任务 ID。task_id 与 external_task_id 必须且只能选择一个，并将所选值填写到路径参数 {id} 中
- `external_task_id` (string, 选填) —— 主体创建任务的用户自定义任务 ID
    · - external_task_id 与 task_id 必须且只能选择一个，并将所选值填写到路径参数 {id} 中 - external_task_id 在单用户下必须保证唯一性

## [GET] /v1/general/advanced-custom-elements  —— 查询自定义主体（列表）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `pageNum` (int, 选填) 默认="1" —— 页码
    · 取值范围：[1,1000]
- `pageSize` (int, 选填) 默认="30" —— 每页数据量
    · 取值范围：[1,500]

## [GET] /v1/general/advanced-presets-elements  —— 查询官方主体（列表）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `pageNum` (int, 选填) 默认="1" —— 页码
    · 取值范围：[1,1000]
- `pageSize` (int, 选填) 默认="30" —— 每页数据量
    · 取值范围：[1,500]

## [POST] /v1/general/delete-advanced-elements  —— 删除自定义主体
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `element_id` (string, 必填) —— 要删除的主体ID，仅支持删除自定义主体

# ===== video-omni =====

## [POST] /omni-video/kling-4.0  —— 创建任务
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `contents` (array, 必填) —— 参考素材合集，如提示词、图片、视频、主体、音色等
    · - 参考格式如下，参数说明详见下文：
    · [json示例]
  - `type` (string, 必填) 枚举=['prompt', 'first_frame', 'middle_frame', 'last_frame', 'refer_image', 'feature_video', 'base_video', 'element', 'voice'] —— 素材类型，支持：提示词、图片、视频、主体、音色
      ◦ [prompt] 提示词素材，contents 中必须包含一项 prompt 格式:{ "type": "prompt", // 素材类型，固定参数值：prompt；必填 "text": "string" // 文本提示词内容；必填 }
          · - 文本提示词内容长度与字符类型有关。如为纯英文，内容长度不超过26,000个字符；如为纯非英文，内容长度不能超过11,000个字符；如为英文&非英文混合输入，需保持英文字符数 ÷ 26,000 + 非英文字符数 ÷ 11,000 ≤ 1。
          · - 通过JSON的格式定义，具体如下：
      ◦ [first_frame / middle_frame / last_frame / refer_image] 参考图片类素材相关参数 格式:{ "type": "string", // 图片素材标识，依次对应枚举值：first_frame、middle_frame、last_frame、refer_image；必填 "url": "string", // 素材内容，支持通过url或base64的方式提供；必填 "id": "string" // 素材索引ID，用于在prompt中指定，同任务中当前参数不得重复 }
          · - 图片可作为场景、风格等参考图，也可作为关键帧生成视频。
          · - 通过JSON的格式定义，具体如下：
          · - 图片格式支持.jpg / .jpeg / .png。
          · - 图片文件大小不能超过30MB。
          · - 图片宽高尺寸不小于300px，图片宽高比要在2:5 ~ 5:2之间。
          · - 如果有多张middle_frame、多张refer_image，id 参数必填。
          · - 图片数量不得超过10。
          · - 图片数量 + 视频数量 + 主体数量 + 音色数量之和不得超过15。
      ◦ [feature_video / base_video] 参考视频类素材相关参数 格式:{ "type": "string", // 视频素材标识，依次对应枚举值：feature_video、base_video；必填 "url": "string", // 素材内容，支持通过url的方式提供；必填 "id": "string" // 素材索引ID，用于在prompt中指定，同任务中当前参数不得重复；选填 }
          · - 视频可作为特征参考视频 feature_video，也可作为待编辑视频 base_video。
          · - 通过JSON的格式定义，具体如下：
          · - 视频格式支持.mp4 / .mov。
          · - 视频文件大小不能超过300MB。
          · - 单个视频时长与视频总时长均需介于3秒（含）和30秒（含）之间，视频总时长包含特征参考视频、待编辑视频和视频角色主体的时长。
          · - 视频宽高尺寸需介于700px（含）和4553px（含）之间，像素总面积不超过8294400，视频的宽高比需在2:5~5:2之间。
          · - 支持 24～60 fps 的输入视频；生成视频帧率为 24 fps。
          · - 参考视频数量与是否有视频角色主体有关：   - 当无视频角色主体时，最多支持5个参考视频输入。   - 当有视频角色主体时，视频角色主体数量和参考视频数量总计不超过5个。   - 其中最多添加1段待编辑视频base_video。
          · - 图片数量 + 视频数量 + 主体数量 + 音色数量之和不得超过15。
      ◦ [element] 参考主体类素材相关参数 格式:{ "type": "element", // 素材类型，固定参数值：element；必填 "element_id": "string", // 主体ID，由系统生成，通过查询主体相关API返回；必填 "id": "string" // 素材索引ID，用于在prompt中指定，同任务中当前参数不得重复；必填 }
          · - 通过JSON的格式定义，具体如下：
          · - 主体分为通过视频定制的主体（简称：视频角色主体）和通过图片定制的主体（简称：多图主体），适用范围不同，请注意区分。
          · - 主体数量上限：   - 最多支持7个主体，其中视频角色主体不得超过3个。   - 如果有视频角色主体，视频角色主体和参考视频总数量不得超过5个。
          · - 图片数量 + 视频数量 + 主体数量 + 音色数量之和不得超过15。
          · - 更多官方主体信息详见：[可灵「主体库 3.0」使用指南](https://docs.qingque.cn/d/home/eZQCXlb985uYAZ-c8NgyTv11X?identityId=2Cn18n4EIHT#section=h.ihbooeem1vo)。
      ◦ [voice] 音色参考素材 格式:{ "type": "voice", // 素材类型，固定参数值：voice；必填 "voice_id": "string", // 音色ID，由系统生成，通过音色定制相关API返回；必填 "id": "string" // 素材索引ID，用于在prompt中指定，同任务中当前参数不得重复；必填 }
          · - 通过JSON的格式定义，具体如下：
          · - 至多引用3个音色。
          · - voice_id参数值通过音色定制接口返回，也可使用系统预置音色，详见 [音色定制](/document-api/api/video/3-0-omni/voice-customization)。
- `settings` (object, 选填) —— 输出配置相关参数，如清晰度、时长等
  - `resolution` (string, 选填) 枚举=['720p', '1080p'] 默认="1080p" —— 生成视频的清晰度
      · - 720p：输出清晰度为 720P 的视频
      · - 1080p：输出清晰度为 1080P 的视频
  - `aspect_ratio` (string, 选填) 枚举=['21:9', '16:9', '9:16', '1:1', 'adaptive'] 默认="adaptive" —— 生成视频的画面纵横比（宽:高）
      · - 传入明确的比例值时，以参数指定的比例为准。
      · - 未传入该参数，或用户传入 adaptive 时，模型会识别并遵循 Prompt 中的画面比例意图，例如“生成一段 9:16 的竖屏视频”。
      · - 如若 Prompt 中未识别到明确的比例意图，则依次根据待编辑视频 base_video、关键帧图片、其他输入视频的比例确定输出比例；均不适用时，使用默认比例 16:9。存在多张关键帧时，优先采用首帧比例；未提供首帧时，采用第一张关键帧图片的比例。
  - `duration` (int, 选填) 枚举=['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'] 默认="10" —— 生成视频时长，单位 s
      · - 传入该参数时，以参数指定的时长为准。
      · - 未传入该参数时，模型会识别并遵循 Prompt 中的时长意图，例如“生成一段 15 秒的视频”。
      · - 如若 Prompt 中未识别到明确的时长意图，则优先采用待编辑视频 base_video 的时长；未提供 base_video 时，使用默认时长 10 秒。
- `options` (object, 选填) —— 通用配置，如回调地址、是否含水印等
  - `callback_url` (string, 选填) —— 本次任务结果回调通知地址
      · - 如果配置，服务端会在任务状态发生变更时主动通知
      · - 具体通知的消息 schema 见 [Callback 协议](/document-api/api/get-started/callbacks)
  - `external_task_id` (string, 选填) —— 自定义任务ID
      · - 传入不会覆盖系统生成的任务ID，但支持通过该ID进行任务查询
      · - 请注意，单用户下需要保证唯一性
  - `watermark_info` (object, 选填) —— 是否同时生成含水印的结果
      · 通过 enabled 参数定义： [json示例]
      · - 暂不支持自定义水印
    - `enabled` (boolean, 选填) 默认="false" —— true 为生成，false 为不生成

## [GET] /tasks  —— 查询任务（按任务ID）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `task_ids` (string, 选填) —— 需要查询的系统定义的任务ID
    · - 查询参数，请将值填写在 URL query string 中
    · - 查询任务时，task_ids 与 external_task_ids 两种 ID 至少且只能选择一种，不可同时使用
    · - 支持批量查询，用 "," 分隔
- `external_task_ids` (string, 选填) —— 需要查询的自定义任务ID
    · - 查询参数，请将值填写在 URL query string 中
    · - 查询任务时，task_ids 与 external_task_ids 两种 ID 至少且只能选择一种，不可同时使用
    · - 支持批量查询，用 "," 分隔

## [POST] /tasks  —— 查询任务（按游标查询）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `start_time` (string, 选填) 默认={"en": "end_time - 30 days", "zh": "end_time - 30 天"} —— 任务创建筛选的开始时间
    · - Unix 时间戳，单位 ms
    · - 默认值为 end_time - 30 天
    · - 开始时间需早于结束时间
- `end_time` (string, 选填) 默认={"en": "current time", "zh": "当前时间"} —— 任务创建筛选的结束时间
    · - 默认值为当前时间
    · - Unix 时间戳，单位 ms
    · - 结束时间需晚于开始时间
- `cursor` (string, 选填) —— 续页游标，即查询起点
    · - 参数值来自上次查询时返回的 next_cursor 参数
    · - 当前参数不为空时，优先基于当前参数值查询，此时开始时间和结束时间参数将失效
- `limit` (int, 选填) 默认="100" —— 查询任务数量
    · - 最大值 500；当数量不足 500 时有多少展示多少
- `filters` (array, 选填) —— 查询任务筛选条件，如任务状态、功能类型
    · 通过 key/value 的方式设置查询条件： [json示例]
  - `key` (string, 选填) 枚举=['status', 'product_type'] —— 筛选维度
      · - status：按任务状态筛选 - product_type：按功能类型筛选
  - `values` (array, 选填) —— 筛选维度对应条件
      · - status：submitted、processing、succeeded、failed，依次为已提交、生成中、生成成功、生成失败
      · - product_type：video、image、try_on，依次为视频、图像、虚拟试穿

# ===== voice-customization =====

## [POST] /v1/general/custom-voices  —— 创建自定义音色
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `voice_name` (string, 必填) —— 音色名称
    · - 文本内容最大长度 20 个字符
    · - 创建后不再使用的音色可通过 API 删除
- `voice_url` (string, 选填) —— 音色数据文件获取链接
    · - voice_url 与 video_id 必须且只能传入一个；同时传入或均不传入都会报错
    · - 支持 .mp3 / .wav / .mp4 / .mov 格式的音视频文件
    · - 音频中人声需干净无杂音，有且只能有一种人声，时长不短于 5 秒且不长于 30 秒
- `video_id` (string, 选填) —— 历史作品 ID，可通过引用历史作品提供音频素材
    · - video_id 与 voice_url 必须且只能传入一个；同时传入或均不传入都会报错
    · - 仅满足以下条件的视频可以用于定制音色：   - 使用 V2.6 版本模型生成且开启 sound 参数值为 on 的视频   - 通过数字人 API 生成的视频   - 通过对口型 API 生成的视频
    · - 音频中人声需干净无杂音，有且只能有一种人声，时长不短于 5 秒且不长于 30 秒
- `callback_url` (string, 选填) —— 本次任务结果回调通知地址，如果配置，服务端会在任务状态发生变更时主动通知。
    · - 具体通知的消息 schema 见 [Callback 协议](/document-api/api/get-started/callbacks)
- `external_task_id` (string, 选填) —— 自定义任务 ID
    · - 传入不会覆盖系统生成的任务 ID，但支持通过该 ID 进行任务查询
    · - 请注意，单用户下需要保证唯一性

## [GET] /v1/general/custom-voices/{id}  —— 查询自定义音色（单个）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### pathParams
- `task_id` (string, 选填) —— 创建自定义音色任务时返回的任务 ID。task_id 与 external_task_id 必须且只能选择一个，并将所选值填写到路径参数 {id} 中
- `external_task_id` (string, 选填) —— 音色定制任务的用户自定义任务 ID
    · - external_task_id 与 task_id 必须且只能选择一个，并将所选值填写到路径参数 {id} 中 - external_task_id 在单用户下必须保证唯一性

## [GET] /v1/general/custom-voices  —— 查询自定义音色（列表）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `pageNum` (int, 选填) 默认="1" —— 页码
    · 取值范围：[1, 1000]
- `pageSize` (int, 选填) 默认="30" —— 每页数据量
    · 取值范围：[1,1000]

## [GET] /v1/general/presets-voices  —— 查询官方音色（列表）
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### queryParams
- `pageNum` (int, 选填) 默认="1" —— 页码
    · 取值范围：[1, 1000]
- `pageSize` (int, 选填) 默认="30" —— 每页数据量
    · 取值范围：[1,1000]

## [POST] /v1/general/delete-voices  —— 删除自定义音色
### headers
- `Content-Type` (string, 必填) 默认="application/json" —— 数据交换格式
- `Authorization` (string, 必填) —— 鉴权信息，参考接口鉴权
### requestBody
- `voice_id` (string, 必填) —— 待删除的音色的 ID，仅支持删除自定义音色