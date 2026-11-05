const e={name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data exchange format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},t={name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API Authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}},n={title:{en:"Goods Studio",zh:"\u5546\u54C1\u6210\u7247"},endpoints:[{id:"create-goods-studio",method:"POST",path:"/solutions/e-commerce/goods_studio",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:[e,t],requestBody:[{name:"contents",type:"array",required:!0,description:{en:"The collection of input materials, including product images, product title, and product description.",zh:"\u8F93\u5165\u7684\u7D20\u6750\u5408\u96C6\uFF0C\u5305\u62EC\u5546\u54C1\u56FE\u7247\u3001\u5546\u54C1\u6807\u9898\u3001\u5546\u54C1\u63CF\u8FF0\u3002"},notes:[{en:`- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"contents": [
  {
    "type": "ref_image",
    "url": "https://cdn.example.com/1.jpg"
  },
  {
    "type": "ref_image",
    "url": "https://cdn.example.com/2.jpg"
  },
  {
    "type": "goods_title",
    "text": "string"
  },
  {
    "type": "goods_description",
    "text": "string"
  }
]
\`\`\``,zh:`- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"contents": [
  {
    "type": "ref_image",
    "url": "https://cdn.example.com/1.jpg"
  },
  {
    "type": "ref_image",
    "url": "https://cdn.example.com/2.jpg"
  },
  {
    "type": "goods_title",
    "text": "\u96E8\u4F1E"
  },
  {
    "type": "goods_description",
    "text": "\u4E00\u628A\u7CBE\u7F8E\u7684\u96E8\u4F1E"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Material type. Supported: product image, product title, product description.",zh:"\u7D20\u6750\u7C7B\u578B\u3002\u652F\u6301\uFF1A\u5546\u54C1\u56FE\u7247\u3001\u5546\u54C1\u6807\u9898\u3001\u5546\u54C1\u63CF\u8FF0\u3002"},enum:["ref_image","goods_title","goods_description"],notes:[{en:"- Enum values: `ref_image`, `goods_title`, `goods_description`. Among them:\n  - `ref_image`: product image identifier.\n  - `goods_title`: product title identifier.\n  - `goods_description`: product description identifier.",zh:"- \u679A\u4E3E\u503C\uFF1A`ref_image`\u3001`goods_title`\u3001`goods_description`\u3002\u5176\u4E2D\uFF1A\n  - `ref_image`\uFF1A\u5546\u54C1\u56FE\u7247\u6807\u8BC6\u3002\n  - `goods_title`\uFF1A\u5546\u54C1\u6807\u9898\u6807\u8BC6\u3002\n  - `goods_description`\uFF1A\u5546\u54C1\u63CF\u8FF0\u6807\u8BC6\u3002"}],enumDescriptions:[{value:"ref_image",description:{en:"Product image.",zh:"\u5546\u54C1\u56FE\u7247\u3002"},notes:[{en:`- Defined in JSON format, as follows:
\`\`\`json
{
  "type": "ref_image", // Product image
  "url": "https://cdn.example.com/1.jpg" // Material content, can be provided via url or base64; just fill in the relevant information; required
},
{
  "type": "ref_image",
  "url": "https://cdn.example.com/2.jpg"
}
\`\`\``,zh:`- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A
\`\`\`json
{
  "type": "ref_image", // \u5546\u54C1\u56FE\u7247\u6807\u8BC6\uFF1B\u5FC5\u586B
  "url": "https://cdn.example.com/1.jpg" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B
},
{
  "type": "ref_image",
  "url": "https://cdn.example.com/2.jpg"
}
\`\`\``},{en:"- Supported image formats: .jpg / .jpeg / .png / .webp.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png / .webp\u3002"},{en:"- The image file size must not exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB\u3002"},{en:"- The image width and height must be no less than 300px, and the aspect ratio must be between 1:2.5 and 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4\u3002"},{en:"- Up to 5 product images can be uploaded at the same time.",zh:"- \u6700\u591A\u652F\u6301\u540C\u65F6\u4E0A\u4F20 5 \u5F20\u5546\u54C1\u56FE\u7247\u3002"}]},{value:"goods_title",description:{en:"Product title.",zh:"\u5546\u54C1\u6807\u9898\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "goods_title", // Product title; required\n  "text": "string" // Text prompt content, the content length must not exceed 200 characters; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "goods_title", // \u5546\u54C1\u6807\u9898\uFF1B\u5FC5\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC7200\u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'}]},{value:"goods_description",description:{en:"Product description.",zh:"\u5546\u54C1\u63CF\u8FF0\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "goods_description", // Product description; optional\n  "text": "string" // Text prompt content, the content length must not exceed 2000 characters;\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "goods_description", // \u5546\u54C1\u63CF\u8FF0\uFF1B\u9009\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC72000\u4E2A\u5B57\u7B26\n}\n```'}]}]}]},{name:"settings",type:"object",required:!0,description:{en:"Parameters related to the output video configuration.",zh:"\u8F93\u51FA\u89C6\u9891\u914D\u7F6E\u76F8\u5173\u53C2\u6570\u3002"},children:[{name:"resolution",type:"string",required:!0,description:{en:"The clarity of the generated video.",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6\u3002"},enum:["720p","1080p"],notes:[{en:`- Enum values: 720p, 1080p. Among them:
  - 720p: outputs a video with 720P clarity.
  - 1080p: outputs a video with 1080P clarity.`,zh:`- \u679A\u4E3E\u503C\uFF1A720p\u30011080p\u3002\u5176\u4E2D\uFF1A
  - 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 720P \u7684\u89C6\u9891\u3002
  - 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 1080P \u7684\u89C6\u9891\u3002`}]},{name:"aspect_ratio",type:"string",required:!0,description:{en:"The aspect ratio (width:height) of the generated video.",zh:"\u751F\u6210\u89C6\u9891\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09\u3002"},enum:["9:16","1:1","16:9"],notes:[{en:"- Enum values: 9:16, 1:1, 16:9.",zh:"- \u679A\u4E3E\u503C\uFF1A9:16\u30011:1\u300116:9\u3002"}]},{name:"duration",type:"int",required:!0,description:{en:"The duration range of the generated video.",zh:"\u751F\u6210\u89C6\u9891\u7684\u65F6\u957F\u8303\u56F4\uFF0C\u5355\u4F4D\u79D2\u3002"},enum:["15","30","60"],notes:[{en:"- Enum values: 15, 30, 60.",zh:"- \u679A\u4E3E\u503C\uFF1A15\u300130\u300160\u3002"}]}]},{name:"options",type:"object",required:!1,description:{en:"General configuration, such as the callback URL and whether to include a watermark.",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49\u3002"},notes:[{en:`\`\`\`json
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
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification URL for the result of this task. If configured, the server will actively send a notification when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- For the schema of the notification message, see [Callback Protocol](/document-api/api/get-started/callbacks).",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID.",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A user-defined task ID; passing it will not overwrite the system-generated task ID, but it can be used to query the task.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that uniqueness must be guaranteed within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result. Defined via the enabled parameter; the specific object format is as follows:",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C\u3002\u901A\u8FC7 enabled \u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53 object \u683C\u5F0F\u5982\u4E0B\uFF1A"},notes:[{en:'```json\n"watermark": {\n  "enabled": boolean // Whether to generate a watermarked result, true means generate, false means do not generate; the default is false\n}\n```',zh:'```json\n"watermark": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermarks are not supported for now.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:{zh:`{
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
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location --request POST 'https://api-beijing.klingai.com/solutions/e-commerce/goods_studio' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/1.jpg"
    },
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/2.jpg"
    },
    {
      "type": "goods_title",
      "text": "\u96E8\u4F1E"
    },
    {
      "type": "goods_description",
      "text": "\u4E00\u628A\u7CBE\u7F8E\u7684\u96E8\u4F1E"
    }
  ],
  "settings": {
    "resolution": "1080p",
    "aspect_ratio": "16:9",
    "duration": 15
  },
  "options": {
    "callback_url": "https://example.com/cb",
    "external_task_id": "my_task_123",
    "watermark": {
      "enabled": false
    }
  }
}'`,en:`curl --location --request POST 'https://api-singapore.klingai.com/solutions/e-commerce/goods_studio' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/1.jpg"
    },
    {
      "type": "ref_image",
      "url": "https://cdn.example.com/2.jpg"
    },
    {
      "type": "goods_title",
      "text": "Umbrella"
    },
    {
      "type": "goods_description",
      "text": "An exquisite umbrella"
    }
  ],
  "settings": {
    "resolution": "1080p",
    "aspect_ratio": "16:9",
    "duration": 15
  },
  "options": {
    "callback_url": "https://example.com/cb",
    "external_task_id": "my_task_123",
    "watermark": {
      "enabled": false
    }
  }
}'`}}]},{id:"query-goods-studio-by-id",method:"GET",path:"/solutions",title:{en:"Query Task (by Specified Task ID)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09"},notices:[{en:"Task query is a platform-level general API, applicable to all Kling solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"}],headers:[e,t],queryParams:[{name:"task_ids",type:"string",required:!1,description:{en:"The system-defined task ID to be queried.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u7CFB\u7EDF\u5B9A\u4E49\u7684\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A request query parameter; append the value after the `?` in the request URL.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- You must choose one and only one of the two ID types, task_ids and external_task_ids; they cannot be used at the same time.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Batch query is supported, with up to 20 tasks queried at the same time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}]},{name:"external_task_ids",type:"string",required:!1,description:{en:"The custom task ID to be queried.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A request query parameter; append the value after the `?` in the request URL.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- You must choose one and only one of the two ID types, task_ids and external_task_ids; they cannot be used at the same time.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Batch query is supported, with up to 20 tasks queried at the same time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}]}],responseExample:{zh:`{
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
          "type": "video", // \u4EA7\u7269\u7C7B\u578B\uFF1Avideo\uFF08\u5546\u54C1\u89C6\u9891\uFF09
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
          "type": "video", // Output type: video (product video)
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
  -H "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-goods-studio-cursor",method:"POST",path:"/solutions",title:{en:"Query Task (by Cursor)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6E38\u6807\uFF09"},notices:[{en:"Task query is a platform-level general API, applicable to all Kling solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"}],headers:[e,t],requestBody:[{name:"start_time",type:"long",required:!1,default:{en:"end_time - 30 days",zh:"end_time - 30\u5929"},description:{en:"The start time for filtering tasks by creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u5F00\u59CB\u65F6\u95F4\u3002"},notes:[{en:"- Unix timestamp in milliseconds.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Defaults to end_time - 30 days.",zh:"- \u9ED8\u8BA4\u503C\u4E3A end_time - 30 \u5929\u3002"},{en:"- Must be earlier than end_time.",zh:"- \u5F00\u59CB\u65F6\u95F4\u9700\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4\u3002"}]},{name:"end_time",type:"long",required:!1,default:{en:"Current time",zh:"\u5F53\u524D\u65F6\u95F4"},description:{en:"The end time for filtering tasks by creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u7ED3\u675F\u65F6\u95F4\u3002"},notes:[{en:"- Defaults to the current time.",zh:"- \u9ED8\u8BA4\u503C\u4E3A\u5F53\u524D\u65F6\u95F4\u3002"},{en:"- Unix timestamp in milliseconds.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Must be later than start_time.",zh:"- \u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002"}]},{name:"cursor",type:"string",required:!1,description:{en:"The pagination cursor, indicating the starting point for the query.",zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u5373\u67E5\u8BE2\u8D77\u70B9\u3002"},notes:[{en:"- Set this parameter to the next_cursor value returned by the previous query.",zh:"- \u53C2\u6570\u503C\u6765\u81EA\u4E0A\u6B21\u67E5\u8BE2\u65F6\u8FD4\u56DE\u7684 next_cursor \u53C2\u6570\u3002"},{en:"- When this parameter is provided, the query uses the cursor first, and start_time and end_time are ignored.",zh:"- \u5F53\u524D\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u4F18\u5148\u57FA\u4E8E\u5F53\u524D\u53C2\u6570\u503C\u67E5\u8BE2\uFF0C\u6B64\u65F6\u5F00\u59CB\u65F6\u95F4\u548C\u7ED3\u675F\u65F6\u95F4\u53C2\u6570\u5C06\u5931\u6548\u3002"}]},{name:"limit",type:"int",required:!1,default:"500",description:{en:"The number of tasks to query.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u6570\u91CF\u3002"},notes:[{en:"- If 0 or a negative value is provided, it is treated as 1.",zh:"- \u4F20\u5165 0 \u6216\u8D1F\u6570\u65F6\uFF0C\u6309 1 \u5904\u7406\u3002"},{en:"- The maximum value is 500. If fewer than 500 results are available, all matching results are returned.",zh:"- \u6700\u5927\u503C 500\uFF1B\u5F53\u67E5\u8BE2\u7ED3\u679C\u6570\u91CF\u4E0D\u8DB3 500 \u65F6\u5C55\u793A\u6240\u6709\u67E5\u8BE2\u7ED3\u679C\u3002"}]},{name:"filters",type:"array",required:!1,description:{en:"Filter conditions for the task query, such as task status.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u6761\u4EF6\uFF0C\u5982\uFF1A\u4EFB\u52A1\u72B6\u6001\u3002"},notes:[{en:`- Specify filter conditions using key and values. For example, to query tasks with a status of succeeded:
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
}`}}]};export{n as apiData};
