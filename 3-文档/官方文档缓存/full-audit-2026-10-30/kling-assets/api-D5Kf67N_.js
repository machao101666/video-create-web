import{c as e,d as t,a as n}from"./query-task-endpoints-BaBh8lnN.js";const a={title:{en:"Video Generation - Text to Video",zh:"\u6587\u751F\u89C6\u9891"},endpoints:[{id:"create-text-to-video",method:"POST",path:"/text-to-video/kling-3.0",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:t,requestBody:[{name:"prompt",type:"string",required:!0,description:{en:"The prompt can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:"- Maximum length: 3072 characters (recommended: \u2264 2500).",zh:"- \u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC73072\u4E2A\u5B57\u7B26\uFF0C\u5EFA\u8BAE\u5185\u5BB9\u957F\u5EA6\u4E0D\u8D85\u8FC72500\u4E2A\u5B57\u7B26\u3002"},{en:"- The prompts can be templated to meet different video generation requirements.",zh:"- \u53EF\u5C06\u63D0\u793A\u8BCD\u6A21\u677F\u5316\u6765\u6EE1\u8DB3\u4E0D\u540C\u7684\u89C6\u9891\u751F\u6210\u9700\u6C42\u3002"},{en:`\`\`\`highlight-block
**The Kling 3.0 model can achieve various capabilities through prompt and other content.**

1. Multi-shot video format: "shot n, m, words; shot n, m, words;" (separated by standard semicolons), where:

    a. n: shot sequence number (1\u20136 shots supported)

    b. m: shot duration in seconds (each shot \u2265 1s; sum of all shot durations must equal the total video duration)

    c. words: shot prompt (max 512 characters)

2. For more information, please refer to: [Kling VIDEO 3.0 Model User Guide](/quickstart/klingai-video-3-model-user-guide).
\`\`\``,zh:`\`\`\`highlight-block
**\u53EF\u7075\u89C6\u98913.0\u6A21\u578B\u53EF\u901A\u8FC7Prompt\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B**

1. \u53EF\u901A\u8FC7\u56FA\u5B9A\u683C\u5F0F\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\uFF0C\u683C\u5F0F\u4E3A\u201C\u955C\u5934 n, m, words; \u955C\u5934 n, m, words;\u201D\uFF0C\u7528\u534A\u89D2\u7B26\u53F7\u5206\u9694\uFF1B\u5176\u4E2D\uFF1A

    a. n\uFF1A\u5206\u955C\u5E8F\u53F7\uFF1B\u6700\u591A\u652F\u63016\u4E2A\u5206\u955C\uFF0C\u6700\u5C11\u652F\u63011\u4E2A\u5206\u955C

    b. m\uFF1A\u5206\u955C\u65F6\u957F\uFF1B\u6BCF\u4E2A\u5206\u955C\u65F6\u957F\u4E0D\u5C0F\u4E8E1\uFF0C\u6240\u6709\u5206\u955C\u65F6\u957F\u4E4B\u548C\u7B49\u4E8E\u5F53\u524D\u6240\u751F\u6210\u89C6\u9891\u603B\u65F6\u957F

    c. words\uFF1A\u5206\u955C\u63D0\u793A\u8BCD\uFF1B\u6700\u5927\u957F\u5EA6512

2. \u66F4\u591A\u4FE1\u606F\u8BE6\u89C1\uFF1A[\u53EF\u7075\u89C6\u9891 3.0 \u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCqDGoymg61UKgMckSB2oMh?identityId=2Cn18n4EIHT)\u3002
\`\`\``}]},{name:"settings",type:"object",required:!1,description:{en:"Output configuration-related parameters, such as resolution, duration, etc",zh:"\u8F93\u51FA\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u6E05\u6670\u5EA6\u3001\u65F6\u957F\u7B49"},children:[{name:"multi_shot",type:"boolean",required:!1,default:"true",description:{en:"Whether to generate multi-shot video",zh:"\u662F\u5426\u751F\u6210\u591A\u955C\u5934\u89C6\u9891"},notes:[{en:"- When set to false, multi-shot prompts will not produce multi-shot output.",zh:"- \u5F53\u53C2\u6570\u503C\u4E3Afalse\u65F6\uFF0C\u5373\u4FBF\u4F7F\u7528\u591A\u955C\u5934\u683C\u5F0F\u7684prompt\u4E5F\u65E0\u6CD5\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\u3002"}]},{name:"audio",type:"string",required:!1,default:"off",description:{en:"Whether to generate audio for the video",zh:"\u662F\u5426\u751F\u6210\u5E26\u6709\u58F0\u97F3\u7684\u89C6\u9891"},enum:["native","off"],notes:[{en:"- native: The generated video includes native audio matching the visuals.",zh:"- native\uFF1A\u751F\u6210\u7684\u89C6\u9891\u542B\u6709\u4E0E\u753B\u9762\u9002\u914D\u7684\u58F0\u97F3\u3002"},{en:"- off: The generated video has no audio.",zh:"- off\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4E0D\u542B\u6709\u58F0\u97F3\u3002"}]},{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The resolution of the generated video",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6"},enum:["720p","1080p","4k"],notes:[{en:"- 720p: Output video with a resolution of 720P.",zh:"- 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A720P\u7684\u89C6\u9891\u3002"},{en:"- 1080p: Output video with a resolution of 1080P.",zh:"- 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A1080P\u7684\u89C6\u9891\u3002"},{en:"- 4k: Output video with a resolution of 4K.",zh:"- 4k\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A4K\u7684\u89C6\u9891\u3002"}]},{name:"aspect_ratio",type:"string",required:!1,default:"16:9",description:{en:"The aspect ratio (width:height) of the generated video frames",zh:"\u751F\u6210\u89C6\u9891\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09"},enum:["16:9","9:16","1:1"]},{name:"duration",type:"int",required:!1,default:"5",description:{en:"Video duration in seconds",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4Ds"},enum:["3","4","5","6","7","8","9","10","11","12","13","14","15"]}]},{name:"options",type:"object",required:!1,description:{en:"General configurations, such as callback address, whether to include watermark, etc",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49"},notes:[{en:`\`\`\`json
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
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback URL for task result notifications. If configured, the server sends a notification when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- See [Callback Protocol](/document-api/api/get-started/callbacks) for the message schema.",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Users can provide a Custom task ID, which does not overwrite the system-generated task ID. It can be used to query task status.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that the Custom task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:"- Controlled by the enabled parameter, the specific object format is as follows:",zh:"- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53object\u683C\u5F0F\u5982\u4E0B\uFF1A"},{en:'```json\n"watermark_info": {\n  "enabled": boolean // true includes watermark; false excludes watermark\n}\n```',zh:'```json\n"watermark_info": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermark is not supported at this time.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:e,codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/text-to-video/kling-3.0' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data '{
    "prompt": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train.",
    "settings": {
        "resolution": "4k",
        "aspect_ratio": "16:9",
        "duration": 15,
        "audio": "off",
        "multi_shot": true
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": "",
        "watermark_info": {
            "enabled": false
        }
    }
}'`,en:`curl --location 'https://api-singapore.klingai.com/text-to-video/kling-3.0' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data '{
    "prompt": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train.",
    "settings": {
        "resolution": "4k",
        "aspect_ratio": "16:9",
        "duration": 15,
        "audio": "off",
        "multi_shot": true
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": "",
        "watermark_info": {
            "enabled": false
        }
    }
}'`}}]},...n("text-to-video")]};export{a as apiData};
