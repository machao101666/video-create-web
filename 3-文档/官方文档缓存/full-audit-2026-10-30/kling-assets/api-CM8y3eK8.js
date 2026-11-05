const e={name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data exchange format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},t={name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API Authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}},n={en:"Task query is a platform-level general API, applicable to all Kling solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"},a=[{en:"- A request query parameter; append the value after the `?` in the request URL.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- You must choose one and only one of the two ID types, task_ids and external_task_ids; they cannot be used at the same time.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Batch query is supported, with up to 20 tasks queried at the same time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}],s={title:{en:"Video Commerce",zh:"\u53E3\u64AD\u5E26\u8D27"},endpoints:[{id:"create-video-commerce",method:"POST",path:"/solutions/talking_agent",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},notices:[{en:"The mode is decided by whether `contents` carries product information: with product information the request runs in Product Voiceover mode, without it in Creator Voiceover mode.",zh:"\u6A21\u5F0F\u7531 `contents` \u4E2D\u662F\u5426\u5305\u542B\u5546\u54C1\u5185\u5BB9\u81EA\u52A8\u5206\u6D41\uFF1A\u5E26\u5546\u54C1\u5185\u5BB9\u8D70\u53E3\u64AD\u5E26\u8D27\uFF0C\u4E0D\u5E26\u5546\u54C1\u5185\u5BB9\u8D70\u8FBE\u4EBA\u53E3\u64AD\u3002"}],headers:[e,t],requestBody:[{name:"contents",type:"array",required:!0,description:{en:"The collection of input materials, including the avatar, product images, product copy, and the speech script.",zh:"\u8F93\u5165\u7684\u7D20\u6750\u5408\u96C6\uFF0C\u5305\u62EC\u4EBA\u7269\u5F62\u8C61\u3001\u5546\u54C1\u56FE\u7247\u3001\u5546\u54C1\u6587\u6848\u4E0E\u53E3\u64AD\u7A3F\u3002"},notes:[{en:`- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"contents": [
  {
    "type": "avatar_image",
    "url": "https://cdn.example.com/person.jpg"
  },
  {
    "type": "ref_image",
    "url": "https://cdn.example.com/1.jpg"
  },
  {
    "type": "goods_title",
    "text": "string"
  },
  {
    "type": "speech_script",
    "text": "string"
  }
]
\`\`\``,zh:`- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"contents": [
  {
    "type": "avatar_image",
    "url": "https://cdn.example.com/person.jpg"
  },
  {
    "type": "ref_image",
    "url": "https://cdn.example.com/1.jpg"
  },
  {
    "type": "goods_title",
    "text": "JBL GO 4 \u4FBF\u643A\u84DD\u7259\u97F3\u7BB1"
  },
  {
    "type": "speech_script",
    "text": "\u5468\u672B\u51FA\u95E8\uFF0C\u6211\u4E0D\u592A\u60F3\u5E26\u4E00\u5806\u590D\u6742\u8BBE\u5907\u3002"
  }
]
\`\`\``},{en:"- Image entries carry the material through `url`; text entries carry it through `text`.",zh:"- \u56FE\u7247\u7C7B\u6761\u76EE\u901A\u8FC7 `url` \u4F20\u7D20\u6750\uFF0C\u6587\u672C\u7C7B\u6761\u76EE\u901A\u8FC7 `text` \u4F20\u5185\u5BB9\u3002"},{en:"- The avatar source is an either/or choice: upload an avatar with `avatar_image` (exactly 1, `settings.voice_id` required), or pick a library avatar with `avatar_id` (exactly 1, `settings.voice_id` must not be passed).",zh:"- \u4EBA\u7269\u6765\u6E90\u4E8C\u9009\u4E00\uFF1A\u4E0A\u4F20\u4EBA\u7269\u7528 `avatar_image`\uFF08\u6070\u597D 1 \u6761\uFF0C`settings.voice_id` \u5FC5\u586B\uFF09\uFF0C\u6216\u4F7F\u7528\u5F62\u8C61\u5E93\u4EBA\u7269\u7528 `avatar_id`\uFF08\u6070\u597D 1 \u6761\uFF0C\u7981\u6B62\u4F20 `settings.voice_id`\uFF09\u3002"},{en:"- Product information covers `ref_image` / `goods_title` / `goods_price` / `goods_target_audience` / `goods_selling_point`. Once any of them is present, the request runs in Product Voiceover mode and requires at least 1 `ref_image` plus exactly 1 non-empty `goods_title`.",zh:"- \u5546\u54C1\u5185\u5BB9\u5305\u62EC `ref_image` / `goods_title` / `goods_price` / `goods_target_audience` / `goods_selling_point`\u3002\u4E00\u65E6\u51FA\u73B0\u4EFB\u610F\u4E00\u9879\u5373\u8D70\u53E3\u64AD\u5E26\u8D27\u6A21\u5F0F\uFF0C\u6B64\u65F6 `ref_image` \u81F3\u5C11 1 \u5F20\u3001`goods_title` \u6070\u597D 1 \u6761\u4E14\u975E\u7A7A\u3002"},{en:"- `speech_script` is required: exactly 1 non-empty entry in both modes.",zh:"- `speech_script` \u4E3A\u5FC5\u586B\u9879\uFF1A\u4E24\u79CD\u6A21\u5F0F\u4E0B\u5747\u9700\u6070\u597D 1 \u6761\u4E14\u975E\u7A7A\u3002"},{en:"- Speech rate adjustment is not yet supported in Product Voiceover mode: do not pass `settings.speech_rate` in this mode, otherwise a parameter validation error is returned.",zh:"- \u53E3\u64AD\u5E26\u8D27\u6A21\u5F0F\u6682\u4E0D\u652F\u6301\u8BED\u901F\u8C03\u8282\uFF1A\u8BE5\u6A21\u5F0F\u4E0B\u8BF7\u52FF\u4F20\u5165 `settings.speech_rate`\uFF0C\u4F20\u5165\u5C06\u8FD4\u56DE\u53C2\u6570\u6821\u9A8C\u9519\u8BEF\u3002"}],children:[{name:"type",type:"string",required:!0,description:{en:"Material type. Supported: avatar, product images, product copy, and the speech script.",zh:"\u7D20\u6750\u7C7B\u578B\u3002\u652F\u6301\uFF1A\u4EBA\u7269\u5F62\u8C61\u3001\u5546\u54C1\u56FE\u7247\u3001\u5546\u54C1\u6587\u6848\u3001\u53E3\u64AD\u7A3F\u3002"},enum:["avatar_image","avatar_id","ref_image","goods_title","goods_price","goods_target_audience","goods_selling_point","speech_script"],notes:[{en:"- Enum values: `avatar_image`, `avatar_id`, `ref_image`, `goods_title`, `goods_price`, `goods_target_audience`, `goods_selling_point`, `speech_script`.",zh:"- \u679A\u4E3E\u503C\uFF1A`avatar_image`\u3001`avatar_id`\u3001`ref_image`\u3001`goods_title`\u3001`goods_price`\u3001`goods_target_audience`\u3001`goods_selling_point`\u3001`speech_script`\u3002"}],enumDescriptions:[{value:"avatar_image",description:{en:"Uploaded avatar image.",zh:"\u4E0A\u4F20\u7684\u4EBA\u7269\u56FE\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "avatar_image", // Uploaded avatar image; either this or avatar_id\n  "url": "https://cdn.example.com/person.jpg" // Material content, provided via url or base64; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "avatar_image", // \u4E0A\u4F20\u7684\u4EBA\u7269\u56FE\u6807\u8BC6\uFF1B\u4E0E avatar_id \u4E8C\u9009\u4E00\n  "url": "https://cdn.example.com/person.jpg" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7 url \u6216 base64 \u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Supported image formats: .jpg / .jpeg / .png / .webp.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png / .webp\u3002"},{en:"- The image file size must not exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB\u3002"},{en:"- The image width and height must be no less than 300px, and the aspect ratio must be between 1:2.5 and 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4\u3002"},{en:"- Task-level input: exactly 1 entry, and the material must be submitted again for every task.",zh:"- \u4EFB\u52A1\u7EA7\u8F93\u5165\uFF1A\u6070\u597D 1 \u6761\uFF0C\u4E14\u6BCF\u6B21\u4EFB\u52A1\u90FD\u9700\u91CD\u65B0\u63D0\u4EA4\u7D20\u6750\u3002"},{en:"- When uploading an avatar image, `settings.voice_id` is required.",zh:"- \u4E0A\u4F20\u4EBA\u7269\u56FE\u65F6\uFF0C`settings.voice_id` \u5FC5\u586B\u3002"},{en:"- Use a single-person image with a clear frontal face and an unobstructed mouth area. Avoid group photos, profile views, heavy occlusion, sunglasses, and strong filters.",zh:"- \u5EFA\u8BAE\u4F7F\u7528\u5355\u4EBA\u3001\u6B63\u8138\u6E05\u6670\u3001\u5634\u90E8\u65E0\u906E\u6321\u7684\u7D20\u6750\uFF0C\u907F\u514D\u591A\u4EBA\u5408\u5F71\u3001\u4FA7\u8138\u3001\u5F3A\u906E\u6321\u3001\u58A8\u955C\u6216\u5F3A\u6EE4\u955C\u3002"}]},{value:"avatar_id",description:{en:"Library avatar ID.",zh:"\u5F62\u8C61\u5E93\u4EBA\u7269 ID\u3002"},notes:[{en:`- Defined in JSON format, as follows:
\`\`\`json
{
  "type": "avatar_id", // Library avatar ID; either this or avatar_image
  "text": "string" // Avatar ID from the platform's pre-imported avatar library, no more than 128 characters; required
}
\`\`\``,zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "avatar_id", // \u5F62\u8C61\u5E93\u4EBA\u7269\u6807\u8BC6\uFF1B\u4E0E avatar_image \u4E8C\u9009\u4E00\n  "text": "string" // \u5E73\u53F0\u9884\u5148\u5BFC\u5165\u7684\u5F62\u8C61\u5E93\u4EBA\u7269 ID\uFF0C\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 128 \u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Only IDs from the platform's pre-imported avatar list are accepted; exactly 1 entry. Custom library avatars are not supported for now.",zh:"- \u53EA\u63A5\u53D7\u5E73\u53F0\u9884\u5148\u5BFC\u5165\u7684\u56FA\u5B9A\u5F62\u8C61\u5217\u8868\u4E2D\u7684 ID\uFF1B\u6070\u597D 1 \u6761\uFF0C\u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u5F62\u8C61\u5E93\u4EBA\u7269\u3002"},{en:"- A library avatar comes with its own voice, so `settings.voice_id` must not be passed.",zh:"- \u5F62\u8C61\u5E93\u4EBA\u7269\u81EA\u5E26\u97F3\u8272\uFF0C\u56E0\u6B64\u7981\u6B62\u4F20 `settings.voice_id`\u3002"},{en:`- Set the text field to one of the following avatar IDs. The list is updated as the platform publishes new avatars.

| avatar_id | Name | Gender | Age |
| --- | --- | --- | --- |
| avatar_eva_female | Eva | Female | 18 |
| avatar_oliver_male | Oliver | Male | 30 |
| avatar_elena_female | Elena | Female | 30 |
| avatar_adam_male | Adam | Male | 25 |
| avatar_anna_female | Anna | Female | 25 |
| avatar_rajput_male | Rajput | Male | 40 |
| avatar_mia_female | Mia | Female | 28 |
| avatar_river_male | River | Male | 27 |
| avatar_marcus_male | Marcus | Male | 35 |
| avatar_vivian_female | Vivian | Female | 23 |
| avatar_lee_male | Lee | Male | 28 |
| avatar_toto_cartoon | Toto (cartoon) | Male | 15 |`,zh:`- text \u5B57\u6BB5\u586B\u5165\u4EE5\u4E0B\u5F62\u8C61 ID \u4E4B\u4E00\uFF0C\u6E05\u5355\u4F1A\u968F\u5E73\u53F0\u4E0A\u67B6\u60C5\u51B5\u66F4\u65B0\u3002

| avatar_id | \u59D3\u540D | \u6027\u522B | \u5E74\u9F84 |
| --- | --- | --- | --- |
| avatar_vivian_female | Vivian\uFF08\u4F73\u4F73\uFF09 | \u5973 | 23 |
| avatar_lee_male | Lee\uFF08\u674E\u9633\uFF09 | \u7537 | 28 |
| avatar_chenjing_female | \u9648\u9759 | \u5973 | 30 |
| avatar_zhaochen_male | \u8D75\u6668 | \u7537 | 25 |
| avatar_wanglei_male | \u738B\u78CA | \u7537 | 45 |
| avatar_eva_female | Eva | \u5973 | 18 |
| avatar_oliver_male | Oliver | \u7537 | 30 |
| avatar_elena_female | Elena | \u5973 | 30 |
| avatar_adam_male | Adam | \u7537 | 25 |
| avatar_anna_female | Anna | \u5973 | 25 |
| avatar_rajput_male | Rajput | \u7537 | 40 |
| avatar_mia_female | Mia | \u5973 | 28 |
| avatar_river_male | River | \u7537 | 27 |
| avatar_marcus_male | Marcus | \u7537 | 35 |
| avatar_toto_cartoon | Toto\uFF08\u5361\u901A\uFF09 | \u7537 | 15 |`}]},{value:"ref_image",description:{en:"Product image.",zh:"\u5546\u54C1\u56FE\u7247\u3002"},notes:[{en:`- Defined in JSON format, as follows:
\`\`\`json
{
  "type": "ref_image", // Product image; required when product information is provided
  "url": "https://cdn.example.com/1.jpg" // Material content, provided via url or base64; required
},
{
  "type": "ref_image",
  "url": "https://cdn.example.com/2.jpg"
}
\`\`\``,zh:`- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A
\`\`\`json
{
  "type": "ref_image", // \u5546\u54C1\u56FE\u7247\u6807\u8BC6\uFF1B\u4F20\u5165\u5546\u54C1\u5185\u5BB9\u65F6\u5FC5\u586B
  "url": "https://cdn.example.com/1.jpg" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7 url \u6216 base64 \u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u5FC5\u586B
},
{
  "type": "ref_image",
  "url": "https://cdn.example.com/2.jpg"
}
\`\`\``},{en:"- Supported image formats: .jpg / .jpeg / .png / .webp.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png / .webp\u3002"},{en:"- The image file size must not exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB\u3002"},{en:"- The image width and height must be no less than 300px, and the aspect ratio must be between 1:2.5 and 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4\u3002"},{en:"- Up to 5 product images can be uploaded at the same time. In Product Voiceover mode at least 1 is required.",zh:"- \u6700\u591A\u652F\u6301\u540C\u65F6\u4E0A\u4F20 5 \u5F20\u5546\u54C1\u56FE\u7247\u3002\u53E3\u64AD\u5E26\u8D27\u6A21\u5F0F\u4E0B\u81F3\u5C11\u9700\u8981 1 \u5F20\u3002"},{en:"- Product images should be centered, on a clean background, with even lighting. Providing several angles (front, side, detail) helps the system generate richer product shots.",zh:"- \u5546\u54C1\u56FE\u5EFA\u8BAE\u4E3B\u4F53\u5C45\u4E2D\u3001\u80CC\u666F\u5E72\u51C0\u3001\u5149\u7EBF\u5747\u5300\u3002\u63D0\u4F9B\u6B63\u9762\u3001\u4FA7\u9762\u3001\u7EC6\u8282\u7B49\u591A\u4E2A\u89D2\u5EA6\uFF0C\u6709\u52A9\u4E8E\u7CFB\u7EDF\u751F\u6210\u66F4\u4E30\u5BCC\u7684\u8D27\u54C1\u955C\u5934\u3002"}]},{value:"goods_title",description:{en:"Product title.",zh:"\u5546\u54C1\u6807\u9898\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "goods_title", // Product title; required when product information is provided, exactly 1 entry\n  "text": "string" // Text prompt content, the content length must not exceed 500 characters; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "goods_title", // \u5546\u54C1\u6807\u9898\u6807\u8BC6\uFF1B\u4F20\u5165\u5546\u54C1\u5185\u5BB9\u65F6\u5FC5\u586B\uFF0C\u4E14\u6070\u597D 1 \u6761\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 500 \u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'}]},{value:"goods_price",description:{en:"Product price.",zh:"\u5546\u54C1\u4EF7\u683C\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "goods_price", // Product price; optional, at most 1 entry\n  "text": "399 CNY" // Text prompt content, the content length must not exceed 256 characters\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "goods_price", // \u5546\u54C1\u4EF7\u683C\u6807\u8BC6\uFF1B\u9009\u586B\uFF0C\u6700\u591A 1 \u6761\n  "text": "399\u5143" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 256 \u4E2A\u5B57\u7B26\n}\n```'}]},{value:"goods_target_audience",description:{en:"Target audience of the product.",zh:"\u5546\u54C1\u76EE\u6807\u4EBA\u7FA4\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "goods_target_audience", // Target audience; optional, up to 20 entries\n  "text": "Campers" // Text prompt content, the content length of each entry must not exceed 200 characters\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "goods_target_audience", // \u5546\u54C1\u76EE\u6807\u4EBA\u7FA4\u6807\u8BC6\uFF1B\u9009\u586B\uFF0C\u6700\u591A 20 \u6761\n  "text": "\u9732\u8425\u4EBA\u7FA4" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5355\u6761\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 200 \u4E2A\u5B57\u7B26\n}\n```'}]},{value:"goods_selling_point",description:{en:"Product selling point.",zh:"\u5546\u54C1\u5356\u70B9\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "goods_selling_point", // Product selling point; optional, up to 20 entries\n  "text": "IP67 dust and water resistance" // Text prompt content, the content length of each entry must not exceed 500 characters\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "goods_selling_point", // \u5546\u54C1\u5356\u70B9\u6807\u8BC6\uFF1B\u9009\u586B\uFF0C\u6700\u591A 20 \u6761\n  "text": "IP67\u7EA7\u9632\u5C18\u9632\u6C34" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5355\u6761\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 500 \u4E2A\u5B57\u7B26\n}\n```'}]},{value:"speech_script",description:{en:"Complete speech script.",zh:"\u5B8C\u6574\u53E3\u64AD\u7A3F\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "speech_script", // Complete speech script; required, exactly 1 entry\n  "text": "string" // Text prompt content, the content length must not exceed 2000 characters; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "speech_script", // \u5B8C\u6574\u53E3\u64AD\u7A3F\u6807\u8BC6\uFF1B\u5FC5\u586B\uFF0C\u4E14\u6070\u597D 1 \u6761\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 2000 \u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Should be colloquial text that can be read aloud directly. If the script is final and must not be rewritten, set `settings.allow_polish` to false.",zh:"- \u5E94\u4E3A\u9002\u5408\u76F4\u63A5\u6717\u8BFB\u7684\u53E3\u8BED\u5316\u8868\u8FBE\u3002\u5982\u6587\u6848\u5DF2\u5B9A\u7A3F\u4E0D\u53EF\u6539\u5199\uFF0C\u53EF\u5C06 `settings.allow_polish` \u8BBE\u4E3A false\u3002"},{en:"- The duration of the finished video is decided by the system from the script and cannot be specified in the request, so the script length is the main lever on both duration and cost.",zh:"- \u6210\u7247\u65F6\u957F\u7531\u7CFB\u7EDF\u6839\u636E\u53E3\u64AD\u7A3F\u81EA\u52A8\u51B3\u5B9A\uFF0C\u4E0D\u652F\u6301\u901A\u8FC7\u8BF7\u6C42\u6307\u5B9A\uFF0C\u56E0\u6B64\u53E3\u64AD\u7A3F\u957F\u5EA6\u662F\u5F71\u54CD\u6210\u7247\u65F6\u957F\u4E0E\u8D39\u7528\u7684\u4E3B\u8981\u56E0\u7D20\u3002"}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Parameters related to the output video configuration, such as resolution, aspect ratio, voice, and speech rate.",zh:"\u8F93\u51FA\u89C6\u9891\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u5206\u8FA8\u7387\u3001\u753B\u5E45\u3001\u97F3\u8272\u3001\u8BED\u901F\u7B49\u3002"},notes:[{en:"- Field names use snake_case; camelCase aliases are also accepted (`aspectRatio`, `allowPolish`, `voiceId`, `speechRate`, `actionPrompt`, `bgmEnabled`).",zh:"- \u5B57\u6BB5\u540D\u91C7\u7528 snake_case\uFF0C\u540C\u65F6\u517C\u5BB9 camelCase \u522B\u540D\uFF08`aspectRatio`\u3001`allowPolish`\u3001`voiceId`\u3001`speechRate`\u3001`actionPrompt`\u3001`bgmEnabled`\uFF09\u3002"}],children:[{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The clarity of the generated video.",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6\u3002"},enum:["720p","1080p"],notes:[{en:`- Enum values: 720p, 1080p. Among them:
  - 720p: outputs a video with 720P clarity.
  - 1080p: outputs a video with 1080P clarity.`,zh:`- \u679A\u4E3E\u503C\uFF1A720p\u30011080p\u3002\u5176\u4E2D\uFF1A
  - 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 720P \u7684\u89C6\u9891\u3002
  - 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 1080P \u7684\u89C6\u9891\u3002`}]},{name:"aspect_ratio",type:"string",required:!1,default:"9:16",description:{en:"The aspect ratio (width:height) of the generated video.",zh:"\u751F\u6210\u89C6\u9891\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09\u3002"},enum:["9:16","16:9"],notes:[{en:"- Enum values: 9:16, 16:9.",zh:"- \u679A\u4E3E\u503C\uFF1A9:16\u300116:9\u3002"},{en:"- camelCase alias: `aspectRatio`.",zh:"- camelCase \u522B\u540D\uFF1A`aspectRatio`\u3002"}]},{name:"allow_polish",type:"boolean",required:!1,default:"false",description:{en:"Whether the system may polish the speech script.",zh:"\u662F\u5426\u5141\u8BB8\u7CFB\u7EDF\u6DA6\u8272\u53E3\u64AD\u6587\u6848\u3002"},notes:[{en:"- camelCase alias: `allowPolish`.",zh:"- camelCase \u522B\u540D\uFF1A`allowPolish`\u3002"},{en:"- Set it to false to keep the `speech_script` you submitted word for word; the system then only generates the voiceover and the visuals.",zh:"- \u8BBE\u4E3A false \u65F6\u7CFB\u7EDF\u4F1A\u9010\u5B57\u4F7F\u7528\u4F20\u5165\u7684 `speech_script`\uFF0C\u53EA\u505A\u914D\u97F3\u4E0E\u753B\u9762\u751F\u6210\uFF0C\u4E0D\u6539\u5199\u6587\u6848\u3002"}]},{name:"voice_id",type:"string",required:!1,description:{en:"The TTS voice ID.",zh:"TTS \u97F3\u8272 ID\u3002"},notes:[{en:"- camelCase alias: `voiceId`.",zh:"- camelCase \u522B\u540D\uFF1A`voiceId`\u3002"},{en:"- Required when `contents` carries `avatar_image`; must not be passed when `contents` carries `avatar_id`, because a library avatar comes with its own voice.",zh:"- `contents` \u4E2D\u4F20 `avatar_image` \u65F6\u5FC5\u586B\uFF1B\u4F20 `avatar_id` \u65F6\u7981\u6B62\u4F20\u5165\uFF0C\u5F62\u8C61\u5E93\u4EBA\u7269\u81EA\u5E26\u97F3\u8272\u3002"},{en:`- Custom voice uploads are not supported; set this field to one of the following voice IDs. The list is updated as the platform publishes new voices.

| voice_id | Voice |
| --- | --- |
| male_calm_informative | Male \xB7 Calm & Informative |
| female_clear_rational | Female \xB7 Clear & Rational |
| female_gentle_soothing | Female \xB7 Gentle & Soothing |
| female_bright_engaging | Female \xB7 Bright & Engaging |
| male_crisp_persuasive | Male \xB7 Crisp & Persuasive |
| female_intelligent_narrative | Female \xB7 Intelligent & Narrative |
| male_clear_professional | Male \xB7 Clear & Professional |
| male_energetic_sporty | Male \xB7 Energetic & Sporty |
| female_warm_rich | Female \xB7 Warm & Rich |`,zh:`- \u6682\u4E0D\u652F\u6301\u4F20\u5165\u81EA\u5B9A\u4E49\u97F3\u8272\uFF0C\u672C\u5B57\u6BB5\u586B\u5165\u4EE5\u4E0B\u97F3\u8272 ID \u4E4B\u4E00\uFF0C\u6E05\u5355\u4F1A\u968F\u5E73\u53F0\u4E0A\u67B6\u60C5\u51B5\u66F4\u65B0\u3002

| voice_id | \u97F3\u8272 |
| --- | --- |
| male_calm_informative | \u7537\u58F0\xB7\u6C89\u7A33\u79D1\u666E |
| female_clear_rational | \u5973\u58F0\xB7\u7406\u6027\u8BB2\u89E3 |
| female_gentle_soothing | \u5973\u58F0\xB7\u6E29\u67D4\u6CBB\u6108 |
| female_bright_engaging | \u5973\u58F0\xB7\u660E\u4EAE\u5E26\u8D27 |
| male_crisp_persuasive | \u7537\u58F0\xB7\u5229\u843D\u79CD\u8349 |
| female_intelligent_narrative | \u5973\u58F0\xB7\u77E5\u6027\u53D9\u4E8B |
| male_clear_professional | \u7537\u58F0\xB7\u6E05\u6717\u4E3B\u6301 |
| male_energetic_sporty | \u7537\u58F0\xB7\u6E05\u723D\u7ADE\u6280 |
| female_warm_rich | \u5973\u58F0\xB7\u9187\u539A\u5206\u4EAB |`}]},{name:"speech_rate",type:"float",required:!1,default:"1.0",description:{en:"The speech rate of the voiceover.",zh:"\u53E3\u64AD\u914D\u97F3\u7684\u8BED\u901F\u3002"},enum:["0.8","1.0","1.2"],notes:[{en:`- Enum values: 0.8, 1.0, 1.2. Among them:
  - 0.8: slower than the default rate.
  - 1.0: the default rate.
  - 1.2: faster than the default rate.`,zh:`- \u679A\u4E3E\u503C\uFF1A0.8\u30011.0\u30011.2\u3002\u5176\u4E2D\uFF1A
  - 0.8\uFF1A\u6BD4\u9ED8\u8BA4\u8BED\u901F\u6162\u3002
  - 1.0\uFF1A\u9ED8\u8BA4\u8BED\u901F\u3002
  - 1.2\uFF1A\u6BD4\u9ED8\u8BA4\u8BED\u901F\u5FEB\u3002`},{en:"- camelCase alias: `speechRate`.",zh:"- camelCase \u522B\u540D\uFF1A`speechRate`\u3002"},{en:"- Only available in Creator Voiceover mode. Speech rate adjustment is not yet supported in Product Voiceover mode: do not pass this field in that mode, otherwise a parameter validation error is returned.",zh:"- \u4EC5\u8FBE\u4EBA\u53E3\u64AD\u6A21\u5F0F\u53EF\u7528\u3002\u53E3\u64AD\u5E26\u8D27\u6A21\u5F0F\u6682\u4E0D\u652F\u6301\u8BED\u901F\u8C03\u8282\uFF0C\u8BE5\u6A21\u5F0F\u4E0B\u8BF7\u52FF\u4F20\u5165\u672C\u5B57\u6BB5\uFF0C\u4F20\u5165\u5C06\u8FD4\u56DE\u53C2\u6570\u6821\u9A8C\u9519\u8BEF\u3002"}]},{name:"action_prompt",type:"string",required:!1,description:{en:"The action and performance prompt for the avatar.",zh:"\u4EBA\u7269\u7684\u52A8\u4F5C\u8868\u73B0\u63D0\u793A\u3002"},notes:[{en:"- The content length must not exceed 2500 characters.",zh:"- \u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26\u3002"},{en:"- camelCase alias: `actionPrompt`.",zh:"- camelCase \u522B\u540D\uFF1A`actionPrompt`\u3002"}]},{name:"bgm_enabled",type:"boolean",required:!1,default:"false",description:{en:"Whether to add background music to the generated video.",zh:"\u662F\u5426\u4E3A\u751F\u6210\u89C6\u9891\u6DFB\u52A0\u80CC\u666F\u97F3\u4E50\u3002"},notes:[{en:"- camelCase alias: `bgmEnabled`.",zh:"- camelCase \u522B\u540D\uFF1A`bgmEnabled`\u3002"},{en:"- When enabled, the system picks the background music automatically; specifying a particular BGM is not supported.",zh:"- \u5F00\u542F\u540E\u7531\u7CFB\u7EDF\u81EA\u52A8\u914D\u4E50\uFF0C\u4E0D\u652F\u6301\u6307\u5B9A\u5177\u4F53\u80CC\u666F\u97F3\u4E50\u3002"}]}]},{name:"options",type:"object",required:!1,description:{en:"General configuration, such as the callback URL and whether to include a watermark.",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49\u3002"},notes:[{en:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // The callback notification URL for the result of this task. If configured, the server will actively send a notification when the task status changes
  "external_task_id": "string", // Custom task ID, can be used for queries; uniqueness must be guaranteed within the account
  "watermark": {
    "enabled": false // Whether to generate a watermarked result, true means generate, false means do not generate; the default is false
  }
}
\`\`\``,zh:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // \u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5
  "external_task_id": "string", // \u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u53EF\u7528\u4E8E\u67E5\u8BE2\uFF0C\u9700\u5728\u8D26\u53F7\u8303\u56F4\u5185\u4FDD\u8BC1\u552F\u4E00\u6027
  "watermark": {
    "enabled": false // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse
  }
}
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification URL for the result of this task. If configured, the server will actively send a notification when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- The length must not exceed 1024 characters.",zh:"- \u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7 1024 \u4E2A\u5B57\u7B26\u3002"},{en:"- For the schema of the notification message, see [Callback Protocol](/document-api/api/get-started/callbacks).",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID.",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A user-defined task ID; passing it will not overwrite the system-generated task ID, but it can be used to query the task.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that uniqueness must be guaranteed within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result. Defined via the enabled parameter; the specific object format is as follows:",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C\u3002\u901A\u8FC7 enabled \u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53 object \u683C\u5F0F\u5982\u4E0B\uFF1A"},notes:[{en:'```json\n"watermark": {\n  "enabled": boolean // Whether to generate a watermarked result, true means generate, false means do not generate; the default is false\n}\n```',zh:'```json\n"watermark": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermarks are not supported for now.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "id": "string", // \u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID
    "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "external_id": "string" // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
  }
}`,en:`{
  "code": 0, // Error code; see Error Codes for the specific definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot issues
  "data": {
    "id": "string", // The task ID generated by the system
    "status": "string", // Task status, enum values: submitted, processing, succeeded, failed
    "create_time": 1781080778802, // Task creation time, Unix timestamp, in ms
    "update_time": 1781080794151, // Task update time, Unix timestamp, in ms
    "external_id": "string" // The custom task ID of this task (if any)
  }
}`},codeExamples:[{language:"cURL",code:{zh:`# \u53E3\u64AD\u5E26\u8D27\uFF1A\u4F20\u5165\u5546\u54C1\u5185\u5BB9
curl --location --request POST 'https://api-beijing.klingai.com/solutions/talking_agent' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "avatar_image",
      "url": "https://cdn.example.com/person.jpg"
    },
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/jbl-front.jpg"
    },
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/jbl-side.jpg"
    },
    {
      "type": "goods_title",
      "text": "JBL GO 4 \u4FBF\u643A\u84DD\u7259\u97F3\u7BB1"
    },
    {
      "type": "goods_price",
      "text": "399\u5143"
    },
    {
      "type": "goods_target_audience",
      "text": "\u9732\u8425\u4EBA\u7FA4"
    },
    {
      "type": "goods_selling_point",
      "text": "IP67\u7EA7\u9632\u5C18\u9632\u6C34"
    },
    {
      "type": "speech_script",
      "text": "\u5468\u672B\u51FA\u95E8\uFF0C\u6211\u4E0D\u592A\u60F3\u5E26\u4E00\u5806\u590D\u6742\u8BBE\u5907\u3002\u4E00\u53EA JBL GO 4 \u4FBF\u643A\u84DD\u7259\u97F3\u7BB1\uFF0C\u6302\u5728\u5305\u4E0A\u5C31\u80FD\u5E26\u8D70\u3002"
    }
  ],
  "settings": {
    "resolution": "1080p",
    "aspect_ratio": "9:16",
    "allow_polish": true,
    "voice_id": "male_calm_informative",
    "action_prompt": "\u8BF4\u5230\u4FBF\u643A\u6302\u73AF\u65F6\u62AC\u624B\u5C55\u793A\u6302\u73AF\uFF0C\u8BED\u6C14\u8F7B\u677E\u81EA\u7136\u3002",
    "bgm_enabled": true
  },
  "options": {
    "callback_url": "https://example.com/cb",
    "external_task_id": "my_task_123",
    "watermark": {
      "enabled": false
    }
  }
}'

