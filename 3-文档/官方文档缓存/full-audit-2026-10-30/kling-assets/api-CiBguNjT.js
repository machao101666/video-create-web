const e={title:{en:"Element",zh:"\u4E3B\u4F53"},endpoints:[{id:"create-element",method:"POST",path:"/v1/general/advanced-custom-elements",title:{en:"Create Element",zh:"\u521B\u5EFA\u4E3B\u4F53"},description:{en:"```highlight-block\nThe service related to creating entities has been upgraded to a brand new version. If you need to browse the old version, please proceed to:[Kling AI (OLD VERSION) ELEMENTS API Specification](https://ksurl.cn/QYFWJef0)\n```",zh:"```highlight-block\n\u521B\u5EFA\u4E3B\u4F53\u76F8\u5173\u670D\u52A1\u5DF2\u5347\u7EA7\u81F3\u5168\u65B0\u7248\u672C\uFF0C\u5982\u9700\u6D4F\u89C8\u65E7\u7248\u8BF7\u79FB\u6B65[\u53EF\u7075AI\u3010\u65E7\u7248\u3011\u4E3B\u4F53\u76F8\u5173API\u6587\u6863](https://ksurl.cn/0DJoJIiX)\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"element_name",type:"string",required:!0,description:{en:"Element Name",zh:"\u4E3B\u4F53\u540D\u79F0"},notes:[{en:"Must not exceed 20 characters.",zh:"\u4E0D\u80FD\u8D85\u8FC720\u4E2A\u5B57\u7B26"}]},{name:"element_description",type:"string",required:!0,description:{en:"Element Description",zh:"\u4E3B\u4F53\u63CF\u8FF0"},notes:[{en:"Must not exceed 100 characters.",zh:"\u4E0D\u80FD\u8D85\u8FC7100\u4E2A\u5B57\u7B26"}]},{name:"reference_type",type:"string",required:!0,description:{en:"Reference Method",zh:"\u4E3B\u4F53\u53C2\u8003\u65B9\u5F0F"},enum:["video_refer","image_refer"],notes:[{en:"video_refer: Video Character Elements, at this time, the subject's appearance will be defined with reference to element_video_list.",zh:"video_refer: \u89C6\u9891\u89D2\u8272\u4E3B\u4F53\uFF0C\u6B64\u65F6\u5C06\u53C2\u8003element_video_list\u5B9A\u4E49\u4E3B\u4F53\u5916\u8868"},{en:"image_refer: Multi-Image Elements, whose appearance will be defined with reference to the element_image_list.",zh:"image_refer: \u591A\u56FE\u4E3B\u4F53\uFF0C\u6B64\u65F6\u5C06\u53C2\u8003element_image_list\u5B9A\u4E49\u4E3B\u4F53\u5916\u8868"},{en:"The scope of availability differs between entities customized through videos and those customized through images. Please refer to the capability map and parameter specifications for details.",zh:"\u901A\u8FC7\u89C6\u9891\u5B9A\u5236\u7684\u4E3B\u4F53\u548C\u901A\u8FC7\u56FE\u7247\u5B9A\u5236\u7684\u4E3B\u4F53\u7684\u53EF\u7528\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1\u80FD\u529B\u5730\u56FE\u548C\u53C2\u6570\u8BF4\u660E\u3002"}]},{name:"element_image_list",type:"object",required:!1,default:"None",description:{en:"The main reference image allows for the setting of the element and its details through multiple images.",zh:"\u4E3B\u4F53\u53C2\u8003\u56FE\uFF0C\u53EF\u901A\u8FC7\u591A\u5F20\u56FE\u7247\u8BBE\u5B9A\u4E3B\u4F53\u53CA\u5176\u7EC6\u8282"},notes:[{en:"Include front reference images and reference images from other angles or close-ups: at least one frontal reference image (frontal_image), and 1 to 3 additional reference images (image_url) that differ from the front.",zh:"\u5305\u62EC\u6B63\u9762\u53C2\u8003\u56FE\u548C\u5176\u4ED6\u89D2\u5EA6\u6216\u7279\u5199\u53C2\u8003\u56FE\uFF0C\u5176\u4E2D\uFF1A\u81F3\u5C11\u5305\u62EC1\u5F20\u6B63\u9762\u53C2\u8003\u56FE\uFF0C\u7531frontal_image\u53C2\u6570\u5B9A\u4E49\uFF1B\u9700\u5305\u62EC1\uFF5E3\u5F20\u5176\u4ED6\u53C2\u8003\u56FE\uFF0C\u9700\u4E0E\u6B63\u9762\u53C2\u8003\u56FE\u6709\u5DEE\u5F02\uFF0C\u7531image_url\u53C2\u6570\u5B9A\u4E49"},{en:"Load with key:value format as follows:",zh:"\u7528key:value\u627F\u8F7D\uFF0C\u5982\u4E0B\uFF1A"},{en:'```json\n"element_image_list": {\n"frontal_image": "image_url_0", \n"refer_images": [{ "image_url": "image_url_1" }, ...] \n}\n```',zh:'```json\n"element_image_list": {\n"frontal_image": "image_url_0", \n"refer_images": [{ "image_url": "image_url_1" }, ...] \n}\n```'},{en:"Supports inputting image Base64 encoding or image URL (ensure accessibility).",zh:"\u652F\u6301\u4F20\u5165\u56FE\u7247Base64\u7F16\u7801\u6216\u56FE\u7247URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"Supported image formats: .jpg / .jpeg / .png. Image file size cannot exceed 10MB, dimensions not less than 300px, aspect ratio between 1:2.5 ~ 2.5:1.",zh:"\u56FE\u7247\u683C\u5F0F\u652F\u6301.jpg / .jpeg / .png\u3002\u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC710MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u57281:2.5 ~ 2.5:1\u4E4B\u95F4"},{en:"When reference_type is image_refer, this parameter is required.",zh:"reference_type\u53C2\u6570\u503C\u4E3A image_refer \u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B"}]},{name:"element_video_list",type:"object",required:!1,default:"None",description:{en:"The element is referenced by the video, and its details can be set through the video.",zh:"\u4E3B\u4F53\u53C2\u8003\u89C6\u9891\uFF0C\u53EF\u901A\u8FC7\u89C6\u9891\u8BBE\u5B9A\u4E3B\u4F53\u53CA\u5176\u7EC6\u8282"},notes:[{en:"Videos with audio can be uploaded. If a video contains human speech, it will trigger voice customization (customization, addition to the voice library, and binding to the Element).",zh:"\u53EF\u4E0A\u4F20\u6709\u58F0\u89C6\u9891\uFF0C\u6709\u58F0\u89C6\u9891\u5305\u542B\u4EBA\u58F0\u5219\u89E6\u53D1\u97F3\u8272\u5B9A\u5236\uFF08\u5B9A\u5236+\u5165\u97F3\u8272\u5E93+\u4E0E\u4E3B\u4F53\u7ED1\u5B9A\uFF09"},{en:"Currently, only realistic-style humanoid figures can be customized through video.",zh:"\u6682\u65F6\u4EC5\u652F\u6301\u901A\u8FC7\u89C6\u9891\u5B9A\u5236\u5199\u5B9E\u98CE\u683C\u7684\u4EBA\u5F62\u5F62\u8C61"},{en:"Required when referencing videos; invalid when referencing images.",zh:"\u53C2\u8003\u89C6\u9891\u65F6\u5F53\u524D\u53C2\u6570\u5FC5\u586B\uFF0C\u53C2\u8003\u56FE\u7247\u65F6\u5F53\u524D\u53C2\u6570\u65E0\u6548"},{en:'Structure: element_video_list: { refer_videos: [{ video_url: "video_url_1" }] }. Only .mp4/.mov formats. Duration 3s\u20138s, 1080P, aspect ratio 16:9 or 9:16. At most 1 video, size not exceeding 200MB. video_url must not be empty.',zh:"\u7528key:value\u627F\u8F7D\u3002\u89C6\u9891\u683C\u5F0F\u4EC5\u652F\u6301MP4/MOV\u3002\u4EC5\u652F\u6301\u65F6\u957F\u4ECB\u4E8E3s\uFF5E8s\u4E4B\u95F4\u3001\u5BBD\u9AD8\u6BD4\u4F8B\u9700\u4E3A16:9\u62169:16\u76841080P\u89C6\u9891\u3002\u81F3\u591A\u4EC5\u652F\u6301\u4E0A\u4F201\u6BB5\u89C6\u9891\uFF0C\u89C6\u9891\u5927\u5C0F\u4E0D\u8D85\u8FC7200MB\u3002video_url\u53C2\u6570\u503C\u4E0D\u5F97\u4E3A\u7A7A"},{en:'```json\n"element_video_list": {\n"refer_videos": [{ "video_url": "video_url_1" }, ...] \n}\n```',zh:'```json\n"element_video_list": {\n"refer_videos": [{ "video_url": "video_url_1" }, ...] \n}\n```'},{en:"Video-customized elements are only supported for kling-video-o3 and later models.",zh:"\u89C6\u9891\u5B9A\u5236\u7684\u4E3B\u4F53\u4EC5\u652F\u6301\u7528\u4E8E kling-video-o3 \u53CA\u4E4B\u540E\u7684\u6A21\u578B"}]},{name:"element_voice_id",type:"string",required:!1,default:"None",description:{en:"Voice ID used to bind the Element to an existing voice in the voice library",zh:"\u4E3B\u4F53\u97F3\u8272ID\uFF0C\u53EF\u7ED1\u5B9A\u97F3\u8272\u5E93\u4E2D\u5DF2\u6709\u97F3\u8272"},notes:[{en:"- When this parameter is empty, the Element is not bound to a voice.",zh:"- \u5F53\u524D\u53C2\u6570\u4E3A\u7A7A\u65F6\uFF0C\u5F53\u524D\u4E3B\u4F53\u4E0D\u7ED1\u5B9A\u97F3\u8272"},{en:"- When binding voices to multi-image elements, only character image elements or humanoid image elements are supported",zh:"- \u4E3A\u591A\u56FE\u4E3B\u4F53\u7ED1\u5B9A\u97F3\u8272\u65F6\uFF0C\u4EC5\u652F\u6301\u4EBA\u7269\u5F62\u8C61\u4E3B\u4F53\u6216\u7C7B\u4EBA\u5F62\u8C61\u4E3B\u4F53"},{en:"- The ID can be obtained through the voice-related API. For details, see [Voice Guide](/document-api/api/video/3-0-omni/voice-customization)",zh:"- \u53EF\u901A\u8FC7\u97F3\u8272\u76F8\u5173API\u83B7\u53D6ID\uFF0C\u8BE6\u89C1[\u70B9\u6B64\u67E5\u770B](/document-api/api/video/3-0-omni/voice-customization)"}]},{name:"tag_list",type:"array",required:!1,default:"None",description:{en:"Configure tags for the subject, one subject can configure multiple tags.",zh:"\u4E3A\u4E3B\u4F53\u914D\u7F6E\u6807\u7B7E\uFF0C\u4E00\u4E2A\u4E3B\u4F53\u53EF\u4EE5\u914D\u7F6E\u591A\u4E2A\u6807\u7B7E"},notes:[{en:'Structure: tag_list: [{ tag_id: "o_101" }, { tag_id: "o_102" }, ...]. Tag ID and name: o_101 Hottest, o_102 Character, o_103 Animal, o_104 Item, o_105 Costume, o_106 Scene, o_107 Effect, o_108 Others.',zh:"\u7528key:value\u627F\u8F7D\u3002tag\u7684ID\u4E0E\u540D\u79F0\uFF1Ao_101 \u70ED\u6897, o_102 \u4EBA\u7269, o_103 \u52A8\u7269, o_104 \u9053\u5177, o_105 \u670D\u9970, o_106 \u573A\u666F, o_107 \u7279\u6548, o_108 \u5176\u4ED6"},{en:'```json\n"tag_list": [ { "tag_id": "o_101" }, { "tag_id": "o_102" } ]\n```',zh:'```json\n"tag_list": [ { "tag_id": "o_101" }, { "tag_id": "o_102" } ]\n```'},{en:`Tag and tag_id correspondence:
 | tag_id | tag_name |
 | ------- | -------- |
 | o_101   | Hottest     |
 | o_102   | Character |
 | o_103   | Animal     |
 | o_104   | Item     |
 | o_105   | Costume     |
 | o_106   | Scene     |
 | o_107   | Effect     |
 | o_108   | Others     |`,zh:`tag\u548Ctag_id\u7684\u5BF9\u5E94\u5173\u7CFB\u5982\u4E0B\uFF1A
 | tag_id | tag_name |
 | ------- | -------- |
 | o_101   | \u70ED\u6897     |
 | o_102   | \u4EBA\u7269     |
 | o_103   | \u52A8\u7269     |
 | o_104   | \u9053\u5177     |
 | o_105   | \u670D\u9970     |
 | o_106   | \u573A\u666F     |
 | o_107   | \u7279\u6548     |
 | o_108   | \u5176\u4ED6     |`}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- For the specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID. Users can provide a customized task ID, which will not overwrite the system-generated task ID but can be used for task queries. Please note that the customized task ID must be unique within a single user account.",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\u3002\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002\u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}}],responseExample:{zh:`{
  "code": 0, //\u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", //\u9519\u8BEF\u4FE1\u606F
  "request_id": "string", //\u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", //\u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_status": "string", //\u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "created_at": 1722769557708, //\u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, //Error codes; specific definitions see Error codes
  "message": "string", //Error information
  "request_id": "string", //Request ID, generated by the system, for tracking and troubleshooting
  "data": {
    "task_id": "string", //Task ID, generated by the system
    "task_info": { //Task creation parameters
      "external_task_id": "string" //Customer-defined task ID
    },
    "task_status": "string", //Task status: submitted, processing, succeed, failed
    "created_at": 1722769557708, //Task creation time, Unix timestamp, ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, ms
  }
}`}},{id:"query-custom-element-single",method:"GET",path:"/v1/general/advanced-custom-elements/{id}",title:{en:"Query Custom Element (Single)",zh:"\u67E5\u8BE2\u81EA\u5B9A\u4E49\u4E3B\u4F53\uFF08\u5355\u4E2A\uFF09"},description:{en:"```highlight-block\nThe service related to creating entities has been upgraded to a brand new version. If you need to browse the old version, please proceed to:[Kling AI (OLD VERSION) ELEMENTS API Specification](https://ksurl.cn/QYFWJef0)\n```",zh:"```highlight-block\n\u521B\u5EFA\u4E3B\u4F53\u76F8\u5173\u670D\u52A1\u5DF2\u5347\u7EA7\u81F3\u5168\u65B0\u7248\u672C\uFF0C\u5982\u9700\u6D4F\u89C8\u65E7\u7248\u8BF7\u79FB\u6B65[\u53EF\u7075AI\u3010\u65E7\u7248\u3011\u4E3B\u4F53\u76F8\u5173API\u6587\u6863](https://ksurl.cn/0DJoJIiX)\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"The task ID returned when creating the Element. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u521B\u5EFA\u4E3B\u4F53\u4EFB\u52A1\u65F6\u8FD4\u56DE\u7684\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u586B\u5199\u5230\u8DEF\u5F84\u53C2\u6570 {id} \u4E2D"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID for Element creation",zh:"\u4E3B\u4F53\u521B\u5EFA\u4EFB\u52A1\u7684\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:`- Use either external_task_id or task_id as the {id} path parameter; exactly one is required
- external_task_id must be unique for each user`,zh:`- external_task_id \u4E0E task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u586B\u5199\u5230\u8DEF\u5F84\u53C2\u6570 {id} \u4E2D
- external_task_id \u5728\u5355\u7528\u6237\u4E0B\u5FC5\u987B\u4FDD\u8BC1\u552F\u4E00\u6027`}]}],responseExample:{zh:`{
  "code": 0, //\u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", //\u9519\u8BEF\u4FE1\u606F
  "request_id": "string", //\u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", //\u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", //\u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", //\u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_result": {
      "elements": [
        {
          "element_id": 0, //\u4E3B\u4F53ID
          "element_name": "string", //\u4E3B\u4F53\u540D\u79F0
          "element_description": "string", //\u4E3B\u4F53\u63CF\u8FF0
          "reference_type": "video_refer", //\u53C2\u8003\u65B9\u5F0F
          "element_image_list": {},
          "element_video_list": {},
          "element_voice_info": {
            "voice_id": "string", //\u5B9A\u5236\u7684\u97F3\u8272\u7684ID\uFF1B\u5168\u5C40\u552F\u4E00
            "voice_name": "string", //\u5B9A\u5236\u7684\u97F3\u8272\u7684\u540D\u79F0
            "trial_url": "string", //\u5B9A\u5236\u7684\u97F3\u8272\u7684\u8BD5\u542C\u97F3\u9891\u4E0B\u8F7DURL
            "owned_by": "kling" //\u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
          },
          "tag_list": [],
          "owned_by": "kling", //\u4E3B\u4F53\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u4E3B\u4F53\u5E93\uFF0C\u5176\u4ED6\u4E3A\u521B\u4F5C\u8005ID
          "status": "succeed" //\u4E3B\u4F53\u72B6\u6001\uFF0C\u6B63\u5E38\u65F6\u4E3Asucceed\uFF0C\u5DF2\u88AB\u5220\u9664\u65F6\u4E3A deleted
        }
      ]
    },
    "final_unit_deduction": "string", //\u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
    "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
      "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
      "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
    },
    "created_at": 1722769557708, //\u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  }
}`,en:`{
  "code": 0, //Error codes; specific definitions see Error codes
  "message": "string", //Error information
  "request_id": "string", //Request ID, generated by the system
  "data": {
    "task_id": "string", //Task ID, generated by the system
    "task_status": "string", //Task status: submitted, processing, succeed, failed
    "task_status_msg": "string", //Task status message, failure reason when failed
    "task_info": { //Task creation parameters
      "external_task_id": "string" //Customer-defined task ID
    },
    "task_result": {
      "elements": [
        {
          "element_id": 0,
          "element_name": "string",
          "element_description": "string",
          "reference_type": "video_refer",
          "element_image_list": {},
          "element_video_list": {},
          "element_voice_info": {
            "voice_id": "string", //Custom voice ID; globally unique
            "voice_name": "string", //Custom voice name
            "trial_url": "string", //Trial audio download URL
            "owned_by": "kling" //Voice source, kling is official, number is creator ID
          },
          "tag_list": [],
          "owned_by": "kling", //Element source, kling is official element library
          "status": "succeed" //Element status: succeed when normal, deleted when removed
        }
      ]
    },
    "final_unit_deduction": "string", //Final unit deduction for the task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "created_at": 1722769557708, //Task creation time, Unix timestamp, ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, ms
  }
}`}},{id:"query-custom-elements-list",method:"GET",path:"/v1/general/advanced-custom-elements",title:{en:"Query Custom Element (List)",zh:"\u67E5\u8BE2\u81EA\u5B9A\u4E49\u4E3B\u4F53\uFF08\u5217\u8868\uFF09"},description:{en:"```highlight-block\nThe service related to creating entities has been upgraded to a brand new version. If you need to browse the old version, please proceed to:[Kling AI (OLD VERSION) ELEMENTS API Specification](https://ksurl.cn/QYFWJef0)\n```",zh:"```highlight-block\n\u521B\u5EFA\u4E3B\u4F53\u76F8\u5173\u670D\u52A1\u5DF2\u5347\u7EA7\u81F3\u5168\u65B0\u7248\u672C\uFF0C\u5982\u9700\u6D4F\u89C8\u65E7\u7248\u8BF7\u79FB\u6B65[\u53EF\u7075AI\u3010\u65E7\u7248\u3011\u4E3B\u4F53\u76F8\u5173API\u6587\u6863](https://ksurl.cn/0DJoJIiX)\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1,1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 500]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1,500]"}]}],responseExample:{zh:`{
  "code": 0, //\u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", //\u9519\u8BEF\u4FE1\u606F
  "request_id": "string", //\u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", //\u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", //\u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", //\u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "task_result": {
        "elements": [
          {
            "element_id": 0,
            "element_name": "string",
            "element_description": "string",
            "reference_type": "video_refer",
            "element_image_list": {},
            "element_video_list": {},
            "element_voice_info": {},
            "tag_list": [],
            "owned_by": "kling", //\u4E3B\u4F53\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u4E3B\u4F53\u5E93\uFF0C\u5176\u4ED6\u4E3A\u521B\u4F5C\u8005ID
            "status": "succeed" //\u4E3B\u4F53\u72B6\u6001\uFF0C\u6B63\u5E38\u65F6\u4E3Asucceed\uFF0C\u5DF2\u88AB\u5220\u9664\u65F6\u4E3A deleted
          }
        ]
      },
      "final_unit_deduction": "string", //\u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
      "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
        "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
        "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
      },
      "created_at": 1722769557708, //\u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    }
  ]
}`,en:`{
  "code": 0, //Error codes; specific definitions see Error codes
  "message": "string", //Error information
  "request_id": "string", //Request ID, generated by the system
  "data": [
    {
      "task_id": "string", //Task ID, generated by the system
      "task_status": "string", //Task status: submitted, processing, succeed, failed
      "task_status_msg": "string", //Task status message
      "task_info": { "external_task_id": "string" }, //Task creation parameters
      "task_result": {
        "elements": [
          {
            "element_id": 0,
            "element_name": "string",
            "element_description": "string",
            "reference_type": "video_refer",
            "element_image_list": {},
            "element_video_list": {},
            "element_voice_info": {},
            "tag_list": [],
            "owned_by": "kling", //Element source
            "status": "succeed" //Element status: succeed, deleted
          }
        ]
      },
      "final_unit_deduction": "string", //Final unit deduction
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "created_at": 1722769557708, //Task creation time, Unix timestamp, ms
      "updated_at": 1722769557708 //Task update time, Unix timestamp, ms
    }
  ]
}`}},{id:"query-presets-elements-list",method:"GET",path:"/v1/general/advanced-presets-elements",title:{en:"Query Presets Element (List)",zh:"\u67E5\u8BE2\u5B98\u65B9\u4E3B\u4F53\uFF08\u5217\u8868\uFF09"},description:{en:"```highlight-block\nThe service related to creating entities has been upgraded to a brand new version. If you need to browse the old version, please proceed to:[Kling AI (OLD VERSION) ELEMENTS API Specification](https://ksurl.cn/QYFWJef0)\n```",zh:"```highlight-block\n\u521B\u5EFA\u4E3B\u4F53\u76F8\u5173\u670D\u52A1\u5DF2\u5347\u7EA7\u81F3\u5168\u65B0\u7248\u672C\uFF0C\u5982\u9700\u6D4F\u89C8\u65E7\u7248\u8BF7\u79FB\u6B65[\u53EF\u7075AI\u3010\u65E7\u7248\u3011\u4E3B\u4F53\u76F8\u5173API\u6587\u6863](https://ksurl.cn/0DJoJIiX)\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1,1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 500]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1,500]"}]}],responseExample:{zh:`{
  "code": 0, //\u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", //\u9519\u8BEF\u4FE1\u606F
  "request_id": "string", //\u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", //\u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", //\u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", //\u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
      },
      "task_result": {
        "elements": [
          {
            "element_id": 0,
            "element_name": "string",
            "element_description": "string",
            "reference_type": "video_refer",
            "element_image_list": {},
            "element_video_list": {},
            "element_voice_info": {},
            "tag_list": [],
            "owned_by": "kling", //\u4E3B\u4F53\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u4E3B\u4F53\u5E93\uFF0C\u5176\u4ED6\u4E3A\u521B\u4F5C\u8005ID
            "status": "succeed" //\u4E3B\u4F53\u72B6\u6001\uFF0C\u6B63\u5E38\u65F6\u4E3Asucceed\uFF0C\u5DF2\u88AB\u5220\u9664\u65F6\u4E3A deleted
          }
        ]
      },
      "created_at": 1722769557708, //\u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708 //\u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    }
  ]
}`,en:`{
  "code": 0, //Error codes; specific definitions see Error codes
  "message": "string", //Error information
  "request_id": "string", //Request ID, generated by the system
  "data": [
    {
      "task_id": "string", //Task ID, generated by the system
      "task_status": "string", //Task status: submitted, processing, succeed, failed
      "task_status_msg": "string", //Task status message
      "task_info": { "external_task_id": "string" }, //Task creation parameters
      "task_result": {
        "elements": [
          {
            "element_id": 0,
            "element_name": "string",
            "element_description": "string",
            "reference_type": "video_refer",
            "element_image_list": {},
            "element_video_list": {},
            "element_voice_info": {},
            "tag_list": [],
            "owned_by": "kling", //Element source
            "status": "succeed" //Element status: succeed, deleted
          }
        ]
      },
      "created_at": 1722769557708, //Task creation time, Unix timestamp, ms
      "updated_at": 1722769557708 //Task update time, Unix timestamp, ms
    }
  ]
}`}},{id:"delete-element",method:"POST",path:"/v1/general/delete-advanced-elements",title:{en:"Delete Custom Element",zh:"\u5220\u9664\u81EA\u5B9A\u4E49\u4E3B\u4F53"},description:{en:"```highlight-block\nThe services related to the delete custom element have been directly upgraded, eliminating the need to browse other documents\n```",zh:"```highlight-block\n\u5220\u9664\u81EA\u5B9A\u4E49\u4E3B\u4F53\u76F8\u5173\u670D\u52A1\u5DF2\u539F\u5730\u5347\u7EA7\uFF0C\u65E0\u9700\u79FB\u6B65\u5176\u4ED6\u6587\u6863\n```"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"element_id",type:"string",required:!0,description:{en:"The ID of the element to be deleted; only supports deleting custom elements.",zh:"\u8981\u5220\u9664\u7684\u4E3B\u4F53ID\uFF0C\u4EC5\u652F\u6301\u5220\u9664\u81EA\u5B9A\u4E49\u4E3B\u4F53"}}],responseExample:{zh:`{
  "code": 0, //\u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", //\u9519\u8BEF\u4FE1\u606F
  "request_id": "string", //\u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", //\u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string" //\u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
  }
}`,en:`{
  "code": 0, //Error codes; specific definitions see Error codes
  "message": "string", //Error information
  "request_id": "string", //Request ID, generated by the system
  "data": {
    "task_id": "string", //Task ID, generated by the system
    "task_status": "string" //Task status: submitted, processing, succeed, failed
  }
}`}}]};export{e as apiData};
