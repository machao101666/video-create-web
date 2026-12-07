// 各 provider 的参数 schema —— 每个接口尽可能全面地暴露对应线上文档中的字段。
// 字段 type: text | textarea | number | select | bool | list | content | none
// bool: 下拉“不传 / true / false”；list: 多行(逗号或换行)转数组；content: 内容节点编辑器。

const RATIOS = ["", "16:9", "9:16", "4:3", "3:4", "1:1", "21:9"];
const RESOLUTIONS = ["", "480p", "720p", "1080p"];

// Vidu Q4 Preview：2026-10-30 读取官网图生/参考生视频页面渲染后的正文。
const VIDU_Q4_OUTPUT_FIELDS = [
  { name: "duration", label: "duration 时长(秒)", type: "number", min: 3, max: 16, step: 1, hint: "3~16 的整数，默认 5" },
  { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "540p", "720p", "1080p", "2K", "4K"], hint: "默认 720p；2K、4K 按官网使用大写 K" },
  { name: "audio", label: "audio 音画同步", type: "bool", hint: "默认 true；false 输出静音视频" },
  { name: "seed", label: "seed 随机种子", type: "number", step: 1, hint: "不传或 0 时使用随机数" },
  { name: "payload", label: "payload 透传参数", type: "textarea", hint: "字符串，最多 1048576 个字符" },
  { name: "watermark", label: "watermark 水印", type: "bool", hint: "true 添加，false 不添加；留空不传" },
  { name: "wm_position", label: "wm_position 水印位置", type: "number", min: 1, max: 4, step: 1, hint: "1 左上 / 2 右上 / 3 右下 / 4 左下；默认 3" },
  { name: "wm_url", label: "wm_url 水印图片 URL", type: "text", hint: "不传则使用默认水印" },
  { name: "meta_data", label: "meta_data 元数据标识", type: "textarea", hint: 'JSON 格式的字符串，例如 {"Label":"demo"}；按字符串透传' },
  { name: "callback_url", label: "callback_url 状态回调地址", type: "text", hint: "POST 回调；内容结构同查询任务返回体" },
];

// 可灵 4.0 公共枚举 / 字段（取自官网 4.0 文档 document-api/api/video/4-0/*）
const K40_DURATIONS = ["", ...Array.from({ length: 28 }, (_, i) => String(i + 3))];  // 3~30，默认 10
const K40_RES = ["", "720p", "1080p"];  // 默认 1080p
const K40_OPTION_FIELDS = [
  { name: "callback_url", label: "options.callback_url 回调地址", type: "text", hint: "任务状态变更时主动通知" },
  { name: "external_task_id", label: "options.external_task_id 自定义任务ID", type: "text", hint: "不覆盖系统任务ID；单用户下需唯一，可用于查询" },
  { name: "watermark", label: "options.watermark_info.enabled 同时生成含水印结果", type: "bool", hint: "默认 false；暂不支持自定义水印" },
];

