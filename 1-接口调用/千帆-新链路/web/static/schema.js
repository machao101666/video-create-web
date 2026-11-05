// 千帆 Fire V3 调用台 schema —— 独立于 web/ 的 Fire/Fire2/K/V 调用台。
// 依据《Qianfan-Video-Fire-V3官网文档》：https://ku.baidu-int.com/knowledge/HFVrC7hq1Q/pKzJfZczuc/tBO_6R3p-S/k-Nu64KpeVFuW2
// 统一端点：https://qianfan.baidubce.com/api/v3/contents/generations/tasks
//   视频生成 = REST（POST / POST+{id} / GET 列表 / DELETE {id}）
//   素材 & 真人认证 = 同路径 + ?Action=xxx
// 字段 type: text | textarea | number | select | bool | list | json | content | note

const MODELS = ["S2.0", "S2.0-Fast", "S2.0-Mini", "S2.5"];
const RATIOS = ["", "16:9", "4:3", "1:1", "3:4", "9:16", "21:9", "adaptive"];
const RESOLUTIONS = ["", "480p", "720p", "1080p", "4k"];
const TASK_STATUSES = ["queued", "running", "succeeded", "failed", "cancelled", "expired"];
const ASSET_TYPES = ["", "Image", "Video", "Audio"];
const ASSET_STATUSES = ["Processing", "Active", "Failed"];
const GROUP_TYPES = ["", "AIGC", "LivenessFace"];
const SORTS = ["", "CreateTime", "UpdateTime"];
const ORDERS = ["", "Desc", "Asc"];

const PROJECT = { name: "project_name", label: "ProjectName", type: "text", hint: "默认 default" };

