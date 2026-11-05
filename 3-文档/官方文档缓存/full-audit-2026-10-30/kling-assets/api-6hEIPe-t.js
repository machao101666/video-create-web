const e={title:{en:"Multi-Image to Image",zh:"\u591A\u56FE\u53C2\u8003\u751F\u56FE"},endpoints:[{id:"create-multi-image-to-image",method:"POST",path:"/v1/images/multi-image2image",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"Generate images based on multiple reference images (subject, scene, style).",zh:"\u57FA\u4E8E\u591A\u5F20\u53C2\u8003\u56FE\u7247\uFF08\u4E3B\u4F53\u3001\u573A\u666F\u3001\u98CE\u683C\uFF09\u751F\u6210\u56FE\u50CF\u3002"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"model_name",type:"string",required:!1,default:"kling-v2-1",description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kling-v2-1"]},{name:"prompt",type:"string",required:!1,description:{en:"Positive text prompt",zh:"\u6B63\u5411\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:"- Cannot exceed 2500 characters",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"}]},{name:"subject_image_list",type:"array",required:!0,description:{en:"Subject Reference Images",zh:"\u4E3B\u4F53\u53C2\u8003\u56FE\u7247\u5217\u8868"},notes:[{en:`- Support up to 4 images, at least 1 image, using key:value format as follows:
\`\`\`json
"subject_image_list":[
  { "subject_image":"image_url" },
  { "subject_image":"image_url" },
  { "subject_image":"image_url" },
  { "subject_image":"image_url" }
]
\`\`\``,zh:`- \u6700\u591A\u652F\u6301 4 \u5F20\u56FE\u7247\uFF0C\u6700\u5C11\u652F\u6301 1 \u5F20\u56FE\u7247\uFF0C\u7528 key:value \u627F\u8F7D\uFF0C\u5982\u4E0B\uFF1A
\`\`\`json
"subject_image_list":[
  { "subject_image":"image_url" },
  { "subject_image":"image_url" },
  { "subject_image":"image_url" },
  { "subject_image":"image_url" }
]
\`\`\``},{en:"- The API does not perform cropping, please upload images with subjects already cropped",zh:"- API \u7AEF\u65E0\u88C1\u526A\u903B\u8F91\uFF0C\u8BF7\u76F4\u63A5\u4E0A\u4F20\u5DF2\u9009\u4E3B\u4F53\u540E\u7684\u56FE\u7247"},{en:"- Supports image input as either Base64-encoded string or URL (ensure the URL is publicly accessible)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},{en:"- **Correct Base64 format:**\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- **\u6B63\u786E\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF1A**\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Incorrect Base64 format (with data: prefix):\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u9519\u8BEF\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF08\u5305\u542B data: \u524D\u7F00\uFF09\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- Image file size must not exceed 10MB. Image dimensions must be at least 300px in width and height. Aspect ratio must be between 1:2.5 and 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4"}],children:[{name:"subject_image",type:"string",required:!0,description:{en:"Subject image URL or Base64 string",zh:"\u4E3B\u4F53\u56FE\u7247 URL \u6216 Base64 \u5B57\u7B26\u4E32"}}]},{name:"scene_image",type:"string",required:!1,description:{en:"Scene Reference Image",zh:"\u573A\u666F\u53C2\u8003\u56FE"},notes:[{en:"- Supports image input as either Base64-encoded string or URL (ensure the URL is publicly accessible)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},{en:"- Correct Base64 format:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u6B63\u786E\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Incorrect Base64 format (with data: prefix):\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u9519\u8BEF\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF08\u5305\u542B data: \u524D\u7F00\uFF09\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- Image file size must not exceed 10MB. Image dimensions must be at least 300px in width and height. Aspect ratio must be between 1:2.5 and 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4"}]},{name:"style_image",type:"string",required:!1,description:{en:"Style Reference Image",zh:"\u98CE\u683C\u53C2\u8003\u56FE"},notes:[{en:"- Supports image input as either Base64-encoded string or URL (ensure the URL is publicly accessible)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},{en:"- Correct Base64 format:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u6B63\u786E\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Incorrect Base64 format (with data: prefix):\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u9519\u8BEF\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF08\u5305\u542B data: \u524D\u7F00\uFF09\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- Image file size must not exceed 10MB. Image dimensions must be at least 300px in width and height. Aspect ratio must be between 1:2.5 and 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4"}]},{name:"n",type:"int",required:!1,default:"1",description:{en:"Number of generated images",zh:"\u751F\u6210\u56FE\u7247\u6570\u91CF"},notes:[{en:"- Value range: [1, 9]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 9]"}]},{name:"aspect_ratio",type:"string",required:!1,default:"16:9",description:{en:"Aspect ratio of the generated images (width:height)",zh:"\u751F\u6210\u56FE\u7247\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09"},enum:["16:9","9:16","1:1","4:3","3:4","3:2","2:3","21:9"],notes:[{en:"```sub-text2\nThe support range for different model versions varies. For details, see [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- The specific message schema of the notification can be found in [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- User-defined task ID. It will not override the system-generated task ID, but supports querying tasks by this ID",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Please note that it must be unique for each user",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, // Error code; Specific definitions can be found in "Error Code"
  "message": "string", // Error message
  "request_id": "string", // Request ID, generated by the system, used for tracking requests and troubleshooting
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_info": { //Task creation parameters
      "external_task_id": "string" //User-defined task ID
    },
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/images/multi-image2image \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kling-v2-1",
    "prompt": "\u8EAB\u7740\u98D8\u9038\u7EA2\u8272\u8FDE\u8863\u88D9,\u5728\u8349\u539F\u4E0A\uFF0C\u5409\u535C\u529B\u98CE\u683C\u3002",
    "negative_prompt": "",
    "subject_image_list": [
      { "subject_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png" },
      { "subject_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-2.png" }
    ],
    "scene_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/background.jpeg",
    "style_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/16x9_jipuli.png",
    "n": 2,
    "aspect_ratio": "9:16"
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/images/multi-image2image \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kling-v2-1",
    "prompt": "Wearing a flowing red dress on the grassland, in Ghibli style.",
    "negative_prompt": "",
    "subject_image_list": [
      { "subject_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png" },
      { "subject_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-2.png" }
    ],
    "scene_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/background.jpeg",
    "style_image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/16x9_jipuli.png",
    "n": 2,
    "aspect_ratio": "9:16"
  }'`}}]},{id:"query-multi-image-to-image-single",method:"GET",path:"/v1/images/multi-image2image/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"The task ID for image generation. Request path parameter, directly fill the value in the request path. Query by external_task_id or task_id. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u56FE\u7247\u751F\u6210\u7684\u4EFB\u52A1ID\u3002\u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u3002\u4E0E external_task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for image generation. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:`- The external_task_id filled in when creating the task. You can choose to query by external_task_id or task_id
- When creating a task, you can choose to query by external_task_id or task_id.`,zh:`- \u521B\u5EFA\u4EFB\u52A1\u65F6\u586B\u5199\u7684 external_task_id\uFF0C\u4E0E task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00
- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027`}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
    "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
      "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
      "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
    },
    "watermark_info": { "enabled": boolean },
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "task_result": {
      "images": [
        {
          "index": 0, // \u56FE\u7247\u7F16\u53F7\uFF0C0-9
          "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982\uFF1A...\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        }
      ]
    }
  }
}`,en:`{
  "code": 0, // Error codes; specific definitions see Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_info": { //Task creation parameters
      "external_task_id": "string" //Customer-defined task ID
    },
    "task_status": "string", // Task status: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status message, failure reason when task fails
    "final_unit_deduction": "string", // Final unit deduction for the task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "watermark_info": { "enabled": boolean },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708, // Task update time, Unix timestamp, unit: ms
    "task_result": {
      "images": [
        {
          "index": 0, // Image number, 0-9
          "url": "string", // URL for generated image (Generated images/videos will be cleared after 30 days. Please save promptly.)
          "watermark_url": "string" // Watermarked image download URL, anti-hotlinking format
        }
      ]
    }
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/images/multi-image2image/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/images/multi-image2image/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-multi-image-to-image-list",method:"GET",path:"/v1/images/multi-image2image",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"- Value range: [1, 1000]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Number of items per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"- Value range: [1, 500]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
      "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
        "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
        "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
      },
      "watermark_info": {
        "enabled": boolean
      },
      "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "task_result": {
        "images": [
          {
            "index": 0, // \u56FE\u7247\u7F16\u53F7\uFF0C0-9
            "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982\uFF1A...\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
            "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          }
        ]
      }
    }
  ]
}`,en:`{
  "code": 0, // Error codes; specific definitions see Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_info": { //Task creation parameters
        "external_task_id": "string" //Customer-defined task ID
      },
      "task_status": "string", // Task status: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status message
      "final_unit_deduction": "string", // Final unit deduction for the task
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "watermark_info": { "enabled": true },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
      "updated_at": 1722769557708, // Task update time, Unix timestamp, unit: ms
      "task_result": {
        "images": [
          {
            "index": 0, // Image number, 0-9
            "url": "string", // URL for generated image (Generated images/videos will be cleared after 30 days. Please save promptly.)
            "watermark_url": "string" // Watermarked image download URL, anti-hotlinking format
          }
        ]
      }
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/images/multi-image2image?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/images/multi-image2image?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]}]};export{e as apiData};