# \u8FBE\u4EBA\u53E3\u64AD\uFF1A\u4E0D\u4F20\u5546\u54C1\u5185\u5BB9
curl --location --request POST 'https://api-beijing.klingai.com/solutions/talking_agent' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "avatar_id",
      "text": "avatar_anna_female"
    },
    {
      "type": "speech_script",
      "text": "\u4EBA\u6709\u65F6\u5019\u8D70\u5F97\u592A\u5FEB\uFF0C\u5C31\u4F1A\u5FD8\u8BB0\u770B\u770B\u8EAB\u8FB9\u3002\u6162\u4E00\u70B9\u5E76\u4E0D\u4EE3\u8868\u505C\u4E0B\u6765\u3002"
    }
  ],
  "settings": {
    "resolution": "720p",
    "aspect_ratio": "16:9",
    "allow_polish": false,
    "bgm_enabled": false
  },
  "options": {
    "callback_url": "https://example.com/cb",
    "external_task_id": "my_task_124"
  }
}'`,en:`# Product Voiceover: with product information
curl --location --request POST 'https://api-singapore.klingai.com/solutions/talking_agent' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "avatar_image",
      "url": "https://cdn.example.com/person.jpg"
    },
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/jbl-front.jpg"
    },
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/jbl-side.jpg"
    },
    {
      "type": "goods_title",
      "text": "JBL GO 4 Portable Bluetooth Speaker"
    },
    {
      "type": "goods_price",
      "text": "399 CNY"
    },
    {
      "type": "goods_target_audience",
      "text": "Campers"
    },
    {
      "type": "goods_selling_point",
      "text": "IP67 dust and water resistance"
    },
    {
      "type": "speech_script",
      "text": "When I head out for the weekend, I do not want to carry a pile of complicated gear. One JBL GO 4 portable Bluetooth speaker clipped to my bag is all I need."
    }
  ],
  "settings": {
    "resolution": "1080p",
    "aspect_ratio": "9:16",
    "allow_polish": true,
    "voice_id": "male_calm_informative",
    "action_prompt": "Raise a hand to show the carry loop when mentioning it; keep the tone relaxed and natural.",
    "bgm_enabled": true
  },
  "options": {
    "callback_url": "https://example.com/cb",
    "external_task_id": "my_task_123",
    "watermark": {
      "enabled": false
    }
  }
}'

