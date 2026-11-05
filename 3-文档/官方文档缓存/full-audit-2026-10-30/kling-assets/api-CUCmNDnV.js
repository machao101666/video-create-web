const e={title:{en:"Image Omni",zh:"\u56FE\u50CFOmni"},endpoints:[{id:"create-omni-image",method:"POST",path:"/v1/images/omni-image",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"model_name",type:"string",required:!1,default:"kling-image-o1",description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kling-image-o1","kling-v3-omni"]},{name:"prompt",type:"string",required:!0,description:{en:"Text prompt words, which can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:"- The prompt words can be templated to meet different image generation needs",zh:"- \u53EF\u5C06\u63D0\u793A\u8BCD\u6A21\u677F\u5316\u6765\u6EE1\u8DB3\u4E0D\u540C\u7684\u56FE\u50CF\u751F\u6210\u9700\u6C42"},{en:"- Must not exceed 2,500 characters",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"},{en:"- Specify an image in the format of <<<>>>, such as <<<image_1>>>",zh:"- \u901A\u8FC7 <<<>>> \u7684\u683C\u5F0F\u6765\u6307\u5B9A\u67D0\u4E2A\u56FE\u7247\uFF0C\u5982\uFF1A<<<image_1>>>"},{en:"- The scope of abilities can be found in the user manual: [KLING Omni Model User Guide](/quickstart/klingai-image-o1-user-guide)",zh:"- \u80FD\u529B\u8303\u56F4\u8BE6\u89C1\u4F7F\u7528\u624B\u518C\uFF1A[\u53EF\u7075 Omni \u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQAOaXS_vSJtC2ykMjNfYSaa?identityId=2Cn18n4EIHT)"}]},{name:"image_list",type:"array",required:!1,description:{en:"Reference Image List",zh:"\u53C2\u8003\u56FE\u5217\u8868"},notes:[{en:'- Load with key:value format as follows:\n```json\n"image_list":[\n  { "image":"image_url" }\n]\n```',zh:'- \u7528 key:value \u627F\u8F7D\uFF0C\u5982\u4E0B\uFF1A\n```json\n"image_list":[\n  { "image":"image_url" }\n]\n```'},{en:"- Supports inputting image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- Image file size must not exceed 10MB. Image dimensions must be at least 300px. Aspect ratio must be between 1:2.5 and 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4"},{en:"- The sum of reference elements and reference images must not exceed 10",zh:"- \u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u4E0E\u53C2\u8003\u56FE\u7247\u6570\u91CF\u6709\u5173\uFF0C\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u548C\u53C2\u8003\u56FE\u7247\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC7 10"},{en:"- The value of image_url parameter must not be empty",zh:"- image_url \u53C2\u6570\u503C\u4E0D\u5F97\u4E3A\u7A7A"}],children:[{name:"image",type:"string",required:!0,description:{en:"Image URL or Base64 string",zh:"\u56FE\u7247 URL \u6216 Base64 \u5B57\u7B26\u4E32"}}]},{name:"element_list",type:"array",required:!1,description:{en:"Reference Element List based on element ID configuration",zh:"\u4E3B\u4F53\u53C2\u8003\u5217\u8868\uFF0C\u57FA\u4E8E\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684 ID \u914D\u7F6E"},notes:[{en:'- Load with key:value format as follows:\n```json\n"element_list":[\n  { "element_id": 829836802793406551 }\n]\n```',zh:'- \u7528 key:value \u627F\u8F7D\uFF0C\u5982\u4E0B\uFF1A\n```json\n"element_list":[\n  { "element_id": 829836802793406551 }\n]\n```'},{en:"- The sum of reference elements and reference images must not exceed 10",zh:"- \u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u4E0E\u53C2\u8003\u56FE\u7247\u6570\u91CF\u6709\u5173\uFF0C\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u548C\u53C2\u8003\u56FE\u7247\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC7 10"},{en:"```sub-text2\nThe support range for different model versionsvaries. For details, see [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}],children:[{name:"element_id",type:"long",required:!0,description:{en:"Element ID from element library",zh:"\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684 ID"}}]},{name:"resolution",type:"string",required:!1,default:"1k",description:{en:"Image generation resolution",zh:"\u751F\u6210\u56FE\u7247\u7684\u6E05\u6670\u5EA6"},enum:["1k","2k","4k"],notes:[{en:"- 1k: 1K standard definition",zh:"- 1k\uFF1A1K \u6807\u6E05"},{en:"- 2k: 2K high-res",zh:"- 2k\uFF1A2K \u9AD8\u6E05"},{en:"- 4k: 4K high-res",zh:"- 4k\uFF1A4K \u9AD8\u6E05"},{en:"```sub-text2\nThe support range for different model versionsvaries. For details, see [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"result_type",type:"string",required:!1,default:"single",description:{en:"Control whether to generate a single image or a series of images",zh:"\u751F\u6210\u7ED3\u679C\u5355\u56FE/\u7EC4\u56FE\u5207\u6362\u5F00\u5173"},enum:["single","series"],notes:[{en:"```sub-text2\nThe support range for different model versionsvaries. For details, see [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"n",type:"int",required:!1,default:"1",description:{en:"Number of generated images",zh:"\u751F\u6210\u56FE\u7247\u6570\u91CF"},notes:[{en:"- Value range: [1, 9]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 9]"},{en:"- When result_type is series, this parameter is invalid",zh:"- \u5F53 result_type \u503C\u4E3A series \u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u65E0\u6548"}]},{name:"series_amount",type:"int",required:!1,default:"4",description:{en:"Number of images in a generated image series",zh:"\u751F\u6210\u7EC4\u56FE\u7684\u56FE\u7247\u6570\u91CF"},enum:["2","3","4","5","6","7","8","9","auto"],notes:[{en:"- `auto` intelligently selects the number of images generated based on the input content",zh:"- \u5176\u4E2D\uFF1A`auto` \u4E3A\u6839\u636E\u4F20\u5165\u5185\u5BB9\u667A\u80FD\u9009\u62E9\u751F\u6210\u56FE\u7247\u7684\u6570\u91CF"},{en:"- When using `auto`, it will consume concurrency corresponding to the actual generated quantity",zh:"- \u4F7F\u7528 `auto` \u65F6\uFF0C\u4F1A\u5360\u7528\u4E0E\u5B9E\u9645\u751F\u6210\u6570\u91CF\u5BF9\u5E94\u7684\u5E76\u53D1\u91CF"},{en:"- When result_type is `single`, this parameter is invalid",zh:"- \u5F53 result_type \u503C\u4E3A `single` \u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u65E0\u6548"},{en:"```sub-text2\nThe support range varies for different model versions. For more details, please refer to the current document's [2-0 Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1\u5F53\u524D\u6587\u6863 [2-0 \u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"aspect_ratio",type:"string",required:!1,default:"auto",description:{en:"Aspect ratio of the generated images (width:height)",zh:"\u751F\u6210\u56FE\u7247\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09"},enum:["16:9","9:16","1:1","4:3","3:4","3:2","2:3","21:9","auto"],notes:[{en:"- `auto` is to intelligently aspect ratio of the generated image based on incoming content.",zh:"- \u5176\u4E2D\uFF1A`auto`\u4E3A\u6839\u636E\u4F20\u5165\u5185\u5BB9\u667A\u80FD\u751F\u6210\u56FE\u7247\u5BBD\u9AD8\u6BD4"},{en:"```sub-text2\nThe support range for different model versionsvaries. For details, see [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- For the specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- User-defined task ID. It will not override the system-generated task ID, but supports querying tasks by this ID",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Please note that it must be unique for each user",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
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
  "code": 0, // Error code; Specific definitions can be found in Error codes
  "message": "string", // Error message
  "request_id": "string", // Request ID, system-generated, used for tracking requests and troubleshooting
  "data": {
    "task_id": "string", // Task ID, system-generated
    "task_info": { //Task creation parameters
      "external_task_id": "string" //User-defined task ID
    },
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/images/omni-image \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kling-image-o1",
    "prompt": "\u5C06\u6240\u6709\u56FE\u7247\u4E2D\u7684\u4EBA\u7269\u878D\u5408\u5230<<<object_1>>>\u56FE\u4E2D",
    "element_list": [
        {
            "element_id": 829836802793406551
        }
    ],
    "image_list": [
        {
            "image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-4.png"
        },
        {
            "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/video_effects/1.png"
        },
        {
            "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/video_effects/4.png"
        }
    ],
    "resolution": "2k",
    "n": 1,
    "aspect_ratio": "3:2"
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/images/omni-image \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kling-image-o1",
    "prompt": "Merge all the people in the images into the <<<object_1>>> image",
    "element_list": [
        {
            "element_id": 829836802793406551
        }
    ],
    "image_list": [
        {
            "image": "https://v1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-4.png"
        },
        {
            "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/video_effects/1.png"
        },
        {
            "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/video_effects/4.png"
        }
    ],
    "resolution": "2k",
    "n": 1,
    "aspect_ratio": "3:2"
  }'`}}]},{id:"query-omni-image-single",method:"GET",path:"/v1/images/omni-image/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"The task ID for image generation. Request path parameter, directly fill the value in the request path. Query by external_task_id or task_id. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u56FE\u7247\u751F\u6210\u7684\u4EFB\u52A1ID\u3002\u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u3002\u4E0E external_task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for image generation. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:`- The external_task_id filled in when creating the task. You can choose to query by external_task_id or task_id
- When creating a task, you can choose to query by external_task_id or task_id.`,zh:`- \u521B\u5EFA\u4EFB\u52A1\u65F6\u586B\u5199\u7684 external_task_id\uFF0C\u4E0E task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00
- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027`}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_result": {
      "result_type": "single",
      "images": [
        {
          "index": 0, // \u56FE\u7247\u7F16\u53F7
          "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        }
      ],
      "series_images": [
        {
          "index": 0, // \u7EC4\u56FE\u5E8F\u53F7
          "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        }
      ]
    },
    "watermark_info": { "enabled": boolean }, // \u662F\u5426\u542B\u6C34\u5370
    "final_unit_deduction": "string", // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
    "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
      "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
      "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
    },
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, // Error codes; specific definitions see Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, for tracking and troubleshooting
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status message, failure reason when task fails
    "task_info": { //Task creation parameters
      "external_task_id": "string" //Customer-defined task ID
    },
    "task_result": {
      "result_type": "single",
      "images": [
        {
          "index": 0, // Image number
          "url": "string", // URL for generated image, anti-hotlinking format (Generated images/videos will be cleared after 30 days. Please save promptly.)
          "watermark_url": "string" // Watermarked image download URL, anti-hotlinking format
        }
      ],
      "series_images": [
        {
          "index": 0, // Series-image sequence number
          "url": "string", // URL for generated image, anti-hotlinking format
          "watermark_url": "string" // Watermarked image download URL
        }
      ]
    },
    "watermark_info": { "enabled": boolean },
    "final_unit_deduction": "string", // Final unit deduction for the task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/images/omni-image/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/images/omni-image/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`}}]},{id:"query-omni-image-list",method:"GET",path:"/v1/images/omni-image",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"- Value range: [1, 1000]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Number of items per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"- Value range: [1, 500]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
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
      "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "watermark_info": { "enabled": boolean },
      "task_result": {
        "result_type": "single",
        "images": [
          {
            "index": 0, // \u56FE\u7247\u7F16\u53F7
            "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
            "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          }
        ],
        "series_images": [
          {
            "index": 0, // \u7EC4\u56FE\u5E8F\u53F7
            "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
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
      "task_status": "string", // Task status: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status message
      "task_info": { //Task creation parameters
        "external_task_id": "string" //Customer-defined task ID
      },
      "final_unit_deduction": "string", // Final unit deduction for the task
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
      "updated_at": 1722769557708, // Task update time, Unix timestamp, unit: ms
      "watermark_info": { "enabled": boolean },
      "task_result": {
        "result_type": "single",
        "images": [
          {
            "index": 0, // Image number
            "url": "string", // URL for generated image, anti-hotlinking format (Generated images/videos will be cleared after 30 days. Please save promptly.)
            "watermark_url": "string" // Watermarked image download URL
          }
        ],
        "series_images": [
          {
            "index": 0, // Series-image sequence number
            "url": "string", // URL for generated image, anti-hotlinking format
            "watermark_url": "string" // Watermarked image download URL
          }
        ]
      }
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/images/omni-image?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/images/omni-image?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json'`}}]}]};export{e as apiData};
