import{c as e,d as n,a as t}from"./query-task-endpoints-BaBh8lnN.js";const a={title:{en:"Image to Video",zh:"\u56FE\u751F\u89C6\u9891"},endpoints:[{id:"create-image-to-video",method:"POST",path:"/image-to-video/kling-3.0",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:n,requestBody:[{name:"contents",type:"array",required:!0,description:{en:"Reference input collection (prompts, images, Elements, etc.)",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u3001\u4E3B\u4F53\u7B49"},notes:[{en:"- The reference format is as follows, with detailed parameter descriptions provided below:",zh:"- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A"},{en:`\`\`\`json
"contents": [
  {
    "type": "prompt",
    "text": "string"
  },
  {
    "type": "first_frame",
    "url": "string"
  },
  {
    "type": "last_frame",
    "url": "string"
  },
  {
    "type": "element",
    "element_id": "string",
    "id": "string"
  }
]
\`\`\``,zh:`\`\`\`json
"contents": [
  {
    "type": "prompt",
    "text": "string"
  },
  {
    "type": "first_frame",
    "url": "string"
  },
  {
    "type": "last_frame",
    "url": "string"
  },
  {
    "type": "element",
    "element_id": "string",
    "id": "string"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Input type. Supports: prompt, first frame, last frame, Element",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u9996\u5E27\u56FE\u3001\u5C3E\u5E27\u56FE\u3001\u4E3B\u4F53"},enum:["prompt","first_frame","last_frame","element"],notes:[{en:"- Enum values: prompt, first_frame, last_frame, element; where:\n  - `prompt`: Prompt word input identifier.\n  - `first_frame`: First frame input identifier.\n  - `last_frame`: Last frame input identifier.\n  - `element`: Element input identifier.",zh:"- \u679A\u4E3E\u503C\uFF1Aprompt\u3001first_frame\u3001last_frame\u3001element\uFF1B\u5176\u4E2D\uFF1A\n  - `prompt`\uFF1A\u63D0\u793A\u8BCD\u7D20\u6750\u6807\u8BC6\u3002\n  - `first_frame`\uFF1A\u9996\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `last_frame`\uFF1A\u5C3E\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `element`\uFF1A\u4E3B\u4F53\u7D20\u6750\u6807\u8BC6\u3002"}],enumDescriptions:[{value:"prompt",description:{en:"The prompt can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "prompt", // Input type, fixed parameter value: prompt; required\n  "text": "string" // The content of the text prompt should not exceed 3072 characters in length, and it is recommended not to exceed 2500 characters; required\n}\n```',zh:'```json\n{\n  "type": "prompt", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aprompt\uFF1B\u5FC5\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC73072\u4E2A\u5B57\u7B26\uFF0C\u5EFA\u8BAE\u4E0D\u8D85\u8FC72500\u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'},{en:"- The prompt can be templated to meet different video generation requirements:",zh:"- \u53EF\u5C06\u63D0\u793A\u8BCD\u6A21\u677F\u5316\u6765\u6EE1\u8DB3\u4E0D\u540C\u7684\u89C6\u9891\u751F\u6210\u9700\u6C42\uFF1A"},{en:`\`\`\`highlight-block
**The Kling 3.0 model can achieve various capabilities through prompt and other content.**

1. Multi-shot video format: "shot n, m, words; shot n, m, words;" (separated by standard semicolons), where:

    a. n: shot sequence number (1\u20136 shots supported)

    b. m: shot duration in seconds (each shot \u2265 1s; sum of all shot durations must equal the total video duration)

    c. words: shot prompt (max 512 characters)

2. Specify an element in the format of @xxx, such as @Zhang.

3. Avoid Element names that are substrings of each other, such as @Zhang and @ZhangSan.

4. Avoid using Element names that overlap with content in the prompt. For example, do not use @gmail as an Element name if the prompt contains "My email address is wang@gmail.com".

5. For more information, please refer to: [Kling VIDEO 3.0 Model User Guide](/quickstart/klingai-video-3-model-user-guide).
\`\`\``,zh:`\`\`\`highlight-block
**\u53EF\u7075\u89C6\u9891 3.0 \u6A21\u578B\u53EF\u901A\u8FC7Prompt\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B**

1. \u53EF\u901A\u8FC7\u56FA\u5B9A\u683C\u5F0F\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\uFF0C\u683C\u5F0F\u4E3A\u201C\u955C\u5934 n, m, words; \u955C\u5934 n, m, words;\u201D\uFF0C\u7528\u534A\u89D2\u7B26\u53F7\u5206\u9694\uFF1B\u5176\u4E2D\uFF1A

    a. n\uFF1A\u5206\u955C\u5E8F\u53F7\uFF1B\u6700\u591A\u652F\u63016\u4E2A\u5206\u955C\uFF0C\u6700\u5C11\u652F\u63011\u4E2A\u5206\u955C

    b. m\uFF1A\u5206\u955C\u65F6\u957F\uFF1B\u6BCF\u4E2A\u5206\u955C\u65F6\u957F\u4E0D\u5C0F\u4E8E1\uFF0C\u6240\u6709\u5206\u955C\u65F6\u957F\u4E4B\u548C\u7B49\u4E8E\u5F53\u524D\u6240\u751F\u6210\u89C6\u9891\u603B\u65F6\u957F

    c. words\uFF1A\u5206\u955C\u63D0\u793A\u8BCD\uFF1B\u6700\u5927\u957F\u5EA6512

2. \u901A\u8FC7@xxx\u7684\u683C\u5F0F\u6765\u6307\u5B9A\u67D0\u4E2A\u4E3B\u4F53\uFF0C\u5982\uFF1A@Zhang\u3002

3. \u8BF7\u907F\u514D\u4E0D\u540C\u4E3B\u4F53\u540D\u79F0\u5B58\u5728\u5305\u542B\u5173\u7CFB\uFF0C\u5982\uFF1A@Zhang \u4E0E @ZhangSan\u3002

4. \u8BF7\u907F\u514D\u4E3B\u4F53\u540D\u79F0\u4E0EPrompt\u4E2D\u90E8\u5206\u5185\u5BB9\u96F7\u540C\uFF0C\u5982\uFF1A@gmail \u4E0E My email address is wang@gmail.com\u3002

5. \u66F4\u591A\u4FE1\u606F\u8BE6\u89C1\uFF1A[\u53EF\u7075\u89C6\u9891 3.0 \u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCqDGoymg61UKgMckSB2oMh?identityId=2Cn18n4EIHT)\u3002
\`\`\``}]},{value:"first_frame / last_frame",description:{en:"First frame or last frame reference image",zh:"\u9996\u5E27\u56FE\u53C2\u8003\u7D20\u6750\u6216\u5C3E\u5E27\u56FE\u53C2\u8003\u7D20\u6750"},notes:[{en:"- Required in the first_frame, optional in the last_frame",zh:"- \u9996\u5E27\u65F6\u5FC5\u586B\uFF0C\u5C3E\u5E27\u65F6\u9009\u586B"},{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "string", // First-frame or last-frame identifier. Must match enum values: first_frame, last_frame; required\n  "url": "string", // The content of the input can be provided via URL or Base64; simply fill in the relevant information; required\n}\n```',zh:'```json\n{\n  "type": "string", // \u9996\u5E27\u56FE\u6216\u5C3E\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\uFF0C\u4F9D\u6B21\u5BF9\u5E94\u679A\u4E3E\u503C\uFF1Afirst_frame\u3001last_frame\uFF1B\u5FC5\u586B\n  "url": "string", // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Image format support: .jpg, .jpeg, .png.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301.jpg / .jpeg / .png\u3002"},{en:"- The size of the image file cannot exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC750MB\u3002"},{en:"- The width and height of the image must be no less than 300px, and the aspect ratio of the image should fall within the range of 1:2.5 to 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u57281:2.5 ~ 2.5:1\u4E4B\u95F4\u3002"},{en:"- Supports first-frame-to-video and first-and-last-frame-to-video generation; last-frame-only video generation is not supported.",zh:"- \u652F\u6301\u4EC5\u9996\u5E27\u56FE\u751F\u89C6\u9891\u548C\u9996\u5C3E\u5E27\u56FE\u751F\u89C6\u9891\uFF0C\u4E0D\u652F\u6301\u4EC5\u5C3E\u5E27\u56FE\u751F\u89C6\u9891\u3002"}]},{value:"element",description:{en:"Element reference input",zh:"\u4E3B\u4F53\u53C2\u8003\u7D20\u6750"},notes:[{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "element", // Input type, fixed parameter value: element; required\n  "element_id": "string", // The element ID, generated by the system, is returned by querying the element related API; required\n  "id": "string" // Input index ID, used to specify in prompt, the current parameters in the same task must not be duplicated; required\n}\n```',zh:'```json\n{\n  "type": "element", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aelement\uFF1B\u5FC5\u586B\n  "element_id": "string", // \u4E3B\u4F53ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210\uFF0C\u901A\u8FC7\u67E5\u8BE2\u4E3B\u4F53\u76F8\u5173API\u8FD4\u56DE\uFF1B\u5FC5\u586B\n  "id": "string" // \u7D20\u6750\u7D22\u5F15ID\uFF0C\u7528\u4E8E\u5728prompt\u4E2D\u6307\u5B9A\uFF0C\u540C\u4EFB\u52A1\u4E2D\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u91CD\u590D\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Up to 3 Elements can be specified.",zh:"- \u6700\u591A\u652F\u6301\u6307\u5B9A3\u4E2A\u4E3B\u4F53\u3002"},{en:"- See [Kling Element Library User Guide](/quickstart/klingai-element-library-3-user-guide) for details.",zh:"- \u66F4\u591A\u4E3B\u4F53\u4FE1\u606F\u8BE6\u89C1\uFF1A[\u53EF\u7075\u300C\u4E3B\u4F53\u5E93\u300D\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCXlb985uYAZ-c8NgyTv11X?identityId=2Cn18n4EIHT#section=h.ihbooeem1vo)\u3002"}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Output configuration-related parameters, such as resolution, duration, etc",zh:"\u8F93\u51FA\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u6E05\u6670\u5EA6\u3001\u65F6\u957F\u7B49"},children:[{name:"multi_shot",type:"boolean",required:!1,default:"true",description:{en:"Whether to generate multi-shot video",zh:"\u662F\u5426\u751F\u6210\u591A\u955C\u5934\u89C6\u9891"},notes:[{en:"- When set to false, multi-shot prompts will not produce multi-shot output.",zh:"- \u5F53\u53C2\u6570\u503C\u4E3Afalse\u65F6\uFF0C\u5373\u4FBF\u4F7F\u7528\u591A\u955C\u5934\u683C\u5F0F\u7684prompt\u4E5F\u65E0\u6CD5\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\u3002"}]},{name:"audio",type:"string",required:!1,default:"off",description:{en:"Whether to generate audio for the video",zh:"\u662F\u5426\u751F\u6210\u5E26\u6709\u58F0\u97F3\u7684\u89C6\u9891"},enum:["native","off"],notes:[{en:"- native: The generated video includes native audio matching the visuals.",zh:"- native\uFF1A\u751F\u6210\u7684\u89C6\u9891\u542B\u6709\u4E0E\u753B\u9762\u9002\u914D\u7684\u58F0\u97F3\u3002"},{en:"- off: The generated video has no audio.",zh:"- off\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4E0D\u542B\u6709\u58F0\u97F3\u3002"}]},{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The resolution of the generated video",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6"},enum:["720p","1080p","4k"],notes:[{en:"- 720p: Output video with a resolution of 720P.",zh:"- 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A720P\u7684\u89C6\u9891\u3002"},{en:"- 1080p: Output video with a resolution of 1080P.",zh:"- 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A1080P\u7684\u89C6\u9891\u3002"},{en:"- 4k: Output video with a resolution of 4K.",zh:"- 4k\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A4K\u7684\u89C6\u9891\u3002"}]},{name:"duration",type:"int",required:!1,default:"5",description:{en:"Video duration in seconds",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4Ds"},enum:["3","4","5","6","7","8","9","10","11","12","13","14","15"]}]},{name:"options",type:"object",required:!1,description:{en:"General configurations, such as callback address, whether to include watermark, etc",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49"},notes:[{en:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // Callback URL for task result notifications. If set, the server sends a callback when the task status changes. See "Callback Protocol" for the message schema.
  "external_task_id": "string", // Custom task ID, which can be used for querying and will not overwrite the system-generated task ID, must be unique within the scope of the account.
  "watermark_info": {
    "enabled": false // Whether to include a watermarked result. true = include watermark, false = no watermark. Default: false.
  }
}
\`\`\``,zh:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // \u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\uFF1B\u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1\u201CCallback\u534F\u8BAE\u201D
  "external_task_id": "string", // \u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u53EF\u7528\u4E8E\u67E5\u8BE2\uFF0C\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u9700\u5728\u8D26\u53F7\u8303\u56F4\u5185\u4FDD\u8BC1\u552F\u4E00\u6027
  "watermark_info": {
    "enabled": false // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse
  }
}
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback URL for task result notifications. If configured, the server sends a notification when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- See [Callback Protocol](/document-api/api/get-started/callbacks) for the message schema.",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Users can provide a Custom task ID, which does not overwrite the system-generated task ID. It can be used to query task status.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that the Custom task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:"- Controlled by the enabled parameter, the specific object format is as follows:",zh:"- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53object\u683C\u5F0F\u5982\u4E0B\uFF1A"},{en:'```json\n"watermark_info": {\n  "enabled": boolean // true includes watermark; false excludes watermark\n}\n```',zh:'```json\n"watermark_info": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermark is not supported at this time.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:e,codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/image-to-video/kling-3.0' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
    "contents": [
        {
            "type": "prompt",
            "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train."
        },
        {
            "type": "first_frame",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png"
        }
    ],
    "settings": {
        "resolution": "4k",
        "duration": 10,
        "audio": "off",
        "multi_shot": false
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": "",
        "watermark_info": {
            "enabled": false
        }
    }
}'`,en:`curl --location 'https://api-singapore.klingai.com/image-to-video/kling-3.0' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
    "contents": [
        {
            "type": "prompt",
            "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train."
        },
        {
            "type": "first_frame",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png"
        }
    ],
    "settings": {
        "resolution": "4k",
        "duration": 10,
        "audio": "off",
        "multi_shot": false
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": "",
        "watermark_info": {
            "enabled": false
        }
    }
}'`}}]},...t("image-to-video")]};export{a as apiData};