# Creator Voiceover: without product information
curl --location --request POST 'https://api-singapore.klingai.com/solutions/talking_agent' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "avatar_id",
      "text": "avatar_anna_female"
    },
    {
      "type": "speech_script",
      "text": "Sometimes we walk so fast that we forget to look around. Slowing down does not mean stopping."
    }
  ],
  "settings": {
    "resolution": "720p",
    "aspect_ratio": "16:9",
    "allow_polish": false,
    "bgm_enabled": false
  },
  "options": {
    "callback_url": "https://example.com/cb",
    "external_task_id": "my_task_124"
  }
}'`}}]},{id:"query-video-commerce-by-id",method:"GET",path:"/solutions",title:{en:"Query Task (by Specified Task ID)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09"},notices:[n],headers:[e,t],queryParams:[{name:"task_ids",type:"string",required:!1,description:{en:"The system-defined task ID to be queried.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u7CFB\u7EDF\u5B9A\u4E49\u7684\u4EFB\u52A1 ID\u3002"},notes:a},{name:"external_task_ids",type:"string",required:!1,description:{en:"The custom task ID to be queried.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:a}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [ // \u4EFB\u52A1\u5217\u8868
    {
      "id": "string", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1 ID
      "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "message": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "external_id": "string", // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
      "outputs": [ // \u751F\u6210\u4EA7\u7269\u5217\u8868
        {
          "type": "video", // \u4EA7\u7269\u7C7B\u578B\uFF1Avideo\uFF08\u53E3\u64AD\u89C6\u9891\uFF09
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u5728 30 \u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string", // \u542B\u6C34\u5370\u4E0B\u8F7D URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          "duration": "string" // \u751F\u6210\u89C6\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\u79D2
        }
      ],
      "billing": [ // \u4EFB\u52A1\u6D88\u8017\u4FE1\u606F
        {
          "charge_type": "unit", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF1A\u8D44\u6E90\u5305
          "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1Bunit \u65F6\u4EE3\u8868\u79EF\u5206\u6263\u51CF\u91CF\uFF1B\u5341\u8FDB\u5236
          "package_type": "string" // \u6D88\u8017\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u4EC5 charge_type=unit \u65F6\u5B58\u5728\uFF1B\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1Avideo
        },
        {
          "charge_type": "cash", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF1A\u4F59\u989D
          "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1Bcash \u65F6\u4EE3\u8868\u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7\uFF1B\u5341\u8FDB\u5236
          "cash_type": "balance", // \u989D\u5EA6\u7C7B\u578B\uFF0C\u4EC5 charge_type=cash \u65F6\u5B58\u5728\uFF1B\u679A\u4E3E\u503C\uFF1Abalance\uFF08\u6B63\u5F0F\u989D\u5EA6\uFF09\u3001test_balance\uFF08\u6D4B\u8BD5\u91D1\uFF09
          "list_price": "string", // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7\uFF0C\u4EC5 charge_type=cash \u65F6\u5B58\u5728
          "currency": "CNY" // \u8D27\u5E01\u7C7B\u578B\uFF0C\u4EC5 charge_type=cash \u65F6\u5B58\u5728\uFF1B\u679A\u4E3E\u503C\uFF1ACNY\uFF08\u4EBA\u6C11\u5E01\uFF09\u3001USD\uFF08\u7F8E\u5143\uFF09
        }
      ]
    }
  ]
}`,en:`{
  "code": 0, // Error code; see Error Codes for the specific definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot issues
  "data": [ // Task list
    {
      "id": "string", // The task ID being queried
      "status": "string", // Task status, enum values: submitted, processing, succeeded, failed
      "message": "string", // Task status information; when the task fails, the failure reason is shown (such as triggering the platform's content risk control, etc.)
      "create_time": 1781080778802, // Task creation time, Unix timestamp, in ms
      "update_time": 1781080794151, // Task update time, Unix timestamp, in ms
      "external_id": "string", // The custom task ID of this task (if any)
      "outputs": [ // The list of generated outputs
        {
          "type": "video", // Output type: video (commerce video)
          "url": "string", // The URL of the generated result, in anti-leech format (please note that to ensure information security, generated images/videos will be cleared after 30 days, please transfer and save them in time)
          "watermark_url": "string", // The watermarked download URL, in anti-leech format
          "duration": "string" // The duration of the generated video, in seconds
        }
      ],
      "billing": [ // Task consumption information
        {
          "charge_type": "unit", // The type of account consumed, enum: unit (resource package/credits)
          "amount": "string", // The deducted amount (decimal string): for unit it represents the number of credits deducted
          "package_type": "string" // The type of resource package consumed, only exists when charge_type=unit, fixed enum value: video
        },
        {
          "charge_type": "cash", // The type of account consumed, enum: cash (balance)
          "amount": "string", // The deducted amount (decimal string): for cash it represents the discounted price of the quota deduction
          "cash_type": "balance", // Quota type, only exists when charge_type=cash. Enum values: balance (formal quota), test_balance (test credit)
          "list_price": "string", // The list price of the quota deduction, only exists when charge_type=cash
          "currency": "USD" // Currency type; only when charge_type=cash. Enum: CNY (Chinese Yuan), USD (US Dollar)
        }
      ]
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl -X GET "https://api-beijing.klingai.com/solutions?task_ids=id1,id2" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl -X GET "https://api-singapore.klingai.com/solutions?task_ids=id1,id2" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-video-commerce-cursor",method:"POST",path:"/solutions",title:{en:"Query Task (by Cursor)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6E38\u6807\uFF09"},notices:[n],headers:[e,t],requestBody:[{name:"start_time",type:"long",required:!1,default:{en:"end_time - 30 days",zh:"end_time - 30\u5929"},description:{en:"The start time for filtering tasks by creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u5F00\u59CB\u65F6\u95F4\u3002"},notes:[{en:"- Unix timestamp in milliseconds.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Defaults to end_time - 30 days.",zh:"- \u9ED8\u8BA4\u503C\u4E3A end_time - 30 \u5929\u3002"},{en:"- Must be earlier than end_time.",zh:"- \u5F00\u59CB\u65F6\u95F4\u9700\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4\u3002"}]},{name:"end_time",type:"long",required:!1,default:{en:"Current time",zh:"\u5F53\u524D\u65F6\u95F4"},description:{en:"The end time for filtering tasks by creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u7ED3\u675F\u65F6\u95F4\u3002"},notes:[{en:"- Defaults to the current time.",zh:"- \u9ED8\u8BA4\u503C\u4E3A\u5F53\u524D\u65F6\u95F4\u3002"},{en:"- Unix timestamp in milliseconds.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Must be later than start_time.",zh:"- \u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002"}]},{name:"cursor",type:"string",required:!1,description:{en:"The pagination cursor, indicating the starting point for the query.",zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u5373\u67E5\u8BE2\u8D77\u70B9\u3002"},notes:[{en:"- Set this parameter to the next_cursor value returned by the previous query.",zh:"- \u53C2\u6570\u503C\u6765\u81EA\u4E0A\u6B21\u67E5\u8BE2\u65F6\u8FD4\u56DE\u7684 next_cursor \u53C2\u6570\u3002"},{en:"- When this parameter is provided, the query uses the cursor first, and start_time and end_time are ignored.",zh:"- \u5F53\u524D\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u4F18\u5148\u57FA\u4E8E\u5F53\u524D\u53C2\u6570\u503C\u67E5\u8BE2\uFF0C\u6B64\u65F6\u5F00\u59CB\u65F6\u95F4\u548C\u7ED3\u675F\u65F6\u95F4\u53C2\u6570\u5C06\u5931\u6548\u3002"}]},{name:"limit",type:"int",required:!1,default:"500",description:{en:"The number of tasks to query.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u6570\u91CF\u3002"},notes:[{en:"- If 0 or a negative value is provided, it is treated as 1.",zh:"- \u4F20\u5165 0 \u6216\u8D1F\u6570\u65F6\uFF0C\u6309 1 \u5904\u7406\u3002"},{en:"- The maximum value is 500. If fewer than 500 results are available, all matching results are returned.",zh:"- \u6700\u5927\u503C 500\uFF1B\u5F53\u67E5\u8BE2\u7ED3\u679C\u6570\u91CF\u4E0D\u8DB3 500 \u65F6\u5C55\u793A\u6240\u6709\u67E5\u8BE2\u7ED3\u679C\u3002"}]},{name:"filters",type:"array",required:!1,description:{en:"Filter conditions for the task query, such as task status.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u6761\u4EF6\uFF0C\u5982\uFF1A\u4EFB\u52A1\u72B6\u6001\u3002"},notes:[{en:`- Specify filter conditions using key and values. For example, to query tasks with a status of succeeded:
- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"filters": [
  {
    "key": "status",
    "values": ["succeeded"]
  }
]
\`\`\``,zh:`- \u901A\u8FC7 key & value \u7684\u65B9\u5F0F\u8BBE\u7F6E\u67E5\u8BE2\u6761\u4EF6\uFF0C\u5982\uFF1A\u67E5\u8BE2\u72B6\u6001\u4E3A succeeded \u7684\u4EFB\u52A1\u3002
- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"filters": [
  {
    "key": "status",
    "values": ["succeeded"]
  }
]
\`\`\``}],children:[{name:"key",type:"string",required:!1,description:{en:"The filter dimension; currently filtering by conditions such as task status is supported.",zh:"\u7B5B\u9009\u7EF4\u5EA6\uFF0C\u76EE\u524D\u652F\u6301\u6309\u4EFB\u52A1\u72B6\u6001\u7B49\u6761\u4EF6\u7B5B\u9009\u3002"},enum:["status"],notes:[{en:"- Enum values: `status`. Among them:\n  - `status`: task status",zh:"- \u679A\u4E3E\u503C\uFF1A`status`\u3002\u5176\u4E2D\uFF1A\n  - `status`\uFF1A\u4EFB\u52A1\u72B6\u6001"}],enumDescriptions:[{value:"status",description:{en:"Filter by task status.",zh:"\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "key": "status", // The filter dimension; filter by task status, fixed parameter value: status; required\n  "values": ["succeeded"] // The conditions corresponding to the filter dimension, enum values: submitted, processing, succeeded, failed, meaning respectively: submitted, generating, generated successfully, generation failed; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "key": "status", // \u7B5B\u9009\u7EF4\u5EA6\uFF0C\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Astatus\uFF1B\u5FC5\u586B\n  "values": ["succeeded"] // \u7B5B\u9009\u7EF4\u5EA6\u5BF9\u5E94\u6761\u4EF6\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\u3001processing\u3001succeeded\u3001failed\uFF0C\u4F9D\u6B21\u4E3A\uFF1A\u5DF2\u63D0\u4EA4\u3001\u751F\u6210\u4E2D\u3001\u751F\u6210\u6210\u529F\u3001\u751F\u6210\u5931\u8D25\uFF1B\u5FC5\u586B\n}\n```'}]}]}]}],responseExample:{zh:`{
  "code": 0,
  "message": "string",
  "request_id": "string",
  "data": {
    "result": [ "... \u7ED3\u6784\u4E0E\u300C\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09\u300D\u54CD\u5E94\u4F53\u4E00\u81F4 ..." ], // \u4EFB\u52A1\u5217\u8868\uFF0C\u7ED3\u6784\u4E0E\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09\u54CD\u5E94\u4F53\u4E00\u81F4
    "count": 1, // \u67E5\u8BE2\u7ED3\u679C\u6570\u91CF
    "next_cursor": "string", // \u6E38\u6807\u4FE1\u606F\uFF0C\u53EF\u7528\u4E8E\u7EE7\u7EED\u67E5\u8BE2\u540E\u7EED
    "has_more": true // \u57FA\u4E8E\u6E38\u6807\u4FE1\u606F\uFF0C\u662F\u5426\u8FD8\u6709\u672A\u67E5\u8BE2\u5230\u7684\u6570\u636E
  }
}`,en:`{
  "code": 0,
  "message": "string",
  "request_id": "string",
  "data": {
    "result": [ "... the structure is the same as the response body of Query Task (by Specified Task ID) ..." ], // The list of tasks. The structure is the same as the response body of Query Task (by Specified Task ID).
    "count": 1, // The number of query results
    "next_cursor": "string", // The pagination cursor for querying subsequent data
    "has_more": true // Indicates whether more data is available based on the cursor
  }
}`}}]};export{s as apiData};
