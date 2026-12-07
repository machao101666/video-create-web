// 独立导航配置：docs 填会话确认的官方链接；actions/models 可按文档明确覆盖。
// 未声明模型归属的通用接口单列，避免将通用功能误认成每个模型的能力。
function modelSections(provider, options = {}) {
  const actions = SCHEMA[provider]?.actions || {};
  const models = [...new Set(Object.values(actions).flatMap(a =>
    a.fields.find(f => f.name === "model" && f.type === "select")?.options || []
  ))].filter(Boolean).filter(model => !(options.exclude || []).includes(model));
  return models.map(model => ({
    id: model, label: model, provider, models: [model],
    docs: options.docs?.[model] || (provider === "vidu"
      ? "https://platform.vidu.cn/docs/api-reference/video-models/vidu-q1/reference-to-video"
      : provider === "minimax"
        ? "https://platform.minimax.io/docs/api-reference/video-generation-v2-create"
        : "https://klingai.com/document-api/api/video/4-0/image-to-video"),
    actions: Object.keys(actions).filter(key => {
      if ((options.common || []).includes(key)) return true;
      const field = actions[key].fields.find(f => f.name === "model");
      return field?.options?.includes(model) ||
        (provider === "vidu" && key === "query_task") ||
        (provider === "kling" && ["query_tasks", "list_tasks"].includes(key));
    }),
  }));
}

const NAVIGATION = [
  { id: "qianfan_old", label: "千帆（老链路）", sections: [
    { id: "qianfan_k", label: "K系列", provider: "qianfan_k", docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/ymn5s3qil" },
    { id: "qianfan_v", label: "V系列", provider: "qianfan_v", docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/Vmv4z33e7" },
    { id: "qianfan", label: "fire&fire2", provider: "qianfan", docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/amrysjm7y" },
    { id: "qianfan_v4_old", label: "v4系列", provider: "qianfan_v4_old", docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/Ymsoa1uer" },
  ] },
  { id: "qianfan_new", label: "千帆（新链路）", sections: [
    { id: "qianfanv3", label: "fire系列", provider: "qianfanv3", docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/xmvhvbxmw" },
    { id: "qianfan_k40", label: "K4.0", provider: "qianfan_k40", docs: null },
    { id: "qianfan_v4_new", label: "V4系列", provider: "qianfan_v4_new", docs: "https://cloud.baidu.com/doc/qianfan-multimodal/s/jmv84prp9" },
  ] },
  { id: "seedance", label: "火山方舟seedance（原厂）", sections: [
    { id: "seedance", label: "Seedance系列", provider: "seedance", docs: "https://ark.volcengine.com/region:cn-beijing/docs/create-video-generation-task-api" },
  ] },
  { id: "kling", label: "可灵kling（原厂）", sections: [
    { id: "kling-4.0", label: "kling-4.0", provider: "kling", docs: "https://klingai.com/document-api/api/video/4-0/image-to-video",
      actions: Object.keys(SCHEMA.kling.actions).filter(key => key.startsWith("v40_")) },
    ...modelSections("kling", { exclude: ["kling-4.0"], common: ["query_tasks", "list_tasks"] }),
    ...[
      ["kling_elements", "主体管理", ["create_element", "get_element", "list_elements", "list_preset_elements", "delete_element"]],
      ["kling_voices", "音色管理", ["create_voice", "get_voice", "list_voices", "list_preset_voices", "delete_voice"]],
      ["kling_avatar", "数字人", ["create_avatar", "get_avatar", "list_avatar"]],
      ["kling_audio", "音频生成", ["create_audio", "get_audio", "list_audio"]],
    ].map(([id, label, actions]) => ({ id, label, provider: "kling", actions,
      docs: "https://klingai.com/document-api/api/video/4-0/image-to-video" })),
    { id: "kling_common", label: "通用任务", provider: "kling", docs: "https://klingai.com/document-api/api/video/4-0/image-to-video",
      actions: Object.keys(SCHEMA.kling.actions).filter(key =>
        ["query_tasks", "list_tasks"].includes(key)) },
  ] },
  { id: "vidu", label: "vidu（原厂）", sections: [...modelSections("vidu", { docs: {
    "viduq4-preview": "https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/image-to-video",
  } }),
    { id: "vidu_unknown", label: "通用任务", provider: "vidu", actions: ["query_task"],
      docs: "https://platform.vidu.cn/docs/api-reference/video-models/vidu-q1/reference-to-video" }] },
  { id: "minimax", label: "minimax（原厂）", sections: modelSections("minimax", {
    common: ["query_task", "list_tasks", "delete_task"],
  }) },
  { id: "miaoxiang", label: "百度蒸汽机（原厂）", sections: [
    { id: "miaoxiang", label: "妙想视频与图像", provider: "miaoxiang",
      docs: null },
  ] },
  { id: "supplier", label: "供应商", sections: [
    { id: "daxin", label: "达信数科", provider: "daxin", docs: null },
    { id: "transfer", label: "星枢无极", provider: "transfer", docs: null },
  ] },
];

// 按 action 明确分类，未列出的接口仍显示在“其他接口”，不会丢失。
const NAVIGATION_FEATURES = [
  { id: "all", label: "全部接口" },
  { id: "video", label: "视频", actions: [
    "create_task", "query_task", "list_tasks", "delete_task", "create_video_task",
    "create_fire_task", "create_fire2_task", "list_fire2_tasks",
    "query_video_task", "delete_video_task", "create_text2video", "create_img2video",
    "create_image2video", "create_start_end2video", "create_reference2video",
    "create_q4_img2video", "create_q4_reference2video",
    "create_omni", "create_motion_control", "create_lipsync",
    "create_k30_text2video", "create_k30_img2video", "query_tasks", "list_tasks",
    "v40_text2video", "v40_image2video", "v40_omni_video", "v40_query_tasks", "v40_list_tasks",
  ] },
  { id: "element", label: "主体", actions: [
    "create_element", "get_element", "list_elements", "list_preset_elements", "delete_element",
    "v40_create_element", "v40_get_element", "v40_list_elements", "v40_list_preset_elements", "v40_delete_element",
  ] },
  { id: "voice", label: "音色", actions: [
    "create_voice", "get_voice", "list_voices", "list_preset_voices", "delete_voice",
    "query_voice_task", "list_voice_tasks", "query_preset_voice_task", "delete_voice_task",
    "v40_create_voice", "v40_get_voice", "v40_list_voices", "v40_list_preset_voices", "v40_delete_voice",
  ] },
  { id: "avatar", label: "数字人", actions: ["create_avatar", "get_avatar", "list_avatar"] },
  { id: "audio", label: "音频", actions: ["create_audio", "get_audio", "list_audio"] },
  { id: "image", label: "图像", actions: ["create_text_to_image", "create_image_to_image"] },
  { id: "assets", label: "素材库", actions: [
    "create_asset_group", "get_asset_group", "list_asset_groups", "update_asset_group", "delete_asset_group",
    "create_asset", "get_asset", "list_assets", "update_asset", "delete_asset", "get_asset_url",
  ] },
  { id: "verification", label: "真人认证", actions: ["create_visual_validate_session", "get_visual_validate_result"] },
  { id: "other", label: "其他接口" },
];
