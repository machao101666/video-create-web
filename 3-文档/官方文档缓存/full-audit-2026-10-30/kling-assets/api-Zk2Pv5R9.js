const e={title:{en:"Motion Control",zh:"\u52A8\u4F5C\u63A7\u5236"},endpoints:[{id:"create-motion-control",method:"POST",path:"/v1/videos/motion-control",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"model_name",type:"string",required:!1,default:"kling-v2-6",description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kling-v2-6","kling-v3"]},{name:"prompt",type:"string",required:!1,description:{en:"Text prompt, can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:'- Can add elements to the scene, achieve camera movement effects, etc. See [Kling "Motion Control" User Guide](/quickstart/motion-control-user-guide)',zh:"- \u53EF\u901A\u8FC7\u63D0\u793A\u8BCD\u4E3A\u753B\u9762\u589E\u52A0\u5143\u7D20\u3001\u5B9E\u73B0\u8FD0\u955C\u6548\u679C\u7B49\uFF0C\u8BE6\u89C1[\u53EF\u7075\u300C\u52A8\u4F5C\u63A7\u5236\u300D\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQAl5y8xNSkr0iYUS8-bpGvP?identityId=2Cn18n4EIHT#section=h.xtmfpd68o18)"},{en:"- 2500 characters maximum",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"}]},{name:"image_url",type:"string",required:!0,description:{en:"Reference image. Characters, background and other elements in generated video will follow this reference.",zh:"\u53C2\u8003\u56FE\u50CF\uFF0C\u751F\u6210\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u3001\u80CC\u666F\u7B49\u5143\u7D20\u5747\u4EE5\u53C2\u8003\u56FE\u4E3A\u51C6"},notes:[{en:`- Video content requirements:
  - Character proportions should closely match the reference motion as much as possible.
  - Avoid using full-body motion to drive half-body characters.
  - Character should show clear upper body or full body including limbs and head, avoid occlusion
  - Avoid extreme orientations (upside down, lying flat, etc.). Character should occupy sufficient screen area
  - Supports realistic/stylized characters (including humans/humanoid animals/some pure animals/some humanoid body proportion characters)`,zh:`- \u89C6\u9891\u5185\u5BB9\u9700\u6EE1\u8DB3\u4EE5\u4E0B\u8981\u6C42\uFF1A
  - \u4EBA\u7269\u6BD4\u4F8B\u5C3D\u91CF\u4E0E\u53C2\u8003\u52A8\u4F5C\u6BD4\u4F8B\u4E00\u81F4\uFF0C\u5C3D\u91CF\u907F\u514D\u5168\u8EAB\u52A8\u4F5C\u9A71\u52A8\u534A\u8EAB\u4EBA\u7269\u8FDB\u884C\u751F\u6210
  - \u4EBA\u7269\u9700\u8981\u9732\u51FA\u6E05\u6670\u7684\u4E0A\u534A\u8EAB\u6216\u5168\u8EAB\u7684\u80A2\u4F53\u53CA\u5934\u90E8\uFF0C\u907F\u514D\u906E\u6321
  - \u753B\u9762\u4E2D\u4EBA\u7269\u907F\u514D\u5B58\u5728\u6781\u7AEF\u671D\u5411\uFF0C\u6BD4\u5982\u5012\u7ACB\u3001\u5E73\u5367\u7B49\u3002\u4EBA\u7269\u5360\u753B\u9762\u6BD4\u4F8B\u4E0D\u5F97\u592A\u4F4E
  - \u652F\u6301\u771F\u5B9E/\u98CE\u683C\u5316\u7684\u89D2\u8272\uFF08\u5305\u62EC\u4EBA\u7269/\u7C7B\u4EBA\u52A8\u7269/\u90E8\u5206\u7EAF\u52A8\u7269/\u90E8\u5206\u7C7B\u4EBA\u80A2\u4F53\u6BD4\u4F8B\u7684\u89D2\u8272\uFF09\u901A\u8FC7`},{en:"- Supports image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},{en:"- Correct Base64 format:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u6B63\u786E\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Incorrect Base64 format (with data: prefix):\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u9519\u8BEF\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF08\u5305\u542B data: \u524D\u7F00\uFF09\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Supported image formats: .jpg / .jpeg / .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- File size: \u226410MB, dimensions: 300px ~ 65536px, aspect ratio: 1:2.5 ~ 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4ECB\u4E8E 300px\uFF5E65536px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u4ECB\u4E8E 1:2.5 ~ 2.5:1 \u4E4B\u95F4"}]},{name:"video_url",type:"string",required:!0,description:{en:"URL of reference video. Character actions in generated video will follow this reference.",zh:"\u53C2\u8003\u89C6\u9891\u7684\u83B7\u53D6\u94FE\u63A5\u3002\u751F\u6210\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u52A8\u4F5C\u4E0E\u53C2\u8003\u89C6\u9891\u4E00\u81F4\u3002"},notes:[{en:`- Video content requirements:
  - Character should show clear upper body or full body including all limbs and head, avoid occlusion
  - It is recommended to upload single-person action videos. For multi-person videos, the action will be driven by the character occupying the largest screen proportion.
  - Real-person actions are recommended. Stylized characters or non-standard humanoid proportions may produce suboptimal results.
  - Video should be single continuous shot with character always visible, avoid cuts or camera movements (will be truncated otherwise)
  - Avoid overly fast actions; relatively stable actions produce better results`,zh:`- \u89C6\u9891\u5185\u5BB9\u9700\u6EE1\u8DB3\u4EE5\u4E0B\u8981\u6C42\uFF1A
  - \u4EBA\u7269\u9700\u8981\u9732\u51FA\u6E05\u6670\u7684\u4E0A\u534A\u8EAB\u6216\u5168\u8EAB\u7684\u5168\u90E8\u80A2\u4F53\u53CA\u5934\u90E8\uFF0C\u907F\u514D\u906E\u6321
  - \u5EFA\u8BAE\u4E0A\u4F20 1 \u4EBA\u52A8\u4F5C\u89C6\u9891\uFF0C2 \u4EBA\u53CA\u4EE5\u4E0A\u4F1A\u53D6\u753B\u9762\u5360\u6BD4\u6700\u5927\u7684\u4EBA\u7269\u52A8\u4F5C\u8FDB\u884C\u751F\u6210
  - \u63A8\u8350\u4F7F\u7528\u771F\u4EBA\u52A8\u4F5C\uFF0C\u90E8\u5206\u98CE\u683C\u5316\u7684\u4EBA\u7269/\u7C7B\u4EBA\u80A2\u4F53\u6BD4\u4F8B\u53EF\u4EE5\u901A\u8FC7
  - \u52A8\u4F5C\u89C6\u9891\u4E00\u955C\u5230\u5E95\uFF0C\u89D2\u8272\u59CB\u7EC8\u51FA\u73B0\u5728\u753B\u9762\u4E2D\uFF0C\u907F\u514D\u5207\u955C\u3001\u8FD0\u955C\u7B49\u3002\u5426\u5219\u4F1A\u88AB\u622A\u53D6
  - \u52A8\u4F5C\u907F\u514D\u8FC7\u5FEB\uFF0C\u76F8\u5BF9\u5E73\u7A33\u7684\u52A8\u4F5C\u751F\u6210\u6548\u679C\u66F4\u4F73`},{en:"- Supported formats: .mp4 / .mov, file size: \u2264100MB, dimensions: 340px ~ 3850px. Validation failures will return error codes.",zh:"- \u89C6\u9891\u6587\u4EF6\u652F\u6301 .mp4/.mov\uFF0C\u6587\u4EF6\u5927\u5C0F\u4E0D\u8D85\u8FC7 100MB\uFF0C\u4EC5\u652F\u6301\u957F\u5BBD\u7684\u8FB9\u957F\u5747\u4F4D\u4E8E 340px~3850px \u4E4B\u95F4\uFF0C\u4E0A\u8FF0\u6821\u9A8C\u4E0D\u901A\u8FC7\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F"},{en:`- Duration limits: minimum 3 seconds, maximum depends on character_orientation:
  - When character_orientation is "video": maximum 30 seconds
  - When character_orientation is "image": maximum 10 seconds`,zh:`- \u89C6\u9891\u65F6\u957F\u4E0B\u9650\u4E0D\u77ED\u4E8E 3 \u79D2\uFF0C\u65F6\u957F\u4E0A\u9650\u4E0E\u4EBA\u7269\u671D\u5411\u53C2\u8003\uFF08character_orientation\uFF09\u6709\u5173\uFF1A
  - \u5F53\u4EBA\u7269\u671D\u5411\u4E0E\u89C6\u9891\u4E2D\u4EBA\u7269\u4E00\u81F4\u65F6\uFF0C\u89C6\u9891\u65F6\u957F\u6700\u957F\u53EF\u8FBE 30 \u79D2
  - \u5F53\u4EBA\u7269\u671D\u5411\u4E0E\u56FE\u7247\u4E2D\u4EBA\u7269\u4E00\u81F4\u65F6\uFF0C\u89C6\u9891\u65F6\u957F\u6700\u957F\u53EF\u8FBE 10 \u79D2`},{en:"- The duration of the uploaded motion reference must be between 3 and 30 seconds. The generated video length will generally match the duration of the input video. However, if the motion is complex or fast-paced, the output may be shorter than the original video, as the model can only extract valid continuous actions for generation. The minimum extractable continuous action duration is 3 seconds. Please note that in such cases, consumed credits are non-refundable. It is recommended to adjust the complexity and speed of the input motion accordingly.",zh:"- \u5982\u679C\u60A8\u7684\u52A8\u4F5C\u96BE\u5EA6\u6BD4\u8F83\u9AD8\u3001\u901F\u5EA6\u6BD4\u8F83\u5FEB\uFF0C\u6709\u4E00\u5B9A\u6982\u7387\u751F\u6210\u4E0D\u8DB3\u4E0A\u4F20\u89C6\u9891\u65F6\u957F\u7684\u7ED3\u679C\uFF0C\u56E0\u4E3A\u6A21\u578B\u53EA\u80FD\u63D0\u53D6\u6709\u6548\u52A8\u4F5C\u65F6\u957F\u8FDB\u884C\u751F\u6210\uFF0C\u6700\u77ED\u63D0\u53D6\u51FA 3s \u53EF\u7528\u8FDE\u7EED\u52A8\u4F5C\u5373\u53EF\u751F\u6210\u3002\u8BF7\u6CE8\u610F\uFF0C\u56E0\u6B64\u6D88\u8017\u7684\u79EF\u5206\u5C06\u65E0\u6CD5\u9000\u8FD8\uFF0C\u5EFA\u8BAE\u9002\u5F53\u8C03\u6574\u52A8\u4F5C\u96BE\u5EA6\u4E0E\u901F\u5EA6"},{en:"- System will validate video content and return error codes if issues are found",zh:"- \u7CFB\u7EDF\u4F1A\u6821\u9A8C\u89C6\u9891\u5185\u5BB9\uFF0C\u5982\u6709\u95EE\u9898\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F"}]},{name:"element_list",type:"array",required:!1,description:{en:"Reference Element List based on element ID configuration",zh:"\u4E3B\u4F53\u53C2\u8003\u5217\u8868\uFF0C\u57FA\u4E8E\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684 ID \u914D\u7F6E"},notes:[{en:'- Load with key:value format as follows:\n```json\n"element_list":[\n  { "element_id": 829836802793406551 }\n]\n```',zh:'- \u7528 key:value \u627F\u8F7D\uFF0C\u5982\u4E0B\uFF1A\n```json\n"element_list":[\n  { "element_id": 829836802793406551 }\n]\n```'},{en:"- When referencing the element, the generated video can only temporarily refer to the orientation of the person in the video.",zh:"- \u5F15\u7528\u4E3B\u4F53\u65F6\uFF0C\u751F\u6210\u7684\u89C6\u9891\u6682\u65F6\u53EA\u80FD\u53C2\u8003\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u671D\u5411"},{en:"- Currently, only one element can be introduced.",zh:"- \u6682\u65F6\u4EC5\u652F\u6301\u5F15\u51651\u4E2A\u4E3B\u4F53"}],children:[{name:"element_id",type:"long",required:!0,description:{en:"Element ID from element library",zh:"\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684 ID"}}]},{name:"keep_original_sound",type:"string",required:!1,default:"yes",description:{en:"Whether to keep the original sound of the video",zh:"\u53EF\u9009\u62E9\u662F\u5426\u4FDD\u7559\u89C6\u9891\u539F\u58F0"},enum:["yes","no"]},{name:"character_orientation",type:"string",required:!0,description:{en:"Character orientation in generated video, can match image or video",zh:"\u751F\u6210\u89C6\u9891\u4E2D\u4EBA\u7269\u7684\u671D\u5411\uFF0C\u53EF\u9009\u62E9\u4E0E\u56FE\u7247\u4E00\u81F4\u6216\u4E0E\u89C6\u9891\u4E00\u81F4"},enum:["image","video"],notes:[{en:"- image: Match character orientation in the image; reference video duration must not exceed 10 seconds",zh:"- image\uFF1A\u4E0E\u56FE\u7247\u4E2D\u4EBA\u7269\u671D\u5411\u4E00\u81F4\uFF1B\u6B64\u65F6\u53C2\u8003\u89C6\u9891\u65F6\u957F\u4E0D\u5F97\u8D85\u8FC7 10 \u79D2"},{en:"- video: Match character orientation in the video; reference video duration must not exceed 30 seconds",zh:"- video\uFF1A\u4E0E\u89C6\u9891\u4E2D\u4EBA\u7269\u671D\u5411\u4E00\u81F4\uFF1B\u6B64\u65F6\u53C2\u8003\u89C6\u9891\u65F6\u957F\u4E0D\u5F97\u8D85\u8FC7 30 \u79D2"},{en:"- When referencing the element, the generated video can only temporarily refer to the orientation of the person in the video.",zh:"- \u5F15\u7528\u4E3B\u4F53\u65F6\uFF0C\u751F\u6210\u7684\u89C6\u9891\u6682\u65F6\u53EA\u80FD\u53C2\u8003\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u671D\u5411"}]},{name:"mode",type:"string",required:!0,description:{en:"Video generation mode",zh:"\u751F\u6210\u89C6\u9891\u7684\u6A21\u5F0F"},enum:["std","pro"],notes:[{en:"- std: Standard Mode - basic mode, cost-effective",zh:"- std\uFF1A\u6807\u51C6\u6A21\u5F0F\uFF08\u6807\u51C6\uFF09\uFF0C\u57FA\u7840\u6A21\u5F0F\uFF0C\u6027\u4EF7\u6BD4\u9AD8"},{en:"- pro: Professional Mode (High Quality) - high performance mode, better video quality",zh:"- pro\uFF1A\u4E13\u5BB6\u6A21\u5F0F\uFF08\u9AD8\u54C1\u8D28\uFF09\uFF0C\u9AD8\u8868\u73B0\u6A21\u5F0F\uFF0C\u751F\u6210\u89C6\u9891\u8D28\u91CF\u66F4\u4F73"},{en:"```sub-text2\nSupport varies by model version and video mode. See [Capability Map](/document-api/guides/capability-map/video) for details.\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1[\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"Callback notification URL for task result. If configured, server will notify when task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- For specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- Will not overwrite system-generated task ID, but supports querying task by this ID",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Must be unique within a single user account",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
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
  "code": 0, // Error codes; Specific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_info": { //Task creation parameters
      "external_task_id": "string" //Customer-defined task ID
    },
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/videos/motion-control \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json; charset=utf-8' \\
  --data-raw '{
    "model_name": "kling-v2-6",
    "image_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-3.ng.png",
    "prompt": "\u5973\u5B69\u7A7F\u7740\u7070\u8272\u5BBD\u677ET\u6064\u548C\u725B\u4ED4\u77ED\u88E4",
    "video_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance.mp4",
    "keep_original_sound": "yes",
    "character_orientation": "image",
    "mode": "pro",
    "callback_url": "",
    "external_task_id": "xxx"
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/videos/motion-control \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json; charset=utf-8' \\
  --data-raw '{
    "model_name": "kling-v2-6",
    "image_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-3.ng.png",
    "prompt": "The girl is wearing a loose gray T-shirt and denim shorts",
    "video_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance.mp4",
    "keep_original_sound": "yes",
    "character_orientation": "image",
    "mode": "pro",
    "callback_url": "",
    "external_task_id": "xxx"
  }'`}}]},{id:"query-motion-control-single",method:"GET",path:"/v1/videos/motion-control/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"Task ID for Motion Control. Fill the value directly in the request path. Choose either task_id or external_task_id for querying. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u52A8\u4F5C\u63A7\u5236\u7684\u4EFB\u52A1ID\u3002\u76F4\u63A5\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u586B\u5199\u503C\uFF0C\u4E0Eexternal_task_id\u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for Motion Control. Fill the value directly in the request path. Choose either task_id or external_task_id for querying. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u52A8\u4F5C\u63A7\u5236\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\u3002\u76F4\u63A5\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\u586B\u5199\u503C\uFF0C\u4E0Etask_id\u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"}}],responseExample:{zh:`{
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
      "videos": [
        {
          "id": "string", // \u751F\u6210\u7684\u89C6\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00
          "url": "string", // \u751F\u6210\u89C6\u9891\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string", // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          "duration": "string" //\u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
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
    "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
    "task_info": { //Task creation parameters
      "external_task_id": "string" //Customer-defined task ID
    },
    "task_result": {
      "videos": [
        {
          "id": "string", // Generated video ID; globally unique
          "url": "string", // URL for generating videos, anti-leech format (To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
          "watermark_url": "string", // Watermarked video download URL, anti-leech format
          "duration": "string" //Total video duration, unit: s (seconds)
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
    "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/videos/motion-control/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/videos/motion-control/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-motion-control-list",method:"GET",path:"/v1/videos/motion-control",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"- Value range: [1, 1000]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"- Value range: [1, 500]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "task_result": {
        "videos": [
          {
            "id": "string", // \u751F\u6210\u7684\u89C6\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00
            "url": "string", // \u751F\u6210\u89C6\u9891\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
            "watermark_url": "string", // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
            "duration": "string" //\u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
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
      "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    }
  ]
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot problems
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "task_info": { //Task creation parameters
        "external_task_id": "string" //Customer-defined task ID
      },
      "task_result": {
        "videos": [
          {
            "id": "string", // Generated video ID; globally unique
            "url": "string", // URL for generating videos, anti-leech format (To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
            "watermark_url": "string", // Watermarked video download URL, anti-leech format
            "duration": "string" //Total video duration, unit: s (seconds)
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
      "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/videos/motion-control?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/videos/motion-control?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]}]};export{e as apiData};
