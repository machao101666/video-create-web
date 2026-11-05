const e={title:{en:"Video Omni",zh:"\u89C6\u9891Omni"},endpoints:[{id:"create-omni-video",method:"POST",path:"/v1/videos/omni-video",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"The Omni model can achieve various capabilities through Prompt with elements, images, videos, and other content.",zh:"Omni \u6A21\u578B\u53EF\u4EE5\u901A\u8FC7 Prompt \u7ED3\u5408\u5143\u7D20\u3001\u56FE\u7247\u3001\u89C6\u9891\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B\u3002"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"model_name",type:"string",required:!1,default:"kling-video-o1",description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kling-video-o1","kling-v3-omni"]},{name:"multi_shot",type:"boolean",required:!1,default:"false",description:{en:"Whether to generate multi-shot video.",zh:"\u662F\u5426\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\u3002"},notes:[{en:"When true: the prompt parameter is invalid.",zh:"\u5F53\u524D\u53C2\u6570\u4E3A true \u65F6\uFF0Cprompt \u53C2\u6570\u65E0\u6548\u3002"},{en:"When false: the shot_type and multi_prompt parameters are invalid.",zh:"\u5F53\u524D\u53C2\u6570\u4E3A false \u65F6\uFF0Cshot_type \u53C2\u6570\u53CA multi_prompt \u53C2\u6570\u65E0\u6548\u3002"}]},{name:"shot_type",type:"string",required:!1,description:{en:"Storyboard method.",zh:"\u5206\u955C\u65B9\u5F0F\u3002"},enum:["customize","intelligence"],notes:[{en:"When multi_shot is `true`, this parameter is required.",zh:"\u5F53 multi_shot \u53C2\u6570\u4E3A `true` \u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B\u3002"}]},{name:"prompt",type:"string",required:!1,description:{en:"Text prompt words, which can include positive and negative descriptions.",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0\u3002"},notes:[{en:"- The prompt words can be templated to meet different video generation needs",zh:"- \u53EF\u5C06\u63D0\u793A\u8BCD\u6A21\u677F\u5316\u6765\u6EE1\u8DB3\u4E0D\u540C\u7684\u89C6\u9891\u751F\u6210\u9700\u6C42"},{en:"- Must not exceed 2,500 characters",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2,500 \u4E2A\u5B57\u7B26"},{en:'When the "multi_shot" parameter is set to `false` or when the "multi_shot" parameter is set to `true` and the "shot-type" parameter is set to `intelligence`, the current parameter must not be empty.',zh:'\u5F53 "multi_shot \u4E3A `false` "\u6216" multi_shot\u53C2\u6570\u4E3A`true`\u4E14shot-type\u53C2\u6570\u4E3A`intelligence`"\u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u4E3A\u7A7A\u3002'},{en:"```highlight-block\nThe Omni model can achieve various capabilities through Prompt with elements, images, videos, and other content:\n- Specify elements/images/videos using <<<>>> format, e.g.: <<<element_1>>>, <<<image_1>>>, <<<video_1>>>\n- For detailed capabilities, see: [KLING Omni Model User Guide](/quickstart/klingai-video-o1-user-guide), [Kling VIDEO 3.0 Omni Model User Guide](/quickstart/klingai-video-3-omni-model-user-guide)\n```",zh:"```highlight-block\nOmni\u6A21\u578B\u53EF\u901A\u8FC7Prompt\u4E0E\u4E3B\u4F53\u3001\u56FE\u7247\u3001\u89C6\u9891\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B\uFF1A\n- \u901A\u8FC7<<<>>>\u7684\u683C\u5F0F\u6765\u6307\u5B9A\u67D0\u4E2A\u4E3B\u4F53\u3001\u56FE\u7247\u6216\u89C6\u9891\uFF0C\u5982\uFF1A<<<element_1>>>\u3001<<<image_1>>>\u3001<<<video_1>>>\n- \u80FD\u529B\u8303\u56F4\u8BE6\u89C1\u4F7F\u7528\u624B\u518C\uFF1A[\u53EF\u7075Omni\u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCg5xHvxDaE-jP2GcnaNc6O?identityId=2Cn18n4EIHT)\u3001[\u53EF\u7075\u89C6\u9891 3.0 Omni \u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQDPQ5RCKYKpTbz1poE88YSp?identityId=2Cn18n4EIHT)\n```"},{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"multi_prompt",type:"array",required:!1,description:{en:"Information about each storyboard, such as prompts and duration.",zh:"\u5404\u5206\u955C\u4FE1\u606F\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u65F6\u957F\u7B49\u3002"},notes:[{en:"Define shot sequence number, corresponding prompt and duration via index, prompt, and duration parameters.",zh:"\u901A\u8FC7 index\u3001prompt\u3001duration \u53C2\u6570\u5B9A\u4E49\u5206\u955C\u5E8F\u53F7\u53CA\u76F8\u5E94\u63D0\u793A\u8BCD\u548C\u65F6\u957F\u3002"},{en:`- Supports up to 6 storyboards, minimum 1.
- Max length per storyboard content: 512.
- Each storyboard duration must not exceed total task duration and must be \u2265 1.
- Sum of all storyboard durations must equal total task duration.`,zh:`- \u6700\u591A\u652F\u6301 6 \u4E2A\u5206\u955C\uFF0C\u6700\u5C0F\u652F\u6301 1 \u4E2A\u5206\u955C\u3002
- \u6BCF\u4E2A\u5206\u955C\u76F8\u5173\u5185\u5BB9\u7684\u6700\u5927\u957F\u5EA6\u4E0D\u8D85\u8FC7 512\u3002
- \u6BCF\u4E2A\u5206\u955C\u7684\u65F6\u957F\u4E0D\u5927\u4E8E\u5F53\u524D\u4EFB\u52A1\u7684\u603B\u65F6\u957F\uFF0C\u4E0D\u5C0F\u4E8E 1\u3002
- \u6240\u6709\u5206\u955C\u7684\u65F6\u957F\u4E4B\u548C\u7B49\u4E8E\u5F53\u524D\u4EFB\u52A1\u7684\u603B\u65F6\u957F\u3002`},{en:'When multi_shot is true and shot_type is customize, this parameter is required. Format:\n```json\n"multi_prompt":[\n  { "index": int, "prompt": "string", "duration": "5" },\n  { "index": int, "prompt": "string", "duration": "5" }\n]\n```',zh:'\u5F53 multi_shot \u4E3A true \u4E14 shot_type \u4E3A customize \u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u4E3A\u7A7A\u3002\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n"multi_prompt":[\n  { "index": int, "prompt": "string", "duration": "5" },\n  { "index": int, "prompt": "string", "duration": "5" }\n]\n```'}]},{name:"image_list",type:"array",required:!1,description:{en:"Reference Image List, including element, scene, style reference images.",zh:"\u53C2\u8003\u56FE\u5217\u8868\uFF0C\u5305\u62EC\u4E3B\u4F53\u3001\u573A\u666F\u3001\u98CE\u683C\u7B49\u53C2\u8003\u56FE\u7247\u3002"},notes:[{en:"- Including reference images of the element, scene, style, etc., it can also be used as the start or end frame to generate videos; When generating a video as the start or end frame:\n  - Define whether the image is in the first and last frames using the `type` parameter: `first_frame` is the start frame, `end_frame` is the end frame.\n    - Currently does not support only the end frame, which means that when there is a end frame image, there must be a first frame image.\n    - If the image is not the start & end frame, do not configure the `type` parameter.\n  - When generating a video using the first frame or the first and last frames, video editing functions cannot be used.",zh:"- \u5305\u62EC\u4E3B\u4F53\u3001\u573A\u666F\u3001\u98CE\u683C\u7B49\u53C2\u8003\u56FE\u7247\uFF0C\u4E5F\u53EF\u4F5C\u4E3A\u9996\u5E27\u6216\u5C3E\u5E27\u751F\u6210\u89C6\u9891\uFF1B\u5F53\u4F5C\u4E3A\u9996\u5E27\u6216\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u65F6\uFF1A\n  - \u901A\u8FC7 `type` \u53C2\u6570\u6765\u5B9A\u4E49\u56FE\u7247\u662F\u5426\u4E3A\u9996\u5C3E\u5E27\uFF1A`first_frame` \u4E3A\u9996\u5E27\uFF0C`end_frame` \u4E3A\u5C3E\u5E27\uFF1B\u5176\u4E2D\uFF1A\n    - \u5982\u56FE\u7247\u975E\u9996\u5E27\u6216\u5C3E\u5E27\uFF0C\u8BF7\u52FF\u914D\u7F6E `type` \u53C2\u6570\n    - \u6682\u65F6\u4E0D\u652F\u6301\u4EC5\u5C3E\u5E27\uFF0C\u5373\u6709\u5C3E\u5E27\u56FE\u65F6\u5FC5\u987B\u6709\u9996\u5E27\u56FE\n  - \u9996\u5E27\u6216\u9996\u5C3E\u5E27\u751F\u89C6\u9891\u65F6\uFF0C\u4E0D\u80FD\u4F7F\u7528\u89C6\u9891\u7F16\u8F91\u529F\u80FD"},{en:'Load with key:value, details as follows:\n```json\n"image_list":[\n  { "image_url": "image_url"},\n  { "image_url": "image_url" }\n]\n```',zh:'\u7528 key:value \u627F\u8F7D\uFF0C\u5982\u4E0B\uFF1A\n```json\n"image_list":[\n  { "image_url": "image_url"},\n  { "image_url": "image_url" }\n]\n```'},{en:`**Image Requirements:**
- Supports Base64 encoding or image URL (ensure accessibility)
- Formats: .jpg / .jpeg / .png
- File size: \u226410MB
- Dimensions: min 300px, aspect ratio 1:2.5 ~ 2.5:1`,zh:`**\u56FE\u7247\u8981\u6C42\uFF1A**
- \u652F\u6301\u4F20\u5165\u56FE\u7247Base64\u7F16\u7801\u6216\u56FE\u7247URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09
- \u683C\u5F0F\uFF1A.jpg / .jpeg / .png
- \u6587\u4EF6\u5927\u5C0F\uFF1A\u226410MB
- \u5C3A\u5BF8\uFF1A\u5BBD\u548C\u9AD8\u90FD\u4E0D\u5C0F\u4E8E300px\uFF0C\u5BBD\u9AD8\u6BD41:2.5 ~ 2.5:1`},{en:"",zh:`- \u53C2\u8003\u56FE\u7247\u6570\u91CF\u4E0E\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u548C\u53C2\u8003\u4E3B\u4F53\u7C7B\u578B\u6709\u5173\uFF0C\u5176\u4E2D\uFF1A
   - \u65E0\u53C2\u8003\u89C6\u9891+\u4EC5\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC77\uFF1B`},{en:`**Quantity Limits:**
- The number of reference images is related to the number and type of elements, where:
     - When there is no reference video and only multi-image elements, the sum of the number of reference images and multi-image elements must not exceed 7.
   - When there is no reference video but there is a video character element, the sum of the number of reference images and multi-image elements must not exceed 4.
  - When there is a reference video and only multi-image elements, the sum of the number of reference images and multi-image elements must not exceed 4.
- When using the \`kling-video-o1\` model, setting the start & end frame is not supported when there are more than two images in the array.`,zh:`**\u6570\u91CF\u9650\u5236\uFF1A**
- \u53C2\u8003\u56FE\u7247\u6570\u91CF\u4E0E\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u548C\u53C2\u8003\u4E3B\u4F53\u7C7B\u578B\u6709\u5173\uFF0C\u5176\u4E2D\uFF1A
   - \u65E0\u53C2\u8003\u89C6\u9891+\u4EC5\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC77\uFF1B
    - \u65E0\u53C2\u8003\u89C6\u9891+\u6709\u89C6\u9891\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC74\uFF1B
   - \u6709\u53C2\u8003\u89C6\u9891+\u4EC5\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC74\uFF1B
- \u4F7F\u7528\`kling-video-o1\`\u6A21\u578B\u65F6\uFF0C\u6570\u7EC4\u4E2D\u8D85\u8FC72\u5F20\u56FE\u7247\u65F6\uFF0C\u4E0D\u652F\u6301\u8BBE\u7F6E\u9996\u5C3E\u5E27`},{en:"- `image_url` parameter value must not be empty",zh:"- `image_url` \u53C2\u6570\u503C\u4E0D\u5F97\u4E3A\u7A7A"}],children:[{name:"image_url",type:"string",required:!0,description:{en:"Image URL or Base64",zh:"\u56FE\u7247 URL \u6216 Base64"}},{name:"type",type:"string",required:!1,description:{en:"Frame type: first_frame or end_frame",zh:"\u5E27\u7C7B\u578B\uFF1Afirst_frame \u4E3A\u9996\u5E27\uFF0Cend_frame \u4E3A\u5C3E\u5E27"},enum:["first_frame","end_frame"]}]},{name:"element_list",type:"array",required:!1,description:{en:"Reference Element List, based on element ID from element library.",zh:"\u4E3B\u4F53\u53C2\u8003\u5217\u8868\uFF0C\u57FA\u4E8E\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684ID\u914D\u7F6E\u3002"},notes:[{en:'- Load with key:value format as follows:\n```json\n"element_list":[\n  { "element_id": long },\n  { "element_id": long }\n]\n```',zh:'- \u7528 key:value \u627F\u8F7D\uFF0C\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n"element_list":[\n  { "element_id": long },\n  { "element_id": long }\n]\n```'},{en:"- The elements are categorized into video element (named as Video Character Elements) and image elements (named as Multi-Image Elements), each with distinct scopes of application. Please exercise caution in distinguishing between them.",zh:"- \u4E3B\u4F53\u5206\u4E3A\u89C6\u9891\u5B9A\u5236\u4E3B\u4F53\uFF08\u7B80\u79F0\uFF1A\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\uFF09\u548C\u56FE\u7247\u5B9A\u5236\u4E3B\u4F53\uFF08\u7B80\u79F0\uFF1A\u591A\u56FE\u4E3B\u4F53\uFF09\uFF0C\u9002\u7528\u8303\u56F4\u4E0D\u540C\uFF0C\u8BF7\u6CE8\u610F\u533A\u5206"},{en:`- The number of reference elements is related to factors such as the type of elements, the presence or absence of reference videos, and the number of reference images, among which:
  -  When generating videos using the start frame or the start & end frames, the \`kling-v3-omni model\` supports up to 3 elements.
  - When generating videos using the start & end frames, the \`kling-video-o1\` model does not support elements.
  - When there is no reference video and only multi-image element, the sum of the number of reference images and multi-image element must not exceed 7.
  - When there is no reference video and only the video character element is present, the number of video character elements should not exceed 3.
  - When there is no reference video and both video character elements and multi-image elements are present, the number of video character elements must not exceed 3, and the sum of the number of reference images and multi-image elements must not exceed 4.
  - When there is a reference video and only multi-image element, the sum of the number of reference images and multi-image element must not exceed 4.
  - When there is a reference video and only the video character elements, the number of video character elements must not exceed 1.
  - When there is a reference video, the use of video character elements is not supported.`,zh:`- \u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u4E0E\u4E3B\u4F53\u7C7B\u578B\u3001\u6709\u65E0\u53C2\u8003\u89C6\u9891\u3001\u53C2\u8003\u56FE\u7247\u6570\u91CF\u7B49\u56E0\u7D20\u6709\u5173\uFF0C\u5176\u4E2D\uFF1A
  - \u5F53\u4F7F\u7528\u9996\u5E27\u6216\u9996\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u65F6\uFF0C\`kling-v3-omni\`\u6A21\u578B\u6700\u591A\u652F\u63013\u4E2A\u4E3B\u4F53\uFF1B
  - \u5F53\u4F7F\u7528\u9996\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u65F6\uFF0C\`kling-video-o1\`\u6A21\u578B\u4E0D\u652F\u6301\u4E3B\u4F53\uFF1B
  - \u65E0\u53C2\u8003\u89C6\u9891+\u4EC5\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC77\uFF1B
  - \u65E0\u53C2\u8003\u89C6\u9891+\u4EC5\u6709\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u65F6\uFF0C\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u6570\u91CF\u4E0D\u5F97\u8D85\u8FC73\uFF1B
  - \u65E0\u53C2\u8003\u89C6\u9891+\u540C\u65F6\u6709\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u548C\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u6570\u91CF\u4E0D\u5F97\u8D85\u8FC73\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC74\uFF1B
  - \u6709\u53C2\u8003\u89C6\u9891+\u4EC5\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC74\uFF1B
  - \u6709\u53C2\u8003\u89C6\u9891\u65F6\uFF0C\u4E0D\u652F\u6301\u4F7F\u7528\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\uFF1B`},{en:"For more detailed information on the elements, please refer to: [Kling Element Library User Guide](/quickstart/klingai-element-library-3-user-guide).",zh:"\u66F4\u591A\u4E3B\u4F53\u4FE1\u606F\u8BE6\u89C1\uFF1A[\u53EF\u7075\u300C\u4E3B\u4F53\u5E93 3.0\u300D\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCXlb985uYAZ-c8NgyTv11X?identityId=2Cn18n4EIHT#section=h.ihbooeem1vo)\u3002"},{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}],children:[{name:"element_id",type:"long",required:!0,description:{en:"Element ID from element library",zh:"\u4E3B\u4F53\u5E93\u4E2D\u7684\u4E3B\u4F53 ID"}}]},{name:"video_list",type:"array",required:!1,description:{en:"Reference video could only be obtained through URL",zh:"\u53C2\u8003\u89C6\u9891\uFF0C\u901A\u8FC7URL\u65B9\u5F0F\u83B7\u53D6\u3002"},notes:[{en:"- It can serve as a feature reference video (feature) or as a video to be edited (base). By default, it is treated as a video to be edited (base). You can also choose to keep the original audio.\n  - Use the `refer_type` parameter to specify the type of reference video: `feature` for feature reference, `base` for video to be edited.\n  - Use the `keep_original_sound` parameter to choose whether to retain the original audio: `yes` to keep, `no` to discard. This parameter also applies to feature reference videos (`feature`).",zh:"- \u53EF\u4F5C\u4E3A\u7279\u5F81\u53C2\u8003\u89C6\u9891\uFF0C\u4E5F\u53EF\u4F5C\u4E3A\u5F85\u7F16\u8F91\u89C6\u9891\uFF0C\u9ED8\u8BA4\u4E3A\u5F85\u7F16\u8F91\u89C6\u9891\uFF1B\u53EF\u9009\u62E9\u6027\u4FDD\u7559\u89C6\u9891\u539F\u58F0\n  - \u901A\u8FC7 `refer_type` \u53C2\u6570\u533A\u5206\u53C2\u8003\u89C6\u9891\u7C7B\u578B\uFF1A`feature` \u4E3A\u7279\u5F81\u53C2\u8003\u89C6\u9891\uFF0C`base` \u4E3A\u5F85\u7F16\u8F91\u89C6\u9891\n  - \u901A\u8FC7 `keep_original_sound` \u53C2\u6570\u9009\u62E9\u662F\u5426\u4FDD\u7559\u89C6\u9891\u539F\u58F0\uFF1A`yes` \u4FDD\u7559\uFF0C`no` \u4E0D\u4FDD\u7559\uFF1B\u5BF9\u7279\u5F81\u53C2\u8003\u89C6\u9891\uFF08`feature`\uFF09\u4E5F\u751F\u6548"},{en:"- When using reference videos, the following parameter constraints apply:\n  - When the reference video is the base video to be edited, the first and last frames of the video cannot be defined; generating multi-shot videos is not supported, and the `multi_shot` parameter must be set to `false`.\n  - When the reference video is a feature reference video (`feature`), a multi-shot video can be generated through intelligent storyboarding, and the multiple shots are defined by the `prompt` parameter; at this time, the `shot_type` parameter needs to be set to `intelligence`.",zh:"- \u53C2\u8003\u89C6\u9891\u7528\u6CD5\u4E0E\u4F7F\u7528\u573A\u666F\u6709\u5173\uFF1A\n  - \u53C2\u8003\u89C6\u9891\u4E3A\u5F85\u7F16\u8F91\u89C6\u9891\uFF08`base`\uFF09\u65F6\uFF0C\u4E0D\u80FD\u5B9A\u4E49\u89C6\u9891\u9996\u5C3E\u5E27\uFF1B\u4E14\u4E0D\u652F\u6301\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\uFF0C`multi_shot` \u53C2\u6570\u9700\u4E3A `false`\n  - \u53C2\u8003\u89C6\u9891\u4E3A\u7279\u5F81\u53C2\u8003\u89C6\u9891\uFF08`feature`\uFF09\u65F6\uFF0C\u53EF\u901A\u8FC7\u667A\u80FD\u5206\u955C\u7684\u65B9\u5F0F\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\uFF0C\u591A\u955C\u5934\u901A\u8FC7 `prompt` \u53C2\u6570\u5B9A\u4E49\uFF1B\u6B64\u65F6\uFF0C`shot_type` \u53C2\u6570\u9700\u4E3A `intelligence`"},{en:"When there is a reference video, the `sound` parameter value can only be set to `off`.",zh:"\u6709\u53C2\u8003\u89C6\u9891\u65F6\uFF0Csound \u53C2\u6570\u503C\u53EA\u80FD\u4E3A off\u3002"},{en:'- Load with key:value format as follows:\n```json\n"video_list":[\n  { "video_url": "video_url", "refer_type": "base", "keep_original_sound": "yes" }\n]\n```',zh:'\u7528 key:value \u627F\u8F7D\uFF0C\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n"video_list":[\n  { "video_url": "video_url", "refer_type": "base", "keep_original_sound": "yes" }\n]\n```'},{en:`**Video Requirements:**
- Format: MP4/MOV only
- Duration: 3s\uFF5E15.5s, upper limit depends on model version (see Capability Map)
- Resolution: width and height: 700px\uFF5E4553px; and the area does not exceed 8294400
- Frame rate: 24-60fps (output will be 24fps)
- Max 1 video, size \u2264200MB, aspect ratio between 1:2.5 and 2.5:1`,zh:`**\u89C6\u9891\u8981\u6C42\uFF1A**
- \u683C\u5F0F\uFF1A\u4EC5\u652F\u6301 MP4/MOV
- \u65F6\u957F\uFF1A3s\uFF5E15.5s\uFF0C\u4E0A\u9650\u4E0E\u6A21\u578B\u7248\u672C\u6709\u5173\uFF0C\u8BE6\u89C1\u80FD\u529B\u5730\u56FE
- \u5206\u8FA8\u7387\uFF1A\u5BBD\u9AD8\u5C3A\u5BF8700px\uFF5E4553px\uFF0C\u9762\u79EF\u4E0D\u8D85\u8FC78294400
- \u5E27\u7387\uFF1A24-60fps\uFF08\u751F\u6210\u89C6\u9891\u65F6\u4F1A\u8F93\u51FA\u4E3A 24fps\uFF09
- \u81F3\u591A 1 \u6BB5\u89C6\u9891\uFF0C\u5927\u5C0F\u2264200MB\uFF0C\u5BBD\u9AD8\u6BD4 1:2.5 ~ 2.5:1`},{en:"- `video_url` parameter value must not be empty",zh:"- `video_url` \u53C2\u6570\u503C\u4E0D\u5F97\u4E3A\u7A7A"},{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}],children:[{name:"video_url",type:"string",required:!0,description:{en:"Video URL",zh:"\u89C6\u9891 URL"}},{name:"refer_type",type:"string",required:!1,default:"base",description:{en:"Reference type: feature (feature reference) or base (video to be edited)",zh:"\u53C2\u8003\u7C7B\u578B\uFF1Afeature\uFF08\u7279\u5F81\u53C2\u8003\u89C6\u9891\uFF09\u6216 base\uFF08\u5F85\u7F16\u8F91\u89C6\u9891\uFF09"},enum:["feature","base"],notes:[{en:"- `base` - Video Edit:\nEdit the video, such as add/remove/modify elements, change shot composition, angles, styles, colors, weather, etc.",zh:"- `base` - \u89C6\u9891\u7F16\u8F91\uFF1A\n\u4FEE\u6539\u89C6\u9891\uFF0C\u5982\u589E\u52A0/\u5220\u9664/\u4FEE\u6539\u5185\u5BB9\uFF08\u4E3B\u4F53/\u80CC\u666F/\u5C40\u90E8/\u89C6\u9891\u98CE\u683C/\u7269\u4F53\u989C\u8272/\u5929\u6C14\u7B49\uFF09\uFF0C\u5207\u6362\u666F\u522B/\u89C6\u89D2\u3002"},{en:"- `feature` - Video Reference:\nReference video content to generate next/previous shot, or reference video style/camera movement.",zh:"- `feature` - \u89C6\u9891\u53C2\u8003\uFF1A\n\u53C2\u8003\u89C6\u9891\u5185\u5BB9\u751F\u6210\u4E0B\u4E00\u4E2A\u955C\u5934/\u4E0A\u4E00\u4E2A\u955C\u5934\uFF0C\u6216\u8005\u53C2\u8003\u89C6\u9891\u7684\u98CE\u683C/\u8FD0\u955C\u65B9\u5F0F\u8FDB\u884C\u89C6\u9891\u751F\u6210\u3002"}]},{name:"keep_original_sound",type:"string",required:!1,description:{en:"Keep original sound: yes to keep, no to discard",zh:"\u4FDD\u7559\u539F\u58F0\uFF1Ayes \u4FDD\u7559\uFF0Cno \u4E0D\u4FDD\u7559"},enum:["yes","no"]}]},{name:"sound",type:"string",required:!1,default:"off",description:{en:"Whether to generate sound simultaneously when generating videos.",zh:"\u751F\u6210\u89C6\u9891\u65F6\u662F\u5426\u540C\u65F6\u751F\u6210\u58F0\u97F3\u3002"},enum:["on","off"],notes:[{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"mode",type:"string",required:!1,default:"pro",description:{en:"Video generation mode",zh:"\u751F\u6210\u89C6\u9891\u7684\u6A21\u5F0F"},enum:["std","pro","4k"],notes:[{en:"- `std`: Standard Mode, basic mode, cost-effective. The output video resolution is 720P.\n- `pro`: Professional Mode, generates videos use longer duration but higher quality video output. The output video resolution is 1080P.\n- `4k`: 4K Mode, generates videos use longer duration but higher quality video output. The output video resolution is 4K.",zh:"- `std`\uFF1A\u6807\u51C6\u6A21\u5F0F\uFF08\u6807\u51C6\uFF09\uFF0C\u57FA\u7840\u6A21\u5F0F\uFF0C\u6027\u4EF7\u6BD4\u9AD8\uFF0C\u8F93\u51FA\u89C6\u9891\u5206\u8FA8\u7387\u4E3A720P\u3002\n- `pro`\uFF1A\u4E13\u5BB6\u6A21\u5F0F\uFF08\u9AD8\u54C1\u8D28\uFF09\uFF0C\u9AD8\u8868\u73B0\u6A21\u5F0F\uFF0C\u751F\u6210\u89C6\u9891\u8D28\u91CF\u66F4\u4F73\uFF0C\u8F93\u51FA\u89C6\u9891\u5206\u8FA8\u7387\u4E3A1080P\u3002\n- `4k`\uFF1A4K\u6A21\u5F0F\uFF0C\u9AD8\u8868\u73B0\uFF08\u540Cpro\uFF09\uFF0C\u751F\u6210\u89C6\u9891\u8D28\u91CF\u66F4\u4F73\uFF0C\u8F93\u51FA\u89C6\u9891\u5206\u8FA8\u7387\u4E3A4K\u3002"},{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"aspect_ratio",type:"string",required:!1,description:{en:"Aspect ratio of generated video frame (width:height)",zh:"\u751F\u6210\u89C6\u9891\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09"},enum:["16:9","9:16","1:1"],notes:[{en:"- This parameter is required when NOT using first-frame reference or video editing function.",zh:"- \u672A\u4F7F\u7528\u9996\u5E27\u53C2\u8003\u6216\u89C6\u9891\u7F16\u8F91\u529F\u80FD\u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B\u3002"}]},{name:"duration",type:"string",required:!1,default:"5",description:{en:"Video duration in seconds",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4Ds"},enum:["3","4","5","6","7","8","9","10","11","12","13","14","15"],notes:[{en:'- When using the video editing function ("refer_type": "base"), the output result is the same as the duration of the incoming video, and the current parameter is invalid. Calculate billing by rounding the input video duration to the nearest integer.',zh:'- \u4F7F\u7528\u89C6\u9891\u7F16\u8F91\u529F\u80FD\uFF08"refer_type":"base"\uFF09\u65F6\uFF0C\u8F93\u51FA\u7ED3\u679C\u4E0E\u4F20\u5165\u89C6\u9891\u65F6\u957F\u76F8\u540C\uFF0C\u6B64\u65F6\u5F53\u524D\u53C2\u6570\u65E0\u6548\uFF1B\u6B64\u65F6\uFF0C\u6309\u8F93\u5165\u89C6\u9891\u65F6\u957F\u56DB\u820D\u4E94\u5165\u53D6\u6574\u8BA1\u91CF\u8BA1\u8D39'},{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"Callback notification URL for task result. If configured, server will actively notify when task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- For specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID defined by user.",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\u3002"},notes:[{en:"- Will not overwrite system-generated task ID, but supports querying task by this ID.",zh:"- \u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]}],responseExample:{zh:`{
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
  "request_id": "string", // Request ID, generated by the system, is used for tracking requests and troubleshooting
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
  --url https://api-beijing.klingai.com/v1/videos/omni-video \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
  "model_name": "kling-video-o1",
  "prompt": "\u8BA9<<<image_1>>>\u4E2D\u7684\u4EBA\u7269\u5411\u955C\u5934\u6325\u624B",
  "image_list": [
    {
      "image_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png"
    }
  ],
  "duration": "5",
  "mode": "pro",
  "aspect_ratio": "16:9",
  "callback_url": "",
  "external_task_id": ""
}'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/videos/omni-video \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
  "model_name": "kling-video-o1",
  "prompt": "Make the person in <<<image_1>>> wave to the camera",
  "image_list": [
    {
      "image_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png"
    }
  ],
  "duration": "5",
  "mode": "pro",
  "aspect_ratio": "16:9",
  "callback_url": "",
  "external_task_id": ""
}'`}}]},{id:"query-omni-video",method:"GET",path:"/v1/videos/omni-video/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},description:{en:"Query the status and result of a single task by ID.",zh:"\u901A\u8FC7 ID \u67E5\u8BE2\u5355\u4E2A\u4EFB\u52A1\u7684\u72B6\u6001\u548C\u7ED3\u679C\u3002"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"Task ID for video generation task. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u89C6\u9891\u751F\u6210\u7684\u4EFB\u52A1ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:"Request path parameter, fill the value directly in the request path. Choose either task_id OR external_task_id for querying.",zh:"\u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D\uFF0C\u4E0Eexternal_task_id\u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom Task ID for video generation task. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u89C6\u9891\u751F\u6210\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:"The external_task_id provided when creating the task. Choose either task_id OR external_task_id for querying.",zh:"\u521B\u5EFA\u4EFB\u52A1\u65F6\u586B\u5199\u7684external_task_id\uFF0C\u4E0Etask_id\u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00\u3002"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "watermark_info": {
      "enabled": boolean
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
    "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" //\u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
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
  "request_id": "string", // Request ID, generated by the system, is used for tracking requests and troubleshooting
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status message, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
    "task_info": { //Task creation parameters
      "external_task_id": "string" //User-defined task ID
    },
    "task_result": {
      "videos": [
        {
          "id": "string", // Generated video ID; globally unique
          "url": "string", // Generated video URL, anti-leech format (Please note that for security purposes, generated images/videos will be deleted after 30 days. Please save them promptly.)
          "watermark_url": "string", // Watermarked video download URL, anti-leech format
          "duration": "string" //Total video duration, unit: s (seconds)
        }
      ]
    },
    "watermark_info": {
      "enabled": boolean
    },
    "final_unit_deduction": "string", // Final unit deduction for the task
    "final_balance_deduction": {
      "quota": "string"
    },
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
    "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url https://api-beijing.klingai.com/v1/videos/omni-video/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/videos/omni-video/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-omni-video-list",method:"GET",path:"/v1/videos/omni-video",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},description:{en:"Query a list of tasks with pagination.",zh:"\u5206\u9875\u67E5\u8BE2\u4EFB\u52A1\u5217\u8868\u3002"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 500]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "task_info": { //\u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
        "external_task_id": "string" //\u4EFB\u52A1ID\uFF0C\u5BA2\u6237\u81EA\u5B9A\u4E49\u751F\u6210\uFF0C\u4E0Etask_id\u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00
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
  "request_id": "string", // Request ID, generated by the system, is used for tracking requests and troubleshooting
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
      "task_status_msg": "string", // Task status message, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "task_info": { //Task creation parameters
        "external_task_id": "string" //User-defined task ID, choose either task_id or external_task_id for querying
      },
      "task_result": {
        "videos": [
          {
            "id": "string", // Generated video ID; globally unique
            "url": "string", // Generated video URL, anti-leech format (Please note that for security purposes, generated images/videos will be deleted after 30 days. Please save them promptly.)
            "watermark_url": "string", // Watermarked video download URL, anti-leech format
            "duration": "string" //Total video duration, unit: s (seconds)
          }
        ]
      },
      "watermark_info": {
        "enabled": boolean
      },
      "final_unit_deduction": "string", // Final unit deduction for the task
      "final_balance_deduction": {
        "quota": "string"
      },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
      "updated_at": 1722769557708 //Task update time, Unix timestamp, unit: ms
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/videos/omni-video?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/videos/omni-video?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]}]};export{e as apiData};
