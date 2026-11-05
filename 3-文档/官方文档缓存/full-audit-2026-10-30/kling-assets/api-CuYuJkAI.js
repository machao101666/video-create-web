const n=[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],t={en:"- Supported image formats: `.jpg / .jpeg / .png`",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 `.jpg / .jpeg / .png`"},e={en:"```sub-text2\nSupport varies by model version and video mode. See [Capability Map](/document-api/guides/capability-map/video) for details.\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1[\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"},i={title:{en:"Image to Video",zh:"\u56FE\u751F\u89C6\u9891"},endpoints:[{id:"create-image-to-video",method:"POST",path:"/v1/videos/image2video",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"```highlight-block\nPlease note that in order to maintain naming consistency, the original model field has been changed to model_name. Please use this field to specify the model version in the future. \nWe maintain backward compatibility. If you continue using the original model field, it will not affect API calls and will be equivalent to the default behavior when model_name is empty (i.e., calling the V1 model).\n```",zh:"```highlight-block\n\u8BF7\u60A8\u6CE8\u610F\uFF0C\u4E3A\u4E86\u4FDD\u6301\u547D\u540D\u7EDF\u4E00\uFF0C\u539F model \u5B57\u6BB5\u53D8\u66F4\u4E3A model_name \u5B57\u6BB5\uFF0C\u672A\u6765\u8BF7\u60A8\u4F7F\u7528\u8BE5\u5B57\u6BB5\u6765\u6307\u5B9A\u9700\u8981\u8C03\u7528\u7684\u6A21\u578B\u7248\u672C\u3002\n\u540C\u65F6\uFF0C\u6211\u4EEC\u4FDD\u6301\u4E86\u884C\u4E3A\u4E0A\u7684\u5411\u524D\u517C\u5BB9\uFF0C\u5982\u60A8\u7EE7\u7EED\u4F7F\u7528\u539F model \u5B57\u6BB5\uFF0C\u4E0D\u4F1A\u5BF9\u63A5\u53E3\u8C03\u7528\u6709\u4EFB\u4F55\u5F71\u54CD\u3001\u4E0D\u4F1A\u6709\u4EFB\u4F55\u5F02\u5E38\uFF0C\u7B49\u4EF7\u4E8E model_name \u4E3A\u7A7A\u65F6\u7684\u9ED8\u8BA4\u884C\u4E3A\uFF08\u5373\u8C03\u7528V1\u6A21\u578B\uFF09\n```"},headers:n,requestBody:[{name:"model_name",type:"string",required:!0,description:{en:"Model Name",zh:"\u6A21\u578B\u540D\u79F0"},enum:["kling-v2-5-turbo","kling-v2-6","kling-v3"]},{name:"image",type:"string",required:!1,description:{en:"Reference Image",zh:"\u53C2\u8003\u56FE\u50CF"},notes:[{en:"- Supports image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u8BF7\u786E\u4FDD\u60A8\u4F20\u9012\u7684\u6240\u6709\u56FE\u50CF\u6570\u636E\u53C2\u6570\u5747\u91C7\u7528Base64\u7F16\u7801\u683C\u5F0F\u3002\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},{en:"- Correct Base64 format:\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u6B63\u786E\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF1A\n```plaintext\niVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},{en:"- Incorrect Base64 format (with data: prefix):\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```",zh:"- \u9519\u8BEF\u7684 Base64 \u7F16\u7801\u53C2\u6570\uFF08\u5305\u542B data: \u524D\u7F00\uFF09\uFF1A\n```plaintext\ndata:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUA...\n```"},t,{en:"- File size: \u226410MB, dimensions: min 300px, aspect ratio: 1:2.5 ~ 2.5:1",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u4ECB\u4E8E 1:2.5 ~ 2.5:1 \u4E4B\u95F4"},{en:"- At least one of `image` or `image_tail` must be provided; both cannot be empty",zh:"- image \u53C2\u6570\u4E0E image_tail \u53C2\u6570\u81F3\u5C11\u4E8C\u9009\u4E00\uFF0C\u4E8C\u8005\u4E0D\u80FD\u540C\u65F6\u4E3A\u7A7A"},e]},{name:"image_tail",type:"string",required:!1,description:{en:"Reference Image - End frame control",zh:"\u53C2\u8003\u56FE\u50CF - \u5C3E\u5E27\u63A7\u5236"},notes:[{en:"- Supports image Base64 encoding or image URL (ensure accessibility)",zh:"- \u652F\u6301\u4F20\u5165\u56FE\u7247 Base64 \u7F16\u7801\u6216\u56FE\u7247 URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"- Important: When using Base64, do NOT add any prefix like `data:image/png;base64,`. Submit only the raw Base64 string.",zh:"- \u6CE8\u610F\uFF1A\u82E5\u60A8\u4F7F\u7528 Base64 \u65B9\u5F0F\uFF0C\u8BF7\u4E0D\u8981\u5728 Base64 \u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF08\u5982 `data:image/png;base64,`\uFF09\uFF0C\u76F4\u63A5\u4F20\u9012 Base64 \u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u5373\u53EF\u3002"},t,{en:"- File size: \u226410MB, dimensions: min 300px",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 10MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px"},{en:"- At least one of `image` or `image_tail` must be provided; both cannot be empty",zh:"- image \u53C2\u6570\u4E0E image_tail \u53C2\u6570\u81F3\u5C11\u4E8C\u9009\u4E00\uFF0C\u4E8C\u8005\u4E0D\u80FD\u540C\u65F6\u4E3A\u7A7A"},e]},{name:"multi_shot",type:"boolean",required:!1,default:"false",description:{en:"Whether to generate multi-shot video",zh:"\u662F\u5426\u751F\u6210\u591A\u955C\u5934\u89C6\u9891"},notes:[{en:"When true: the prompt parameter is invalid.",zh:"\u5F53\u524D\u53C2\u6570\u4E3A true \u65F6\uFF0Cprompt \u53C2\u6570\u65E0\u6548"},{en:"When false: the shot_type and multi_prompt parameters are invalid",zh:"\u5F53\u524D\u53C2\u6570\u4E3A false \u65F6\uFF0Cshot_type \u53C2\u6570\u53CA multi_prompt \u53C2\u6570\u65E0\u6548"}]},{name:"shot_type",type:"string",required:!1,description:{en:"Storyboard method",zh:"\u5206\u955C\u65B9\u5F0F"},enum:["customize","intelligence"],notes:[{en:"When multi_shot is true, this parameter is required",zh:"\u5F53 multi_shot \u53C2\u6570\u4E3A true \u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B"}]},{name:"prompt",type:"string",required:!1,description:{en:"Positive text prompt",zh:"\u6B63\u5411\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:"```highlight-block\nThe Omni model can achieve various capabilities through Prompt with elements, images, videos, and other content:\n- Specify elements/images/videos using <<<>>> format, e.g.: <<<element_1>>>, <<<image_1>>>, <<<video_1>>>\n- For detailed capabilities, see: [KLING Omni Model User Guide](/quickstart/klingai-video-o1-user-guide), [Kling VIDEO 3.0 Omni Model User Guide](/quickstart/klingai-video-3-omni-model-user-guide)\n```",zh:"```highlight-block\nOmni\u6A21\u578B\u53EF\u901A\u8FC7Prompt\u4E0E\u4E3B\u4F53\u3001\u56FE\u7247\u3001\u89C6\u9891\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B\uFF1A\n- \u901A\u8FC7<<<>>>\u7684\u683C\u5F0F\u6765\u6307\u5B9A\u67D0\u4E2A\u4E3B\u4F53\u3001\u56FE\u7247\u6216\u89C6\u9891\uFF0C\u5982\uFF1A<<<element_1>>>\u3001<<<image_1>>>\u3001<<<video_1>>>\n- \u80FD\u529B\u8303\u56F4\u8BE6\u89C1\u4F7F\u7528\u624B\u518C\uFF1A[\u53EF\u7075Omni\u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCg5xHvxDaE-jP2GcnaNc6O?identityId=2Cn18n4EIHT)\u3001[\u53EF\u7075\u89C6\u9891 3.0 Omni \u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQDPQ5RCKYKpTbz1poE88YSp?identityId=2Cn18n4EIHT)\n```"},{en:"- Cannot exceed 2500 characters",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"},{en:"- When multi_shot is false or shot_type is intelligence, this parameter must not be empty.",zh:"- \u5F53 multi_shot \u4E3A false \u6216 shot_type \u4E3A intelligence \u65F6\u4E0D\u5F97\u4E3A\u7A7A\u3002"},{en:"- Use `<<<voice_1>>>` to specify voice, with the sequence matching the voice_list parameter order",zh:"- \u7528 `<<<voice_1>>>` \u6765\u6307\u5B9A\u97F3\u8272\uFF0C\u5E8F\u53F7\u540C voice_list \u53C2\u6570\u6240\u5F15\u7528\u97F3\u8272\u7684\u6392\u5217\u987A\u5E8F"},{en:'- A video generation task can reference up to 2 voices; when specifying a voice, the sound parameter must be "on"',zh:"- \u4E00\u6B21\u89C6\u9891\u751F\u6210\u4EFB\u52A1\u81F3\u591A\u5F15\u7528 2 \u4E2A\u97F3\u8272\uFF1B\u6307\u5B9A\u97F3\u8272\u65F6\uFF0Csound \u53C2\u6570\u503C\u5FC5\u987B\u4E3A on"},{en:'- The simpler the syntax structure, the better. Example: `The man<<<voice_1>>> said: "Hello"`',zh:'- \u8BED\u6CD5\u7ED3\u6784\u8D8A\u7B80\u5355\u8D8A\u597D\uFF0C\u5982\uFF1A\u7537\u4EBA<<<voice_1>>>\u8BF4\uFF1A"\u4F60\u597D"'},{en:'- When voice_list is not empty and prompt references voice ID, the task will be billed as "with specified voice"',zh:'- \u5F53 voice_list \u53C2\u6570\u4E0D\u4E3A\u7A7A\u4E14 prompt \u53C2\u6570\u4E2D\u5F15\u7528\u97F3\u8272 ID \u65F6\uFF0C\u89C6\u9891\u751F\u6210\u4EFB\u52A1\u6309"\u6709\u6307\u5B9A\u97F3\u8272"\u8BA1\u91CF\u8BA1\u8D39'},e]},{name:"multi_prompt",type:"array",required:!1,description:{en:"Information about each storyboard, such as prompts and duration",zh:"\u5404\u5206\u955C\u4FE1\u606F\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u65F6\u957F\u7B49"},notes:[{en:`Define the shot sequence number, corresponding prompt word, and duration through the index, prompt, and duration parameters, where:
- Supports up to 6 storyboards, with a minimum of 1 storyboard.
- The maximum length of the prompt for each storyboard 512 characters.
- The duration of each storyboard should not exceed the total duration, but should not be less than 1.
- The sum of the durations of all storyboards equals the total duration of the current task.`,zh:`\u901A\u8FC7 index\u3001prompt\u3001duration \u5B9A\u4E49\u5206\u955C\u5E8F\u53F7\u53CA\u63D0\u793A\u8BCD\u3001\u65F6\u957F\u3002
- \u6700\u591A\u652F\u63016\u4E2A\u5206\u955C\uFF0C\u6700\u5C0F\u652F\u63011\u4E2A\u5206\u955C\uFF1B
- \u6BCF\u4E2A\u5206\u955C\u76F8\u5173\u5185\u5BB9\u7684\u6700\u5927\u957F\u5EA6\u4E0D\u8D85\u8FC7512\uFF1B
- \u6BCF\u4E2A\u5206\u955C\u7684\u65F6\u957F\u4E0D\u5927\u4E8E\u5F53\u524D\u4EFB\u52A1\u7684\u603B\u65F6\u957F\uFF0C\u4E0D\u5C0F\u4E8E1\uFF1B
- \u6240\u6709\u5206\u955C\u7684\u65F6\u957F\u4E4B\u548C\u7B49\u4E8E\u5F53\u524D\u4EFB\u52A1\u7684\u603B\u65F6\u957F;`},{en:`Load with key:value format as follows:
\`\`\`json
"multi_prompt":[
{"index":int,"prompt":"string","duration":"5"},
{"index":int,"prompt":"string","duration":"5"}
]`,zh:`\u7528key:value\u627F\u8F7D\uFF0C\u683C\u5F0F\u5982\u4E0B\uFF1A
\`\`\`json
"multi_prompt":[
{"index":int,"prompt":"string","duration":"5"},
{"index":int,"prompt":"string","duration":"5"}
]`},{en:"When multi_shot is true and shot_type is customize, this parameter is required.",zh:"\u5F53 multi_shot \u4E3A true \u4E14 shot_type \u4E3A customize \u65F6\u5F53\u524D\u53C2\u6570\u5FC5\u586B"}]},{name:"negative_prompt",type:"string",required:!1,description:{en:"Negative text prompt",zh:"\u8D1F\u5411\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:"- Cannot exceed 2500 characters",zh:"- \u4E0D\u80FD\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26"},{en:"- It is recommended to supplement negative prompt via negative sentences within positive prompts",zh:"- \u5EFA\u8BAE\u901A\u8FC7\u6B63\u5411\u63D0\u793A\u8BCD\u4E2D\u7684\u8D1F\u5411\u53E5\u5B50\u8865\u5145\u8D1F\u5411\u63D0\u793A\u4FE1\u606F"}]},{name:"element_list",type:"array",required:!1,description:{en:"Reference Element List, based on element ID from element library",zh:"\u53C2\u8003\u4E3B\u4F53\u5217\u8868\uFF0C\u57FA\u4E8E\u4E3B\u4F53\u5E93\u4E2D\u4E3B\u4F53\u7684 ID \u914D\u7F6E"},notes:[{en:"- Supports up to 3 reference elements",zh:"- \u6700\u591A\u652F\u6301 3 \u4E2A\u53C2\u8003\u4E3B\u4F53"},{en:"The elements are categorized into video customization element (named as Video Character Elements) and image customization elements (named as Multi-Image Elements), each with distinct scopes of application. Please exercise caution in distinguishing between them. See [Kling Element Library User Guide](/quickstart/klingai-element-library-3-user-guide).",zh:"\u4E3B\u4F53\u5206\u4E3A\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u548C\u591A\u56FE\u4E3B\u4F53\uFF0C\u9002\u7528\u8303\u56F4\u4E0D\u540C\u3002\u8BE6\u89C1 [\u53EF\u7075\u300C\u4E3B\u4F53\u5E93 3.0\u300D\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCXlb985uYAZ-c8NgyTv11X?identityId=2Cn18n4EIHT#section=h.ihbooeem1vo)\u3002"},{en:'- Load with key:value format as follows:\n```json\n"element_list":[\n  { "element_id": long },\n  { "element_id": long }\n]\n```',zh:'- \u7528 key:value \u627F\u8F7D\uFF0C\u683C\u5F0F\u5982\u4E0A\uFF1A\n```json\n"element_list":[\n  { "element_id": long },\n  { "element_id": long }\n]\n```'},e],children:[{name:"element_id",type:"long",required:!0,description:{en:"Element ID from element library",zh:"\u4E3B\u4F53\u5E93\u4E2D\u7684\u4E3B\u4F53 ID"}}]},{name:"voice_list",type:"array",required:!1,description:{en:"List of voices referenced when generating videos",zh:"\u751F\u6210\u89C6\u9891\u65F6\u6240\u5F15\u7528\u7684\u97F3\u8272\u7684\u5217\u8868"},notes:[{en:"- A video generation task can reference up to 2 voices",zh:"- \u4E00\u6B21\u89C6\u9891\u751F\u6210\u4EFB\u52A1\u81F3\u591A\u5F15\u7528 2 \u4E2A\u97F3\u8272"},{en:'- When voice_list is not empty and prompt references voice ID, the task will be billed as "with specified voice"',zh:'- \u5F53 voice_list \u53C2\u6570\u4E0D\u4E3A\u7A7A\u4E14 prompt \u53C2\u6570\u4E2D\u5F15\u7528\u97F3\u8272 ID \u65F6\uFF0C\u89C6\u9891\u751F\u6210\u4EFB\u52A1\u6309"\u6709\u6307\u5B9A\u97F3\u8272"\u8BA1\u91CF\u8BA1\u8D39'},{en:"- voice_id is returned through the voice customization API, or use system preset voices. See [Custom Voices API](/document-api/api/video/3-0-omni/voice-customization); NOT the voice_id of Lip-Sync API",zh:"- voice_id \u53C2\u6570\u503C\u901A\u8FC7\u97F3\u8272\u5B9A\u5236\u63A5\u53E3\u8FD4\u56DE\uFF0C\u4E5F\u53EF\u4F7F\u7528\u7CFB\u7EDF\u9884\u7F6E\u97F3\u8272\uFF0C[\u8BE6\u89C1\u97F3\u8272\u5B9A\u5236\u76F8\u5173API](/document-api/api/video/3-0-omni/voice-customization)\uFF1B\u975E\u5BF9\u53E3\u578B API \u7684 voice_id"},{en:"- element_list and voice_list are mutually exclusive and cannot coexist",zh:"- element_list \u4E0E voice_list \u4E92\u65A5\uFF0C\u4E0D\u80FD\u5171\u5B58"},{en:'Example:\n```json\n"voice_list":[\n  {"voice_id":"voice_id_1"},\n  {"voice_id":"voice_id_2"}\n]\n```',zh:'\u793A\u4F8B\uFF1A\n```json\n"voice_list":[\n  {"voice_id":"voice_id_1"},\n  {"voice_id":"voice_id_2"}\n]\n```'},{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"sound",type:"string",required:!1,default:"off",description:{en:"Whether to generate sound when generating video",zh:"\u751F\u6210\u89C6\u9891\u65F6\u662F\u5426\u540C\u65F6\u751F\u6210\u58F0\u97F3"},enum:["on","off"],notes:[{en:"```sub-text2\nThe support range for different model versions and video modes varies. For details, see [Capability Map](/document-api/guides/capability-map/video)\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1 [\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"mode",type:"string",required:!1,default:"std",description:{en:"Video generation mode",zh:"\u751F\u6210\u89C6\u9891\u7684\u6A21\u5F0F"},enum:["std","pro","4k"],notes:[{en:"- `std`: Standard Mode, basic mode, cost-effective. The output video resolution is 720P.\n- `pro`: Professional Mode, generates videos use longer duration but higher quality video output. The output video resolution is 1080P.\n- `4k`: 4K Mode, generates videos use longer duration but higher quality video output. The output video resolution is 4K.",zh:"- `std`\uFF1A\u6807\u51C6\u6A21\u5F0F\uFF08\u6807\u51C6\uFF09\uFF0C\u57FA\u7840\u6A21\u5F0F\uFF0C\u6027\u4EF7\u6BD4\u9AD8\uFF0C\u8F93\u51FA\u89C6\u9891\u5206\u8FA8\u7387\u4E3A720P\u3002\n- `pro`\uFF1A\u4E13\u5BB6\u6A21\u5F0F\uFF08\u9AD8\u54C1\u8D28\uFF09\uFF0C\u9AD8\u8868\u73B0\u6A21\u5F0F\uFF0C\u751F\u6210\u89C6\u9891\u8D28\u91CF\u66F4\u4F73\uFF0C\u8F93\u51FA\u89C6\u9891\u5206\u8FA8\u7387\u4E3A1080P\u3002\n- `4k`\uFF1A4K\u6A21\u5F0F\uFF0C\u9AD8\u8868\u73B0\uFF08\u540Cpro\uFF09\uFF0C\u751F\u6210\u89C6\u9891\u8D28\u91CF\u66F4\u4F73\uFF0C\u8F93\u51FA\u89C6\u9891\u5206\u8FA8\u7387\u4E3A4K\u3002"},e]},{name:"duration",type:"string",required:!1,default:"5",description:{en:"Video duration in seconds",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4D s"},enum:["3","4","5","6","7","8","9","10","11","12","13","14","15"],notes:[{en:"```sub-text2\nSupport varies by model version and video mode. See [Capability Map](/document-api/guides/capability-map/video) for details.\n```",zh:"```sub-text2\n\u4E0D\u540C\u6A21\u578B\u7248\u672C\u3001\u89C6\u9891\u6A21\u5F0F\u652F\u6301\u8303\u56F4\u4E0D\u540C\uFF0C\u8BE6\u89C1[\u80FD\u529B\u5730\u56FE](/document-api/guides/capability-map/video)\n```"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'- Defined by the enabled parameter, format: \n```json\n  "watermark_info": { "enabled": boolean } \n```',zh:'- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53\u683C\u5F0F\u5982\u4E0B\uFF1A\n```json\n "watermark_info": { "enabled": boolean } \n```'},{en:"- true: generate watermarked result, false: do not generate",zh:"- true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}]},{name:"callback_url",type:"string",required:!1,description:{en:"Callback notification URL for task result. If configured, server will notify when task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- For specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- Will not overwrite system-generated task ID, but supports querying task by this ID",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Must be unique within a single user account",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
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
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit ms
    "updated_at": 1722769557708 // Task update time, Unix timestamp, unit ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location --request POST 'https://api-beijing.klingai.com/v1/videos/image2video' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
    "model_name": "kling-v2-6",
    "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-2.png",
    "image_tail": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png",
    "prompt": "\u955C\u5934\u62C9\u8FDC\uFF0C\u5973\u751F\u5FAE\u7B11",
    "negative_prompt": "",
    "duration": "5",
    "mode": "pro",
    "sound": "off",
    "callback_url": "",
    "external_task_id": ""
}'`,en:`curl --location --request POST 'https://api-singapore.klingai.com/v1/videos/image2video' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
    "model_name": "kling-v2-6",
    "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-2.png",
    "image_tail": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png",
    "prompt": "Camera zooms out, the girl smiles",
    "negative_prompt": "",
    "duration": "5",
    "mode": "pro",
    "sound": "off",
    "callback_url": "",
    "external_task_id": ""
}'`}}]},{id:"query-image-to-video-single",method:"GET",path:"/v1/videos/image2video/{id}",title:{en:"Query Task (Single)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5355\u4E2A\uFF09"},headers:n,pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"Task ID for image to video. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u56FE\u751F\u89C6\u9891\u7684\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:"- Request path parameter, fill value directly in request path",zh:"- \u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D"},{en:"- Choose one between task_id and external_task_id for querying",zh:"- \u4E0E external_task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID for image to video. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u56FE\u751F\u89C6\u9891\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u4F5C\u4E3A {id} \u8DEF\u5F84\u53C2\u6570\u3002"},notes:[{en:"- The external_task_id provided when creating the task",zh:"- \u521B\u5EFA\u4EFB\u52A1\u65F6\u586B\u5199\u7684 external_task_id"},{en:"- Choose one between task_id and external_task_id for querying",zh:"- \u4E0E task_id \u4E24\u79CD\u67E5\u8BE2\u65B9\u5F0F\u4E8C\u9009\u4E00"}]}],responseExample:{zh:`{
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
          "url": "string", // \u751F\u6210\u89C6\u9891\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string", // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          "duration": "string" // \u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
        }
      ]
    },
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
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
    "watermark_info": {
      "enabled": boolean
    },
    "task_result": {
      "videos": [
        {
          "id": "string", // Generated video ID; globally unique
          "url": "string", // URL for generating videos (To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
          "watermark_url": "string", // Watermarked video download URL, anti-leech format
          "duration": "string" // Total video duration, unit: s
        }
      ]
    },
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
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
  --url https://api-beijing.klingai.com/v1/videos/image2video/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url https://api-singapore.klingai.com/v1/videos/image2video/{task_id} \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-image-to-video-list",method:"GET",path:"/v1/videos/image2video",title:{en:"Query Task (List)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u5217\u8868\uFF09"},headers:n,queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"- Value range: [1, 1000]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"- Value range: [1, 500]",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A[1, 500]"}]}],responseExample:{zh:`{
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
  --url 'https://api-beijing.klingai.com/v1/videos/image2video?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/videos/image2video?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]}]};export{i as apiData};
