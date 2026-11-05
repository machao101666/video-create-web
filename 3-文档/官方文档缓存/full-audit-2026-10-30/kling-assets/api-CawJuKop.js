const e={name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Request body format",zh:"\u8BF7\u6C42\u4F53\u6570\u636E\u683C\u5F0F"}},t={name:"Authorization",type:"string",required:!0,description:{en:"Authentication credential, refer to API Authentication",zh:"\u9274\u6743\u51ED\u8BC1\uFF0C\u83B7\u53D6\u65B9\u5F0F\u53C2\u89C1\u63A5\u53E3\u9274\u6743\u6587\u6863"}},s={en:"Task query is a platform-level general API, applicable to all Kling solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"},a=[{en:"- A request query parameter; append the value after the `?` in the request URL.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- Multiple IDs are separated by commas, up to 20 at a time.",zh:"- \u591A\u4E2A ID \u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\uFF0C\u6700\u591A 20 \u4E2A\u3002"},{en:"- You must choose one and only one of the two ID types, task_ids and external_task_ids; they cannot be used at the same time.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"}],n={en:"- Supported image formats: jpg, jpeg, png, webp. The longest side must not exceed 2048px, the shortest side must be greater than 300px, and the file size must not exceed 10MB.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 jpg\u3001jpeg\u3001png\u3001webp\uFF1B\u56FE\u7247\u6700\u957F\u8FB9\u4E0D\u8D85\u8FC7 2048px\uFF0C\u77ED\u8FB9\u5927\u4E8E 300px\uFF0C\u4F53\u79EF\u4E0D\u8D85\u8FC7 10MB\u3002"},r={title:{en:"Virtual Try-on",zh:"\u865A\u62DF\u8BD5\u7A7F"},endpoints:[{id:"create-virtual-try-on",method:"POST",path:"/solutions/virtual_try_on",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"Submit a virtual try-on task and get back a task ID for subsequent status queries.",zh:"\u63D0\u4EA4\u4E00\u4E2A\u865A\u62DF\u8BD5\u7A7F\u4EFB\u52A1\uFF0C\u8FD4\u56DE\u4EFB\u52A1 ID \u7528\u4E8E\u540E\u7EED\u72B6\u6001\u67E5\u8BE2\u3002"},headers:[e,t],requestBody:[{name:"contents",type:"array",required:!0,description:{en:"The list of input image assets. It must contain exactly 1 product_image and 1 person_image, 2 items in total.",zh:"\u8F93\u5165\u56FE\u7247\u8D44\u4EA7\u5217\u8868\uFF0C\u5FC5\u987B\u5305\u542B\u4E14\u4EC5\u5305\u542B 1 \u9879 product_image \u548C 1 \u9879 person_image\uFF0C\u5171 2 \u9879\u3002"},notes:[{en:`- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"contents": [
  {
    "type": "product_image",
    "url": "https://cdn.example.com/product.jpg"
  },
  {
    "type": "person_image",
    "url": "https://cdn.example.com/person.jpg"
  }
]
\`\`\``,zh:`- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"contents": [
  {
    "type": "product_image",
    "url": "https://cdn.example.com/product.jpg"
  },
  {
    "type": "person_image",
    "url": "https://cdn.example.com/person.jpg"
  }
]
\`\`\``},{en:"- Provide one item of each type, in any order; missing either type causes the request to fail.",zh:"- \u4E24\u79CD\u7C7B\u578B\u5404\u63D0\u4F9B 1 \u9879\uFF0C\u987A\u5E8F\u4E0D\u9650\uFF1B\u7F3A\u5C11\u4EFB\u610F\u4E00\u79CD\u7C7B\u578B\u5C06\u5BFC\u81F4\u8BF7\u6C42\u5931\u8D25\u3002"}],children:[{name:"type",type:"string",required:!0,description:{en:"The image type enum value, specifying what the current entry is used for.",zh:"\u56FE\u7247\u7C7B\u578B\u679A\u4E3E\u503C\uFF0C\u6307\u5B9A\u5F53\u524D\u6761\u76EE\u7684\u56FE\u7247\u7528\u9014\u3002"},enum:["product_image","person_image"],notes:[{en:"- Enum values: `product_image`, `person_image`.",zh:"- \u679A\u4E3E\u503C\uFF1A`product_image`\u3001`person_image`\u3002"}],enumDescriptions:[{value:"product_image",description:{en:"The clothing image to be applied. On-model, mannequin, and flat-lay clothing images are supported.",zh:"\u5F85\u8BD5\u7A7F\u7684\u670D\u9970\u53C2\u8003\u56FE\uFF0C\u652F\u6301\u771F\u4EBA\u4E0A\u8EAB\u56FE\u3001\u4EBA\u53F0\u56FE\u548C\u5E73\u94FA\u670D\u88C5\u56FE\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "product_image", // Product image identifier; required\n  "url": "https://cdn.example.com/product.jpg" // A publicly accessible image URL; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "product_image", // \u5546\u54C1\u56FE\u6807\u8BC6\uFF1B\u5FC5\u586B\n  "url": "https://cdn.example.com/product.jpg" // \u516C\u7F51\u53EF\u8BBF\u95EE\u7684\u56FE\u7247 URL\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Use a clear, complete, and unobstructed image, and avoid excessive text, watermarks, or visible editing artifacts.",zh:"- \u5EFA\u8BAE\u4F7F\u7528\u6E05\u6670\u3001\u5B8C\u6574\u3001\u65E0\u906E\u6321\u7684\u56FE\u7247\uFF0C\u907F\u514D\u8FC7\u591A\u6587\u5B57\u3001\u6C34\u5370\u6216\u660E\u663E\u5408\u6210\u75D5\u8FF9\u3002"},n]},{value:"person_image",description:{en:"The person image used as the base for the try-on result.",zh:"\u7528\u4E8E\u751F\u6210\u8BD5\u7A7F\u7ED3\u679C\u7684\u4EBA\u7269\u56FE\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "person_image", // Person image identifier; required\n  "url": "https://cdn.example.com/person.jpg" // A publicly accessible image URL; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "person_image", // \u4EBA\u7269\u56FE\u6807\u8BC6\uFF1B\u5FC5\u586B\n  "url": "https://cdn.example.com/person.jpg" // \u516C\u7F51\u53EF\u8BBF\u95EE\u7684\u56FE\u7247 URL\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Use a clear single-person image, preferably front-facing or three-quarter view, with the target try-on area fully visible.",zh:"- \u5EFA\u8BAE\u4F7F\u7528\u5355\u4EBA\u3001\u6E05\u6670\u3001\u6B63\u9762\u6216\u56DB\u5206\u4E4B\u4E09\u4FA7\u8EAB\u56FE\u7247\uFF0C\u786E\u4FDD\u8BD5\u7A7F\u533A\u57DF\u5B8C\u6574\u53EF\u89C1\u3002"},{en:"- With `keep_pose: true`, the pose in the person image is preserved; a natural standing pose with the hands unobstructed is recommended.",zh:"- \u542F\u7528 `keep_pose: true` \u65F6\uFF0C\u4EBA\u7269\u56FE\u4E2D\u7684\u59FF\u52BF\u5C06\u88AB\u4FDD\u7559\uFF1B\u5EFA\u8BAE\u4F7F\u7528\u8EAB\u4F53\u81EA\u7136\u8212\u5C55\u7684\u7AD9\u59FF\u56FE\uFF0C\u907F\u514D\u906E\u6321\u624B\u90E8\u533A\u57DF\u3002"},n]}]},{name:"url",type:"string",required:!0,description:{en:"A publicly accessible image URL.",zh:"\u516C\u7F51\u53EF\u8BBF\u95EE\u7684\u56FE\u7247 URL\u3002"},notes:[n]}]},{name:"settings",type:"object",required:!1,description:{en:"Controls how the person's face, pose, and background are preserved. Each field takes effect independently.",zh:"\u63A7\u5236\u4EBA\u7269\u9762\u90E8\u3001\u59FF\u6001\u4E0E\u80CC\u666F\u7684\u4FDD\u7559\u65B9\u5F0F\uFF0C\u5404\u5B57\u6BB5\u72EC\u7ACB\u751F\u6548\u3002"},notes:[{en:'- When the entire `settings` object is omitted, all control dimensions use their default values (all preservation enabled):\n```json\n"settings": {\n  "keep_face": true,\n  "keep_pose": true,\n  "keep_background": true\n}\n```',zh:'- \u7701\u7565\u6574\u4E2A `settings` \u5BF9\u8C61\u65F6\uFF0C\u6240\u6709\u63A7\u5236\u7EF4\u5EA6\u5747\u4F7F\u7528\u9ED8\u8BA4\u503C\uFF08\u5168\u90E8\u4FDD\u7559\u539F\u59CB\u72B6\u6001\uFF09\uFF1A\n```json\n"settings": {\n  "keep_face": true,\n  "keep_pose": true,\n  "keep_background": true\n}\n```'}],children:[{name:"keep_face",type:"boolean",required:!1,default:"true",description:{en:"Controls whether the person's facial features are preserved.",zh:"\u63A7\u5236\u662F\u5426\u4FDD\u7559\u4EBA\u7269\u7684\u9762\u90E8\u7279\u5F81\u3002"},notes:[{en:`- Enum values: true, false. Among them:
  - true (default): preserves the facial features, appearance, expression, and hairstyle.
  - false: allows the face to change naturally with the outfit style, while maintaining skin tone and body proportions.`,zh:`- \u679A\u4E3E\u503C\uFF1Atrue\u3001false\u3002\u5176\u4E2D\uFF1A
  - true\uFF08\u9ED8\u8BA4\uFF09\uFF1A\u4FDD\u7559\u9762\u90E8\u7279\u5F81\u3001\u4E94\u5B98\u3001\u8868\u60C5\u4E0E\u53D1\u578B\u3002
  - false\uFF1A\u5141\u8BB8\u9762\u90E8\u968F\u670D\u9970\u98CE\u683C\u81EA\u7136\u53D8\u5316\uFF0C\u4ECD\u4FDD\u6301\u80A4\u8272\u4E0E\u4F53\u578B\u6BD4\u4F8B\u3002`}]},{name:"keep_pose",type:"boolean",required:!1,default:"true",description:{en:"Controls whether the person's pose is preserved.",zh:"\u63A7\u5236\u662F\u5426\u4FDD\u7559\u4EBA\u7269\u7684\u59FF\u52BF\u3002"},notes:[{en:`- Enum values: true, false. Among them:
  - true (default): preserves the original pose, body orientation, and position.
  - false: allows the model to naturally adjust the pose for better outfit presentation.`,zh:`- \u679A\u4E3E\u503C\uFF1Atrue\u3001false\u3002\u5176\u4E2D\uFF1A
  - true\uFF08\u9ED8\u8BA4\uFF09\uFF1A\u4FDD\u7559\u539F\u59CB\u59FF\u52BF\u3001\u8EAB\u4F53\u671D\u5411\u4E0E\u4F4D\u7F6E\u3002
  - false\uFF1A\u5141\u8BB8\u6A21\u578B\u4E3A\u66F4\u597D\u5730\u5C55\u793A\u670D\u9970\u6548\u679C\u800C\u81EA\u7136\u8C03\u6574\u59FF\u6001\u3002`}]},{name:"keep_background",type:"boolean",required:!1,default:"true",description:{en:"Controls whether the background of the person image is preserved.",zh:"\u63A7\u5236\u662F\u5426\u4FDD\u7559\u4EBA\u7269\u56FE\u80CC\u666F\u3002"},notes:[{en:`- Enum values: true, false. Among them:
  - true (default): preserves the original background of the person image.
  - false: allows a new background that complements the outfit style to be generated.`,zh:`- \u679A\u4E3E\u503C\uFF1Atrue\u3001false\u3002\u5176\u4E2D\uFF1A
  - true\uFF08\u9ED8\u8BA4\uFF09\uFF1A\u4FDD\u7559\u4EBA\u7269\u56FE\u7684\u539F\u59CB\u80CC\u666F\u3002
  - false\uFF1A\u5141\u8BB8\u751F\u6210\u4E0E\u670D\u9970\u98CE\u683C\u534F\u8C03\u7684\u65B0\u80CC\u666F\u3002`}]}]},{name:"options",type:"object",required:!1,description:{en:"Task customization options, supporting the callback URL and the caller-defined task ID.",zh:"\u4EFB\u52A1\u81EA\u5B9A\u4E49\u9009\u9879\uFF0C\u652F\u6301\u914D\u7F6E\u56DE\u8C03\u5730\u5740\u4E0E\u4E1A\u52A1\u65B9\u4EFB\u52A1 ID\u3002"},notes:[{en:`- When the entire \`options\` object is omitted, task results must be retrieved by actively polling the query endpoint:
\`\`\`json
"options": {
  "callback_url": "https://example.com/callback",
  "external_task_id": "virtual-tryon-001",
  "watermark": {
    "enabled": false
  }
}
\`\`\``,zh:`- \u7701\u7565\u6574\u4E2A \`options\` \u5BF9\u8C61\u65F6\uFF0C\u4EFB\u52A1\u7ED3\u679C\u9700\u901A\u8FC7\u67E5\u8BE2\u63A5\u53E3\u4E3B\u52A8\u8F6E\u8BE2\u83B7\u53D6\uFF1A
\`\`\`json
"options": {
  "callback_url": "https://example.com/callback",
  "external_task_id": "virtual-tryon-001",
  "watermark": {
    "enabled": false
  }
}
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"The callback URL to receive the task result upon completion.",zh:"\u4EFB\u52A1\u5B8C\u6210\u540E\u7684\u7ED3\u679C\u56DE\u8C03\u5730\u5740\u3002"},notes:[{en:"- When it is not provided, the task status and result can be polled through the query endpoint.",zh:"- \u672A\u586B\u5199\u65F6\uFF0C\u53EF\u901A\u8FC7\u67E5\u8BE2\u63A5\u53E3\u4E3B\u52A8\u8F6E\u8BE2\u4EFB\u52A1\u72B6\u6001\u4E0E\u7ED3\u679C\u3002"},{en:"- For the schema of the notification message, see [Callback Protocol](/document-api/api/get-started/callbacks).",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"A caller-defined custom task ID for associating with your own business system.",zh:"\u4E1A\u52A1\u65B9\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u7528\u4E8E\u4E0E\u4E1A\u52A1\u7CFB\u7EDF\u5173\u8054\u3002"},notes:[{en:"- After creation, the matching task can be retrieved through `external_task_ids` in the query endpoint.",zh:"- \u521B\u5EFA\u540E\u53EF\u5728\u67E5\u8BE2\u63A5\u53E3\u4E2D\u901A\u8FC7 `external_task_ids` \u68C0\u7D22\u5BF9\u5E94\u4EFB\u52A1\u3002"},{en:"- Please note that uniqueness must be guaranteed within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result. Defined via the enabled parameter; the specific object format is as follows:",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C\u3002\u901A\u8FC7 enabled \u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53 object \u683C\u5F0F\u5982\u4E0B\uFF1A"},notes:[{en:'```json\n"watermark": {\n  "enabled": boolean // Whether to generate a watermarked result, true means generate, false means do not generate; the default is false\n}\n```',zh:'```json\n"watermark": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermarks are not supported for now.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u7528\u4E8E\u540E\u7EED\u67E5\u8BE2
    "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "create_time": 1788595200000, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "update_time": 1788595200000, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "external_id": "string" // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
  }
}`,en:`{
  "code": 0, // Error code; see Error Codes for the specific definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot issues
  "data": {
    "task_id": "string", // The task ID generated by the system, used for subsequent queries
    "status": "string", // Task status, enum values: submitted, processing, succeed, failed
    "create_time": 1788595200000, // Task creation time, Unix timestamp, in ms
    "update_time": 1788595200000, // Task update time, Unix timestamp, in ms
    "external_id": "string" // The custom task ID of this task (if any)
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location --request POST 'https://api-beijing.klingai.com/solutions/virtual_try_on' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "product_image",
      "url": "https://cdn.example.com/product.jpg"
    },
    {
      "type": "person_image",
      "url": "https://cdn.example.com/person.jpg"
    }
  ],
  "settings": {
    "keep_face": true,
    "keep_pose": true,
    "keep_background": true
  },
  "options": {
    "callback_url": "https://example.com/callback",
    "external_task_id": "virtual-tryon-001",
    "watermark": {
      "enabled": false
    }
  }
}'`,en:`curl --location --request POST 'https://api-singapore.klingai.com/solutions/virtual_try_on' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "product_image",
      "url": "https://cdn.example.com/product.jpg"
    },
    {
      "type": "person_image",
      "url": "https://cdn.example.com/person.jpg"
    }
  ],
  "settings": {
    "keep_face": true,
    "keep_pose": true,
    "keep_background": true
  },
  "options": {
    "callback_url": "https://example.com/callback",
    "external_task_id": "virtual-tryon-001",
    "watermark": {
      "enabled": false
    }
  }
}'`}}]},{id:"query-virtual-try-on-by-id",method:"GET",path:"/solutions",title:{en:"Query Task (by Specified Task ID)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09"},description:{en:"Query the status and result of a try-on task by platform task ID or caller-defined task ID.\n\nAfter a task succeeds, read the finished image from the `url` field of the entry whose `type` is `image` in the `outputs` array; when a task fails, the `message` field returns a failure description for the caller to handle.",zh:"\u6309\u4EFB\u52A1 ID \u6216\u4E1A\u52A1\u65B9\u4EFB\u52A1 ID \u67E5\u8BE2\u8BD5\u7A7F\u4EFB\u52A1\u7684\u72B6\u6001\u4E0E\u7ED3\u679C\u3002\n\n\u4EFB\u52A1\u6210\u529F\u540E\uFF0C\u901A\u8FC7 `outputs` \u6570\u7EC4\u4E2D `type` \u4E3A `image` \u7684\u6761\u76EE\u7684 `url` \u5B57\u6BB5\u83B7\u53D6\u6210\u54C1\u56FE\u7247\uFF1B\u4EFB\u52A1\u5931\u8D25\u65F6\uFF0C`message` \u5B57\u6BB5\u8FD4\u56DE\u53EF\u4F9B\u8C03\u7528\u65B9\u5904\u7406\u7684\u5931\u8D25\u8BF4\u660E\u3002"},notices:[s],headers:[e,t],queryParams:[{name:"task_ids",type:"string",required:!1,description:{en:"The system-defined task ID to be queried; pass the data.task_id returned by the create endpoint.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u7CFB\u7EDF\u5B9A\u4E49\u7684\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u521B\u5EFA\u63A5\u53E3\u8FD4\u56DE\u7684 data.task_id\u3002"},notes:a},{name:"external_task_ids",type:"string",required:!1,description:{en:"The custom task ID to be queried; pass the options.external_task_id specified at creation.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u521B\u5EFA\u65F6\u6307\u5B9A\u7684 options.external_task_id\u3002"},notes:a}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [ // \u4EFB\u52A1\u5217\u8868
    {
      "id": "string", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1 ID
      "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "message": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u8FD4\u56DE\u53EF\u4F9B\u8C03\u7528\u65B9\u5904\u7406\u7684\u5931\u8D25\u8BF4\u660E
      "create_time": 1788870967898, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "update_time": 1788870971958, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "external_id": "string", // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
      "outputs": [ // \u751F\u6210\u4EA7\u7269\u5217\u8868
        {
          "type": "image", // \u4EA7\u7269\u7C7B\u578B\uFF1Aimage\uFF08\u8BD5\u7A7F\u6210\u54C1\u56FE\uFF09
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247\u4F1A\u5728 30 \u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u4E0B\u8F7D URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        }
      ],
      "billing": [ // \u4EFB\u52A1\u6D88\u8017\u4FE1\u606F\uFF1B\u5B9E\u9645\u6309\u672C\u6B21\u6263\u8D39\u65B9\u5F0F\u53EA\u8FD4\u56DE\u5176\u4E2D\u4E00\u79CD
        {
          "charge_type": "unit", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF1A\u8D44\u6E90\u5305
          "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1Bunit \u65F6\u4EE3\u8868\u79EF\u5206\u6263\u51CF\u91CF\uFF1B\u5341\u8FDB\u5236
          "package_type": "string" // \u6D88\u8017\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u4EC5 charge_type=unit \u65F6\u5B58\u5728\uFF1B\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1Aimage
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
      "status": "string", // Task status, enum values: submitted, processing, succeed, failed
      "message": "string", // Task status information; when the task fails, a failure description is returned for the caller to handle
      "create_time": 1788870967898, // Task creation time, Unix timestamp, in ms
      "update_time": 1788870971958, // Task update time, Unix timestamp, in ms
      "external_id": "string", // The custom task ID of this task (if any)
      "outputs": [ // The list of generated outputs
        {
          "type": "image", // Output type: image (the finished try-on image)
          "url": "string", // The URL of the generated result, in anti-leech format (please note that to ensure information security, generated images will be cleared after 30 days, please transfer and save them in time)
          "watermark_url": "string" // The watermarked download URL, in anti-leech format
        }
      ],
      "billing": [ // Task consumption information; only the entry matching how this task was charged is returned
        {
          "charge_type": "unit", // The type of account consumed, enum: unit (resource package/credits)
          "amount": "string", // The deducted amount (decimal string): for unit it represents the number of credits deducted
          "package_type": "string" // The type of resource package consumed, only exists when charge_type=unit, fixed enum value: image
        },
        {
          "charge_type": "cash", // The type of account consumed, enum: cash (balance)
          "amount": "string", // The deducted amount (decimal string): for cash it represents the discounted price of the quota deduction
          "cash_type": "balance", // Quota type, only exists when charge_type=cash. Enum values: balance (formal quota), test_balance (test credit)
          "list_price": "string", // The list price of the quota deduction, only exists when charge_type=cash
          "currency": "CNY" // Currency type, only exists when charge_type=cash. Enum values: CNY (Chinese Yuan), USD (US Dollar)
        }
      ]
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`# \u6309 task_id \u67E5\u8BE2
curl --location --request GET 'https://api-beijing.klingai.com/solutions?task_ids=882836916432285766' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json'

# \u6309 external_task_id \u67E5\u8BE2
curl --location --request GET 'https://api-beijing.klingai.com/solutions?external_task_ids=virtual-tryon-001' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json'`,en:`# Query by task_id
curl --location --request GET 'https://api-singapore.klingai.com/solutions?task_ids=882836916432285766' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json'

# Query by external_task_id
curl --location --request GET 'https://api-singapore.klingai.com/solutions?external_task_ids=virtual-tryon-001' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json'`}}]},{id:"query-virtual-try-on-cursor",method:"POST",path:"/solutions",title:{en:"Query Task (by Cursor)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6E38\u6807\uFF09"},description:{en:"Query try-on tasks in bulk by time range or task status, with cursor-based pagination. Suitable for data reconciliation, batch status synchronization, and similar scenarios.",zh:"\u6309\u65F6\u95F4\u8303\u56F4\u6216\u4EFB\u52A1\u72B6\u6001\u6279\u91CF\u67E5\u8BE2\u8BD5\u7A7F\u4EFB\u52A1\uFF0C\u652F\u6301\u6E38\u6807\u7FFB\u9875\uFF0C\u9002\u7528\u4E8E\u6570\u636E\u5BF9\u8D26\u3001\u6279\u91CF\u72B6\u6001\u540C\u6B65\u7B49\u573A\u666F\u3002"},notices:[s],headers:[e,t],requestBody:[{name:"start_time",type:"long",required:!1,default:{en:"30 days before end_time",zh:"end_time \u524D 30 \u5929"},description:{en:"Query start time as a Unix millisecond timestamp, inclusive.",zh:"\u67E5\u8BE2\u8D77\u59CB\u65F6\u95F4\uFF0CUnix \u6BEB\u79D2\u65F6\u95F4\u6233\uFF0C\u5305\u542B\u8BE5\u65F6\u523B\u3002"},notes:[{en:"- When omitted, it defaults to 30 days before end_time.",zh:"- \u7701\u7565\u65F6\u9ED8\u8BA4\u53D6 end_time \u5F80\u524D\u63A8 30 \u5929\u3002"}]},{name:"end_time",type:"long",required:!1,default:{en:"Current time",zh:"\u5F53\u524D\u65F6\u95F4"},description:{en:"Query end time as a Unix millisecond timestamp, exclusive.",zh:"\u67E5\u8BE2\u7ED3\u675F\u65F6\u95F4\uFF0CUnix \u6BEB\u79D2\u65F6\u95F4\u6233\uFF0C\u4E0D\u5305\u542B\u8BE5\u65F6\u523B\u3002"},notes:[{en:"- Must be greater than start_time; when omitted, it defaults to the current time.",zh:"- \u987B\u5927\u4E8E start_time\uFF1B\u7701\u7565\u65F6\u9ED8\u8BA4\u53D6\u5F53\u524D\u65F6\u95F4\u3002"}]},{name:"cursor",type:"string",required:!1,description:{en:"The pagination cursor; pass the next_cursor value from the previous response.",zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u53D6\u4E0A\u4E00\u6B21\u54CD\u5E94\u4E2D\u7684 next_cursor \u503C\u3002"},notes:[{en:"- Once provided, start_time and end_time are ignored; the other filter conditions must stay the same as in the previous request.",zh:"- \u4F20\u5165\u540E start_time \u548C end_time \u5C06\u88AB\u5FFD\u7565\uFF1B\u5176\u4ED6\u7B5B\u9009\u6761\u4EF6\u987B\u4E0E\u4E0A\u6B21\u8BF7\u6C42\u4FDD\u6301\u4E00\u81F4\u3002"}]},{name:"limit",type:"int",required:!1,default:"500",description:{en:"The number of results per page, ranging from 1 to 500.",zh:"\u6BCF\u9875\u8FD4\u56DE\u6761\u6570\uFF0C\u53D6\u503C\u8303\u56F4 1\u2013500\u3002"}},{name:"filters",type:"array",required:!1,description:{en:"Filter conditions for the task query, such as task status.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u6761\u4EF6\uFF0C\u5982\uFF1A\u4EFB\u52A1\u72B6\u6001\u3002"},notes:[{en:`- Specify filter conditions using key and values. For example, to query tasks with a status of succeed:
- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"filters": [
  {
    "key": "status",
    "values": ["succeed"]
  }
]
\`\`\``,zh:`- \u901A\u8FC7 key & values \u7684\u65B9\u5F0F\u8BBE\u7F6E\u67E5\u8BE2\u6761\u4EF6\uFF0C\u5982\uFF1A\u67E5\u8BE2\u72B6\u6001\u4E3A succeed \u7684\u4EFB\u52A1\u3002
- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"filters": [
  {
    "key": "status",
    "values": ["succeed"]
  }
]
\`\`\``}],children:[{name:"key",type:"string",required:!1,description:{en:"The filter dimension; currently filtering by conditions such as task status is supported.",zh:"\u7B5B\u9009\u7EF4\u5EA6\uFF0C\u76EE\u524D\u652F\u6301\u6309\u4EFB\u52A1\u72B6\u6001\u7B49\u6761\u4EF6\u7B5B\u9009\u3002"},enum:["status"],notes:[{en:"- Enum values: `status`. Among them:\n  - `status`: task status",zh:"- \u679A\u4E3E\u503C\uFF1A`status`\u3002\u5176\u4E2D\uFF1A\n  - `status`\uFF1A\u4EFB\u52A1\u72B6\u6001"}],enumDescriptions:[{value:"status",description:{en:"Filter by task status.",zh:"\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "key": "status", // The filter dimension; filter by task status, fixed parameter value: status; required\n  "values": ["succeed"] // The conditions corresponding to the filter dimension, enum values: submitted, processing, succeed, failed, meaning respectively: submitted, generating, generated successfully, generation failed; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "key": "status", // \u7B5B\u9009\u7EF4\u5EA6\uFF0C\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Astatus\uFF1B\u5FC5\u586B\n  "values": ["succeed"] // \u7B5B\u9009\u7EF4\u5EA6\u5BF9\u5E94\u6761\u4EF6\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\u3001processing\u3001succeed\u3001failed\uFF0C\u4F9D\u6B21\u4E3A\uFF1A\u5DF2\u63D0\u4EA4\u3001\u751F\u6210\u4E2D\u3001\u751F\u6210\u6210\u529F\u3001\u751F\u6210\u5931\u8D25\uFF1B\u5FC5\u586B\n}\n```'}]}]}]}],responseExample:{zh:`{
  "code": 0,
  "message": "string",
  "request_id": "string",
  "data": {
    "result": [ "... \u7ED3\u6784\u4E0E\u300C\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09\u300D\u54CD\u5E94\u4F53\u4E00\u81F4 ..." ], // \u4EFB\u52A1\u5217\u8868\uFF0C\u7ED3\u6784\u4E0E\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09\u54CD\u5E94\u4F53\u4E00\u81F4
    "count": 1, // \u67E5\u8BE2\u7ED3\u679C\u6570\u91CF
    "next_cursor": "string", // \u6E38\u6807\u4FE1\u606F\uFF0Chas_more \u4E3A true \u65F6\u4F5C\u4E3A\u4E0B\u6B21\u8BF7\u6C42\u7684 cursor \u7EE7\u7EED\u7FFB\u9875
    "has_more": true // \u57FA\u4E8E\u6E38\u6807\u4FE1\u606F\uFF0C\u662F\u5426\u8FD8\u6709\u672A\u67E5\u8BE2\u5230\u7684\u6570\u636E\uFF1B\u4E3A false \u65F6\u8868\u793A\u5DF2\u5230\u8FBE\u6700\u540E\u4E00\u9875
  }
}`,en:`{
  "code": 0,
  "message": "string",
  "request_id": "string",
  "data": {
    "result": [ "... the structure is the same as the response body of Query Task (by Specified Task ID) ..." ], // The list of tasks. The structure is the same as the response body of Query Task (by Specified Task ID).
    "count": 1, // The number of query results
    "next_cursor": "string", // The pagination cursor; when has_more is true, pass it as the cursor of the next request to continue paging
    "has_more": true // Whether more data is available based on the cursor; false means the last page has been reached
  }
}`},codeExamples:[{language:"cURL",code:{zh:`# \u9996\u6B21\u8BF7\u6C42\uFF1A\u6309\u65F6\u95F4\u8303\u56F4 + \u72B6\u6001\u7B5B\u9009
curl --location --request POST 'https://api-beijing.klingai.com/solutions' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "start_time": 1788134400000,
  "end_time": 1788739200000,
  "limit": 20,
  "filters": [
    {
      "key": "status",
      "values": ["succeed"]
    }
  ]
}'

# \u7FFB\u9875\u8BF7\u6C42\uFF1A\u4F20\u5165 cursor \u540E\uFF0Cstart_time / end_time \u5C06\u88AB\u5FFD\u7565
curl --location --request POST 'https://api-beijing.klingai.com/solutions' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "cursor": "882836916432285766",
  "limit": 20,
  "filters": [
    {
      "key": "status",
      "values": ["succeed"]
    }
  ]
}'`,en:`# Initial request: filter by time range and status
curl --location --request POST 'https://api-singapore.klingai.com/solutions' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "start_time": 1788134400000,
  "end_time": 1788739200000,
  "limit": 20,
  "filters": [
    {
      "key": "status",
      "values": ["succeed"]
    }
  ]
}'

# Pagination request: once cursor is provided, start_time / end_time are ignored
curl --location --request POST 'https://api-singapore.klingai.com/solutions' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "cursor": "882836916432285766",
  "limit": 20,
  "filters": [
    {
      "key": "status",
      "values": ["succeed"]
    }
  ]
}'`}}]}]};export{r as apiData};
