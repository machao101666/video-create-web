const e={title:{en:"Virtual Try-On",zh:"\u865A\u62DF\u8BD5\u7A7F"},endpoints:[{id:"create-virtual-try-on",method:"POST",path:"/v1/images/kolors-virtual-try-on",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"```highlight-block\nWhen calling the virtual try-on API, charges will be deducted from your dedicated Virtual Try-on Resource Packages or account balance. Image Resource Packages cannot be used to call virtual try-on API\n```",zh:"```highlight-block\n\u8C03\u7528\u865A\u62DF\u8BD5\u7A7F\u63A5\u53E3\u65F6\uFF0C\u5C06\u6D88\u8017\u865A\u62DF\u8BD5\u7A7F\u4E13\u5C5E\u8D44\u6E90\u5305\u6216\u8D26\u6237\u4F59\u989D\uFF0C\u901A\u7528\u56FE\u50CF\u8D44\u6E90\u5305\u4E0D\u53EF\u62B5\u6263\u865A\u62DF\u8BD5\u7A7F\u8C03\u7528\u8D39\u7528\u3002\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"model_name",type:"string",required:!1,default:"kolors-virtual-try-on-v1",description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kolors-virtual-try-on-v1","kolors-virtual-try-on-v1-5"]},{name:"human_image",type:"string",required:!0,description:{en:"Reference human Image",zh:"\u4E0A\u4F20\u7684\u4EBA\u7269\u56FE\u7247"},notes:[{en:"- Supports inputting image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u8BF7\u786E\u4FDD\u60A8\u4F20\u9012\u7684\u6240\u6709\u56FE\u50CF\u6570\u636E\u53C2\u6570\u5747\u91C7\u7528Base64\u7F16\u7801\u683C\u5F0F\u3002\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},{en:"- Correct Base64 format:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u6B63\u786E\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Incorrect Base64 format (with data: prefix):\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u9519\u8BEF\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF08\u5305\u542B data: \u524D\u7F00\uFF09\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- The image file size cannot exceed 10MB, and the width and height dimensions of the image shall not be less than 300px",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px"}]},{name:"cloth_image",type:"string",required:!0,description:{en:"Reference clothing image",zh:"\u865A\u62DF\u8BD5\u7A7F\u7684\u670D\u9970\u56FE\u7247"},notes:[{en:"- Support uploading clothing product images or clothing image with white background; Supports single clothing (upper, lower, and dress) try-on",zh:"- \u652F\u6301\u4E0A\u4F20\u670D\u9970\u5546\u54C1\u56FE\u6216\u670D\u9970\u767D\u5E95\u56FE\uFF0C\u652F\u6301\u4E0A\u88C5 upper\u3001\u4E0B\u88C5 lower\u3001\u4E0E\u8FDE\u4F53\u88C5 dress"},{en:"- Supports inputting image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"Base64 Encoding Note:\n Please note, if you use the Base64 method, make sure all image data parameters you pass are in Base64 encoding format. When using Base64, do NOT add any prefix like `data:image/png;base64,`. Only provide the Base64-encoded string.\n\nCorrect:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```\n\nIncorrect:\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"Base64 \u7F16\u7801\u8BF4\u660E\uFF1A\n\u8BF7\u6CE8\u610F\uFF0C\u82E5\u60A8\u4F7F\u7528base64\u7684\u65B9\u5F0F\uFF0C\u8BF7\u786E\u4FDD\u60A8\u4F20\u9012\u7684\u6240\u6709\u56FE\u50CF\u6570\u636E\u53C2\u6570\u5747\u91C7\u7528Base64\u7F16\u7801\u683C\u5F0F\u3002\u4F7F\u7528 Base64 \u65F6\uFF0C\u8BF7\u4E0D\u8981\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\u5982 `data:image/png;base64,`\uFF0C\u53EA\u9700\u63D0\u4F9B Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u672C\u8EAB\u3002\n\n\u6B63\u786E\u793A\u4F8B\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```\n\n\u9519\u8BEF\u793A\u4F8B\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- File size: \u226410MB, dimensions: min 300px",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px"},{en:`- The kolors-virtual-try-on-v1-5 model not only supports single clothing input, but also supports "upper + lower" combination input:
  - Input a single clothing image (upper, lower, or dress) \u2192 Generate a try-on image of the single item
  - Input a combination clothing image (merge multiple items into one image with white background):
    - "upper + lower" \u2192 Success
    - "upper + upper" \u2192 Fails
    - "lower + lower" \u2192 Fails
    - "dress + dress" \u2192 Fails
    - "upper + dress" \u2192 Fails
    - "lower + dress" \u2192 Fails

![](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-api-document/try-on.jpeg)`,zh:`- \u5176\u4E2D kolors-virtual-try-on-v1-5 \u6A21\u578B\u4E0D\u4EC5\u652F\u6301\u5355\u4E2A\u670D\u88C5\u8F93\u5165\uFF0C\u8FD8\u652F\u6301"\u4E0A\u88C5+\u4E0B\u88C5"\u5F62\u5F0F\u670D\u88C5\u7EC4\u5408\u8F93\u5165\uFF0C\u5373\uFF1A
  - \u8F93\u5165\u5355\u4E2A\u670D\u9970\u56FE\u7247\uFF08\u4E0A\u88C5 or \u4E0B\u88C5 or \u8FDE\u4F53\u88C5\uFF09\u2192 \u751F\u6210\u8BD5\u7A7F\u7684\u5355\u54C1\u56FE\u7247
  - \u8F93\u5165\u7EC4\u5408\u670D\u9970\u56FE\u7247\uFF08\u60A8\u53EF\u4EE5\u5C06\u591A\u4E2A\u5355\u54C1\u670D\u9970\u767D\u5E95\u56FE\u62FC\u63A5\u5230\u540C\u4E00\u5F20\u56FE\u7247\uFF09\uFF1A
    - "\u4E0A\u88C5+\u4E0B\u88C5" \u2192 \u6210\u529F
    - "\u4E0A\u88C5+\u4E0A\u88C5" \u2192 \u5931\u8D25
    - "\u4E0B\u88C5+\u4E0B\u88C5" \u2192 \u5931\u8D25
    - "\u8FDE\u4F53\u88C5+\u8FDE\u4F53\u88C5" \u2192 \u5931\u8D25
    - "\u4E0A\u88C5+\u8FDE\u4F53\u88C5" \u2192 \u5931\u8D25
    - "\u4E0B\u88C5+\u8FDE\u4F53\u88C5" \u2192 \u5931\u8D25

![](https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-api-document/try-on.jpeg)`}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- For the specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- Will not overwrite system-generated task ID, but supports querying task by this ID",zh:"- \u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Please note that the customized task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, // Error codes; specific definitions see Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, for tracking and troubleshooting
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status: submitted, processing, succeed, failed
    "created_at": 1722769557708, // Task creation time, Unix timestamp, ms
    "updated_at": 1722769557708 // Task update time, Unix timestamp, ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/images/kolors-virtual-try-on \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kolors-virtual-try-on-v1-5",
    "human_image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/tryon-human.webp",
    "cloth_image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/suite.webp",
    "callback_url": "",
    "external_task_id": ""
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/images/kolors-virtual-try-on \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kolors-virtual-try-on-v1-5",
    "human_image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/tryon-human.webp",
    "cloth_image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/suite.webp",
    "callback_url": "",
    "external_task_id": ""
  }'`}}]},{id:"query-virtual-try-on-single",method:"GET",path:"/v1/images/kolors-virtual-try-on/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"id",type:"string",required:!0,description:{en:"Task ID for virtual try-on. Request path parameter, directly fill the value in the request path.",zh:"\u865A\u62DF\u8BD5\u7A7F\u7684\u4EFB\u52A1ID\u3002\u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for virtual try-on",zh:"\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:`- The external_task_id filled in when creating the task. You can choose to query by external_task_id or task_id
- When creating a task, you can choose to query by external_task_id or task_id.`,zh:`- \u521B\u5EFA\u4EFB\u52A1\u65F6\u586B\u5199\u7684 external_task_id\uFF0C\u4E0E task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00
- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027`}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
    "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
      "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
      "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
    },
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_result": {
      "images": [
        {
          "index": 0, // \u56FE\u7247\u7F16\u53F7
          "url": "string" // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982\uFF1Ahttps://h1.inkwai.com/...\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        }
      ]
    }
  }
}`,en:`{
  "code": 0, // Error codes; specific definitions see Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, for tracking and troubleshooting
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (e.g. content risk control)
    "final_unit_deduction": "string", // The deduction units of task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, ms
    "updated_at": 1722769557708, // Task update time, Unix timestamp, ms
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "task_result": {
      "images": [
        {
          "index": 0, // Image Number
          "url": "string" // URL for generating images (To ensure information security, generated images/videos will be cleared after 30 days. Please save them promptly.)
        }
      ]
    }
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/images/kolors-virtual-try-on/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/images/kolors-virtual-try-on/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`}}]},{id:"query-virtual-try-on-list",method:"GET",path:"/v1/images/kolors-virtual-try-on",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 500]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
      "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
        "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
        "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
      },
      "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "task_result": {
        "images": [
          {
            "index": 0, // \u56FE\u7247\u7F16\u53F7
            "url": "string" // \u751F\u6210\u56FE\u7247\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          }
        ]
      }
    }
  ]
}`,en:`{
  "code": 0, // Error codes; specific definitions see Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, for tracking and troubleshooting
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (e.g. content risk control)
      "final_unit_deduction": "string", // The deduction units of task
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, ms
      "updated_at": 1722769557708, // Task update time, Unix timestamp, ms
      "task_info": { // Task creation parameters
        "external_task_id": "string" // Customer-defined task ID
      },
      "task_result": {
        "images": [
          {
            "index": 0, // Image Number
            "url": "string" // URL for generating images (To ensure information security, generated images/videos will be cleared after 30 days. Please save them promptly.)
          }
        ]
      }
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/images/kolors-virtual-try-on?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/images/kolors-virtual-try-on?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`}}]}]};export{e as apiData};
