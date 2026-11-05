import{c as e,d as n,a as t}from"./query-task-endpoints-BaBh8lnN.js";const i={title:{en:"Image to Video",zh:"\u56FE\u751F\u89C6\u9891"},endpoints:[{id:"create-image-to-video",method:"POST",path:"/image-to-video/kling-2.6",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:n,requestBody:[{name:"contents",type:"array",required:!0,description:{en:"Reference input collection (prompts, images, voices, etc.)",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u3001\u97F3\u8272\u7B49"},notes:[{en:"- The reference format is as follows, with detailed parameter descriptions provided below:",zh:"- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A"},{en:`\`\`\`json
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
    "type": "voice",
    "voice_id": "string",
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
    "type": "voice",
    "voice_id": "string",
    "id": "string"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Input type. Supports: prompt, first frame, last frame, voice",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u9996\u5E27\u56FE\u3001\u5C3E\u5E27\u56FE\u3001\u97F3\u8272"},enum:["prompt","first_frame","last_frame","voice"],notes:[{en:"- Enum values: prompt, first_frame, last_frame, voice; where:\n  - `prompt`: Prompt word input identifier.\n  - `first_frame`: First frame input identifier.\n  - `last_frame`: Last frame input identifier.\n  - `voice`: Voice input identifier.",zh:"- \u679A\u4E3E\u503C\uFF1Aprompt\u3001first_frame\u3001last_frame\u3001voice\uFF1B\u5176\u4E2D\uFF1A\n  - `prompt`\uFF1A\u63D0\u793A\u8BCD\u7D20\u6750\u6807\u8BC6\u3002\n  - `first_frame`\uFF1A\u9996\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `last_frame`\uFF1A\u5C3E\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `voice`\uFF1A\u97F3\u8272\u7D20\u6750\u6807\u8BC6\u3002"}],enumDescriptions:[{value:"prompt",description:{en:"The prompt can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "prompt", // Input type, fixed parameter value: prompt; required\n  "text": "string" // The content of the text prompt should not exceed 2500 characters in length; required\n}\n```',zh:'```json\n{\n  "type": "prompt", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aprompt\uFF1B\u5FC5\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC72500\u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Specify a voice in the format of @xxx, such as @sweet.",zh:"- \u53EF\u901A\u8FC7@xxx\u7684\u683C\u5F0F\u6765\u6307\u5B9A\u67D0\u4E2A\u97F3\u8272\uFF0C\u5982\uFF1A@sweet\u3002"}]},{value:"first_frame / last_frame",description:{en:"First frame or last frame reference image",zh:"\u9996\u5E27\u56FE\u53C2\u8003\u7D20\u6750\u6216\u5C3E\u5E27\u56FE\u53C2\u8003\u7D20\u6750"},notes:[{en:"- Required in the first_frame, optional in the last_frame",zh:"- \u9996\u5E27\u65F6\u5FC5\u586B\uFF0C\u5C3E\u5E27\u65F6\u9009\u586B"},{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "string", // First-frame or last-frame identifier. Must match enum values: first_frame, last_frame; required\n  "url": "string", // The content of the input can be provided via URL or Base64; simply fill in the relevant information; required\n}\n```',zh:'```json\n{\n  "type": "string", // \u9996\u5E27\u56FE\u6216\u5C3E\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\uFF0C\u4F9D\u6B21\u5BF9\u5E94\u679A\u4E3E\u503C\uFF1Afirst_frame\u3001last_frame\uFF1B\u5FC5\u586B\n  "url": "string", // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Image format support: .jpg, .jpeg, .png.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301.jpg / .jpeg / .png\u3002"},{en:"- The size of the image file cannot exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC750MB\u3002"},{en:"- The width and height of the image must be no less than 300px, and the aspect ratio of the image should fall within the range of 1:2.5 to 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u57281:2.5 ~ 2.5:1\u4E4B\u95F4\u3002"},{en:`- Supports first-frame-to-video and first-and-last-frame-to-video generation; last-frame-only video generation is not supported. Among which:
  - When generating videos using the first and last frames, only 1080p resolution is supported.`,zh:`- \u652F\u6301\u4EC5\u9996\u5E27\u56FE\u751F\u89C6\u9891\u548C\u9996\u5C3E\u5E27\u56FE\u751F\u89C6\u9891\uFF0C\u4E0D\u652F\u6301\u4EC5\u5C3E\u5E27\u56FE\u751F\u89C6\u9891\u3002\u5176\u4E2D\uFF1A
  - \u4F7F\u7528\u9996\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u65F6\uFF0C\u4EC5\u652F\u6301\u751F\u62101080P\u89C6\u9891\u3002`}]},{value:"voice",description:{en:"Voice reference input",zh:"\u97F3\u8272\u53C2\u8003\u7D20\u6750"},notes:[{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "voice", // Input type, fixed parameter value: voice; required\n  "voice_id": "string", // Voice ID, generated by the system, is returned through custom voice API; required\n  "id": "string" // input index ID, used to specify in prompt, the current parameters in the same task must not be duplicated; required\n}\n```',zh:'```json\n{\n  "type": "voice", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Avoice\uFF1B\u5FC5\u586B\n  "voice_id": "string", // \u97F3\u8272ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210\uFF0C\u901A\u8FC7\u97F3\u8272\u5B9A\u5236\u76F8\u5173API\u8FD4\u56DE\uFF1B\u5FC5\u586B\n  "id": "string" // \u7D20\u6750\u7D22\u5F15ID\uFF0C\u7528\u4E8E\u5728prompt\u4E2D\u6307\u5B9A\uFF0C\u540C\u4EFB\u52A1\u4E2D\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u91CD\u590D\uFF1B\u5FC5\u586B\n}\n```'},{en:"- At most 2 voices can be referenced.",zh:"- \u81F3\u591A\u5F15\u75282\u4E2A\u97F3\u8272\u3002"},{en:"- When specifying a voice, the sound parameter audio cannot be off.",zh:"- \u6307\u5B9A\u97F3\u8272\u65F6\uFF0C\u58F0\u97F3\u53C2\u6570audio\u4E0D\u80FD\u4E3Aoff\u3002"},{en:"- The voice_id is returned by the Custom Voice API, or you can use a system preset voice. [Click here for details](/document-api/api/video/2-6/voice-customization).",zh:"- voice_id\u53C2\u6570\u503C\u901A\u8FC7\u97F3\u8272\u5B9A\u5236\u63A5\u53E3\u8FD4\u56DE\uFF0C\u4E5F\u53EF\u4F7F\u7528\u7CFB\u7EDF\u9884\u7F6E\u97F3\u8272\uFF0C[\u70B9\u6B64\u67E5\u770B\u8BE6\u60C5](/document-api/api/video/2-6/voice-customization)\u3002"}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Output configuration-related parameters, such as resolution, duration, etc",zh:"\u8F93\u51FA\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u6E05\u6670\u5EA6\u3001\u65F6\u957F\u7B49"},children:[{name:"audio",type:"string",required:!1,default:"off",description:{en:"Whether to generate audio for the video",zh:"\u662F\u5426\u751F\u6210\u5E26\u6709\u58F0\u97F3\u7684\u89C6\u9891"},enum:["native","off"],notes:[{en:"- native: The generated video includes native audio matching the visuals.",zh:"- native\uFF1A\u751F\u6210\u7684\u89C6\u9891\u542B\u6709\u4E0E\u753B\u9762\u9002\u914D\u7684\u58F0\u97F3\u3002"},{en:"- off: The generated video has no audio.",zh:"- off\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4E0D\u542B\u6709\u58F0\u97F3\u3002"},{en:"When audio=native, only 1080P videos are supported.",zh:"\u751F\u6210\u6709\u58F0\u89C6\u9891\u65F6\uFF0C\u4EC5\u652F\u6301\u751F\u62101080P\u89C6\u9891\u3002"},{en:"When audio=off, designated voice is not supported.",zh:"\u751F\u6210\u65E0\u58F0\u89C6\u9891\u65F6\uFF0C\u4E0D\u652F\u6301\u6307\u5B9A\u97F3\u8272\u3002"}]},{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The resolution of the generated video",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6"},enum:["720p","1080p"],notes:[{en:"- 720p: Output video with a resolution of 720P.",zh:"- 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A720P\u7684\u89C6\u9891\u3002"},{en:"- 1080p: Output video with a resolution of 1080P.",zh:"- 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A1080P\u7684\u89C6\u9891\u3002"},{en:"When generating videos with native audio, only 1080p resolution is supported.",zh:"\u751F\u6210\u6709\u58F0\u89C6\u9891\u65F6\uFF0C\u4EC5\u652F\u6301\u751F\u62101080P\u89C6\u9891\u3002"},{en:"When generating videos using the first and last frames, only 1080P videos can be generated.",zh:"\u4F7F\u7528\u9996\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u65F6\uFF0C\u4EC5\u652F\u6301\u751F\u62101080P\u89C6\u9891\u3002"}]},{name:"duration",type:"int",required:!1,default:"5",description:{en:"Video duration in seconds",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4Ds"},enum:["5","10"]}]},{name:"options",type:"object",required:!1,description:{en:"General configurations, such as callback address, whether to include watermark, etc",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49"},notes:[{en:`\`\`\`json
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
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback URL for task result notifications. If configured, the server sends a notification when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- See [Callback Protocol](/document-api/api/get-started/callbacks) for the message schema.",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Users can provide a Custom task ID, which does not overwrite the system-generated task ID. It can be used to query task status.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that the Custom task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:"- Controlled by the enabled parameter, the specific object format is as follows:",zh:"- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53object\u683C\u5F0F\u5982\u4E0B\uFF1A"},{en:'```json\n"watermark_info": {\n  "enabled": boolean // true includes watermark; false excludes watermark\n}\n```',zh:'```json\n"watermark_info": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermark is not supported at this time.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:e,codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/image-to-video/kling-2.6' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data '{
  "contents": [
    {
      "type": "prompt",
      "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train, @1 whispers softly."
    },
    {
      "type": "first_frame",
      "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png"
    },
    {
      "type": "voice",
      "voice_id": "829826751244537879",
      "id": "1"
    }
  ],
  "settings": {
    "audio": "native",
    "resolution": "1080p",
    "duration": 5
  },
  "options": {
    "callback_url": "https://xxx/callback",
    "external_task_id": "",
    "watermark_info": {
      "enabled": true
    }
  }
}'`,en:`curl --location 'https://api-singapore.klingai.com/image-to-video/kling-2.6' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data '{
  "contents": [
    {
      "type": "prompt",
      "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train, @1 whispers softly."
    },
    {
      "type": "first_frame",
      "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png"
    },
    {
      "type": "voice",
      "voice_id": "891495440020668439",
      "id": "1"
    }
  ],
  "settings": {
    "audio": "native",
    "resolution": "1080p",
    "duration": 5
  },
  "options": {
    "callback_url": "https://xxx/callback",
    "external_task_id": "",
    "watermark_info": {
      "enabled": true
    }
  }
}'`}}]},...t("image-to-video")]};export{i as apiData};
