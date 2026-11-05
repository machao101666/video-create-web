import{c as e,d as n,a as t}from"./query-task-endpoints-BaBh8lnN.js";const i={title:{en:"Motion Control",zh:"\u52A8\u4F5C\u63A7\u5236"},endpoints:[{id:"create-motion-control",method:"POST",path:"/motion-control/kling-3.0",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:n,requestBody:[{name:"contents",type:"array",required:!0,description:{en:"Reference input collection (prompt, appearance reference image, motion reference video, Element)",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u5F62\u8C61\u53C2\u8003\u56FE\u3001\u52A8\u4F5C\u53C2\u8003\u89C6\u9891\u3001\u4E3B\u4F53"},notes:[{en:"- The reference format is as follows, and the parameter description is detailed in the following text:",zh:"- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A"},{en:`\`\`\`json
"contents": [
  {
    "type": "prompt",
    "text": "string"
  },
  {
    "type": "image",
    "url": "string"
  },
  {
    "type": "video",
    "url": "string"
  },
  {
    "type": "element",
    "element_id": "string",
    "id": "string"
  }
]
\`\`\``,zh:`\`\`\`json
"contents": [
  {
    "type": "prompt",
    "text": "string"
  },
  {
    "type": "image",
    "url": "string"
  },
  {
    "type": "video",
    "url": "string"
  },
  {
    "type": "element",
    "element_id": "string",
    "id": "string"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Input type. Supports: prompt, appearance reference image, motion reference video, Element",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u5F62\u8C61\u53C2\u8003\u56FE\u3001\u52A8\u4F5C\u53C2\u8003\u89C6\u9891\u3001\u53C2\u8003\u4E3B\u4F53"},enum:["prompt","image","video","element"],notes:[{en:"- Enum values: prompt, image, video, element; where:\n  - `prompt`: Prompt identifier.\n  - `image`: Appearance reference image identifier.\n  - `video`: Motion reference video identifier.\n  - `element`: Element identifier.",zh:"- \u679A\u4E3E\u503C\uFF1Aprompt\u3001image\u3001video\u3001element\uFF1B\u5176\u4E2D\uFF1A\n  - `prompt`\uFF1A\u63D0\u793A\u8BCD\u7D20\u6750\u6807\u8BC6\u3002\n  - `image`\uFF1A\u5F62\u8C61\u53C2\u8003\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `video`\uFF1A\u52A8\u4F5C\u53C2\u8003\u89C6\u9891\u7D20\u6750\u6807\u8BC6\u3002\n  - `element`\uFF1A\u53C2\u8003\u4E3B\u4F53\u7D20\u6750\u6807\u8BC6\u3002"}],enumDescriptions:[{value:"prompt",description:{en:"The prompt can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:'- You can add elements to the screen and achieve motion effects through prompt. Please refer to the ["Motion Control" user guide](/quickstart/motion-control-user-guide) for details.',zh:"- \u53EF\u901A\u8FC7\u63D0\u793A\u8BCD\u4E3A\u753B\u9762\u589E\u52A0\u5143\u7D20\u3001\u5B9E\u73B0\u8FD0\u955C\u6548\u679C\u7B49\uFF0C\u8BE6\u89C1[\u53EF\u7075\u300C\u52A8\u4F5C\u63A7\u5236\u300D\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQAl5y8xNSkr0iYUS8-bpGvP?identityId=2Cn18n4EIHT#section=h.xtmfpd68o18)\u3002"},{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "prompt", // input type, fixed parameter value: prompt; required\n  "text": "string" // Text prompt, which can include positive and negative descriptions, with content not exceeding 2500 characters; required\n}\n```',zh:'```json\n{\n  "type": "prompt", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aprompt\uFF1B\u5FC5\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0\uFF0C\u5185\u5BB9\u4E0D\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'}]},{value:"image",description:{en:"Appearance reference image. The generated video's characters follow the reference image",zh:"\u53C2\u8003\u56FE\u7247\u7C7B\u7D20\u6750\u76F8\u5173\u53C2\u6570\uFF0C\u751F\u6210\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u3001\u80CC\u666F\u7B49\u5143\u7D20\u5747\u4EE5\u53C2\u8003\u56FE\u4E3A\u51C6"},notes:[{en:`- Image requirements:
  - Character proportions should match the reference video as closely as possible. Avoid driving a half-body character with full-body motion.
  - The character's upper body or full body and head must be clearly visible, unobstructed.
  - Avoid extreme orientations (e.g., upside down, lying flat). The character must not occupy too small a proportion of the frame.
  - Supports realistic and stylized characters (humans, humanoid animals, some pure animals, characters with humanoid body proportions).`,zh:`- \u56FE\u7247\u5185\u5BB9\u9700\u6EE1\u8DB3\u4EE5\u4E0B\u8981\u6C42\uFF1A
  - \u56FE\u7247\u4E2D\u4EBA\u7269\u6BD4\u4F8B\u5C3D\u91CF\u4E0E\u53C2\u8003\u89C6\u9891\u4E2D\u4EBA\u7269\u6BD4\u4F8B\u4E00\u81F4\uFF0C\u5C3D\u91CF\u907F\u514D\u5168\u8EAB\u52A8\u4F5C\u9A71\u52A8\u534A\u8EAB\u4EBA\u7269\u8FDB\u884C\u751F\u6210\u3002
  - \u4EBA\u7269\u9700\u8981\u9732\u51FA\u6E05\u6670\u7684\u4E0A\u534A\u8EAB\u6216\u5168\u8EAB\u7684\u80A2\u4F53\u53CA\u5934\u90E8\uFF0C\u907F\u514D\u906E\u6321\u3002
  - \u753B\u9762\u4E2D\u4EBA\u7269\u907F\u514D\u5B58\u5728\u6781\u7AEF\u671D\u5411\uFF0C\u6BD4\u5982\u5012\u7ACB\u3001\u5E73\u5367\u7B49\u3002\u4EBA\u7269\u5360\u753B\u9762\u6BD4\u4F8B\u4E0D\u5F97\u592A\u4F4E\u3002
  - \u652F\u6301\u771F\u5B9E/\u98CE\u683C\u5316\u7684\u89D2\u8272\uFF08\u5305\u62EC\u4EBA\u7269/\u7C7B\u4EBA\u52A8\u7269/\u90E8\u5206\u7EAF\u52A8\u7269/\u90E8\u5206\u7C7B\u4EBA\u80A2\u4F53\u6BD4\u4F8B\u7684\u89D2\u8272\uFF09\u3002`},{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "image", // Reference image input identifier, fixed parameter value: image; required\n  "url": "string", // The content of the input can be provided via URL or Base64; simply fill in the relevant information; required\n}\n```',zh:'```json\n{\n  "type": "image", // \u53C2\u8003\u56FE\u7D20\u6750\u6807\u8BC6\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aimage\uFF1B\u5FC5\u586B\n  "url": "string", // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Image format support: .jpg, .jpeg, .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301.jpg / .jpeg / .png"},{en:"- The size of the image file cannot exceed 50MB",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC750MB"},{en:"- The width and height of the image must be no less than 300px, and the aspect ratio of the image should fall within the range of 1:2.5 to 2.5:1",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u57281:2.5 ~ 2.5:1\u4E4B\u95F4"}]},{value:"video",description:{en:"Motion reference video parameters: the character's motion in the generated video will be consistent with the reference video",zh:"\u52A8\u4F5C\u53C2\u8003\u89C6\u9891\u7D20\u6750\u76F8\u5173\u53C2\u6570\uFF0C\u751F\u6210\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u52A8\u4F5C\u4E0E\u53C2\u8003\u89C6\u9891\u4E00\u81F4"},notes:[{en:`- The video content must meet the following requirements:
  - The character's upper body or full body must be clearly visible, including all limbs and the head. Avoid occlusion.
  - It is recommended to upload a motion video with one person. If there are two or more people, the motion of the character occupying the largest proportion of the frame will be used for generation.
  - Real-person motion is recommended. Some stylized characters or humanoids with acceptable limb proportions may also be supported.
  - The motion video should be a continuous single take, with the character always appearing in the frame. Avoid cuts, camera movement, etc.; otherwise, the video may be trimmed.
  - Avoid overly fast motions. Relatively smooth and stable motions usually produce better results.`,zh:`- \u89C6\u9891\u5185\u5BB9\u9700\u6EE1\u8DB3\u4EE5\u4E0B\u8981\u6C42\uFF1A
  - \u4EBA\u7269\u9700\u8981\u9732\u51FA\u6E05\u6670\u7684\u4E0A\u534A\u8EAB\u6216\u5168\u8EAB\u7684\u5168\u90E8\u80A2\u4F53\u53CA\u5934\u90E8\uFF0C\u907F\u514D\u906E\u6321\u3002
  - \u5EFA\u8BAE\u4E0A\u4F201\u4EBA\u52A8\u4F5C\u89C6\u9891\uFF0C2\u4EBA\u53CA\u4EE5\u4E0A\u4F1A\u53D6\u753B\u9762\u5360\u6BD4\u6700\u5927\u7684\u4EBA\u7269\u52A8\u4F5C\u8FDB\u884C\u751F\u6210\u3002
  - \u63A8\u8350\u4F7F\u7528\u771F\u4EBA\u52A8\u4F5C\uFF0C\u90E8\u5206\u98CE\u683C\u5316\u7684\u4EBA\u7269/\u7C7B\u4EBA\u80A2\u4F53\u6BD4\u4F8B\u53EF\u4EE5\u901A\u8FC7\u3002
  - \u52A8\u4F5C\u89C6\u9891\u4E00\u955C\u5230\u5E95\uFF0C\u89D2\u8272\u59CB\u7EC8\u51FA\u73B0\u5728\u753B\u9762\u4E2D\uFF0C\u907F\u514D\u5207\u955C\u3001\u8FD0\u955C\u7B49\u3002\u5426\u5219\u4F1A\u88AB\u622A\u53D6\u3002
  - \u52A8\u4F5C\u907F\u514D\u8FC7\u5FEB\uFF0C\u76F8\u5BF9\u5E73\u7A33\u7684\u52A8\u4F5C\u751F\u6210\u6548\u679C\u66F4\u4F73\u3002`},{en:"- If the motion is difficult or fast, there is a certain probability that the generated result will be shorter than the uploaded video, because the model can only extract the valid motion duration for generation. Generation is possible as long as at least 3 seconds of usable continuous motion can be extracted. Deduction is calculated based on the output video duration.",zh:"- \u5982\u679C\u60A8\u7684\u52A8\u4F5C\u96BE\u5EA6\u6BD4\u8F83\u9AD8\u3001\u901F\u5EA6\u6BD4\u8F83\u5FEB\uFF0C\u6709\u4E00\u5B9A\u6982\u7387\u751F\u6210\u4E0D\u8DB3\u4E0A\u4F20\u89C6\u9891\u65F6\u957F\u7684\u7ED3\u679C\uFF0C\u56E0\u4E3A\u6A21\u578B\u53EA\u80FD\u63D0\u53D6\u6709\u6548\u52A8\u4F5C\u65F6\u957F\u8FDB\u884C\u751F\u6210\uFF0C\u6700\u77ED\u63D0\u53D6\u51FA3s\u53EF\u7528\u8FDE\u7EED\u52A8\u4F5C\u5373\u53EF\u751F\u6210\u3002\u79EF\u5206\u6263\u51CF\u8BA1\u7B97\u4EE5\u8F93\u51FA\u89C6\u9891\u65F6\u957F\u4E3A\u51C6\u3002"},{en:"- The system will validate the video content. If there is an issue, information such as an error code will be returned.",zh:"- \u7CFB\u7EDF\u4F1A\u6821\u9A8C\u89C6\u9891\u5185\u5BB9\uFF0C\u5982\u6709\u95EE\u9898\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F\u3002"},{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "string", // Input type, fixed value: video; Required.\n  "url": "string" // Material URL; Required.\n}\n```',zh:'```json\n{\n  "type": "string", // \u52A8\u4F5C\u53C2\u8003\u89C6\u9891\u7D20\u6750\u6807\u8BC6\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Avideo\uFF1B\u5FC5\u586B\n  "url": "string" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B\n}\n```'},{en:`- The minimum video duration is 3 seconds. The maximum duration depends on character_orientation:
  - When the character orientation is consistent with the character in the video, the video can be up to 30 seconds long.
  - When the character orientation is consistent with the character in the image, the video can be up to 10 seconds long.`,zh:`- \u89C6\u9891\u65F6\u957F\u4E0B\u9650\u4E0D\u77ED\u4E8E3\u79D2\uFF0C\u65F6\u957F\u4E0A\u9650\u4E0E\u4EBA\u7269\u671D\u5411\u53C2\u8003\uFF08character_orientation\uFF09\u6709\u5173\uFF1A
  - \u5F53\u4EBA\u7269\u671D\u5411\u4E0E\u89C6\u9891\u4E2D\u4EBA\u7269\u4E00\u81F4\u65F6\uFF0C\u89C6\u9891\u65F6\u957F\u6700\u957F\u53EF\u8FBE30\u79D2\u3002
  - \u5F53\u4EBA\u7269\u671D\u5411\u4E0E\u56FE\u7247\u4E2D\u4EBA\u7269\u4E00\u81F4\u65F6\uFF0C\u89C6\u9891\u65F6\u957F\u6700\u957F\u53EF\u8FBE10\u79D2\u3002`},{en:"- Supported video formats: .mp4 / .mov.",zh:"- \u89C6\u9891\u683C\u5F0F\u652F\u6301.mp4 / .mov\u3002"},{en:"- The video file size must not exceed 100 MB.",zh:"- \u89C6\u9891\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7100MB\u3002"},{en:"- The video width and height must be between 340 px inclusive and 3850 px inclusive.",zh:"- \u89C6\u9891\u5BBD\u9AD8\u5C3A\u5BF8\u9700\u4ECB\u4E8E340px\uFF08\u542B\uFF09\u548C3850px\uFF08\u542B\uFF09\u4E4B\u95F4\u3002"}]},{value:"element",description:{en:"Element reference input. Helps improve character consistency",zh:"\u53C2\u8003\u4E3B\u4F53\u76F8\u5173\u53C2\u6570\uFF0C\u53EF\u8F85\u52A9\u63D0\u5347\u4E3B\u4F53\u4E00\u81F4\u6027"},notes:[{en:"- Defined in JSON format, as follows:",zh:"- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A"},{en:'```json\n{\n  "type": "element", // Input type, fixed value: element; Required.\n  "element_id": "string", // Element ID, system-generated, returned by the Element API; Required.\n  "id": "string" // Input index ID, used to reference in prompt; must be unique within the task; Required.\n}\n```',zh:'```json\n{\n  "type": "element", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aelement\uFF1B\u5FC5\u586B\n  "element_id": "string", // \u4E3B\u4F53ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210\uFF0C\u901A\u8FC7\u67E5\u8BE2\u4E3B\u4F53\u76F8\u5173API\u8FD4\u56DE\uFF1B\u5FC5\u586B\n  "id": "string" // \u7D20\u6750\u7D22\u5F15ID\uFF0C\u7528\u4E8E\u5728prompt\u4E2D\u6307\u5B9A\uFF0C\u540C\u4EFB\u52A1\u4E2D\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u91CD\u590D\uFF1B\u5FC5\u586B\n}\n```'},{en:"- When using an Element, the generated video always follows the character orientation from the reference video.",zh:"- \u5F15\u7528\u4E3B\u4F53\u65F6\uFF0C\u751F\u6210\u7684\u89C6\u9891\u6682\u65F6\u53EA\u80FD\u53C2\u8003\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u671D\u5411\u3002"},{en:"- At most 1 element can be specified.",zh:"- \u6700\u591A\u6307\u5B9A1\u4E2A\u4E3B\u4F53\u3002"}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Output configuration related parameters, such as facial orientation, clarity, duration, etc",zh:"\u8F93\u51FA\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u9762\u90E8\u671D\u5411\u3001\u6E05\u6670\u5EA6\u3001\u65F6\u957F\u7B49"},children:[{name:"character_orientation",type:"string",required:!0,description:{en:"Character orientation in the generated video. Choose to match the image or the video",zh:"\u751F\u6210\u89C6\u9891\u4E2D\u4EBA\u7269\u7684\u671D\u5411\uFF0C\u53EF\u9009\u62E9\u4E0E\u56FE\u7247\u4E00\u81F4\u6216\u4E0E\u89C6\u9891\u4E00\u81F4"},enum:["image","video"],notes:[{en:"- Enum values: image, video, where:\n  - `image`: Matches the character orientation in the reference image. Reference video duration must not exceed 10s.\n  - `video`: Matches the character orientation in the reference video. Reference video duration must not exceed 30s.\n  - When using an Element, the generated video always follows the character orientation from the reference video.",zh:"- \u679A\u4E3E\u503C\uFF1Aimage\uFF0Cvideo\uFF0C\u5176\u4E2D\uFF1A\n  - `image`\uFF1A\u4E0E\u56FE\u7247\u4E2D\u4EBA\u7269\u671D\u5411\u4E00\u81F4\uFF1B\u6B64\u65F6\u53C2\u8003\u89C6\u9891\u65F6\u957F\u4E0D\u5F97\u8D85\u8FC710\u79D2\u3002\n  - `video`\uFF1A\u4E0E\u89C6\u9891\u4E2D\u4EBA\u7269\u671D\u5411\u4E00\u81F4\uFF1B\u6B64\u65F6\u53C2\u8003\u89C6\u9891\u65F6\u957F\u4E0D\u5F97\u8D85\u8FC730\u79D2\u3002\n  - \u5F15\u7528\u4E3B\u4F53\u65F6\uFF0C\u751F\u6210\u7684\u89C6\u9891\u6682\u65F6\u53EA\u80FD\u53C2\u8003\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u671D\u5411\u3002"}]},{name:"audio",type:"string",required:!1,default:"original",description:{en:"Whether to generate audio for the video",zh:"\u662F\u5426\u751F\u6210\u5E26\u6709\u58F0\u97F3\u7684\u89C6\u9891"},enum:["original","off"],notes:[{en:"- Enum values: original, off:\n  - `original`: The generated video retains the original sound of the reference video.\n  - `off`: The generated video has no audio.",zh:"- \u679A\u4E3E\u503C\uFF1Aoriginal\u3001off\uFF1B\u5176\u4E2D\uFF1A\n  - `original`\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4FDD\u7559\u53C2\u8003\u89C6\u9891\u539F\u58F0\u3002\n  - `off`\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4E0D\u542B\u6709\u58F0\u97F3\u3002"}]},{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The resolution of the generated video",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6"},enum:["720p","1080p"],notes:[{en:"- Enum values: 720p, 1080p:\n  - `720p`: Output video with a resolution of 720P.\n  - `1080p`: Output video with a resolution of 1080P.",zh:"- \u679A\u4E3E\u503C\uFF1A720p\u30011080p\u3002\u5176\u4E2D\uFF1A\n  - `720p`\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A720P\u7684\u89C6\u9891\u3002\n  - `1080p`\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A1080P\u7684\u89C6\u9891\u3002"}]}]},{name:"options",type:"object",required:!1,description:{en:"General configurations, such as callback address, whether to include watermark, etc",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49"},notes:[{en:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // Callback URL for task result notifications. If set, the server sends a callback when the task status changes. See "Callback Protocol" for the message schema.
  "external_task_id": "string", // Custom task ID, which can be used for querying and will not overwrite the system-generated task ID, must be unique within the scope of the account.
  "watermark_info": {
    "enabled": false // Whether to include a watermarked result. true = include watermark, false = no watermark. Default: false.
  }
}
\`\`\``,zh:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // \u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\uFF1B\u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1\u201CCallback\u534F\u8BAE\u201D
  "external_task_id": "string", // \u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u53EF\u7528\u4E8E\u67E5\u8BE2\uFF0C\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u9700\u5728\u8D26\u53F7\u8303\u56F4\u5185\u4FDD\u8BC1\u552F\u4E00\u6027
  "watermark_info": {
    "enabled": false // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse
  }
}
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback URL for task result notifications. If configured, the server sends a notification when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- See [Callback Protocol](/document-api/api/get-started/callbacks) for the message schema.",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Users can provide a Custom task ID, which does not overwrite the system-generated task ID. It can be used to query task status.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that the Custom task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:"- Controlled by the enabled parameter, the specific object format is as follows:",zh:"- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53object\u683C\u5F0F\u5982\u4E0B\uFF1A"},{en:'```json\n"watermark_info": {\n  "enabled": boolean // true includes watermark; false excludes watermark\n}\n```',zh:'```json\n"watermark_info": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermark is not supported at this time.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:e,codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/motion-control/kling-3.0' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data '{
    "contents": [
        {
            "type": "prompt",
            "text": "The girl is wearing a loose gray T-shirt and denim shorts"
        },
        {
            "type": "image",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/35d77e27300cf5e8995704cd858d759c.png"
        },
        {
            "type": "video",
            "url": "https://v4-kling.kechuangai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance_10s.mp4"
        }
    ],
    "settings": {
        "character_orientation": "video",
        "resolution": "1080p",
        "audio": "original"
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": ""
    }
}'`,en:`curl --location 'https://api-singapore.klingai.com/motion-control/kling-3.0' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data '{
    "contents": [
        {
            "type": "prompt",
            "text": "The girl is wearing a loose gray T-shirt and denim shorts"
        },
        {
            "type": "image",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/35d77e27300cf5e8995704cd858d759c.png"
        },
        {
            "type": "video",
            "url": "https://v4-kling.kechuangai.com/kcdn/cdn-kcdn112452/kling-qa-test/dance_10s.mp4"
        }
    ],
    "settings": {
        "character_orientation": "video",
        "resolution": "1080p",
        "audio": "original"
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": ""
    }
}'`}}]},...t("motion-control")]};export{i as apiData};