const SCHEMA = {
  qianfanv3: {
    label: "千帆 Fire V3（S2.0 / S2.5）",
    auth: [
      { name: "api_key", label: "API Key", type: "text", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
    ],
    actions: {
      // ==================== 视频生成（REST） ====================
      create_task: {
        method: "POST", title: "创建视频生成任务",
        path: "/api/v3/contents/generations/tasks",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "S2.0", options: MODELS,
            hint: "S2.0 支持至 4k；S2.5 支持至 1080p；S2.0-Fast/Mini 支持至 720p" },
          { name: "content", label: "content 内容数组", type: "content", required: true,
            hint: "文本/图片/视频/音频可组合；图片 url 支持公网 URL / Base64 / asset://素材ID；不支持直接传含真人人脸的参考图，需走真人认证素材" },
          { name: "ratio", label: "ratio 画面比例", type: "select", options: RATIOS, hint: "默认 adaptive" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: RESOLUTIONS, hint: "默认 720p" },
          { name: "duration", label: "duration 时长(秒)", type: "number",
            hint: "与 frames 二选一，frames 优先；S2.0 [4,15]、S2.5 [4,30]，-1=智能选择" },
          { name: "frames", label: "frames 帧数", type: "number", hint: "优先于 duration，用于生成小数秒视频" },
          { name: "generate_audio", label: "generate_audio 生成有声视频", type: "bool", hint: "默认 true" },
          { name: "return_last_frame", label: "return_last_frame 返回尾帧", type: "bool", hint: "默认 false" },
          { name: "watermark", label: "watermark 水印", type: "bool", hint: "默认 false（true 时右下角「AI 生成」）" },
          { name: "output_format", label: "output_format 输出格式", type: "select", options: ["", "mp4", "mov"],
            hint: "默认 mp4；mov 仅 S2.5" },
          { name: "omni_reference_task_type", label: "omni_reference_task_type", type: "select",
            options: ["", "auto", "reference", "edit", "extend"], hint: "仅 S2.5，默认 auto" },
          { name: "execution_expires_after", label: "execution_expires_after 超时(秒)", type: "number",
            hint: "[3600,259200]，默认 172800(48h)" },
          { name: "priority", label: "priority 优先级", type: "number", hint: "默认 0，越大越优先" },
          { name: "callback_url", label: "callback_url 回调地址", type: "text", hint: "任务状态变化时 POST 推送" },
          { name: "tools", label: "tools 工具配置(JSON)", type: "json",
            hint: '如 [{"type":"web_search"}]：开启联网搜索' },
        ],
      },
      query_task: {
        method: "GET", title: "查询视频生成任务",
        path: "/api/v3/contents/generations/tasks/{id}",
        fields: [{ name: "task_id", label: "id 任务ID", type: "text", required: true }],
      },
      list_tasks: {
        method: "GET", title: "查询视频生成任务列表",
        path: "/api/v3/contents/generations/tasks",
        fields: [
          { name: "page_num", label: "page_num", type: "number", default: 1, hint: "默认 1" },
          { name: "page_size", label: "page_size", type: "number", default: 20, hint: "默认 20" },
          { name: "status", label: "filter.status", type: "select", options: [""].concat(TASK_STATUSES) },
          { name: "model", label: "filter.model", type: "select", options: [""].concat(MODELS) },
          { name: "task_ids", label: "filter.task_ids", type: "list", hint: "多个任务ID，逗号或换行分隔" },
        ],
      },
      delete_task: {
        method: "DELETE", title: "取消 / 删除视频生成任务",
        path: "/api/v3/contents/generations/tasks/{id}",
        fields: [
          { name: "task_id", label: "id 任务ID", type: "text", required: true },
          { type: "note", hint: "queued→取消(cancelled)；succeeded/failed/expired→删除(不可再查询)；running/cancelled 不支持。" },
        ],
      },

      // ==================== 素材组（Action） ====================
      create_asset_group: {
        method: "POST", title: "创建素材资产组合（AIGC 虚拟组）",
        path: "/api/v3/contents/generations/tasks?Action=CreateAssetGroup",
        fields: [
          { name: "name", label: "Name 名称", type: "text" },
          { name: "description", label: "Description 描述", type: "text" },
          { name: "group_type", label: "GroupType", type: "select", options: ["AIGC"], default: "AIGC",
            hint: "只能建 AIGC 虚拟组；真人组请用「建立真人认证会话」" },
          PROJECT,
          { type: "note", hint: "返回 Result.Id = 新建素材组 ID。" },
        ],
      },
      get_asset_group: {
        method: "POST", title: "查询素材资产组合信息",
        path: "/api/v3/contents/generations/tasks?Action=GetAssetGroup",
        fields: [
          { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
          PROJECT,
        ],
      },
      list_asset_groups: {
        method: "POST", title: "查询素材资产组合列表",
        path: "/api/v3/contents/generations/tasks?Action=ListAssetGroups",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "多个组ID，逗号或换行分隔" },
          { name: "group_type", label: "Filter.GroupType", type: "select", options: GROUP_TYPES,
            hint: "AIGC 虚拟组 / LivenessFace 真人组" },
          { name: "name", label: "Filter.Name 模糊", type: "text" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20, hint: "1~100" },
          { name: "sort_by", label: "SortBy", type: "select", options: SORTS },
          { name: "sort_order", label: "SortOrder", type: "select", options: ORDERS },
          PROJECT,
        ],
      },
      update_asset_group: {
        method: "POST", title: "更新素材资产组合信息",
        path: "/api/v3/contents/generations/tasks?Action=UpdateAssetGroup",
        fields: [
          { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
          { name: "name", label: "Name 新名称", type: "text" },
          { name: "description", label: "Description 新描述", type: "text" },
          PROJECT,
          { type: "note", hint: "Name 与 Description 至少填一个。" },
        ],
      },
      delete_asset_group: {
        method: "POST", title: "删除素材资产组合",
        path: "/api/v3/contents/generations/tasks?Action=DeleteAssetGroup",
        fields: [
          { name: "group_id", label: "Id 素材组ID", type: "text", required: true },
          PROJECT,
          { type: "note", hint: "删除可能涉及组内素材及关联资源，不可撤销。" },
        ],
      },

      // ==================== 素材（Action） ====================
      create_asset: {
        method: "POST", title: "创建素材资产",
        path: "/api/v3/contents/generations/tasks?Action=CreateAsset",
        fields: [
          { name: "group_id", label: "GroupId 所属组", type: "text", required: true,
            hint: "虚拟组或已认证真人组 ID" },
          { name: "url", label: "URL 公网可访问地址", type: "text", required: true },
          { name: "asset_type", label: "AssetType", type: "select", options: ["", "Image", "Video", "Audio"],
            hint: "默认 Image" },
          { name: "name", label: "Name 显示名", type: "text" },
          PROJECT,
          { type: "note", hint: "返回的 Id 仅代表提交成功，需用「查询素材资产信息」轮询到 Status=Active 才可用于生成。" },
        ],
      },
      get_asset: {
        method: "POST", title: "查询素材资产信息",
        path: "/api/v3/contents/generations/tasks?Action=GetAsset",
        fields: [
          { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
          PROJECT,
          { type: "note", hint: "建议每 5 秒轮询一次，Status 变为 Active / Failed 后停止。" },
        ],
      },
      list_assets: {
        method: "POST", title: "查询素材资产列表",
        path: "/api/v3/contents/generations/tasks?Action=ListAssets",
        fields: [
          { name: "group_ids", label: "Filter.GroupIds", type: "list", hint: "不传时查询当前可见素材" },
          { name: "statuses", label: "Filter.Statuses", type: "list",
            hint: "Processing / Active / Failed，逗号或换行分隔" },
          { name: "name", label: "Filter.Name 模糊", type: "text" },
          { name: "page_number", label: "PageNumber", type: "number", default: 1 },
          { name: "page_size", label: "PageSize", type: "number", default: 20, hint: "1~100" },
          { name: "sort_by", label: "SortBy", type: "select", options: SORTS },
          { name: "sort_order", label: "SortOrder", type: "select", options: ORDERS },
          PROJECT,
        ],
      },
      update_asset: {
        method: "POST", title: "更新素材资产信息",
        path: "/api/v3/contents/generations/tasks?Action=UpdateAsset",
        fields: [
          { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
          { name: "name", label: "Name 新名称", type: "text" },
          PROJECT,
        ],
      },
      delete_asset: {
        method: "POST", title: "删除素材资产",
        path: "/api/v3/contents/generations/tasks?Action=DeleteAsset",
        fields: [
          { name: "asset_id", label: "Id 素材ID", type: "text", required: true },
          PROJECT,
          { type: "note", hint: "涉及关联资源，不可撤销。" },
        ],
      },

      // ==================== 真人认证（Action） ====================
      create_visual_validate_session: {
        method: "POST", title: "建立真人认证会话",
        path: "/api/v3/contents/generations/tasks?Action=CreateVisualValidateSession",
        fields: [
          { name: "name", label: "Name 真人素材组名称", type: "text" },
          { name: "description", label: "Description 组描述", type: "text" },
          PROJECT,
          { type: "note", hint: "返回 Result{Id(占位组，不代表通过), H5Link, BytedToken}。把 H5Link 做成二维码，交真人手机完成活体认证；再用 BytedToken 调「查询真人认证结果」。" },
        ],
      },
      get_visual_validate_result: {
        method: "POST", title: "查询真人认证结果",
        path: "/api/v3/contents/generations/tasks?Action=GetVisualValidateResult",
        fields: [
          { name: "byted_token", label: "BytedToken", type: "text", required: true,
            hint: "建立会话返回的凭证；非空、≤255 字节" },
          PROJECT,
          { type: "note", hint: "HTTP 200=成功(Result.GroupId，与建立会话的 Id 一致)；404=尚未完成(非失败，继续轮询)；400=失败或已过期。" },
        ],
      },
    },
  },

  // ==================== 千帆 Video V4 Max ====================
  // 端点与前缀不同于 Fire V3：/video/generations/...（非 /api/v3/contents/...）
  qianfanv4max: {
    label: "千帆 Video V4 Max（qianfan-video-v4-max）",
    auth: [
      { name: "api_key", label: "API Key", type: "text", hint: "Bearer 鉴权，形如 bce-v3/ALTAK-xxx" },
      { name: "base_url", label: "Base URL", type: "text", default: "https://qianfan.baidubce.com" },
    ],
    actions: {
      create_task: {
        method: "POST", title: "创建视频生成任务",
        path: "/video/generations/qianfan-video/mseries",
        fields: [
          { name: "model", label: "model", type: "select", required: true, default: "qianfan-video-v4-max",
            options: ["qianfan-video-v4-max"] },
          { name: "content", label: "content 内容数组", type: "content", required: true,
            hint: "仅支持 文本 + 图片(first_frame 首帧 / last_frame 尾帧)；不支持多模态参考（参考图/参考视频/参考音频）" },
          { name: "duration", label: "duration 时长(s)", type: "number", required: true, hint: "必选，整数，5~15" },
          { name: "resolution", label: "resolution 分辨率", type: "select", options: ["", "480P", "768P"], hint: "仅 480P / 768P" },
          { name: "ratio", label: "ratio 画面比例", type: "select",
            options: ["", "adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
            hint: "默认 adaptive；文生视频必填且不能 adaptive；图生视频恒为 adaptive" },
          { name: "aigc_watermark", label: "aigc_watermark AIGC 水印", type: "bool", hint: "默认 false" },
        ],
      },
      query_task: {
        method: "GET", title: "查询视频生成任务",
        path: "/video/generations?task_id=",
        fields: [
          { name: "task_id", label: "task_id", type: "text", required: true },
          { type: "note", hint: "返回 task{ id, model, status, error{code,message}, created_at, updated_at, content.url, resolution, duration, usage, ratio, task_type, modality }" },
        ],
      },
      list_tasks: {
        method: "GET", title: "查询视频生成任务列表",
        path: "/video/generations?page_num=&page_size=&filter.*",
        fields: [
          { name: "page_num", label: "page_num", type: "number", hint: "从 1 开始" },
          { name: "page_size", label: "page_size", type: "number", hint: "默认 20" },
          { name: "status", label: "filter.status", type: "select",
            options: ["", "queued", "running", "succeeded", "failed", "cancelled"] },
          { name: "model", label: "filter.model", type: "text", hint: "如 qianfan-video-v4-max" },
          { name: "task_type", label: "filter.task_type", type: "select",
            options: ["", "generation", "h3_context_ir", "regeneration"] },
          { name: "task_ids", label: "filter.task_ids", type: "list", hint: "多个任务ID，逗号或换行分隔" },
        ],
      },
    },
  },
};
