const e={title:{en:"Image Generation",zh:"\u56FE\u50CF\u751F\u6210"},endpoints:[{id:"create-image-generation",method:"POST",path:"/v1/images/generations",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"```highlight-block\nPlease note that in order to maintain naming consistency, the original model field has been changed to model_name, so in the future, please use this field to specify the version of the model that needs to be called. \nAt the same time, we keep the behavior forward-compatible. If you continue to use the original model field, it will not have any impact on the interface call, there will not be any exception, which is equivalent to the default behavior when model_name is empty (i.e., call the V1 model).\n```",zh:"```highlight-block\n\u8BF7\u60A8\u6CE8\u610F\uFF0C\u4E3A\u4E86\u4FDD\u6301\u547D\u540D\u7EDF\u4E00\uFF0C\u539F model \u5B57\u6BB5\u53D8\u66F4\u4E3A model_name\u5B57\u6BB5\uFF0C\u672A\u6765\u8BF7\u60A8\u4F7F\u7528\u8BE5\u5B57\u6BB5\u6765\u6307\u5B9A\u9700\u8981\u8C03\u7528\u7684\u6A21\u578B\u7248\u672C\u3002\n\u540C\u65F6\uFF0C\u6211\u4EEC\u4FDD\u6301\u4E86\u884C\u4E3A\u4E0A\u7684\u5411\u524D\u517C\u5BB9\uFF0C\u5982\u60A8\u7EE7\u7EED\u4F7F\u7528\u539F model\u5B57\u6BB5\uFF0C\u4E0D\u4F1A\u5BF9\u63A5\u53E3\u8C03\u7528\u6709\u4EFB\u4F55\u5F71\u54CD\u3001\u4E0D\u4F1A\u6709\u4EFB\u4F55\u5F02\u5E38\uFF0C\u7B49\u4EF7\u4E8E model_name\u4E3A\u7A7A\u65F6\u7684\u9ED8\u8BA4\u884C\u4E3A\uFF08\u5373\u8C03\u7528V1\u6A21\u578B\uFF09\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"model_name",type:"string",required:!1,default:"kling-v3",description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kling-v2-1","kling-v3"]},{name:"prompt",type:"string",required:!0,description:{en:"Positive text prompt",zh:"\u6B63\u5411\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:"Cannot exceed 2500 characters",zh:"\u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"}]},{name:"negative_prompt",type:"string",required:!1,description:{en:"Negative text prompt",zh:"\u8D1F\u5411\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:"Cannot exceed 2500 characters",zh:"\u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"},{en:'Note: In the Image-to-Image scenario (when the "image" field is not empty), negative prompts are not supported.',zh:"\u6CE8\uFF1A\u56FE\u751F\u56FE\uFF08\u5373 image \u5B57\u6BB5\u4E0D\u4E3A\u7A7A\u65F6\uFF09\u573A\u666F\u4E0B\uFF0C\u4E0D\u652F\u6301\u8D1F\u5411\u63D0\u793A\u8BCD"}]},{name:"image",type:"string",required:!1,description:{en:"Reference Image",zh:"\u53C2\u8003\u56FE\u50CF"},notes:[{en:"- Support inputting image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"Base64 Encoding Note:\n Please note, if you use the Base64 method, make sure all image data parameters you pass are in Base64 encoding format. When using Base64, do NOT add any prefix like `data:image/png;base64,`. Only provide the Base64-encoded string.\n\nCorrect:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```\n\nIncorrect:\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"Base64 \u7F16\u7801\u8BF4\u660E\uFF1A\n\u8BF7\u6CE8\u610F\uFF0C\u82E5\u60A8\u4F7F\u7528base64\u7684\u65B9\u5F0F\uFF0C\u8BF7\u786E\u4FDD\u60A8\u4F20\u9012\u7684\u6240\u6709\u56FE\u50CF\u6570\u636E\u53C2\u6570\u5747\u91C7\u7528Base64\u7F16\u7801\u683C\u5F0F\u3002\u4F7F\u7528 Base64 \u65F6\uFF0C\u8BF7\u4E0D\u8981\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\u5982 `data:image/png;base64,`\uFF0C\u53EA\u9700\u63D0\u4F9B Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u672C\u8EAB\u3002\n\n\u6B63\u786E\u793A\u4F8B\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```\n\n\u9519\u8BEF\u793A\u4F8B\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- File size: \u226410MB, dimensions: min 300px, aspect ratio: 1:2.5 ~ 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u4ECB\u4E8E 1:2.5 ~ 2.5:1 \u4E4B\u95F4"},{en:"- Required when image_reference parameter is not empty",zh:"- image_reference \u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B"}]},{name:"image_reference",type:"string",required:!1,description:{en:"Image reference type",zh:"\u56FE\u7247\u53C2\u8003\u7C7B\u578B"},enum:["subject","face"],notes:[{en:"- `subject`: character feature reference, `face`: character appearance reference",zh:"- `subject`\uFF08\u89D2\u8272\u7279\u5F81\u53C2\u8003\uFF09, `face`\uFF08\u4EBA\u7269\u957F\u76F8\u53C2\u8003\uFF09"},{en:"- When using `face`, the uploaded image must contain only one face",zh:"- \u4F7F\u7528 `face`\uFF08\u4EBA\u7269\u957F\u76F8\u53C2\u8003\uFF09\u65F6\uFF0C\u4E0A\u4F20\u56FE\u7247\u9700\u4EC5\u542B 1 \u5F20\u4EBA\u8138"},{en:"```sub-text2\nRequired when using kling-v1-5 and image parameter is not empty\n```",zh:"```sub-text2\n\u4F7F\u7528 kling-v1-5 \u4E14 image \u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B\n```"}]},{name:"image_fidelity",type:"float",required:!1,default:"0.5",description:{en:"Reference intensity for user uploaded images during the generation process",zh:"\u751F\u6210\u8FC7\u7A0B\u4E2D\u5BF9\u7528\u6237\u4E0A\u4F20\u56FE\u7247\u7684\u53C2\u8003\u5F3A\u5EA6"},notes:[{en:"Value range: [0, 1], The larger the value, the stronger the reference intensity",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[0, 1]\uFF0C\u6570\u503C\u8D8A\u5927\u53C2\u8003\u5F3A\u5EA6\u8D8A\u5927"},{en:"```sub-text2\nOnly kling-v1, kling-v1-5 support this parameter\n```",zh:"```sub-text2\n\u4EC5 kling-v1, kling-v1-5 \u652F\u6301\u5F53\u524D\u53C2\u6570\n```"}]},{name:"human_fidelity",type:"float",required:!1,default:"0.45",description:{en:"Facial reference intensity, refers to the similarity of the facial features of the person in the reference image",zh:"\u9762\u90E8\u53C2\u8003\u5F3A\u5EA6\uFF0C\u5373\u53C2\u8003\u56FE\u4E2D\u4EBA\u7269\u4E94\u5B98\u76F8\u4F3C\u5EA6"},notes:[{en:"Only takes effect when the image_reference parameter is subject",zh:"\u4EC5 image_reference \u53C2\u6570\u4E3A subject \u65F6\u751F\u6548"},{en:"Value range: [0, 1], The larger the value, the stronger the reference intensity",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[0, 1]\uFF0C\u6570\u503C\u8D8A\u5927\u53C2\u8003\u5F3A\u5EA6\u8D8A\u5927"},{en:"Only kling-v1-5 supports this parameter",zh:"\u4EC5 kling-v1-5 \u652F\u6301\u5F53\u524D\u53C2\u6570"}]},{name:"element_list",type:"array",required:!1,description:{en:"Reference element list based on element library ID",zh:"\u4E3B\u4F53\u53C2\u8003\u5217\u8868\uFF0C\u57FA\u4E8E\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684ID\u914D\u7F6E"},notes:[{en:'- Load with key:value format as follows:\n```json\n"element_list":[\n  { "element_id": long },\n  { "element_id": long }\n]\n```',zh:'- \u7528 key:value \u627F\u8F7D\uFF0C\u683C\u5F0F\u5982\u4E0A\uFF1A\n```json\n"element_list":[\n  { "element_id": long },\n  { "element_id": long }\n]\n```'},{en:"The amount of reference element is related to the amount of reference image, the sum of the amount of reference element and the amount of reference image shall not exceed 10.",zh:"\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u4E0E\u53C2\u8003\u56FE\u7247\u6570\u91CF\u6709\u5173\uFF0C\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u548C\u53C2\u8003\u56FE\u7247\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC7 10"}],children:[{name:"element_id",type:"long",required:!0,description:{en:"Element ID",zh:"\u4E3B\u4F53ID"}}]},{name:"resolution",type:"string",required:!1,default:"1k",description:{en:"Image generation resolution",zh:"\u751F\u6210\u56FE\u7247\u7684\u6E05\u6670\u5EA6"},enum:["1k","2k"],notes:[{en:"- `1k`: 1K standard, `2k`: 2K high-res",zh:"- `1k`\uFF1A1K \u6807\u6E05, `2k`\uFF1A2K \u9AD8\u6E05"},{en:"```sub-text2\nDifferent model versions support varying ranges. For details, refer to the [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"n",type:"int",required:!1,default:"1",description:{en:"Number of generated images",zh:"\u751F\u6210\u56FE\u7247\u6570\u91CF"},notes:[{en:"Value range: [1, 9]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 9]"}]},{name:"aspect_ratio",type:"string",required:!1,default:"16:9",description:{en:"Aspect ratio of the generated images (width:height)",zh:"\u751F\u6210\u56FE\u7247\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09"},enum:["16:9","9:16","1:1","4:3","3:4","3:2","2:3","21:9"],notes:[{en:"```sub-text2\nDifferent model versions support varying ranges. For details, refer to the [Capability Map](/document-api/guides/capability-map/image)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u652F\u6301\u7684\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/image)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- For specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- Will not overwrite system-generated task ID, but supports querying task by this ID",zh:"- \u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Please note that the customized task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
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
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, ms
    "updated_at": 1722769557708 // Task update time, Unix timestamp, ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/images/generations \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kling-v2-1",
    "prompt": "\u751F\u6210\u76AE\u514B\u65AF\u98CE\u683C\u7684\u5C0F\u72D7",
    "negative_prompt": "",
    "image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/dog.png",
    "n": 2,
    "external_task_id": "",
    "callback_url": ""
}'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/images/generations \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model_name": "kling-v2-1",
    "prompt": "Generate a Pixar-style puppy",
    "negative_prompt": "",
    "image": "https://p1-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/dog.png",
    "n": 2,
    "external_task_id": "",
    "callback_url": ""
}'`}}]},{id:"query-image-generation-single",method:"GET",path:"/v1/images/generations/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"The task ID for image generation. Request path parameter, directly fill the value in the request path. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u56FE\u7247\u751F\u6210\u7684\u4EFB\u52A1ID\u3002\u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for image generation. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:`- The external_task_id filled in when creating the task. You can choose to query by external_task_id or task_id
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
    "watermark_info": {
      "enabled": boolean
    },
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "task_result": {
      "images": [
        {
          "index": 0, // \u56FE\u7247\u7F16\u53F7\uFF0C0-9
          "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        }
      ]
    }
  }
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
    "final_unit_deduction": "string", // The deduction units of task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "watermark_info": {
      "enabled": boolean
    },
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit ms
    "updated_at": 1722769557708, // Task update time, Unix timestamp, unit ms
    "task_result": {
      "images": [
        {
          "index": 0, // Image Number, 0-9
          "url": "string", // URL for generating images, such as: https://h1.inkwai.com/bs2/upload-ylab-stunt/1fa0ac67d8ce6cd55b50d68b967b3a59.png(To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
          "watermark_url": "string" // Watermarked image download URL, anti-leech format
        }
      ]
    }
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/images/generations/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/images/generations/{id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-image-generation-list",method:"GET",path:"/v1/images/generations",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Number of items per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 500]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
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
      "watermark_info": {
        "enabled": boolean
      },
      "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "task_result": {
        "images": [
          {
            "index": 0, // \u56FE\u7247\u7F16\u53F7\uFF0C0-9
            "url": "string", // \u751F\u6210\u56FE\u7247\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
            "watermark_url": "string" // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          }
        ]
      }
    }
  ]
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "final_unit_deduction": "string", // The deduction units of task
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "watermark_info": {
        "enabled": boolean
      },
      "task_info": { // Task creation parameters
        "external_task_id": "string" // Customer-defined task ID
      },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit ms
      "updated_at": 1722769557708, // Task update time, Unix timestamp, unit ms
      "task_result": {
        "images": [
          {
            "index": 0, // Image Number, 0-9
            "url": "string", // URL for generating images, such as: https://h1.inkwai.com/bs2/upload-ylab-stunt/1fa0ac67d8ce6cd55b50d68b967b3a59.png(To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
            "watermark_url": "string" // Watermarked image download URL, anti-leech format
          }
        ]
      }
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/images/generations?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/images/generations?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]}]};export{e as apiData};
