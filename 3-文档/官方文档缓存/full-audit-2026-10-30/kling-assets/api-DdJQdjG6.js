const e=[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],n={title:{en:"Avatar",zh:"\u6570\u5B57\u4EBA"},endpoints:[{id:"create-avatar",method:"POST",path:"/v1/videos/avatar/image2video",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:e,requestBody:[{name:"image",type:"string",required:!0,description:{en:"Avatar Reference Image",zh:"\u6570\u5B57\u4EBA\u53C2\u8003\u56FE"},notes:[{en:"- Support inputting image Base64 encoding or image URL (ensure accessibility).",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"**Base64 Encoding Note:**\n Please note that when using the Base64 method, all image data parameters must be in Base64 format. Do not include any prefix such as `data:image/png;base64,`; only the raw Base64-encoded string should be provided.\n\n**Correct:**\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```\n\n**Incorrect:**\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"**Base64 \u7F16\u7801\u8BF4\u660E\uFF1A**\n\u8BF7\u6CE8\u610F\uFF0C\u82E5\u60A8\u4F7F\u7528base64\u7684\u65B9\u5F0F\uFF0C\u8BF7\u786E\u4FDD\u60A8\u4F20\u9012\u7684\u6240\u6709\u56FE\u50CF\u6570\u636E\u53C2\u6570\u5747\u91C7\u7528Base64\u7F16\u7801\u683C\u5F0F\u3002\u4F7F\u7528 Base64 \u65F6\uFF0C\u8BF7\u4E0D\u8981\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\u5982 `data:image/png;base64,`\uFF0C\u53EA\u9700\u63D0\u4F9B Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u672C\u8EAB\u3002\n\n**\u6B63\u786E\u793A\u4F8B\uFF1A**\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```\n\n**\u9519\u8BEF\u793A\u4F8B\uFF1A**\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- Image file size \u2264 10MB, dimensions \u2265 300px, aspect ratio between 1:2.5 ~ 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u4ECB\u4E8E 1:2.5 ~ 2.5:1 \u4E4B\u95F4"}]},{name:"audio_id",type:"string",required:!1,description:{en:"Audio ID Generated via TTS API",zh:"\u901A\u8FC7\u8BD5\u542C\u63A5\u53E3\u751F\u6210\u7684\u97F3\u9891\u7684 ID"},notes:[{en:"- Only supports audio generated within the last 30 days, duration between 2-300 seconds",zh:"- \u4EC5\u652F\u6301\u4F7F\u7528 30 \u5929\u5185\u751F\u6210\u7684\u3001\u65F6\u957F\u4E0D\u77ED\u4E8E 2 \u79D2\u4E14\u4E0D\u8D85\u8FC7 300 \u79D2\u7684\u97F3\u9891"},{en:"- Either `audio_id` or `sound_file` must be provided (mutually exclusive)",zh:"- `audio_id`\u3001`sound_file` \u53C2\u6570\u4E8C\u9009\u4E00\uFF0C\u4E0D\u80FD\u540C\u65F6\u4E3A\u7A7A\uFF0C\u4E5F\u4E0D\u80FD\u540C\u65F6\u6709\u503C"}]},{name:"sound_file",type:"string",required:!1,description:{en:"Sound File",zh:"\u97F3\u9891\u6587\u4EF6"},notes:[{en:"- Supports Base64-encoded audio or accessible audio URL",zh:"- \u652F\u6301\u4F20\u5165\u97F3\u9891 Base64 \u7F16\u7801\u6216\u97F3\u9891 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Accepted formats: .mp3/.wav/.m4a/.aac, max 5MB, format mismatch or file too large will return error codes and other information",zh:"- \u97F3\u9891\u6587\u4EF6\u652F\u6301 .mp3/.wav/.m4a/.aac\uFF0C\u6587\u4EF6\u5927\u5C0F\u4E0D\u8D85\u8FC7 5MB\uFF0C\u683C\u5F0F\u4E0D\u5339\u914D\u6216\u6587\u4EF6\u8FC7\u5927\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F"},{en:"- Duration must be between 2-300 seconds",zh:"- \u4EC5\u652F\u6301\u4F7F\u7528\u65F6\u957F\u4E0D\u77ED\u4E8E 2 \u79D2\u4E14\u4E0D\u957F\u4E8E 300 \u79D2\u7684\u97F3\u9891"},{en:"- Either `audio_id` or `sound_file` must be provided (mutually exclusive)",zh:"- `audio_id`\u3001`sound_file` \u53C2\u6570\u4E8C\u9009\u4E00\uFF0C\u4E0D\u80FD\u540C\u65F6\u4E3A\u7A7A\uFF0C\u4E5F\u4E0D\u80FD\u540C\u65F6\u6709\u503C"},{en:"- System will verify audio content and return error codes if there are problems",zh:"- \u7CFB\u7EDF\u4F1A\u6821\u9A8C\u97F3\u9891\u5185\u5BB9\uFF0C\u5982\u6709\u95EE\u9898\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F"}]},{name:"prompt",type:"string",required:!1,description:{en:"Positive text prompt",zh:"\u6B63\u5411\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:"- Can be used to define avatar actions, emotions, and camera movements",zh:"- \u53EF\u5B9A\u4E49\u6570\u5B57\u4EBA\u52A8\u4F5C\u3001\u60C5\u7EEA\u53CA\u8FD0\u955C\u7B49"},{en:"- 2500 characters maximum",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"}]},{name:"mode",type:"string",required:!1,default:"std",description:{en:"Video generation mode",zh:"\u751F\u6210\u89C6\u9891\u7684\u6A21\u5F0F"},enum:["std","pro"],notes:[{en:"- `std`: Standard Mode, cost-effective",zh:"- `std`\uFF1A\u6807\u51C6\u6A21\u5F0F\uFF0C\u57FA\u7840\u6A21\u5F0F\uFF0C\u6027\u4EF7\u6BD4\u9AD8"},{en:"- `pro`: Professional Mode, higher quality video output",zh:"- `pro`\uFF1A\u4E13\u5BB6\u6A21\u5F0F\uFF08\u9AD8\u54C1\u8D28\uFF09\uFF0C\u9AD8\u8868\u73B0\u6A21\u5F0F\uFF0C\u751F\u6210\u89C6\u9891\u8D28\u91CF\u66F4\u4F73"},{en:"```sub-text2\nDifferent model versions and video modes have different support ranges. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- For the specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- Will not overwrite system-generated task ID, but can be used for task queries",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Must be unique within a single user account",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit ms
    "updated_at": 1722769557708 // Task update time, Unix timestamp, unit ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/videos/avatar/image2video \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/pink_boy.png",
    "sound_file": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/go-to-world.mp3",
    "prompt": "\u4E00\u8FB9\u8BF4\u8BDD\uFF0C\u4E00\u8FB9\u5174\u594B\u7684\u6447\u5934\u6643\u8111\uFF0C\u6700\u540E\u4F38\u624B\u63E1\u62F3\uFF0C\u51B3\u5B9A\u51FA\u53D1\uFF0C\u8E66\u8E66\u8DF3\u8DF3\u5F88\u5F00\u5FC3",
    "mode": "std",
    "external_task_id": "",
    "callback_url": ""
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/videos/avatar/image2video \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/pink_boy.png",
    "sound_file": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/go-to-world.mp3",
    "prompt": "While talking, excitedly shaking head, finally reaching out and making a fist, deciding to set off, hopping happily",
    "mode": "std",
    "external_task_id": "",
    "callback_url": ""
  }'`}}]},{id:"query-avatar-single",method:"GET",path:"/v1/videos/avatar/image2video/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:e,pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"Task ID for avatar, fill the value directly in the request path. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u6570\u5B57\u4EBA\u7684\u4EFB\u52A1 ID\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for avatar. Fill the value directly in the request path. Choose either task_id or external_task_id for querying. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u6570\u5B57\u4EBA\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\u3002\u76F4\u63A5\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u586B\u5199\u503C\uFF0C\u4E0Etask_id\u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_result": {
      "videos": [
        {
          "id": "string", // \u751F\u6210\u7684\u89C6\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00
          "url": "string", // \u751F\u6210\u89C6\u9891\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string", // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          "duration": "string" // \u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
        }
      ]
    },
    "watermark_info": {
      "enabled": boolean
    },
    "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
    "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
      "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
      "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
    },
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "task_result": {
      "videos": [
        {
          "id": "string", // Generated video ID; globally unique
          "url": "string", // URL for generating videos (To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
          "watermark_url": "string", // Watermarked video download URL, anti-leech format
          "duration": "string" // Total video duration, unit: s (seconds)
        }
      ]
    },
    "watermark_info": {
      "enabled": boolean
    },
    "final_unit_deduction": "string", // The deduction units of task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708 // Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/videos/avatar/image2video/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/videos/avatar/image2video/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-avatar-list",method:"GET",path:"/v1/videos/avatar/image2video",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:e,queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"- Value range: [1, 1000]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Number of items per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"- Value range: [1, 500]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "task_result": {
        "videos": [
          {
            "id": "string", // \u751F\u6210\u7684\u89C6\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00
            "url": "string", // \u751F\u6210\u89C6\u9891\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
            "watermark_url": "string", // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
            "duration": "string" // \u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
          }
        ]
      },
      "watermark_info": {
        "enabled": boolean
      },
      "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
      "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
        "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
        "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
      },
      "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708 // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    }
  ]
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, to track requests and troubleshoot problems
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "task_info": { // Task creation parameters
        "external_task_id": "string" // Customer-defined task ID
      },
      "task_result": {
        "videos": [
          {
            "id": "string", // Generated video ID; globally unique
            "url": "string", // URL for generating videos (To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
            "watermark_url": "string", // Watermarked video download URL, anti-leech format
            "duration": "string" // Total video duration, unit: s (seconds)
          }
        ]
      },
      "watermark_info": {
        "enabled": boolean
      },
      "final_unit_deduction": "string", // The deduction units of task
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
      "updated_at": 1722769557708 // Task update time, Unix timestamp, unit: ms
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/videos/avatar/image2video?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/videos/avatar/image2video?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]}]};export{n as apiData};