// 千帆 Fire 新链路 V2（/v2/mm/fire/*）：视频 4 + 素材组 5 + 素材 5 + 真人 2 = 16 接口
const QIANFANV3 = {
  label: "千帆 Fire 新链路(V2)",
  auth: [
    { name: "api_key", label: "API Key", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx", type: "text" },
    { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
  ],
  actions: {
    create_task: {
      method: "POST", title: "创建视频生成任务",
      path: "/v2/mm/fire/generations/tasks",
      fields: [
        { name: "model", label: "model", type: "select", required: true, default: "S2.0-Fast",
          options: ["S2.0", "S2.0-Fast", "S2.0-Mini", "S2.5"] },
        { name: "content", label: "content 内容数组", type: "content", required: true,
          hint: "文本/图片/视频/音频可组合；图片 role: first_frame/last_frame/reference_image；可用 asset://<素材ID>" },
        { name: "ratio", label: "ratio 画面比例", type: "select", options: ["", "16:9", "4:3", "1:1", "3:4", "9:16", "21:9", "adaptive"], hint: "默认 adaptive" },
        { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480p", "720p", "1080p", "4k"], hint: "默认 720p" },
        { name: "duration", label: "duration 时长(秒)", type: "number", hint: "S2.0[4,15] S2.5[4,30]，-1=智能" },
        { name: "generate_audio", label: "generate_audio 生成音频", type: "bool", hint: "默认 true" },
        { name: "return_last_frame", label: "return_last_frame 返回尾帧", type: "bool", hint: "默认 false" },
        { name: "watermark", label: "watermark 水印", type: "bool", hint: "默认 false" },
        { name: "output_format", label: "output_format 输出格式", type: "select", options: ["", "mp4", "mov"], hint: "mov 仅 S2.5" },
        { name: "omni_reference_task_type", label: "omni_reference_task_type", type: "select", options: ["", "auto", "reference", "edit", "extend"], hint: "仅 S2.5" },
        { name: "execution_expires_after", label: "execution_expires_after 超时(秒)", type: "number", hint: "[3600,259200] 默认172800" },
        { name: "priority", label: "priority 优先级", type: "number", hint: "默认0，越大越优先" },
        { name: "callback_url", label: "callback_url 回调地址", type: "text" },
        { name: "tools", label: "tools 工具配置", type: "json", hint: '如 [{"type":"web_search"}]' },
      ],
    },
    query_task: {
      method: "GET", title: "查询视频生成任务",
      path: "/v2/mm/fire/generations/tasks/{id}",
      fields: [{ name: "task_id", label: "taskID", type: "text", required: true }],
    },
    list_tasks: {
      method: "GET", title: "查询视频生成任务列表",
      path: "/v2/mm/fire/generations/tasks",
      fields: [
        { name: "page_num", label: "page_num", type: "number", default: 1 },
        { name: "page_size", label: "page_size", type: "number", default: 20 },
        { name: "status", label: "filter.status", type: "select", options: ["", "queued", "running", "succeeded", "failed", "cancelled"] },
        { name: "model", label: "filter.model", type: "text" },
        { name: "task_ids", label: "filter.task_ids", type: "list", hint: "多个任务ID，逗号或换行分隔" },
      ],
    },
    delete_task: {
      method: "DELETE", title: "取消/删除视频生成任务",
      path: "/v2/mm/fire/generations/tasks/{id}",
      fields: [{ name: "task_id", label: "taskID", type: "text", required: true }],
    },
    create_asset_group: {
      method: "POST", title: "创建素材资产组合",
      path: "/v2/mm/fire/assets?Action=CreateAssetGroup",
      fields: [
        { name: "name", label: "Name 名称", type: "text" },
        { name: "description", label: "Description 描述", type: "text" },
        { name: "group_type", label: "GroupType 类型", type: "text", default: "AIGC", hint: "虚拟组填 AIGC" },
        { name: "project_name", label: "ProjectName", type: "text", hint: "默认 default" },
      ],
    },
    get_asset_group: {
      method: "POST", title: "查询素材资产组合信息",
      path: "/v2/mm/fire/assets?Action=GetAssetGroup",
      fields: [
        { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    list_asset_groups: {
      method: "POST", title: "查询素材资产组合列表",
      path: "/v2/mm/fire/assets?Action=ListAssetGroups",
      fields: [
        { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "逗号或换行分隔" },
        { name: "group_type", label: "Filter.GroupType", type: "select", options: ["", "AIGC", "LivenessFace"] },
        { name: "name", label: "Filter.Name 模糊", type: "text" },
        { name: "page_number", label: "PageNumber", type: "number", default: 1 },
        { name: "page_size", label: "PageSize", type: "number", default: 20 },
        { name: "sort_by", label: "SortBy", type: "select", options: ["", "CreateTime", "UpdateTime"] },
        { name: "sort_order", label: "SortOrder", type: "select", options: ["", "Desc", "Asc"] },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    update_asset_group: {
      method: "POST", title: "更新素材资产组合信息",
      path: "/v2/mm/fire/assets?Action=UpdateAssetGroup",
      fields: [
        { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
        { name: "name", label: "Name 新名称", type: "text" },
        { name: "description", label: "Description 新描述", type: "text" },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    delete_asset_group: {
      method: "POST", title: "删除素材资产组合",
      path: "/v2/mm/fire/assets?Action=DeleteAssetGroup",
      fields: [
        { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    create_asset: {
      method: "POST", title: "创建素材资产",
      path: "/v2/mm/fire/assets?Action=CreateAsset",
      fields: [
        { name: "group_id", label: "GroupId 素材组ID", type: "text", required: true },
        { name: "url", label: "URL 素材公网地址", type: "text", required: true, hint: "须服务端可直连，拉取失败会报错" },
        { name: "asset_type", label: "AssetType 类型", type: "select", options: ["Image", "Video", "Audio"], default: "Image" },
        { name: "name", label: "Name 名称", type: "text" },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    get_asset: {
      method: "POST", title: "查询素材资产信息",
      path: "/v2/mm/fire/assets?Action=GetAsset",
      fields: [
        { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    list_assets: {
      method: "POST", title: "查询素材资产列表",
      path: "/v2/mm/fire/assets?Action=ListAssets",
      fields: [
        { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "逗号或换行分隔" },
        { name: "statuses", label: "Filter.Statuses", type: "list", hint: "如 Active，逗号分隔" },
        { name: "name", label: "Filter.Name 模糊", type: "text" },
        { name: "page_number", label: "PageNumber", type: "number", default: 1 },
        { name: "page_size", label: "PageSize", type: "number", default: 20 },
        { name: "sort_by", label: "SortBy", type: "select", options: ["", "CreateTime", "UpdateTime"] },
        { name: "sort_order", label: "SortOrder", type: "select", options: ["", "Desc", "Asc"] },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    update_asset: {
      method: "POST", title: "更新素材资产信息",
      path: "/v2/mm/fire/assets?Action=UpdateAsset",
      fields: [
        { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
        { name: "name", label: "Name 新名称", type: "text" },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    delete_asset: {
      method: "POST", title: "删除素材资产",
      path: "/v2/mm/fire/assets?Action=DeleteAsset",
      fields: [
        { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    create_visual_validate_session: {
      method: "POST", title: "建立真人认证会话",
      path: "/v2/mm/fire/assets?Action=CreateVisualValidateSession",
      fields: [
        { name: "name", label: "Name 组名", type: "text", default: "真人认证组",
          hint: "返回 Result{GroupId, H5Link}；手机打开 H5Link 刷脸" },
        { name: "description", label: "Description 描述", type: "text" },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    },
    get_visual_validate_result: {
      method: "POST", title: "查询真人认证结果",
      path: "/v2/mm/fire/assets?Action=GetVisualValidateResult",
      fields: [
        { name: "group_id", label: "GroupId", type: "text", required: true,
          hint: "用建会话返回的 GroupId。HTTP 恒200，Status=running/completed" },
        { name: "project_name", label: "ProjectName", type: "text" },
      ],
    }


  },
};

// ===== 千帆 V4：V1/V2 协议分别对应官网文档中的两组端点 =====
const QIANFAN_V4_OLD_SCHEMA = {
  label: "千帆 V4 系列（V1 协议）",
  auth: [
    { name: "api_key", label: "API Key", type: "text", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx" },
    { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
  ],
  actions: {
    create_task: {
      method: "POST", title: "创建视频生成任务", path: "/beta/video/generations/qianfan-video/m-series",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "qianfan-video-v4", options: ["qianfan-video-v4"] },
        { name: "content", label: "content 内容数组", type: "content", required: true,
          hint: "文生视频用 text；图生视频用 first_frame/last_frame；多模态参考用 reference_image/reference_video/reference_audio" },
        { name: "resolution", label: "resolution 分辨率", type: "select", required: true, options: ["", "768P", "2K"] },
        { name: "duration", label: "duration 时长(秒)", type: "number", required: true, hint: "4~15 的整数" },
        { name: "ratio", label: "ratio 宽高比", type: "select", options: ["", "adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], hint: "文生视频不可用 adaptive；图生视频恒按 adaptive 处理" },
        { name: "aigc_watermark", label: "aigc_watermark AIGC 标识水印", type: "bool" },
      ],
    },
    create_prompt_optimize: {
      method: "POST", title: "创建提示词优化任务", path: "/beta/video/generations/qianfan-video/m-series/h3_context_ir",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "qianfan-video-v4", options: ["qianfan-video-v4"] },
        { name: "content", label: "content 原始内容数组", type: "content", required: true, hint: "用于生成结构化增强提示词" },
        { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "768P", "2K"] },
        { name: "duration", label: "duration 时长(秒)", type: "number", required: true, hint: "4~15 的整数" },
        { name: "ratio", label: "ratio 宽高比", type: "select", options: ["", "adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"] },
        { name: "aigc_watermark", label: "aigc_watermark AIGC 标识水印", type: "bool" },
      ],
    },
    create_regeneration: {
      method: "POST", title: "创建视频再生成任务（768P → 2K）", path: "/beta/video/generations/qianfan-video/m-series/video_regeneration",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "qianfan-video-v4", options: ["qianfan-video-v4"] },
        { name: "source_task_id", label: "source_task_id 768P 源任务ID", type: "text", required: true },
        { name: "content", label: "content 源任务原始输入", type: "content", required: true, hint: "必须原样包含一个 role=base_video 的视频项" },
        { name: "resolution", label: "resolution 目标分辨率", type: "select", required: true, default: "2K", options: ["2K"] },
        { name: "aigc_watermark", label: "aigc_watermark AIGC 标识水印", type: "bool" },
      ],
    },
    query_task: {
      method: "GET", title: "查询视频生成任务", path: "/beta/video/generations/qianfan-video/m-series?task_id={task_id}",
      fields: [{ name: "task_id", label: "task_id 任务ID", type: "text", required: true }],
    },
    list_tasks: {
      method: "GET", title: "查询视频生成任务列表", path: "/beta/video/generations/qianfan-video/m-series/list",
      fields: [
        { name: "page_num", label: "page_num 页码", type: "number", default: 1 },
        { name: "page_size", label: "page_size 每页数量", type: "number", default: 20 },
        { name: "status", label: "status 任务状态", type: "select", options: ["", "queued", "running", "succeeded", "failed", "cancelled"] },
        { name: "task_ids", label: "task_ids 任务ID列表", type: "list", hint: "逗号或换行分隔" },
        { name: "model", label: "model 模型", type: "select", options: ["", "qianfan-video-v4"] },
        { name: "task_type", label: "task_type 任务类型", type: "select", options: ["", "generation", "h3_context_ir", "regeneration"] },
      ],
    },
    delete_task: {
      method: "DELETE", title: "删除或取消视频生成任务", path: "/beta/video/generations/qianfan-video/m-series",
      fields: [{ name: "task_id", label: "task_id 任务ID", type: "text", required: true }],
    },
  },
};

const QIANFAN_V4_NEW_SCHEMA = {
  label: "千帆 V4 系列（V2 协议）",
  auth: [
    { name: "api_key", label: "API Key", type: "text", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx" },
    { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
  ],
  actions: {
    create_task: {
      method: "POST", title: "创建视频生成任务", path: "/v2/mm/m-series/tasks/create",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "qianfan-video-v4-max", options: ["qianfan-video-v4-max"] },
        { name: "content", label: "content 内容数组", type: "content", required: true, hint: "支持 text；图生视频使用 first_frame/last_frame" },
        { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480P", "768P"], hint: "默认 768P，不支持 2K" },
        { name: "duration", label: "duration 时长(秒)", type: "number", required: true, hint: "5~15 的整数" },
        { name: "ratio", label: "ratio 宽高比", type: "select", options: ["", "adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], hint: "文生视频不能为 adaptive；图生视频恒按 adaptive 处理" },
        { name: "aigc_watermark", label: "aigc_watermark AIGC 标识水印", type: "bool" },
      ],
    },
    query_task: {
      method: "GET", title: "查询视频生成任务", path: "/v2/mm/m-series/tasks/{taskID}",
      fields: [{ name: "task_id", label: "task_id 任务ID", type: "text", required: true }],
    },
    list_tasks: {
      method: "GET", title: "查询视频生成任务列表", path: "/v2/mm/m-series/tasks/list",
      fields: [
        { name: "page_num", label: "page_num 页码", type: "number", default: 1 },
        { name: "page_size", label: "page_size 每页数量", type: "number", default: 20 },
        { name: "status", label: "status 任务状态", type: "select", options: ["", "queued", "running", "succeeded", "failed", "cancelled"] },
        { name: "task_ids", label: "task_ids 任务ID列表", type: "list", hint: "逗号或换行分隔" },
        { name: "model", label: "model 模型", type: "select", options: ["", "qianfan-video-v4-max"] },
      ],
    },
    delete_task: {
      method: "DELETE", title: "取消或删除视频生成任务", path: "/v2/mm/m-series/tasks/{taskID}",
      fields: [{ name: "task_id", label: "task_id 任务ID", type: "text", required: true }],
    },
  },
};

// ===== MiniMax H3 原厂 V2 =====
const MINIMAX_SCHEMA = {
  label: "MiniMax H3 视频生成 V2",
  auth: [
    { name: "api_key", label: "API Key", type: "text", hint: "Authorization: Bearer <API Key>" },
    { name: "base_url", label: "Base URL", type: "text", default: "https://api.minimax.io" },
  ],
  actions: {
    create_task: {
      method: "POST", title: "创建视频生成任务", path: "/v2/video_generation",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "MiniMax-H3", options: ["MiniMax-H3", "MiniMax-H3-Highspeed", "MiniMax-H3-Lite", "MiniMax-H3-Max"] },
        { name: "content", label: "content 内容数组", type: "content", required: true, hint: "必须包含一个 text；支持首尾帧和 reference_image/video/audio" },
        { name: "resolution", label: "resolution 分辨率", type: "select", required: true, options: ["", "480P", "768P", "2K"], hint: "H3:768P/2K；Highspeed:768P；Lite/Max:480P/768P" },
        { name: "duration", label: "duration 时长(秒)", type: "select", required: true, options: ["", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"], hint: "H3/Highspeed/Lite 为4~15；H3-Max为5~15" },
        { name: "ratio", label: "ratio 宽高比", type: "select", options: ["", "adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], hint: "文生视频需具体比例；Lite 参考生视频不支持 adaptive" },
        { name: "extra", label: "extra 额外配置", type: "json", hint: '{"prompt_expansion_mode":"balanced"}（仅 H3-Max）' },
        { name: "callback_url", label: "callback_url 状态回调", type: "text" },
      ],
    },
    query_task: {
      method: "GET", title: "查询任务", path: "/v2/query/video_generation/{task_id}",
      fields: [{ name: "task_id", label: "task_id 任务ID", type: "text", required: true }],
    },
    list_tasks: {
      method: "GET", title: "查询任务列表", path: "/v2/query/video_generation",
      fields: [
        { name: "page_num", label: "page_num 页码", type: "number", default: 1 },
        { name: "page_size", label: "page_size 每页数量", type: "number", default: 20 },
        { name: "status", label: "status 任务状态", type: "select", options: ["", "queued", "running", "succeeded", "failed", "cancelled"] },
        { name: "task_ids", label: "task_ids 任务ID列表", type: "list", hint: "逗号或换行分隔" },
        { name: "model", label: "model 模型", type: "select", options: ["", "MiniMax-H3", "MiniMax-H3-Highspeed", "MiniMax-H3-Lite", "MiniMax-H3-Max"] },
        { name: "task_type", label: "task_type 任务类型", type: "select", options: ["", "generation", "h3_context_ir", "regeneration"] },
      ],
    },
    delete_task: {
      method: "DELETE", title: "取消或删除任务", path: "/v2/video_generation/{task_id}",
      fields: [{ name: "task_id", label: "task_id 任务ID", type: "text", required: true }],
    },
    create_h3_context_ir: {
      method: "POST", title: "创建 H3-Context-IR 任务", path: "/v2/h3_context_ir",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "MiniMax-H3", options: ["MiniMax-H3"] },
        { name: "content", label: "content 原始内容数组", type: "content", required: true, hint: "使用 text 内容生成结构化提示词" },
        { name: "duration", label: "duration 时长(秒)", type: "select", required: true, options: ["", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"] },
        { name: "ratio", label: "ratio 宽高比", type: "select", required: true, options: ["", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"] },
        { name: "extra", label: "extra 额外配置", type: "json" },
        { name: "callback_url", label: "callback_url 状态回调", type: "text" },
      ],
    },
    create_regeneration: {
      method: "POST", title: "创建视频再生成任务（768P → 2K）", path: "/v2/video_regeneration",
      fields: [
        { name: "model", label: "model 模型", type: "select", required: true, default: "MiniMax-H3", options: ["MiniMax-H3"] },
        { name: "source_task_id", label: "source_task_id 源任务ID", type: "text", hint: "与 content.base_video 二选一" },
        { name: "content", label: "content 源视频内容数组", type: "content", hint: "另一种方式：包含 role=base_video 的源视频项" },
        { name: "resolution", label: "resolution 目标分辨率", type: "select", required: true, default: "2K", options: ["2K"] },
        { name: "callback_url", label: "callback_url 状态回调", type: "text" },
        { name: "aigc_watermark", label: "aigc_watermark AIGC 标识水印", type: "bool" },
      ],
    },
  },
};

// ===== 百度蒸汽机（原厂）/ 妙想 Miaoxiang =====
// 下面的字段来自百度蒸汽机内部 API 文档页（链接已脱敏），
// 页面使用 gips-auth-v1 AK/SK 签名；ADDR 由调用方按文档示例配置。
const MIAOXIANG_SCHEMA = {
  label: "百度蒸汽机（原厂）",
  auth: [
    { name: "ak", label: "AK", type: "text", hint: "gips-auth-v1 签名用 Access Key" },
    { name: "sk", label: "SK", type: "text", hint: "gips-auth-v1 签名用 Secret Key" },
    { name: "base_url", label: "Base URL / ADDR", type: "text",
      hint: "按文档示例填写实际 API 地址（例如 http://ip:port），页面不猜测内部地址" },
  ],
  actions: {
    create_video_task: {
      method: "POST", title: "妙影2 · 视频提交", path: "/api/v2/miaoying",
      docs: "", feature: "video",
      poll: { action: "query_video_task", parameter: "task_id" },
      fields: [
        { name: "model_name", label: "model_name 模型", type: "select", required: true,
          options: ["Shadow-t2v", "Shadow-i2v", "Shadow-r2v"],
          hint: "Shadow-t2v 文生视频 / Shadow-i2v 图生视频 / Shadow-r2v 参考生视频" },
        { name: "prompt", label: "prompt 视频生成提示词", type: "textarea", required: true },
        { name: "image_url", label: "image_url 首帧图 URL", type: "text",
          hint: "i2v 必填；jpg/png ≤10MB、宽高≥300px、长宽比≤2.5；仅支持内网 URL" },
        { name: "image_last_url", label: "image_last_url 尾帧图 URL", type: "text",
          hint: "i2v 可选；必须与首帧一起使用；仅支持内网 URL" },
        { name: "image_ref_url", label: "image_ref_url 参考图 URL 列表", type: "list", separator: "newline",
          hint: "r2v 必填，至少 1 张、最多 9 张；仅支持内网 URL，每行一个" },
        { name: "audio_ref_url", label: "audio_ref_url 参考音频 URL 列表", type: "list", separator: "newline",
          hint: "r2v 可选，WAV/MP3，最多 3 段；每段 2~15s，总时长≤15s，每行一个" },
        { name: "video_ratio", label: "video_ratio 视频比例", type: "select",
          options: ["", "16:9", "9:16", "1:1", "3:4", "4:3", "21:9"],
          hint: "t2v/r2v 可用；默认 16:9" },
        { name: "duration", label: "duration 时长(秒)", type: "number", min: 5, max: 15, step: 1,
          hint: "5~15 秒，默认 5" },
        { name: "need_watermark", label: "need_watermark 是否加水印", type: "bool",
          hint: "默认 true" },
        { name: "recv_addr", label: "recv_addr 回调地址", type: "text",
          hint: "内网 http/https/bns；回调结果与任务查询一致" },
        { name: "request_id", label: "request_id traceid", type: "number", step: 1 },
      ],
    },
    query_video_task: {
      method: "POST", title: "妙影2 · 任务查询", path: "/api/v2/miaoyingQuery",
      docs: "", feature: "video",
      fields: [
        { name: "task_id", label: "task_id 任务 ID", type: "text", required: true,
          hint: "妙影提交返回的 task_id" },
        { name: "request_id", label: "request_id traceid", type: "number", step: 1 },
      ],
    },
    create_text_to_image: {
      method: "POST", title: "妙图 · 文生图", path: "/api/v2/imagecreate",
      docs: "", feature: "image",
      fields: [
        { name: "prompt", label: "prompt 生图提示词", type: "textarea", required: true },
        { name: "image_ratio", label: "image_ratio 图片比例", type: "select",
          options: ["", "1:1", "16:9", "9:16", "4:3", "3:4"], hint: "默认 1:1；其他输入回退默认" },
        { name: "image_quality", label: "image_quality 分辨率档位", type: "select",
          options: ["", "middle", "high"], hint: "middle 标清 / high 高清；默认 middle" },
        { name: "need_watermark", label: "need_watermark 是否加水印", type: "bool", hint: "默认否" },
        { name: "not_need_url", label: "not_need_url 关闭图片 URL", type: "bool",
          hint: "true 时改返回 img_b64" },
        { name: "request_id", label: "request_id traceid", type: "number", step: 1 },
      ],
    },
    create_image_to_image: {
      method: "POST", title: "妙图 · 图生图", path: "/api/v2/imageEdit",
      docs: "", feature: "image",
      fields: [
        { name: "prompt", label: "prompt 生图提示词", type: "textarea", required: true },
        { name: "image_arr", label: "image_arr 图片 Base64 列表", type: "list", separator: "newline",
          hint: "与 image_arr_url 至少提供一个；至少 1 张、最多 4 张；每行一段完整 Base64" },
        { name: "image_arr_url", label: "image_arr_url 图片 URL 列表", type: "list", separator: "newline",
          hint: "与 image_arr 至少提供一个；gips/内网 URL；至少 1 张、最多 4 张，每行一个" },
        { name: "image_ratio", label: "image_ratio 图片比例", type: "select",
          options: ["", "1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"],
          hint: "默认保持原图比例" },
        { name: "need_watermark", label: "need_watermark 是否加水印", type: "bool", hint: "默认否" },
        { name: "not_need_url", label: "not_need_url 关闭图片 URL", type: "bool",
          hint: "true 时关闭返回 img_url" },
        { name: "request_id", label: "request_id traceid", type: "number", step: 1 },
      ],
    },
  },
};

// ===== 千帆 K4.0 V2（Qianfan-Video-K-V3）=====
// K4.0 的请求字段按可灵 4.0 五篇原厂渲染文档对齐；千帆只把路径前缀与模型段改为
// /v2/mm/k/.../k-4-0。contents、filters 和主体/音色嵌套对象保留完整 JSON，避免
// 用旧链路的内容节点结构误改字段。
const QIANFAN_K40_SCHEMA = {
  label: "千帆 K4.0 V2（新链路）",
  auth: [
    { name: "api_key", label: "API Key", hint: "Bearer 鉴权，复用千帆新链路 Key", type: "text" },
    { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
  ],
  actions: {
    create_text_to_video: {
      method: "POST", title: "K4.0 文生视频 · 创建任务",
      path: "/v2/mm/k/text-to-video/k-4-0",
      fields: [
        { name: "prompt", label: "prompt 文本提示词", type: "textarea", required: true,
          hint: "纯英文≤26000；纯非英文≤11000；混合输入按官网比例约束" },
        { name: "settings_resolution", label: "settings.resolution 分辨率", type: "select", options: ["", "720p", "1080p"], default: "" },
        { name: "settings_aspect_ratio", label: "settings.aspect_ratio 画面比例", type: "select", options: ["", "21:9", "16:9", "9:16", "1:1"], default: "" },
        { name: "settings_duration", label: "settings.duration 时长(秒)", type: "select", options: K40_DURATIONS, default: "", valueType: "int", hint: "3~30；未传时由 Prompt 或默认 10 秒决定" },
        ...K40_OPTION_FIELDS.map(f => ({ ...f, name: `options_${f.name}`, label: f.label.replace(/^options\./, "options.") })),
      ],
      poll: { action: "query_tasks", parameter: "task_ids" },
    },
    create_image_to_video: {
      method: "POST", title: "K4.0 图生视频 · 创建任务",
      path: "/v2/mm/k/image-to-video/k-4-0",
      fields: [
        { name: "contents", label: "contents 参考素材数组", type: "json", required: true,
          hint: '[{"type":"prompt","text":"..."},{"type":"first_frame","url":"https://...","id":"frame_1"}]；支持 prompt/first_frame/middle_frame/last_frame，图片≤10张、单张≤30MB' },
        { name: "settings_resolution", label: "settings.resolution 分辨率", type: "select", options: ["", "720p", "1080p"], default: "" },
        { name: "settings_duration", label: "settings.duration 时长(秒)", type: "select", options: K40_DURATIONS, default: "", valueType: "int", hint: "3~30；未传时由 Prompt 或默认 10 秒决定" },
        ...K40_OPTION_FIELDS.map(f => ({ ...f, name: `options_${f.name}`, label: f.label.replace(/^options\./, "options.") })),
      ],
      poll: { action: "query_tasks", parameter: "task_ids" },
    },
    create_omni_video: {
      method: "POST", title: "K4.0 全能参考生视频 · 创建任务",
      path: "/v2/mm/k/omni-video/k-4-0",
      fields: [
        { name: "contents", label: "contents 参考素材数组", type: "json", required: true,
          hint: '[{"type":"prompt","text":"..."},{"type":"feature_video","url":"https://...","id":"video_1"},{"type":"refer_image","url":"https://...","id":"image_1"},{"type":"element","element_id":"...","id":"element_1"},{"type":"voice","voice_id":"...","id":"voice_1"}]；素材总数≤15' },
        { name: "settings_audio", label: "settings.audio 声音处理", type: "select", options: ["", "native", "original"], default: "", hint: "默认 native；original 需引用 base_video/feature_video 且不能同时引用 voice" },
        { name: "settings_resolution", label: "settings.resolution 分辨率", type: "select", options: ["", "720p", "1080p"], default: "" },
        { name: "settings_aspect_ratio", label: "settings.aspect_ratio 画面比例", type: "select", options: ["", "21:9", "16:9", "9:16", "1:1", "adaptive"], default: "" },
        { name: "settings_duration", label: "settings.duration 时长(秒)", type: "select", options: K40_DURATIONS, default: "", valueType: "int", hint: "3~30；未传时由 Prompt/base_video/default 决定" },
        ...K40_OPTION_FIELDS.map(f => ({ ...f, name: `options_${f.name}`, label: f.label.replace(/^options\./, "options.") })),
      ],
      poll: { action: "query_tasks", parameter: "task_ids" },
    },
    query_tasks: {
      method: "GET", title: "K4.0 查询任务（按任务 ID）", path: "/v2/mm/k/tasks",
      fields: [
        { name: "task_ids", label: "task_ids 系统任务 ID", type: "list", required: false, encoding: "csv", hint: "与 external_task_ids 必须且只能填一个；多个 ID 用逗号或换行分隔" },
        { name: "external_task_ids", label: "external_task_ids 自定义任务 ID", type: "list", required: false, encoding: "csv", hint: "与 task_ids 必须且只能填一个；多个 ID 用逗号或换行分隔" },
      ],
      exclusive: [["task_ids", "external_task_ids"]],
    },
    list_tasks: {
      method: "POST", title: "K4.0 查询任务（按游标）", path: "/v2/mm/k/tasks",
      fields: [
        { name: "start_time", label: "start_time 创建筛选开始时间", type: "text", hint: "Unix 毫秒时间戳字符串" },
        { name: "end_time", label: "end_time 创建筛选结束时间", type: "text", hint: "Unix 毫秒时间戳字符串" },
        { name: "cursor", label: "cursor 续页游标", type: "text" },
        { name: "limit", label: "limit 查询数量", type: "number", step: 1, hint: "官方示例最大 500" },
        { name: "filters", label: "filters 筛选条件数组", type: "json", hint: '[{"key":"status","values":["succeeded"]},{"key":"product_type","values":["video"]}]；product_type 枚举 video/image/try_on' },
      ],
    },
    create_element: {
      method: "POST", title: "K4.0 主体管理 · 创建自定义主体", path: "/v2/mm/k/general/advanced-custom-elements",
      fields: [
        { name: "element_name", label: "element_name 主体名称", type: "text", required: true, hint: "≤20 字符" },
        { name: "element_description", label: "element_description 主体描述", type: "text", required: true, hint: "≤100 字符" },
        { name: "reference_type", label: "reference_type 参考方式", type: "select", required: true, options: ["video_refer", "image_refer"], hint: "video_refer 使用 element_video_list；image_refer 使用 element_image_list" },
        { name: "element_image_list", label: "element_image_list 主体参考图", type: "json", hint: '{"frontal_image":"url或Base64","refer_images":[{"image_url":"url或Base64"}]}；正面1张+其他1~3张' },
        { name: "element_video_list", label: "element_video_list 主体参考视频", type: "json", hint: '{"refer_videos":[{"video_url":"https://..."}]}；仅1段 MP4/MOV，3~8s，≤200MB' },
        { name: "element_voice_id", label: "element_voice_id 绑定音色 ID", type: "text" },
        { name: "tag_list", label: "tag_list 标签数组", type: "json", hint: '[{"tag_id":"o_102"}]；o_101~o_108 对应官方标签' },
        { name: "callback_url", label: "callback_url 回调地址", type: "text" },
        { name: "external_task_id", label: "external_task_id 自定义任务 ID", type: "text", hint: "单用户下需唯一" },
      ],
    },
    get_element: {
      method: "GET", title: "K4.0 主体管理 · 查询自定义主体（单个）", path: "/v2/mm/k/general/advanced-custom-elements/{id}",
      fields: [
        { name: "task_id", label: "task_id 创建主体任务 ID", type: "text", hint: "与 external_task_id 必须且只能填一个，值进入路径 {id}" },
        { name: "external_task_id", label: "external_task_id 自定义任务 ID", type: "text" },
      ],
      exclusive: [["task_id", "external_task_id"]],
    },
    list_elements: {
      method: "GET", title: "K4.0 主体管理 · 查询自定义主体（列表）", path: "/v2/mm/k/general/advanced-custom-elements",
      fields: [
        { name: "page_num", label: "pageNum 页码", type: "number", step: 1, default: 1, target: ["pageNum"] },
        { name: "page_size", label: "pageSize 每页数量", type: "number", step: 1, default: 30, target: ["pageSize"] },
      ],
    },
    list_preset_elements: {
      method: "GET", title: "K4.0 主体管理 · 查询官方主体（列表）", path: "/v2/mm/k/general/advanced-presets-elements",
      fields: [
        { name: "page_num", label: "pageNum 页码", type: "number", step: 1, default: 1, target: ["pageNum"] },
        { name: "page_size", label: "pageSize 每页数量", type: "number", step: 1, default: 30, target: ["pageSize"] },
      ],
    },
    delete_element: {
      method: "POST", title: "K4.0 主体管理 · 删除自定义主体", path: "/v2/mm/k/general/delete-advanced-elements",
      fields: [{ name: "element_id", label: "element_id 主体 ID", type: "text", required: true, hint: "仅支持删除自定义主体" }],
    },
    create_voice: {
      method: "POST", title: "K4.0 音色管理 · 创建自定义音色", path: "/v2/mm/k/general/custom-voices",
      fields: [
        { name: "voice_name", label: "voice_name 音色名称", type: "text", required: true, hint: "≤20 字符" },
        { name: "voice_url", label: "voice_url 音色文件 URL", type: "text", hint: "与 video_id 必须且只能填一个；mp3/wav/mp4/mov，5~30s" },
        { name: "video_id", label: "video_id 历史作品 ID", type: "text", hint: "与 voice_url 必须且只能填一个" },
        { name: "callback_url", label: "callback_url 回调地址", type: "text" },
        { name: "external_task_id", label: "external_task_id 自定义任务 ID", type: "text", hint: "单用户下需唯一" },
      ],
      exclusive: [["voice_url", "video_id"]],
    },
    get_voice: {
      method: "GET", title: "K4.0 音色管理 · 查询自定义音色（单个）", path: "/v2/mm/k/general/custom-voices/{id}",
      fields: [
        { name: "task_id", label: "task_id 创建音色任务 ID", type: "text", hint: "与 external_task_id 必须且只能填一个，值进入路径 {id}" },
        { name: "external_task_id", label: "external_task_id 自定义任务 ID", type: "text" },
      ],
      exclusive: [["task_id", "external_task_id"]],
    },
    list_voices: {
      method: "GET", title: "K4.0 音色管理 · 查询自定义音色（列表）", path: "/v2/mm/k/general/custom-voices",
      fields: [
        { name: "page_num", label: "pageNum 页码", type: "number", step: 1, default: 1, target: ["pageNum"] },
        { name: "page_size", label: "pageSize 每页数量", type: "number", step: 1, default: 30, target: ["pageSize"] },
      ],
    },
    list_preset_voices: {
      method: "GET", title: "K4.0 音色管理 · 查询官方音色（列表）", path: "/v2/mm/k/general/presets-voices",
      fields: [
        { name: "page_num", label: "pageNum 页码", type: "number", step: 1, default: 1, target: ["pageNum"] },
        { name: "page_size", label: "pageSize 每页数量", type: "number", step: 1, default: 30, target: ["pageSize"] },
      ],
    },
    delete_voice: {
      method: "POST", title: "K4.0 音色管理 · 删除自定义音色", path: "/v2/mm/k/general/delete-voices",
      fields: [{ name: "voice_id", label: "voice_id 音色 ID", type: "text", required: true, hint: "仅支持删除自定义音色" }],
    },
  },
};

const SCHEMA = {
  qianfan: {
    label: "千帆 Fire / Fire2 系列",
    auth: [
      { name: "api_key", label: "API Key", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx", type: "text" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
    ],
    actions: {
      create_fire_task: {
        method: "POST", title: "Fire · 创建视频生成任务",
        path: "/beta/video/generations/qianfan-video/fireseries",
        docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/amrysjm7y",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "S2.0",
            options: ["S2.0", "S2.0-Fast", "S2.0-Mini"] },
          { name: "content", label: "content 内容数组", type: "content", required: true,
            roles: { image_url: ["", "first_frame", "last_frame", "reference_image"], video_url: ["reference_video"], audio_url: ["reference_audio"] },
            placeholders: { text: "提示词，最多 2500 字符", image_url: "图片 HTTP URL 或 Base64", video_url: "视频 HTTP URL", audio_url: "音频 HTTP URL 或 Base64" },
            hint: "文本/图片/视频/音频，可组合；首尾帧需分别指定 first_frame / last_frame" },
          { name: "return_last_frame", label: "return_last_frame 返回尾帧", type: "bool" },
          { name: "generate_audio", label: "generate_audio 生成音频", type: "bool" },
          { name: "tools", label: "tools 工具配置", type: "json", hint: '对象，可选 type: "web_search"' },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480p", "720p", "1080p", "4k"], hint: "1080p、4k 仅部分模型支持" },
          { name: "ratio", label: "ratio 画面比例", type: "select", options: ["", "16:9", "4:3", "1:1", "3:4", "9:16", "21:9"] },
          { name: "duration", label: "duration 时长(秒)", type: "number", min: 4, max: 15, step: 1, hint: "4–15 秒" },
          { name: "watermark", label: "watermark 水印", type: "bool" },
        ],
      },
      create_fire2_task: {
        method: "POST", title: "Fire2 · 创建视频生成任务",
        path: "/beta/video/generations/qianfan-video/fireseries",
        docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/Umszsytbn",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "S2.5", options: ["S2.5"] },
          { name: "content", label: "content 内容数组", type: "content", required: true,
            roles: { image_url: ["", "first_frame", "last_frame", "reference_image"], video_url: ["reference_video"], audio_url: ["reference_audio"] },
            placeholders: { image_url: "图片公网 URL", video_url: "视频公网 URL；编辑场景需 4–30 秒", audio_url: "音频公网 URL" },
            hint: "文本/图片/视频/音频；视频编辑、延长使用 reference_video" },
          { name: "return_last_frame", label: "return_last_frame 返回尾帧", type: "bool" },
          { name: "execution_expires_after", label: "execution_expires_after 超时(秒)", type: "number", min: 3600, max: 259200, step: 1, hint: "3600–259200，默认 172800" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480p", "720p", "1080p"] },
          { name: "ratio", label: "ratio 画面比例", type: "text", datalist: ["adaptive", "16:9"], hint: "默认 adaptive；首帧/首尾帧、视频编辑/延长仅支持 adaptive；文生及参考生视频可指定比例" },
          { name: "duration", label: "duration 时长(秒)", type: "number", min: -1, max: 30, step: 1, hint: "4–30 或 -1（智能选择，默认）；视频编辑仅支持 -1" },
          { name: "watermark", label: "watermark 水印", type: "bool" },
          { name: "generate_audio", label: "generate_audio 生成音频", type: "bool", hint: "默认 true" },
          { name: "omni_reference_task_type", label: "omni_reference_task_type 任务类型", type: "select", options: ["", "auto", "reference", "edit", "extend"], hint: "auto 自动判定（默认）；reference 参考生视频；edit 编辑；extend 延长" },
          { name: "output_format", label: "output_format 输出格式", type: "select", options: ["", "mp4", "mov"] },
          { name: "tools", label: "tools 工具配置", type: "json", hint: "对象；官网列出 type、web_search 两个可选字符串字段" },
        ],
      },
      query_task: {
        method: "GET", title: "Fire / Fire2 · 查询视频生成任务（共用）",
        path: "/beta/video/generations/qianfan-video/fireseries?task_id=",
        docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/Imsztp5i9",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
      list_tasks: {
        method: "GET", title: "Fire · 查询视频任务列表",
        path: "/beta/video/generations/qianfan-video/fireseries/list",
        docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/4mrxfogv2",
        fields: [
          { name: "model", label: "model", type: "select", options: ["", "S2.0", "S2.0-Fast", "S2.0-Mini"] },
          { name: "page_num", label: "page_num", type: "number", default: 1 },
          { name: "page_size", label: "page_size", type: "number", default: 20 },
          { name: "filter_status", label: "filter.status", type: "select",
            options: ["", "queued", "running", "cancelled", "succeeded", "failed"] },
          { name: "filter_task_ids", label: "filter.task_ids", type: "list", hint: "多个任务ID，逗号或换行分隔" },
        ],
      },
      list_fire2_tasks: {
        method: "GET", title: "Fire2 · 查询视频任务列表",
        path: "/beta/video/generations/qianfan-video/fireseries/list",
        docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/rmszuyolo",
        fields: [
          { name: "page_num", label: "page_num 页码", type: "number", min: 1, max: 500, step: 1 },
          { name: "page_size", label: "page_size 每页数量", type: "number", min: 1, max: 500, step: 1 },
          { name: "filter_status", label: "filter.status 任务状态", type: "select", options: ["", "queued", "running", "cancelled", "succeeded", "failed"] },
          { name: "filter_task_ids", label: "filter.task_ids 任务ID", type: "list", hint: "以重复查询参数传递多个任务ID" },
          { name: "filter_model", label: "filter.model 推理接入点ID", type: "text" },
          { name: "model", label: "model 模型ID", type: "text", datalist: ["S2.5"], hint: "如 S2.5，与 filter.model 是两个独立参数" },
          { name: "filter_service_tier", label: "filter.service_tier 服务等级", type: "select", options: ["", "default", "flex"] },
        ],
      },
      delete_task: {
        method: "DELETE", title: "Fire / Fire2 · 取消/删除视频生成任务（共用）",
        path: "/beta/video/generations/qianfan-video/fireseries",
        docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/Tmszv9pdk",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },

      // ===== Fire / Fire2 共用素材管控接口（/beta/aigc/generations）=====
      create_asset_group: {
        method: "POST", title: "创建素材资产组合",
        path: "/beta/aigc/generations/qianfan-assets-group",
        fields: [
          { name: "name", label: "Name 名称", type: "text", required: true },
          { name: "description", label: "Description 描述", type: "text" },
          { name: "group_type", label: "GroupType 类型", type: "text", default: "AIGC" },
        ],
      },
      get_asset_group: {
        method: "GET", title: "查询素材资产组合信息",
        path: "/beta/aigc/generations/qianfan-assets-group?id=",
        fields: [{ name: "group_id", label: "Id 素材组合ID", type: "text", required: true }],
      },
      list_asset_groups: {
        method: "POST", title: "查询素材资产组合列表",
        path: "/beta/aigc/generations/qianfan-assets-group/list",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "逗号或换行分隔" },
          { name: "group_type", label: "Filter.GroupType", type: "text", default: "AIGC" },
          { name: "name", label: "Filter.Name 模糊搜索", type: "text" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20 },
        ],
      },
      update_asset_group: {
        method: "PUT", title: "更新素材资产组合信息",
        path: "/beta/aigc/generations/qianfan-assets-group",
        fields: [
          { name: "group_id", label: "Id 素材组合ID", type: "text", required: true },
          { name: "name", label: "Name 新名称", type: "text", required: true },
          { name: "description", label: "Description 新描述", type: "text" },
        ],
      },
      delete_asset_group: {
        method: "DELETE", title: "删除素材资产组合",
        path: "/beta/aigc/generations/qianfan-assets-group (body: Id)",
        fields: [{ name: "group_id", label: "Id 素材组合ID", type: "text", required: true }],
      },
      create_asset: {
        method: "POST", title: "创建素材资产",
        path: "/beta/aigc/generations/qianfan-assets",
        fields: [
          { name: "group_id", label: "GroupId 素材组合ID", type: "text", required: true },
          { name: "url", label: "URL 素材公网地址", type: "text", required: true },
          { name: "asset_type", label: "AssetType 类型", type: "select", options: ["Image", "Video", "Audio"], default: "Image" },
          { name: "name", label: "Name 名称", type: "text" },
        ],
      },
      get_asset: {
        method: "GET", title: "查询素材资产信息",
        path: "/beta/aigc/generations/qianfan-assets?id=",
        fields: [{ name: "asset_id", label: "Id 素材ID", type: "text", required: true }],
      },
      list_assets: {
        method: "POST", title: "查询素材资产列表",
        path: "/beta/aigc/generations/qianfan-assets/list",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "逗号或换行分隔" },
          { name: "group_type", label: "Filter.GroupType", type: "text", default: "AIGC" },
          { name: "name", label: "Filter.Name 模糊搜索", type: "text" },
          { name: "statuses", label: "Filter.Statuses", type: "list", hint: "如 Active，逗号分隔" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20 },
        ],
      },
      update_asset: {
        method: "PUT", title: "更新素材资产信息",
        path: "/beta/aigc/generations/qianfan-assets",
        fields: [
          { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
          { name: "name", label: "Name 新名称", type: "text", required: true },
        ],
      },
      delete_asset: {
        method: "DELETE", title: "删除素材资产",
        path: "/beta/aigc/generations/qianfan-assets (body: Id)",
        fields: [{ name: "asset_id", label: "Id 素材ID", type: "text", required: true }],
      },
      create_visual_validate_session: {
        method: "POST", title: "创建真人认证会话",
        path: "/beta/aigc/generations/qianfan-assets-group/real-person-verify",
        fields: [
          { name: "name", label: "Name 组名", type: "text", default: "真人认证组",
            hint: "返回数组，含 BytedToken / H5Link / Id(占位组)。打开 H5Link 完成活体认证" },
        ],
      },
      get_visual_validate_result: {
        method: "POST", title: "查询真人认证结果",
        path: "/beta/aigc/generations/qianfan-assets-group/real-person-verify/result",
        fields: [
          { name: "byted_token", label: "BytedToken", type: "text", required: true,
            hint: "用创建返回的 BytedToken。认证完成后返回 Result.GroupId（group-时间戳）" },
        ],
      },
    },
  },

  // ===== 千帆 Fire 新链路 V2（/v2/mm/fire/*，线上已通）=====
  qianfanv3: QIANFANV3,
  qianfan_k40: QIANFAN_K40_SCHEMA,

  qianfan_k: {
    label: "千帆 K 系列",
    auth: [
      { name: "api_key", label: "API Key", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx", type: "text" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
    ],
    actions: {
      create_text2video: {
        method: "POST", title: "创建视频生成任务-文生视频",
        path: "/beta/video/generations/qianfan-video (type=text2video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "K2.6", options: ["K2.5-Turbo", "K2.6", "K3.0"] },
          { name: "prompt", label: "prompt 正向提示词", type: "textarea", required: true, hint: "≤2500 字符" },
          { name: "negative_prompt", label: "negative_prompt 反向提示词", type: "textarea" },
          { name: "mode", label: "mode 模式", type: "select", options: ["", "std", "pro"] },
          { name: "aspect_ratio", label: "aspect_ratio 画面比例", type: "select", options: ["", "16:9", "9:16", "1:1"] },
          { name: "duration", label: "duration 时长(s)", type: "select", options: ["", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"] },
          { name: "sound", label: "sound 音效", type: "select", options: ["", "on", "off"] },
          { name: "multi_shot", label: "multi_shot 多镜头", type: "bool" },
          { name: "shot_type", label: "shot_type 分镜方式", type: "select", options: ["", "customize", "intelligence"] },
          { name: "multi_prompt", label: "multi_prompt 分镜数组", type: "json", hint: '[{"index":1,"prompt":"...","duration":"5"}]' },
        ],
      },
      create_img2video: {
        method: "POST", title: "创建视频生成任务-图生视频",
        path: "/beta/video/generations/qianfan-video (type=img2video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "K2.6", options: ["K2.5-Turbo", "K2.6", "K3.0"] },
          { name: "image", label: "image 首帧图", type: "text", required: true, hint: "URL 或 Base64" },
          { name: "image_tail", label: "image_tail 尾帧图", type: "text" },
          { name: "prompt", label: "prompt 正向提示词", type: "textarea" },
          { name: "negative_prompt", label: "negative_prompt 负向提示词", type: "textarea" },
          { name: "mode", label: "mode 模式", type: "select", options: ["", "std", "pro"] },
          { name: "aspect_ratio", label: "aspect_ratio 画面比例", type: "select", options: ["", "16:9", "9:16", "1:1"] },
          { name: "duration", label: "duration 时长(s)", type: "select", options: ["", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"] },
          { name: "sound", label: "sound 音效", type: "select", options: ["", "on", "off"] },
          { name: "multi_shot", label: "multi_shot 多镜头", type: "bool" },
          { name: "shot_type", label: "shot_type 分镜方式", type: "select", options: ["", "customize", "intelligence"] },
          { name: "element_list", label: "element_list 主体数组", type: "json", hint: '[{"element_id":123}]' },
          { name: "voice_list", label: "voice_list 音色数组", type: "json" },
        ],
      },
      create_omni: {
        method: "POST", title: "创建视频生成任务-OMNI",
        path: "/beta/video/generations/qianfan-video (type=omni-video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "K3.0", options: ["KO1", "K3O", "K3.0"] },
          { name: "prompt", label: "prompt 提示词", type: "textarea", hint: "≤2500 字符" },
          { name: "mode", label: "mode 模式", type: "select", options: ["", "std", "pro", "4k"] },
          { name: "aspect_ratio", label: "aspect_ratio 画面比例", type: "select", options: ["", "16:9", "9:16", "1:1"] },
          { name: "duration", label: "duration 时长(s)", type: "select", options: ["", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"] },
          { name: "sound", label: "sound 声音", type: "select", options: ["", "on", "off"] },
          { name: "multi_shot", label: "multi_shot 多镜头", type: "bool" },
          { name: "shot_type", label: "shot_type 分镜方式", type: "select", options: ["", "customize", "intelligence"] },
          { name: "multi_prompt", label: "multi_prompt 分镜数组", type: "json" },
          { name: "image_list", label: "image_list 参考图数组", type: "json", hint: '[{"type":"first_frame","image_url":"..."}]' },
          { name: "video_list", label: "video_list 参考视频数组", type: "json" },
          { name: "element_list", label: "element_list 主体数组", type: "json" },
          { name: "watermark_info", label: "watermark_info 水印", type: "json", hint: '{"enabled": false}' },
        ],
      },
      create_motion_control: {
        method: "POST", title: "创建视频生成任务-动作控制",
        path: "/beta/video/generations/qianfan-video (type=motion-control)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "K2.6", options: ["K2.6", "K3.0"] },
          { name: "image_url", label: "image_url 参考图", type: "text", required: true },
          { name: "video_url", label: "video_url 参考视频", type: "text", required: true },
          { name: "prompt", label: "prompt 提示词", type: "textarea", hint: "≤2500 字符" },
          { name: "mode", label: "mode 模式", type: "select", options: ["", "std", "pro"] },
          { name: "character_orientation", label: "character_orientation 朝向", type: "select", options: ["", "image", "video"] },
          { name: "keep_original_sound", label: "keep_original_sound 保留原声", type: "select", options: ["", "yes", "no"] },
          { name: "element_list", label: "element_list 主体数组", type: "json", hint: "仅支持 1 个主体" },
        ],
      },
      create_face_identify: {
        method: "POST", title: "创建视频生成任务-人脸识别",
        path: "/beta/video/generations/qianfan-video (type=lip-sync)",
        fields: [
          { name: "video_id", label: "video_id 视频ID", type: "text", hint: "与 video_url 二选一" },
          { name: "video_url", label: "video_url 视频URL", type: "text", hint: "与 video_id 二选一" },
        ],
      },
      create_lipsync: {
        method: "POST", title: "创建视频生成任务-对口型",
        path: "/beta/video/generations/qianfan-video (type=advanced-lipsync)",
        fields: [
          { name: "session_id", label: "session_id 会话ID", type: "text", required: true, hint: "人脸识别接口生成" },
          { name: "face_choose", label: "face_choose 人脸数组", type: "json", required: true, hint: "指定人脸/口型参考" },
        ],
      },
      create_element: {
        method: "POST", title: "创建主体",
        path: "/beta/video/generations/qianfan-video (model=Custom-Elements)",
        fields: [
          { name: "element_name", label: "element_name 主体名称", type: "text", required: true, hint: "≤20 字符" },
          { name: "element_frontal_image", label: "element_frontal_image 正面图", type: "text", required: true },
          { name: "element_refer_list", label: "element_refer_list 补充参考图", type: "json", hint: "1~3 张" },
          { name: "element_description", label: "element_description 描述", type: "text", hint: "≤20 字符" },
        ],
      },
      list_elements: {
        method: "GET", title: "查询主体列表",
        path: "/beta/video/generations/qianfan-video",
        fields: [
          { name: "model", label: "model", type: "select", default: "Custom-Elements", options: ["Custom-Elements", "Presets-Elements"] },
          { name: "page_num", label: "pageNum", type: "number", default: 1 },
          { name: "page_size", label: "pageSize", type: "number", default: 30 },
        ],
      },
      create_voice: {
        method: "POST", title: "创建自定义音色任务",
        path: "/beta/video/generations/qianfan-video (model=Custom-Voices)",
        fields: [
          { name: "voice_name", label: "voice_name 音色名称", type: "text", required: true, hint: "≤20 字符" },
          { name: "voice_url", label: "voice_url 音色文件", type: "text", hint: "mp3/wav/mp4/mov" },
          { name: "video_id", label: "video_id 历史作品ID", type: "text" },
        ],
      },
      query_voice_task: {
        method: "GET", title: "查询自定义音色生成任务状态",
        path: "/beta/video/generations/qianfan-video?task_id=&model=",
        fields: [
          { name: "task_id", label: "task_id", type: "text", required: true },
          { name: "model", label: "model", type: "text", default: "Custom-Voice", hint: "固定值 Custom-Voice" },
        ],
      },
      list_voice_tasks: {
        method: "GET", title: "查询自定义音色生成任务列表状态",
        path: "/beta/video/generations/qianfan-video/list",
        fields: [
          { name: "model", label: "model", type: "text", default: "Custom-Voice", hint: "固定值 Custom-Voice" },
          { name: "page_num", label: "pageNum", type: "number", default: 1 },
          { name: "page_size", label: "pageSize", type: "number", default: 30 },
        ],
      },
      query_preset_voice_task: {
        method: "GET", title: "查询预置音色生成任务状态",
        path: "/beta/video/generations/qianfan-video",
        fields: [
          { name: "model", label: "model", type: "text", default: "Presets-Voices", hint: "固定值 Presets-Voices" },
          { name: "page_num", label: "pageNum", type: "number", default: 1 },
          { name: "page_size", label: "pageSize", type: "number", default: 30 },
        ],
      },
      delete_voice_task: {
        method: "DELETE", title: "删除自定义音色任务",
        path: "/beta/video/generations/qianfan-video (body: voice_id)",
        fields: [{ name: "voice_id", label: "voice_id 音色ID", type: "text", required: true }],
      },
      create_k30_text2video: {
        method: "POST", title: "K3.0-Turbo-文生视频",
        path: "/beta/video/generations/qianfan-video (model=k3.0-turbo, type=text2video)",
        fields: [
          { name: "prompt", label: "prompt 提示词", type: "textarea", required: true, hint: "≤3072 字符(建议≤2500)" },
          { name: "options", label: "options 通用配置", type: "json", hint: '{"watermark":false}' },
          { name: "settings", label: "settings 输出配置", type: "json", hint: '{"resolution":"720p","duration":5}' },
        ],
      },
      create_k30_img2video: {
        method: "POST", title: "K3.0-Turbo-图生视频",
        path: "/beta/video/generations/qianfan-video (model=k3.0-turbo, type=img2video)",
        fields: [
          { name: "contents", label: "contents 参考素材数组", type: "json", required: true },
          { name: "settings", label: "settings 输出配置", type: "json" },
          { name: "options", label: "options 通用配置", type: "json" },
        ],
      },
      query_task: {
        method: "GET", title: "查询视频生成任务状态",
        path: "/beta/video/generations/qianfan-video?task_id=&model=",
        fields: [
          { name: "task_id", label: "task_id", type: "text", required: true },
          { name: "model", label: "model", type: "text", hint: "创建当前任务的模型" },
        ],
      },
    },
  },

  qianfan_v: {
    label: "千帆 V 系列",
    auth: [
      { name: "api_key", label: "API Key", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx", type: "text" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
    ],
    actions: {
      create_text2video: {
        method: "POST", title: "创建视频生成任务-文生视频",
        path: "/beta/video/generations/qianfan-video (type=text2video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "VQ3-Pro", options: ["VQ3-Pro", "VQ3-Turbo", "VQ2"] },
          { name: "prompt", label: "prompt 提示词", type: "textarea", required: true, hint: "≤1500 字符" },
          { name: "duration", label: "duration 时长(s)", type: "number", hint: "VQ3:1-16;VQ2:1-10" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "540p", "720p", "1080p"] },
          { name: "aspect_ratio", label: "aspect_ratio 比例", type: "select", options: ["", "16:9", "9:16", "1:1", "3:4", "4:3"] },
          { name: "audio", label: "audio 音画同步", type: "bool", hint: "默认 true(仅VQ3)" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool", hint: "默认 false" },
          { name: "seed", label: "seed 种子", type: "number" },
        ],
      },
      create_img2video: {
        method: "POST", title: "创建视频生成任务-图生视频",
        path: "/beta/video/generations/qianfan-video (type=img2video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "VQ2-Pro", options: ["VQ3-Pro", "VQ3-Turbo", "VQ2-Turbo", "VQ2-Pro", "VQ4"],
            hint: "VQ4: viduq4-preview（resolution 额外支持 2K/4K；duration 3~16；audio 默认 true；prompt ≤5000；不使用 bgm/voice_id/movement_amplitude）" },
          { name: "images", label: "images 首帧图", type: "list", required: true, hint: "1 张(URL 或 Base64)" },
          { name: "prompt", label: "prompt 提示词", type: "textarea", hint: "≤2000 字符；VQ4 提升至 ≤5000" },
          { name: "duration", label: "duration 时长(s)", type: "number", hint: "VQ4: 3~16" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "540p", "720p", "1080p", "2K", "4k"],
            hint: "2K：大小写敏感(大写K)；4k：仅 VQ4 且必须小写 k（写 4K 会报 resolution is invalid）" },
          { name: "audio", label: "audio 音画同步", type: "bool", hint: "默认 false；VQ4 默认 true" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool", hint: "VQ4 不传" },
          { name: "seed", label: "seed 种子", type: "number" },
          { name: "voice_id", label: "voice_id 音色ID", type: "text", hint: "VQ4 不传" },
          { name: "is_rec", label: "is_rec 推荐提示词", type: "bool", hint: "开启额外 10 积分" },
          { name: "watermark", label: "watermark 是否加水印", type: "bool", hint: "【VQ4 新增】bool" },
          { name: "wm_position", label: "wm_position 水印位置", type: "number", hint: "【VQ4 新增】实测为 int，未校验范围" },
          { name: "wm_url", label: "wm_url 水印内容(图片URL)", type: "text", hint: "【VQ4 新增】string" },
          { name: "meta_data", label: "meta_data 元数据标识", type: "text", hint: "【VQ4 新增】透传（任意类型均可）" },
        ],
      },
      create_reference2video: {
        method: "POST", title: "创建视频生成任务-参考生视频（VQ4 新增 model，接口沿用原文档）",
        path: "/beta/video/generations/qianfan-video (type=reference2video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "VQ4",
            options: ["VQ2-Pro", "VQ2", "VQ1", "V2.0", "VQ4"],
            hint: "VQ4：支持 1~15 张参考图、0~3 个参考音频、音画同出；VQ2-Pro：支持 videos" },
          { name: "images", label: "images 参考图", type: "list", hint: "URL 或 Base64；VQ4 支持 1~15 张" },
          { name: "videos", label: "videos 参考视频", type: "list", hint: "仅 VQ2-Pro；VQ4 不支持" },
          { name: "sounds", label: "sounds 参考音频", type: "list", hint: "仅 VQ4；0~3 个，mp3，每个 3~12s" },
          { name: "prompt", label: "prompt 提示词", type: "textarea", hint: "≤1500 字符（VQ4）" },
          { name: "duration", label: "duration 时长(s)", type: "number", hint: "VQ4: 3~16" },
          { name: "aspect_ratio", label: "aspect_ratio 画面比例", type: "select", options: ["", "16:9", "9:16", "1:1", "3:4", "4:3"], hint: "VQ4: 1:1/9:16/16:9/3:4/4:3" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "540p", "720p", "1080p", "2K", "4k"],
            hint: "2K 大写 K；4k 小写 k（仅 VQ4）" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool", hint: "VQ4 不支持" },
          { name: "movement_amplitude", label: "movement_amplitude 运动幅度", type: "select",
            options: ["", "auto", "small", "medium", "large"], hint: "VQ2/VQ4 不生效" },
          { name: "seed", label: "seed 种子", type: "number" },
          { name: "audio", label: "audio 音画同步", type: "bool", hint: "仅 VQ4，默认 true" },
          { name: "watermark", label: "watermark 是否加水印", type: "bool", hint: "默认 true" },
          { name: "wm_position", label: "wm_position 水印位置", type: "number", hint: "默认 3（1左上/2右上/3右下/4左下）" },
          { name: "wm_url", label: "wm_url 水印内容(图片URL)", type: "text" },
          { name: "meta_data", label: "meta_data 元数据标识", type: "text", hint: "JSON 字符串，透传" },
        ],
      },
      create_start_end2video: {
        method: "POST", title: "创建视频生成任务-首尾帧生视频",
        path: "/beta/video/generations/qianfan-video (type=start-end2video)",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "VQ2-Pro", options: ["VQ3-Pro", "VQ3-Turbo", "VQ2-Turbo", "VQ2-Pro"] },
          { name: "images", label: "images 首帧+尾帧", type: "list", required: true, hint: "必须 2 张:[首帧, 尾帧]" },
          { name: "prompt", label: "prompt 提示词", type: "textarea", hint: "≤1500 字符" },
          { name: "duration", label: "duration 时长(s)", type: "number" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "540p", "720p", "1080p"] },
          { name: "audio", label: "audio 音画同步", type: "bool", hint: "默认 true(仅VQ3)" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool" },
          { name: "seed", label: "seed 种子", type: "number" },
          { name: "is_rec", label: "is_rec 推荐提示词", type: "bool" },
        ],
      },
      query_task: {
        method: "GET", title: "查询视频生成任务状态",
        path: "/beta/video/generations/qianfan-video?task_id=&model=",
        fields: [
          { name: "task_id", label: "task_id", type: "text", required: true },
          { name: "model", label: "model", type: "text", hint: "可选；VQ4 任务也传 VQ4" },
          { type: "note", hint: "VQ4 任务返回新增：creations[].watermarked_url（带水印地址）、bgm（是否用 BGM）。" },
        ],
      },
    },
  },

  kling: {
    label: "可灵 Kling（原厂）",
    auth: [
      { name: "api_key", label: "API Key", hint: "Authorization: Bearer <API Key>", type: "text" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://api-beijing.klingai.com" },
    ],
    actions: {
      // ===== 可灵 4.0 模型（按模型维度归类；后续新模型也在此之上各开一组）=====
      // 参数逐项取自官网 4.0 文档：文生视频 / 图生视频 / 全能视频 / 主体管理 / 音色定制 + 共用查询
      v40_text2video: {
        method: "POST", title: "【可灵4.0】文生视频",
        path: "/text-to-video/kling-4.0",
        fields: [
          { name: "prompt", label: "prompt 提示词", type: "textarea", required: true,
            hint: "可含正/负向描述；纯英文≤26000字符、纯非英文≤11000字符，混合需 英文数/26000+非英文数/11000≤1" },
          { name: "resolution", label: "settings.resolution 清晰度", type: "select", options: K40_RES, hint: "默认 1080p" },
          { name: "aspect_ratio", label: "settings.aspect_ratio 画面比例", type: "select", options: ["", "21:9", "16:9", "9:16", "1:1"], hint: "默认 16:9" },
          { name: "duration", label: "settings.duration 时长(s)", type: "select", options: K40_DURATIONS,
            hint: "3~30；不传则遵循 Prompt 中的时长意图，未识别到则默认 10" },
          ...K40_OPTION_FIELDS,
        ],
      },
      v40_image2video: {
        method: "POST", title: "【可灵4.0】图生视频（首帧 / 中间帧 / 尾帧）",
        path: "/image-to-video/kling-4.0",
        fields: [
          { name: "contents", label: "contents 素材数组", type: "json", required: true,
            hint: 'type∈prompt/first_frame/middle_frame/last_frame。prompt:{"type":"prompt","text":"..."}；帧图:{"type":"first_frame","url":"url或base64","id":"选填"}。图片 jpg/jpeg/png、≤30MB、宽高≥300px、宽高比2:5~5:2、≤10张。首尾帧例 [{"type":"prompt","text":"镜头推进"},{"type":"first_frame","url":"https://.../a.png"},{"type":"last_frame","url":"https://.../b.png"}]' },
          { name: "resolution", label: "settings.resolution 清晰度", type: "select", options: K40_RES, hint: "默认 1080p（图生视频无 aspect_ratio 参数）" },
          { name: "duration", label: "settings.duration 时长(s)", type: "select", options: K40_DURATIONS,
            hint: "3~30；不传则遵循 Prompt 中的时长意图，未识别到则默认 10" },
          ...K40_OPTION_FIELDS,
        ],
      },
      v40_omni_video: {
        method: "POST", title: "【可灵4.0】全能视频（全能参考 / 多关键帧 / 视频编辑）",
        path: "/omni-video/kling-4.0",
        fields: [
          { name: "contents", label: "contents 素材数组", type: "json", required: true,
            hint: '必须含 1 项 prompt。type∈prompt/first_frame/middle_frame/last_frame/refer_image/feature_video/base_video/element/voice。'
              + '图片:{"type":"refer_image","url":"url或base64","id":"image_1"}（jpg/jpeg/png≤30MB、≥300px、2:5~5:2、≤10张；多张 middle_frame/refer_image 时 id 必填）；'
              + '视频:{"type":"feature_video|base_video","url":"url","id":"video_1"}（mp4/mov≤300MB、单段及总时长3~30s、宽高700~4553px、≤5段、base_video≤1段即待编辑视频）；'
              + '主体:{"type":"element","element_id":"主体ID","id":"必填"}（≤7个，视频角色主体≤3）；音色:{"type":"voice","voice_id":"音色ID","id":"必填"}（≤3个）；'
              + '图片+视频+主体+音色总数≤15。在 prompt 的 text 中用 @id 引用素材，如 "保留@image_1的人物，按@video_1的运动"' },
          { name: "resolution", label: "settings.resolution 清晰度", type: "select", options: K40_RES, hint: "默认 1080p" },
          { name: "aspect_ratio", label: "settings.aspect_ratio 画面比例", type: "select", options: ["", "21:9", "16:9", "9:16", "1:1", "adaptive"],
            hint: "默认 adaptive：先遵循 Prompt 比例意图，否则依次参考 base_video / 关键帧 / 其他输入视频，均无则 16:9" },
          { name: "duration", label: "settings.duration 时长(s)", type: "select", options: K40_DURATIONS,
            hint: "3~30；不传则遵循 Prompt 时长意图，否则优先采用 base_video 时长，再否则默认 10" },
          ...K40_OPTION_FIELDS,
        ],
      },
      v40_query_tasks: {
        method: "GET", title: "【可灵4.0】查询任务（按任务ID）",
        path: "/tasks?task_ids=",
        fields: [
          { name: "task_ids", label: "task_ids 系统任务ID", type: "text", hint: "与 external_task_ids 必须且只能选一个；批量用逗号分隔" },
          { name: "external_task_ids", label: "external_task_ids 自定义任务ID", type: "text", hint: "与 task_ids 必须且只能选一个；批量用逗号分隔" },
        ],
      },
      v40_list_tasks: {
        method: "POST", title: "【可灵4.0】查询任务（按游标）",
        path: "/tasks",
        fields: [
          { name: "start_time", label: "start_time 开始时间(Unix ms)", type: "text", hint: "默认 end_time - 30 天；需早于结束时间" },
          { name: "end_time", label: "end_time 结束时间(Unix ms)", type: "text", hint: "默认当前时间" },
          { name: "cursor", label: "cursor 续页游标", type: "text", hint: "取上次返回的 next_cursor；不为空时优先，起止时间失效" },
          { name: "limit", label: "limit 查询数量", type: "number", hint: "默认 100，最大 500" },
          { name: "status", label: "filters[status] 任务状态", type: "list", hint: "submitted/processing/succeeded/failed，逗号分隔" },
          { name: "product_type", label: "filters[product_type] 功能类型", type: "list", hint: "video/image/try_on，逗号分隔" },
        ],
      },
      // ---- 4.0 主体管理（/v1/general/*，供全能视频 element 引用）----
      v40_create_element: {
        method: "POST", title: "【可灵4.0】主体管理-创建主体",
        path: "/v1/general/advanced-custom-elements",
        fields: [
          { name: "element_name", label: "element_name 主体名称", type: "text", required: true, hint: "≤20 字符" },
          { name: "element_description", label: "element_description 主体描述", type: "text", required: true, hint: "≤100 字符" },
          { name: "reference_type", label: "reference_type 参考方式", type: "select", required: true, options: ["image_refer", "video_refer"],
            hint: "image_refer=多图主体(用 element_image_list)；video_refer=视频角色主体(用 element_video_list)" },
          { name: "element_image_list", label: "element_image_list 主体参考图", type: "json",
            hint: 'image_refer 时必填。{"frontal_image":"正面图url","refer_images":[{"image_url":"url"}]}；1 张正面 + 1~3 张其他角度；jpg/jpeg/png≤10MB、≥300px、宽高比1:2.5~2.5:1' },
          { name: "element_video_list", label: "element_video_list 主体参考视频", type: "json",
            hint: 'video_refer 时必填。{"refer_videos":[{"video_url":"url"}]}；仅 1 段、MP4/MOV、3~8s、16:9 或 9:16 的 1080P、≤200MB；含人声会触发音色定制' },
          { name: "element_voice_id", label: "element_voice_id 绑定音色ID", type: "text", hint: "选填；为空不绑定音色" },
          { name: "tag_list", label: "tag_list 标签", type: "json",
            hint: '[{"tag_id":"o_102"}]；o_101热梗 o_102人物 o_103动物 o_104道具 o_105服饰 o_106场景 o_107特效 o_108其他' },
          { name: "callback_url", label: "callback_url 回调地址", type: "text" },
          { name: "external_task_id", label: "external_task_id 自定义任务ID", type: "text", hint: "单用户下需唯一" },
        ],
      },
      v40_get_element: {
        method: "GET", title: "【可灵4.0】主体管理-查询自定义主体（单个）",
        path: "/v1/general/advanced-custom-elements/{id}",
        fields: [
          { name: "task_id", label: "task_id 创建主体任务ID", type: "text", hint: "与 external_task_id 必须且只能选一个，填入路径 {id}" },
          { name: "external_task_id", label: "external_task_id 自定义任务ID", type: "text" },
        ],
      },
      v40_list_elements: {
        method: "GET", title: "【可灵4.0】主体管理-查询自定义主体（列表）",
        path: "/v1/general/advanced-custom-elements",
        fields: [
          { name: "page_num", label: "pageNum 页码", type: "number", default: 1, hint: "[1,1000]" },
          { name: "page_size", label: "pageSize 每页数量", type: "number", default: 30, hint: "[1,500]" },
        ],
      },
      v40_list_preset_elements: {
        method: "GET", title: "【可灵4.0】主体管理-查询官方主体（列表）",
        path: "/v1/general/advanced-presets-elements",
        fields: [
          { name: "page_num", label: "pageNum 页码", type: "number", default: 1, hint: "[1,1000]" },
          { name: "page_size", label: "pageSize 每页数量", type: "number", default: 30, hint: "[1,500]" },
        ],
      },
      v40_delete_element: {
        method: "POST", title: "【可灵4.0】主体管理-删除自定义主体",
        path: "/v1/general/delete-advanced-elements",
        fields: [{ name: "element_id", label: "element_id 主体ID", type: "text", required: true, hint: "仅支持删除自定义主体" }],
      },
      // ---- 4.0 音色定制（/v1/general/*，供全能视频 voice 引用）----
      v40_create_voice: {
        method: "POST", title: "【可灵4.0】音色定制-创建自定义音色",
        path: "/v1/general/custom-voices",
        fields: [
          { name: "voice_name", label: "voice_name 音色名称", type: "text", required: true, hint: "≤20 字符" },
          { name: "voice_url", label: "voice_url 音色文件链接", type: "text",
            hint: "与 video_id 必须且只能传一个；mp3/wav/mp4/mov；人声干净、仅一种人声、5~30s" },
          { name: "video_id", label: "video_id 历史作品ID", type: "text",
            hint: "与 voice_url 必须且只能传一个；仅限 V2.6 且 sound=on 的视频、数字人 API 或对口型 API 生成的视频" },
          { name: "callback_url", label: "callback_url 回调地址", type: "text" },
          { name: "external_task_id", label: "external_task_id 自定义任务ID", type: "text", hint: "单用户下需唯一" },
        ],
      },
      v40_get_voice: {
        method: "GET", title: "【可灵4.0】音色定制-查询自定义音色（单个）",
        path: "/v1/general/custom-voices/{id}",
        fields: [
          { name: "task_id", label: "task_id 创建音色任务ID", type: "text", hint: "与 external_task_id 必须且只能选一个，填入路径 {id}" },
          { name: "external_task_id", label: "external_task_id 自定义任务ID", type: "text" },
        ],
      },
      v40_list_voices: {
        method: "GET", title: "【可灵4.0】音色定制-查询自定义音色（列表）",
        path: "/v1/general/custom-voices",
        fields: [
          { name: "page_num", label: "pageNum 页码", type: "number", default: 1, hint: "[1,1000]" },
          { name: "page_size", label: "pageSize 每页数量", type: "number", default: 30, hint: "[1,1000]" },
        ],
      },
      v40_list_preset_voices: {
        method: "GET", title: "【可灵4.0】音色定制-查询官方音色（列表）",
        path: "/v1/general/presets-voices",
        fields: [
          { name: "page_num", label: "pageNum 页码", type: "number", default: 1, hint: "[1,1000]" },
          { name: "page_size", label: "pageSize 每页数量", type: "number", default: 30, hint: "[1,1000]" },
        ],
      },
      v40_delete_voice: {
        method: "POST", title: "【可灵4.0】音色定制-删除自定义音色",
        path: "/v1/general/delete-voices",
        fields: [{ name: "voice_id", label: "voice_id 音色ID", type: "text", required: true, hint: "仅支持删除自定义音色" }],
      },

      // ===== 可灵 3.x / 通用（多模型下拉）=====
      create_text2video: {
        method: "POST", title: "【3.x/通用】文生视频",
        path: "/text-to-video/{model}",

        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "kling-3.0", options: ["kling-3.0", "kling-3.0-turbo", "kling-2.6", "kling-2.5-turbo", "kling-video-o1"] },
          { name: "prompt", label: "prompt 提示词", type: "textarea", required: true, hint: "≤3072 字符(建议≤2500)" },
          { name: "settings", label: "settings 输出配置", type: "json", hint: '{"resolution":"720p","aspect_ratio":"16:9","duration":5,"audio":"off","multi_shot":true}' },
          { name: "options", label: "options 通用配置", type: "json", hint: '{"callback_url":"","watermark_info":{"enabled":false}}' },
        ],
      },
      create_image2video: {
        method: "POST", title: "【3.x/通用】图生视频",
        path: "/image-to-video/{model}",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "kling-3.0", options: ["kling-3.0", "kling-3.0-turbo", "kling-2.6", "kling-2.5-turbo", "kling-video-o1"] },
          { name: "contents", label: "contents 素材数组", type: "json", required: true, hint: '如 [{"type":"prompt","prompt":"..."},{"type":"first_frame","image_url":"..."}]' },
          { name: "settings", label: "settings 输出配置", type: "json" },
          { name: "options", label: "options 通用配置", type: "json" },
        ],
      },
      create_motion_control: {
        method: "POST", title: "【3.x/通用】动作控制",
        path: "/motion-control/{model}",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "kling-3.0", options: ["kling-3.0", "kling-2.6"] },
          { name: "contents", label: "contents 素材数组", type: "json", required: true, hint: "参考图 + 参考视频" },
          { name: "settings", label: "settings 输出配置", type: "json" },
          { name: "options", label: "options 通用配置", type: "json" },
        ],
      },
      query_tasks: {
        method: "GET", title: "【3.x/通用】查询任务（按任务ID）",
        path: "/tasks?task_ids=",
        fields: [
          { name: "task_ids", label: "task_ids 系统任务ID", type: "text", hint: "与 external_task_ids 必须且只能选一个；批量用逗号分隔" },
          { name: "external_task_ids", label: "external_task_ids 自定义任务ID", type: "text", hint: "批量用逗号分隔" },
        ],
      },
      list_tasks: {
        method: "POST", title: "【3.x/通用】查询任务（按游标）",
        path: "/tasks",
        fields: [
          { name: "start_time", label: "start_time 开始时间(Unix ms)", type: "text", hint: "默认 end_time - 30 天" },
          { name: "end_time", label: "end_time 结束时间(Unix ms)", type: "text", hint: "默认当前时间" },
          { name: "cursor", label: "cursor 续页游标", type: "text", hint: "取上次返回的 next_cursor" },
          { name: "limit", label: "limit 查询数量", type: "number", hint: "默认 100，最大 500" },
          { name: "status", label: "filters[status] 任务状态", type: "list", hint: "submitted/processing/succeeded/failed" },
          { name: "product_type", label: "filters[product_type] 功能类型", type: "list", hint: "video/image/try_on" },
        ],
      },
      create_avatar: {
        method: "POST", title: "数字人-创建任务",
        path: "/v1/videos/avatar/image2video",
        fields: [{ name: "body", label: "请求体(JSON)", type: "json", required: true, hint: "见可灵数字人文档" }],
      },
      get_avatar: { method: "GET", title: "数字人-查询任务（单个）", path: "/v1/videos/avatar/image2video/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }] },
      list_avatar: { method: "GET", title: "数字人-查询任务（列表）", path: "/v1/videos/avatar/image2video", fields: [] },
      create_audio: {
        method: "POST", title: "音频生成-创建任务",
        path: "/v1/audio/text-to-audio",
        fields: [{ name: "body", label: "请求体(JSON)", type: "json", required: true, hint: "文生音效/视频生音效" }],
      },
      get_audio: { method: "GET", title: "音频生成-查询任务（单个）", path: "/v1/audio/text-to-audio/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }] },
      list_audio: { method: "GET", title: "音频生成-查询任务（列表）", path: "/v1/audio/text-to-audio", fields: [] },
      create_element: {
        method: "POST", title: "主体管理-创建主体",
        path: "/v1/general/advanced-custom-elements",
        fields: [
          { name: "element_name", label: "element_name 主体名称", type: "text", required: true, hint: "≤20 字符" },
          { name: "element_description", label: "element_description 主体描述", type: "text", required: true, hint: "≤100 字符" },
          { name: "reference_type", label: "reference_type 参考方式", type: "select", required: true, options: ["video_refer", "image_refer"] },
          { name: "element_image_list", label: "element_image_list 参考图", type: "json", hint: '{"frontal_image":"url","refer_images":[{"image_url":"url"}]}' },
        ],
      },
      get_element: { method: "GET", title: "主体管理-查询自定义主体（单个）", path: "/v1/general/advanced-custom-elements/{id}",
        fields: [{ name: "task_id", label: "task_id 创建主体任务ID", type: "text", hint: "与 external_task_id 二选一" },
                 { name: "external_task_id", label: "external_task_id 自定义任务ID", type: "text" }] },
      list_elements: { method: "GET", title: "主体管理-查询自定义主体（列表）", path: "/v1/general/advanced-custom-elements",
        fields: [{ name: "page_num", label: "pageNum", type: "number", default: 1 }, { name: "page_size", label: "pageSize", type: "number", default: 30 }] },
      list_preset_elements: { method: "GET", title: "主体管理-查询官方主体（列表）", path: "/v1/general/advanced-presets-elements",
        fields: [{ name: "page_num", label: "pageNum", type: "number", default: 1 }, { name: "page_size", label: "pageSize", type: "number", default: 30 }] },
      delete_element: { method: "POST", title: "主体管理-删除自定义主体", path: "/v1/general/delete-advanced-elements",
        fields: [{ name: "element_id", label: "element_id", type: "text", required: true }] },
      create_voice: {
        method: "POST", title: "音色管理-创建自定义音色",
        path: "/v1/general/custom-voices",
        fields: [
          { name: "voice_name", label: "voice_name 音色名称", type: "text", required: true },
          { name: "voice_url", label: "voice_url 音色文件", type: "text" },
          { name: "video_id", label: "video_id 历史作品ID", type: "text" },
        ],
      },
      get_voice: { method: "GET", title: "音色管理-查询自定义音色（单个）", path: "/v1/general/custom-voices/{id}",
        fields: [{ name: "task_id", label: "task_id 创建音色任务ID", type: "text", hint: "与 external_task_id 二选一" },
                 { name: "external_task_id", label: "external_task_id 自定义任务ID", type: "text" }] },
      list_voices: { method: "GET", title: "音色管理-查询自定义音色（列表）", path: "/v1/general/custom-voices",
        fields: [{ name: "page_num", label: "pageNum", type: "number", default: 1 }, { name: "page_size", label: "pageSize", type: "number", default: 30 }] },
      list_preset_voices: { method: "GET", title: "音色管理-查询预置音色（列表）", path: "/v1/general/presets-voices",
        fields: [{ name: "page_num", label: "pageNum", type: "number", default: 1 }, { name: "page_size", label: "pageSize", type: "number", default: 30 }] },
      delete_voice: { method: "POST", title: "音色管理-删除自定义音色", path: "/v1/general/delete-voices",
        fields: [{ name: "voice_id", label: "voice_id", type: "text", required: true }] },
    },
  },

  vidu: {
    label: "Vidu（原厂）",
    auth: [
      { name: "api_key", label: "API Key", hint: "Authorization: Token <API Key>", type: "text" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://api.vidu.cn" },
    ],
    actions: {
      create_q4_img2video: {
        method: "POST", title: "图生视频",
        path: "/ent/v2/img2video",
        docs: "https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/image-to-video",
        fields: [
          { name: "model", label: "model 模型", type: "select", required: true, default: "viduq4-preview", options: ["viduq4-preview"] },
          { name: "images", label: "images 首帧图像", type: "list", separator: "newline", required: true,
            hint: "仅 1 张，URL 或带 data: 前缀的 Base64；png/jpeg/jpg/webp，≤50 MB，请求体 <20 MB" },
          { name: "prompt", label: "prompt 提示词", type: "textarea", hint: "可选，最多 20000 个字符" },
          { name: "is_rec", label: "is_rec 提示词扩写", type: "bool", hint: "默认 true" },
          ...VIDU_Q4_OUTPUT_FIELDS,
        ],
      },
      create_q4_reference2video: {
        method: "POST", title: "参考生视频",
        path: "/ent/v2/reference2video",
        docs: "https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/reference-to-video",
        fields: [
          { name: "model", label: "model 模型", type: "select", required: true, default: "viduq4-preview", options: ["viduq4-preview"] },
          { name: "prompt", label: "prompt 提示词", type: "textarea", required: true, hint: "最多 20000 个字符" },
          { name: "images", label: "images 参考图片", type: "list", separator: "newline", required: true,
            hint: "1~15 张，每行一个 URL 或带 data: 前缀的 Base64；png/jpeg/jpg/webp，单图≤50 MB，请求体≤20 MB" },
          { name: "sounds", label: "sounds 参考音频", type: "list", separator: "newline",
            hint: "0~3 段，每行一个；mp3，每段 3~12 秒，单文件≤50 MB" },
          { name: "aspect_ratio", label: "aspect_ratio 视频比例", type: "select", options: ["", "1:1", "9:16", "16:9", "3:4", "4:3"], hint: "默认 16:9" },
          ...VIDU_Q4_OUTPUT_FIELDS,
        ],
      },
      create_text2video: {
        method: "POST", title: "文生视频",
        path: "/ent/v2/text2video",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "viduq3-pro", options: ["viduq3-turbo", "viduq3-pro", "viduq2", "viduq1"] },
          { name: "prompt", label: "prompt 提示词", type: "textarea", required: true, hint: "≤5000 字符" },
          { name: "duration", label: "duration 时长(s)", type: "number", hint: "q3:1-16; q2:1-10; q1:5" },
          { name: "resolution", label: "resolution", type: "select", options: ["", "540p", "720p", "1080p"] },
          { name: "aspect_ratio", label: "aspect_ratio", type: "select", options: ["", "16:9", "9:16", "3:4", "4:3", "1:1"] },
          { name: "style", label: "style", type: "select", options: ["", "general", "anime"] },
          { name: "seed", label: "seed", type: "number" },
          { name: "audio", label: "audio 音画同步", type: "bool", hint: "仅 q3" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool" },
          { name: "off_peak", label: "off_peak 错峰", type: "bool" },
          { name: "watermark", label: "watermark 水印", type: "bool" },
          { name: "callback_url", label: "callback_url", type: "text" },
        ],
      },
      create_img2video: {
        method: "POST", title: "图生视频",
        path: "/ent/v2/img2video",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "viduq3-pro", options: ["viduq3-turbo", "viduq3-pro", "viduq2", "viduq1"] },
          { name: "images", label: "images 图片数组", type: "list", required: true, hint: "1 张(URL 或 Base64)" },
          { name: "prompt", label: "prompt 提示词", type: "textarea" },
          { name: "duration", label: "duration 时长(s)", type: "number" },
          { name: "resolution", label: "resolution", type: "select", options: ["", "540p", "720p", "1080p"] },
          { name: "seed", label: "seed", type: "number" },
          { name: "audio", label: "audio 音画同步", type: "bool" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool" },
          { name: "voice_id", label: "voice_id", type: "text" },
          { name: "is_rec", label: "is_rec 推荐提示词", type: "bool" },
          { name: "off_peak", label: "off_peak 错峰", type: "bool" },
          { name: "watermark", label: "watermark 水印", type: "bool" },
        ],
      },
      create_start_end2video: {
        method: "POST", title: "首尾帧生视频",
        path: "/ent/v2/start-end2video",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "viduq3-pro", options: ["viduq3-turbo", "viduq3-pro", "viduq2", "viduq1"] },
          { name: "images", label: "images 首帧+尾帧", type: "list", required: true, hint: "必须 2 张:[首帧, 尾帧]" },
          { name: "prompt", label: "prompt 提示词", type: "textarea" },
          { name: "duration", label: "duration 时长(s)", type: "number" },
          { name: "resolution", label: "resolution", type: "select", options: ["", "540p", "720p", "1080p"] },
          { name: "seed", label: "seed", type: "number" },
          { name: "audio", label: "audio 音画同步", type: "bool" },
          { name: "bgm", label: "bgm 背景音乐", type: "bool" },
          { name: "is_rec", label: "is_rec 推荐提示词", type: "bool" },
          { name: "off_peak", label: "off_peak 错峰", type: "bool" },
          { name: "watermark", label: "watermark 水印", type: "bool" },
        ],
      },
      query_task: {
        method: "GET", title: "查询任务结果",
        path: "/ent/v2/tasks/{task_id}/creations",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
    },
  },

  daxin: {
    label: "达信数科供应商",
    auth: [
      { name: "api_key", label: "API Key", hint: "Authorization: Bearer sk-xxxx", type: "text" },
      { name: "base_url", label: "网关 Base URL", type: "text", default: "https://gateway.example.com", hint: "替换为达信数科提供的网关地址" },
    ],
    actions: {
      create_video_task: {
        method: "POST", title: "创建视频生成任务",
        path: "/v1/seedance/v3/contents/generations/tasks",
        fields: [
          { name: "model", label: "model 模型ID", type: "select", required: true, default: "doubao-seedance-2-5-260628",
            options: ["doubao-seedance-2-5-260628", "doubao-seedance-2-0-260128", "doubao-seedance-2-0-fast-260128", "doubao-seedance-2-0-mini-260615"],
            hint: "2.5: seedance-2-5-260628；2.0: seedance-2-0(-fast/-mini)-*" },
          { name: "content", label: "content 内容数组", type: "json", required: true, hint: '如 [{"type":"text","text":"..."},{"type":"image_url","image_url":{"url":"asset://asset-xxx"},"role":"first_frame"}]' },
          { name: "duration", label: "duration 时长(s)", type: "number" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480p", "720p", "1080p", "4k"] },
          { name: "ratio", label: "ratio 画面比例", type: "select", options: ["", "16:9", "9:16", "1:1", "4:3", "3:4", "21:9", "adaptive"] },
          { name: "generate_audio", label: "generate_audio 生成音频", type: "bool" },
          { name: "return_last_frame", label: "return_last_frame 返回尾帧", type: "bool" },
          { name: "watermark", label: "watermark 水印", type: "bool" },
          { name: "seed", label: "seed 种子", type: "number" },
          { name: "callback_url", label: "callback_url 回调", type: "text" },
        ],
      },
      query_video_task: {
        method: "GET", title: "查询视频生成任务",
        path: "/v1/seedance/v3/contents/generations/tasks/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
      create_asset_group: {
        method: "POST", title: "创建素材资产组合（CreateAssetGroup）",
        path: "/v1/seedance?Action=CreateAssetGroup&Version=2024-01-01",
        fields: [
          { name: "name", label: "Name 名称", type: "text", required: true },
          { name: "description", label: "Description 描述", type: "text" },
          { name: "group_type", label: "GroupType 类型", type: "select", options: ["AIGC", "LivenessFace"], default: "AIGC" },
          { name: "project_name", label: "ProjectName", type: "text", default: "default" },
        ],
      },
      list_asset_groups: {
        method: "POST", title: "查询素材资产组合列表（ListAssetGroups）",
        path: "/v1/seedance?Action=ListAssetGroups&Version=2024-01-01",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list" },
          { name: "group_type", label: "Filter.GroupType", type: "select", options: ["", "AIGC", "LivenessFace"] },
          { name: "name", label: "Filter.Name", type: "text" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20 },
          { name: "project_name", label: "ProjectName", type: "text" },
        ],
      },
      get_asset_group: {
        method: "POST", title: "查询素材资产组合信息（GetAssetGroup）",
        path: "/v1/seedance?Action=GetAssetGroup&Version=2024-01-01",
        fields: [
          { name: "asset_group_id", label: "Id 组合ID", type: "text", required: true },
          { name: "project_name", label: "ProjectName", type: "text", default: "default" },
        ],
      },
      create_asset: {
        method: "POST", title: "创建素材资产（CreateAsset）",
        path: "/v1/seedance?Action=CreateAsset&Version=2024-01-01",
        fields: [
          { name: "group_id", label: "GroupId 组合ID", type: "text", required: true },
          { name: "url", label: "URL 素材公网地址", type: "text", required: true },
          { name: "asset_type", label: "AssetType 类型", type: "select", options: ["Image", "Video", "Audio"], default: "Image" },
          { name: "name", label: "Name 名称", type: "text" },
          { name: "project_name", label: "ProjectName", type: "text", default: "default" },
        ],
      },
      list_assets: {
        method: "POST", title: "查询素材资产列表（ListAssets）",
        path: "/v1/seedance?Action=ListAssets&Version=2024-01-01",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20 },
          { name: "project_name", label: "ProjectName", type: "text" },
        ],
      },
      get_asset: {
        method: "POST", title: "查询素材资产信息（GetAsset）",
        path: "/v1/seedance?Action=GetAsset&Version=2024-01-01",
        fields: [
          { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
          { name: "project_name", label: "ProjectName", type: "text", default: "default" },
        ],
      },
      create_visual_validate_session: {
        method: "POST", title: "创建真人认证会话（CreateVisualValidateSession）",
        path: "/v1/seedance?Action=CreateVisualValidateSession&Version=2024-01-01",
        fields: [
          { name: "name", label: "Name 名称", type: "text" },
          { name: "project_name", label: "ProjectName", type: "text", default: "default" },
        ],
      },
      get_visual_validate_result: {
        method: "POST", title: "查询真人认证结果（GetVisualValidateResult）",
        path: "/v1/seedance?Action=GetVisualValidateResult&Version=2024-01-01",
        fields: [
          { name: "byted_token", label: "BytedToken 认证令牌", type: "text", required: true },
          { name: "project_name", label: "ProjectName", type: "text", default: "default" },
        ],
      },
    },
  },

  seedance: {
    label: "火山 Seedance",
    auth: [
      { name: "api_key", label: "ARK API Key", type: "text", hint: "Authorization: Bearer <ARK_API_KEY>" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://ark.cn-beijing.volces.com/api/v3" },
    ],
    actions: {
      create_task: {
        method: "POST", title: "创建视频生成任务", path: "/contents/generations/tasks",
        fields: [
          { name: "model", label: "model 模型", type: "select", required: true,
            default: "doubao-seedance-2-0",
            options: [
              "doubao-seedance-2-5", "doubao-seedance-2-5-260628",
              "doubao-seedance-2-0", "doubao-seedance-2-0-260128",
              "doubao-seedance-2-0-fast", "doubao-seedance-2-0-fast-260128",
              "doubao-seedance-2-0-mini", "doubao-seedance-2-0-mini-260615",
              "doubao-seedance-1-5-pro", "doubao-seedance-1-5-pro-251215",
              "doubao-seedance-1-0-pro", "doubao-seedance-1-0-pro-250528",
              "doubao-seedance-1-0-pro-fast", "doubao-seedance-1-0-pro-fast-251015"],
            hint: "来自火山官方模型列表；不带日期=最新版，带日期=指定版本" },
          { name: "prompt", label: "prompt 提示词", type: "textarea",
            hint: "文本内容；有声视频建议把台词放进双引号" },
          { name: "_avatarNote", type: "note",
            hint: "<b>虚拟人像 / 真人素材用法</b>：Seedance 2.x 不能直接传真人脸参考图，需用素材 ID。<br>" +
              "① <b>预置虚拟人像</b>：在火山方舟<a href='https://ark.volcengine.com/region:cn-beijing/experience/vision?tab=GenVideo' target='_blank'>体验中心→虚拟人像库</a>检索选人，复制资产 ID。<br>" +
              "② <b>已授权真人</b>：在体验中心「我的→真人人像」走扫码认证+授权，拿到资产 ID。<br>" +
              "把资产 ID 填进下面的 <b>首帧 / 参考图 / 参考视频 / 参考音频</b> 即可，支持直接粘裸 ID（如 <code>asset-2026xxxx</code>，会自动补 <code>asset://</code>）。<br>" +
              "⚠️ 提示词里要用「<b>图片1/视频1</b>」这种“素材类型+序号”指代素材，<b>不要</b>写 asset-id。" },
          { name: "first_frame_url", label: "首帧图 first_frame", type: "text", hint: "图生视频/首帧；URL 或素材ID（裸ID自动补 asset://）" },
          { name: "last_frame_url", label: "尾帧图 last_frame", type: "text", hint: "首尾帧生视频；需同时给首帧" },
          { name: "reference_images", label: "参考图 reference_image / 人像素材", type: "list", hint: "URL 或素材ID（裸ID自动补 asset://），逗号或换行分隔多个" },
          { name: "reference_videos", label: "参考视频 reference_video / 人像素材", type: "list", hint: "URL 或素材ID；编辑/延长任务用，逗号或换行分隔" },
          { name: "reference_audios", label: "参考音频 reference_audio / 人像音频", type: "list", hint: "URL 或素材ID；虚拟人音频，逗号或换行分隔" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480p", "720p", "1080p", "4k"], hint: "默认720p(1.0pro默认1080p)" },
          { name: "ratio", label: "ratio 宽高比", type: "select", options: ["", "16:9", "4:3", "1:1", "3:4", "9:16", "21:9", "adaptive"] },
          { name: "duration", label: "duration 时长(秒)", type: "number", hint: "整数；-1由模型自选" },
          { name: "frames", label: "frames 帧数", type: "number", hint: "[29,289] 满足25+4n；与duration二选一，优先" },
          { name: "generate_audio", label: "generate_audio 有声视频", type: "bool", hint: "默认true(2.x/1.5pro)" },
          { name: "watermark", label: "watermark 水印", type: "bool", hint: "默认false" },
          { name: "seed", label: "seed 种子", type: "number", hint: "[-1,2147483647] 默认-1" },
          { name: "camera_fixed", label: "camera_fixed 固定镜头", type: "bool", hint: "默认false" },
          { name: "return_last_frame", label: "return_last_frame 返回尾帧", type: "bool", hint: "默认false" },
          { name: "output_format", label: "output_format 输出格式", type: "select", options: ["", "mp4", "mov"], hint: "默认mp4(仅2.5)" },
          { name: "omni_reference_task_type", label: "omni_reference_task_type 任务类型", type: "select", options: ["", "auto", "reference", "edit", "extend"], hint: "默认auto(仅2.5全模态参考)" },
          { name: "draft", label: "draft 样片模式", type: "bool", hint: "默认false(仅1.5pro)" },
          { name: "service_tier", label: "service_tier 服务等级", type: "select", options: ["", "default", "flex"], hint: "默认default；flex离线5折" },
          { name: "safety_identifier", label: "safety_identifier 终端用户标识", type: "text" },
          { name: "callback_url", label: "callback_url 回调地址", type: "text" },
          { name: "use_text_flags", label: "use_text_flags 用--flag弱校验传参", type: "bool", hint: "默认false(顶层字段传参)" },
        ],
      },
      query_task: {
        method: "GET", title: "查询视频生成任务", path: "/contents/generations/tasks/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
      list_tasks: {
        method: "GET", title: "查询任务列表", path: "/contents/generations/tasks",
        fields: [
          { name: "page_num", label: "page_num", type: "number", default: 1, hint: "[1,500]" },
          { name: "page_size", label: "page_size", type: "number", default: 20, hint: "[1,500]" },
          { name: "status", label: "filter.status", type: "select",
            options: ["", "queued", "running", "succeeded", "failed", "cancelled"] },
          { name: "model", label: "filter.model 接入点ID", type: "text", hint: "ep- 开头，精确匹配" },
          { name: "service_tier", label: "filter.service_tier", type: "select", options: ["", "default", "flex"] },
          { name: "filter_task_ids", label: "filter.task_ids", type: "list", hint: "逗号或换行分隔" },
        ],
      },
      delete_task: {
        method: "DELETE", title: "取消/删除任务", path: "/contents/generations/tasks/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
    },
  },

  transfer: {
    label: "中转站 Seedance 2.0",
    auth: [
      { name: "token", label: "Token", type: "text", hint: "视频生成用 Bearer Token" },
      { name: "ak", label: "AK", type: "text", hint: "素材库/真人认证 V4 签名 AccessKeyID（真人认证必填）" },
      { name: "sk", label: "SK", type: "text", hint: "素材库/真人认证 V4 签名 SecretAccessKey（真人认证必填）" },
      { name: "video_base", label: "视频 Base URL", type: "text", default: "https://mintel.591ll.com/render/api" },
      { name: "sign_host", label: "签名 Host", type: "text", default: "mintel.591ll.com", hint: "已自动从视频Base推导主机名，一般无需改" },
    ],
    actions: {
      create_video_task: {
        method: "POST", title: "创建视频任务（Bearer）", path: "/contents/generations/tasks",
        fields: [
          { name: "model", label: "model 模型", type: "select", required: true,
            default: "doubao-seedance-2.0",
            options: [
              "doubao-seedance-2.0", "doubao-seedance-2-0", "doubao-seedance-2-0-260128",
              "doubao-seedance-2-0-fast-260128", "doubao-seedance-2-0-mini-260615",
              "doubao-seedance-2-5-260628", "jishu-doubao-seedance-2.0",
              "aicc-doubao-seedance-2-0", "aicc-doubao-seedance-2-0-2",
              "aicc-doubao-seedance-2-0-3", "aicc-seedance-2-0-cs"],
            hint: "来自中转站 list_models 实时返回的可用模型" },
          { name: "content", label: "content 内容数组", type: "content", required: true,
            hint: "文本/图片/视频/音频；URL 支持公网地址或 asset://asset-xxx" },
          { name: "duration", label: "duration 时长(秒)", type: "number", default: 5 },
          { name: "ratio", label: "ratio", type: "select", options: RATIOS, hint: "默认16:9" },
          { name: "resolution", label: "resolution", type: "select", options: RESOLUTIONS },
          { name: "generate_audio", label: "generate_audio", type: "bool", hint: "默认false" },
          { name: "return_last_frame", label: "return_last_frame", type: "bool", hint: "默认false" },
          { name: "service_tier", label: "service_tier", type: "select", options: ["", "default", "flex"], hint: "flex离线价格50%" },
          { name: "execution_expires_after", label: "execution_expires_after 超时(秒)", type: "number", hint: "[3600,259200] 默认172800" },
          { name: "priority", label: "priority 优先级", type: "number", hint: "0~9 默认0" },
          { name: "watermark", label: "watermark", type: "bool", hint: "默认false" },
          { name: "seed", label: "seed 种子", type: "number" },
          { name: "callback_url", label: "callback_url", type: "text" },
        ],
      },
      query_video_task: {
        method: "GET", title: "查询任务状态（Bearer）", path: "/contents/generations/tasks/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
      delete_video_task: {
        method: "DELETE", title: "取消/删除任务（Bearer）", path: "/contents/generations/tasks/{id}",
        fields: [{ name: "task_id", label: "task_id", type: "text", required: true }],
      },
      list_models: {
        method: "GET", title: "获取模型列表（Bearer）", path: "/contents/models",
        fields: [],
      },
      create_asset_group: {
        method: "POST", title: "创建素材组（V4）", path: "?Action=CreateAssetGroup",
        fields: [
          { name: "name", label: "Name 名称", type: "text", required: true },
          { name: "description", label: "Description 描述", type: "text" },
          { name: "group_type", label: "GroupType 类型", type: "text", default: "AIGC" },
          { name: "project_name", label: "ProjectName 项目", type: "text", default: "default" },
        ],
      },
      list_asset_groups: {
        method: "POST", title: "查询素材组列表（V4）", path: "?Action=ListAssetGroups",
        fields: [
          { name: "group_type", label: "Filter.GroupType", type: "text" },
          { name: "name", label: "Filter.Name 模糊搜索", type: "text" },
          { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "逗号或换行分隔" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20 },
        ],
      },
      get_asset_group: {
        method: "POST", title: "获取素材组详情（V4）", path: "?Action=GetAssetGroup",
        fields: [{ name: "group_id", label: "Id 素材组ID", type: "text", required: true }],
      },
      update_asset_group: {
        method: "POST", title: "更新素材组（V4）", path: "?Action=UpdateAssetGroup",
        fields: [
          { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
          { name: "name", label: "Name 新名称", type: "text", required: true },
          { name: "description", label: "Description 新描述", type: "text" },
        ],
      },
      delete_asset_group: {
        method: "POST", title: "删除素材组（V4）", path: "?Action=DeleteAssetGroup",
        fields: [{ name: "group_id", label: "Id 素材组ID", type: "text", required: true }],
      },
      create_asset: {
        method: "POST", title: "创建/上传素材（V4）", path: "?Action=CreateAsset",
        fields: [
          { name: "group_id", label: "GroupId 素材组ID", type: "text", required: true },
          { name: "url", label: "URL 素材公网URL", type: "text", required: true },
          { name: "asset_type", label: "AssetType 类型", type: "select", options: ["Image", "Video", "Audio"], default: "Image" },
          { name: "name", label: "Name 名称", type: "text" },
          { name: "project_name", label: "ProjectName 项目", type: "text", default: "default" },
        ],
      },
      list_assets: {
        method: "POST", title: "查询素材列表（V4）", path: "?Action=ListAssets",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "逗号或换行分隔" },
          { name: "group_type", label: "Filter.GroupType", type: "text" },
          { name: "name", label: "Filter.Name", type: "text" },
          { name: "statuses", label: "Filter.Statuses", type: "list", hint: "如 Active，逗号分隔" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20 },
          { name: "sort_by", label: "SortBy", type: "select", options: ["", "CreateTime", "UpdateTime", "GroupId"] },
          { name: "sort_order", label: "SortOrder", type: "select", options: ["", "Asc", "Desc"] },
          { name: "project_name", label: "ProjectName", type: "text" },
        ],
      },
      get_asset: {
        method: "POST", title: "获取素材详情（V4）", path: "?Action=GetAsset",
        fields: [{ name: "asset_id", label: "Id 素材ID", type: "text", required: true }],
      },
      update_asset: {
        method: "POST", title: "更新素材（V4）", path: "?Action=UpdateAsset",
        fields: [
          { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
          { name: "name", label: "Name 新名称", type: "text", required: true },
        ],
      },
      delete_asset: {
        method: "POST", title: "删除素材（V4）", path: "?Action=DeleteAsset",
        fields: [{ name: "asset_id", label: "Id 素材ID", type: "text", required: true }],
      },
      get_asset_url: {
        method: "POST", title: "获取素材访问URL（V4）", path: "?Action=GetAssetUrl",
        fields: [{ name: "asset_id", label: "Id 素材ID", type: "text", required: true }],
      },
      create_visual_validate_session: {
        method: "POST", title: "创建真人认证会话（V4）", path: "?Action=CreateVisualValidateSession",
        fields: [{ name: "callback_url", label: "CallbackURL 回调地址", type: "text" }],
      },
      get_visual_validate_result: {
        method: "POST", title: "查询真人认证结果（V4）", path: "?Action=GetVisualValidateResult",
        fields: [{ name: "byted_token", label: "BytedToken 认证令牌", type: "text", required: true }],
      },
    },
  },
};

Object.assign(SCHEMA, {
  qianfan_v4_old: QIANFAN_V4_OLD_SCHEMA,
  qianfan_v4_new: QIANFAN_V4_NEW_SCHEMA,
  minimax: MINIMAX_SCHEMA,
  miaoxiang: MIAOXIANG_SCHEMA,
});
