import{c as e,d as n,a as t}from"./query-task-endpoints-BaBh8lnN.js";const i={title:{en:"Video Omni",zh:"\u89C6\u9891Omni"},endpoints:[{id:"create-omni-video",method:"POST",path:"/omni-video/kling-o1",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:n,requestBody:[{name:"contents",type:"array",required:!0,description:{en:"Reference input collection (prompts, images, Elements, videos, etc.)",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u3001\u4E3B\u4F53\u3001\u89C6\u9891\u7B49"},notes:[{en:"- The reference format is as follows, with detailed parameter descriptions provided below:",zh:"- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A"},{en:`\`\`\`json
"contents": [
  {
    "type": "prompt",
    "text": "string"
  },
  {
    "type": "first_frame",
    "url": "string",
    "id": "string"
  },
  {
    "type": "last_frame",
    "url": "string",
    "id": "string"
  },
  {
    "type": "refer_image",
    "url": "string",
    "id": "string"
  },
  {
    "type": "feature_video",
    "url": "string",
    "id": "string"
  },
  {
    "type": "base_video",
    "url": "string",
    "id": "string"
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
    "type": "first_frame",
    "url": "string",
    "id": "string"
  },
  {
    "type": "last_frame",
    "url": "string",
    "id": "string"
  },
  {
    "type": "refer_image",
    "url": "string",
    "id": "string"
  },
  {
    "type": "feature_video",
    "url": "string",
    "id": "string"
  },
  {
    "type": "base_video",
    "url": "string",
    "id": "string"
  },
  {
    "type": "element",
    "element_id": "string",
    "id": "string"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Input type. Supports: prompt, reference images, reference videos, Element",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u53C2\u8003\u56FE\u3001\u53C2\u8003\u89C6\u9891\u3001\u4E3B\u4F53"},enum:["prompt","first_frame","last_frame","refer_image","feature_video","base_video","element"],notes:[{en:"- Enum values: prompt, first_frame, last_frame, refer_image, feature_video, base_video, element; where:\n  - `prompt`: prompt word input identifier.\n  - `first_frame`: First-frame input identifier.\n  - `last_frame`: last frame input identifier.\n  - `refer_image`: element reference image input identifier.\n  - `feature_video`: feature reference video input identifier.\n  - `base_video`: base video input identifier.\n  - `element`: element input identifier.",zh:"- \u679A\u4E3E\u503C\uFF1Aprompt\u3001first_frame\u3001last_frame\u3001refer_image\u3001feature_video\u3001base_video\u3001element\uFF1B\u5176\u4E2D\uFF1A\n  - `prompt`\uFF1A\u63D0\u793A\u8BCD\u7D20\u6750\u6807\u8BC6\u3002\n  - `first_frame`\uFF1A\u9996\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `last_frame`\uFF1A\u5C3E\u5E27\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `refer_image`\uFF1A\u5143\u7D20\u53C2\u8003\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `feature_video`\uFF1A\u7279\u5F81\u53C2\u8003\u89C6\u9891\u7D20\u6750\u6807\u8BC6\u3002\n  - `base_video`\uFF1A\u5F85\u7F16\u8F91\u89C6\u9891\u7D20\u6750\u6807\u8BC6\u3002\n  - `element`\uFF1A\u4E3B\u4F53\u7D20\u6750\u6807\u8BC6\u3002"}],enumDescriptions:[{value:"prompt",description:{en:"The prompt can include positive and negative descriptions",zh:"\u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0"},notes:[{en:`- Defined in JSON format, as follows:

\`\`\`json
{
  "type": "prompt", // input type, fixed parameter value: prompt; required
  "text": "string" // Text prompt, which can include positive and negative descriptions, with a content not exceeding 2500 characters; required
}
\`\`\`

- The prompt can be templated to meet different video generation requirements:`,zh:`- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A

\`\`\`json
{
  "type": "prompt", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aprompt\uFF1B\u5FC5\u586B
  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0\uFF0C\u5185\u5BB9\u4E0D\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B
}
\`\`\`

- \u53EF\u5C06\u63D0\u793A\u8BCD\u6A21\u677F\u5316\u6765\u6EE1\u8DB3\u4E0D\u540C\u7684\u89C6\u9891\u751F\u6210\u9700\u6C42\uFF1A`},{en:`\`\`\`highlight-block
**The Kling O1 model can achieve various capabilities through prompt and other content.**

1. Specify an image, an Element, a video in the format of @xxx, such as @image_1, @Zhang, @video_1.

2. Avoid Element names that are substrings of each other, such as @Zhang and @ZhangSan.

3. Avoid using Element names that overlap with content in the prompt. For example, do not use @gmail as an Element name if the prompt contains "My email address is xxx@gmail.com".

4. For more information, please refer to: [Kling O1 Model User Guide](/quickstart/klingai-video-o1-user-guide).
\`\`\``,zh:`\`\`\`highlight-block
**\u53EF\u7075\u89C6\u9891O1\u6A21\u578B\u53EF\u901A\u8FC7Prompt\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B**

1. \u53EF\u901A\u8FC7@xxx\u7684\u683C\u5F0F\u6765\u6307\u5B9A\u67D0\u5F20\u56FE\u7247\u3001\u67D0\u4E2A\u4E3B\u4F53\u3001\u67D0\u4E2A\u89C6\u9891\uFF0C\u5982\uFF1A@image_1\u3001@Zhang\u3001@video_1\u3002

2. \u8BF7\u907F\u514D\u4E0D\u540C\u4E3B\u4F53\u540D\u79F0\u5B58\u5728\u5305\u542B\u5173\u7CFB\uFF0C\u5982\uFF1A@Zhang \u4E0E @ZhangSan\u3002

3. \u8BF7\u907F\u514D\u4E3B\u4F53\u540D\u79F0\u4E0EPrompt\u96F7\u540C\uFF0C\u5982\uFF1A@gmail \u4E0E xxx@gmail.com\u3002

4. \u66F4\u591A\u4FE1\u606F\u8BE6\u89C1\uFF1A[\u53EF\u7075 O1 \u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCg5xHvxDaE-jP2GcnaNc6O?identityId=2Cn18n4EIHT)\u3002
\`\`\``}]},{value:"first_frame / last_frame / refer_image",description:{en:"Image reference input parameters.",zh:"\u53C2\u8003\u56FE\u7247\u7C7B\u7D20\u6750\u76F8\u5173\u53C2\u6570\u3002"},notes:[{en:`- Images can be used as reference images for scenes, styles, etc., and can also be used as the first or last frame to generate videos.
- Defined in JSON format, as follows:

\`\`\`json
{
  "type": "string", // First-frame, last-frame, or reference image identifier. Must match enum values: first_frame, last_frame, refer_image; required
  "url": "string", // The input content can be provided through URL or base64; Simply fill in the relevant information directly; required
  "id": "string" // input index ID, used to specify in prompt, the current parameter cannot be duplicated in the same task; optional
}
\`\`\`

- Image format: .jpg, .jpeg, .png.
- The size of the image file cannot exceed 50MB.
- The width and height dimensions of the image should not be less than 300px, and the aspect ratio of the image should be between 1:2.5 and 2.5:1.
- Image quantity limits depend on the number and type of reference elements:
  - No reference video + multi-image elements: the total number of reference images and multi-image elements must not exceed 7.
  - With a reference video + multi-image elements: the total number of reference images and multi-image elements must not exceed 4.
- When an image is used as the first frame or last frame:
  - Only "first frame only" and "first + last frame" are supported. "Last frame only" is not supported yet.
  - When using both the first and last frames, no additional reference images can be added.`,zh:`- \u56FE\u7247\u53EF\u4F5C\u4E3A\u573A\u666F\u3001\u98CE\u683C\u7B49\u53C2\u8003\u56FE\uFF0C\u4E5F\u53EF\u4F5C\u4E3A\u9996\u5E27\u6216\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u3002
- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A

\`\`\`json
{
  "type": "string", // \u9996\u5E27\u56FE\u3001\u5C3E\u5E27\u56FE\u6216\u5143\u7D20\u53C2\u8003\u56FE\u7D20\u6750\u6807\u8BC6\uFF0C\u4F9D\u6B21\u5BF9\u5E94\u679A\u4E3E\u503C\uFF1Afirst_frame\u3001last_frame\u3001refer_image\uFF1B\u5FC5\u586B
  "url": "string", // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B
  "id": "string" // \u7D20\u6750\u7D22\u5F15ID\uFF0C\u7528\u4E8E\u5728prompt\u4E2D\u6307\u5B9A\uFF0C\u540C\u4EFB\u52A1\u4E2D\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u91CD\u590D\uFF1B\u9009\u586B
}
\`\`\`

- \u56FE\u7247\u683C\u5F0F\u652F\u6301.jpg / .jpeg / .png\u3002
- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC750MB\u3002
- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u57281:2.5 ~ 2.5:1\u4E4B\u95F4\u3002
- \u56FE\u7247\u6570\u91CF\u4E0A\u9650\u4E0E\u53C2\u8003\u4E3B\u4F53\u6570\u91CF\u548C\u53C2\u8003\u4E3B\u4F53\u7C7B\u578B\u6709\u5173\uFF0C\u5176\u4E2D\uFF1A
  - \u65E0\u53C2\u8003\u89C6\u9891+\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC77\u3002
  - \u6709\u53C2\u8003\u89C6\u9891+\u6709\u591A\u56FE\u4E3B\u4F53\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u591A\u56FE\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC74\u3002
- \u5F53\u56FE\u7247\u4F5C\u4E3A\u9996\u5E27\u6216\u5C3E\u5E27\u4F7F\u7528\u65F6\uFF1A
  - \u652F\u6301\u4EC5\u9996\u5E27\u548C\u9996\u5C3E\u5E27\uFF0C\u6682\u4E0D\u652F\u6301\u4EC5\u5C3E\u5E27\u3002
  - \u4F7F\u7528\u9996\u5C3E\u5E27\u65F6\uFF0C\u4E0D\u652F\u6301\u6DFB\u52A0\u66F4\u591A\u53C2\u8003\u56FE\u3002`}]},{value:"feature_video / base_video",description:{en:"Video reference input parameters.",zh:"\u53C2\u8003\u89C6\u9891\u7C7B\u7D20\u6750\u76F8\u5173\u53C2\u6570\u3002"},notes:[{en:`- Defined in JSON format, as follows:

\`\`\`json
{
  "type": "string", // Video identifier. Must match enum values: feature_video, base_video; required
  "url": "string", // input content can be provided through URLs; Simply fill in the relevant information directly; required
  "id": "string" // input index ID, used to specify in prompt, the current parameter cannot be duplicated in the same task; optional
}
\`\`\`

- Video format: .mp4, .mov.
- The video file size cannot exceed 200MB.
- The video duration should be between 3 seconds (inclusive) and 10 seconds (inclusive).
- The width and height dimensions of the video should be between 700px (inclusive) and 2160px (inclusive).
- Supported input frame rate: 24\u201360 fps. Generated videos use 24 fps.
- Add at most one reference video.
- When using a video as a feature reference video:
  - Only supports defining the first frame of the video, not the last frame.
- When a base video is used as a video to be edited:
  - Does not support defining the first or last frame of a video.`,zh:`- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A

\`\`\`json
{
  "type": "string", // \u89C6\u9891\u7D20\u6750\u6807\u8BC6\uFF0C\u89C6\u9891\u53EF\u4F5C\u4E3A\u7279\u5F81\u53C2\u8003\u89C6\u9891\uFF0C\u4E5F\u53EF\u4F5C\u4E3A\u5F85\u7F16\u8F91\u89C6\u9891\uFF0C\u4F9D\u6B21\u5BF9\u5E94\u679A\u4E3E\u503C\uFF1Afeature_video\u3001base_video\uFF1B\u5FC5\u586B
  "url": "string", // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B
  "id": "string" // \u7D20\u6750\u7D22\u5F15ID\uFF0C\u7528\u4E8E\u5728prompt\u4E2D\u6307\u5B9A\uFF0C\u540C\u4EFB\u52A1\u4E2D\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u91CD\u590D\uFF1B\u9009\u586B
}
\`\`\`

- \u89C6\u9891\u683C\u5F0F\u652F\u6301.mp4 / .mov\u3002
- \u89C6\u9891\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7200MB\u3002
- \u89C6\u9891\u65F6\u957F\u9700\u4ECB\u4E8E3\u79D2\uFF08\u542B\uFF09\u548C10\u79D2\uFF08\u542B\uFF09\u4E4B\u95F4\u3002
- \u89C6\u9891\u5BBD\u9AD8\u5C3A\u5BF8\u9700\u4ECB\u4E8E700px\uFF08\u542B\uFF09\u548C2160px\uFF08\u542B\uFF09\u4E4B\u95F4\u3002
- \u89C6\u9891\u5E27\u7387\u57FA\u4E8E24fps\uFF5E60fps\uFF08\u751F\u6210\u89C6\u9891\u7684\u5E27\u7387\u4E3A24fps\uFF09\u3002
- \u6700\u591A\u6DFB\u52A01\u6BB5\u53C2\u8003\u89C6\u9891\u3002
- \u5F53\u89C6\u9891\u4F5C\u4E3A\u7279\u5F81\u53C2\u8003\u89C6\u9891\u4F7F\u7528\u65F6\uFF1A
  - \u4EC5\u652F\u6301\u5B9A\u4E49\u89C6\u9891\u9996\u5E27\uFF0C\u4E0D\u652F\u6301\u5B9A\u4E49\u89C6\u9891\u5C3E\u5E27\u3002
- \u5F53\u89C6\u9891\u4F5C\u4E3A\u5F85\u7F16\u8F91\u89C6\u9891\u4F7F\u7528\u65F6\uFF1A
  - \u4E0D\u652F\u6301\u5B9A\u4E49\u89C6\u9891\u9996\u5E27\u6216\u5C3E\u5E27\u3002`}]},{value:"element",description:{en:"Element reference input parameters.",zh:"\u53C2\u8003\u4E3B\u4F53\u7C7B\u7D20\u6750\u76F8\u5173\u53C2\u6570\u3002"},notes:[{en:`- Defined in JSON format, as follows:

\`\`\`json
{
  "type": "element", // Input type, fixed parameter value: element; required
  "element_id": "string", // The element ID, generated by the system, is returned by querying the element related API; required
  "id": "string" // input index ID, used to specify in prompt, the current parameter cannot be duplicated in the same task; required
}
\`\`\`

- Elements fall into two categories: video elements (customized from video) and multi-image elements (customized from multiple images). Currently, the model only supports multi-image elements; video elements are not yet supported.
- The upper limit of the number of element is related to the type of element, the number of reference pictures, the presence or absence of reference videos and other factors, among which:
  - Using first+last frames: Elements are not supported.
  - No reference video: reference images + Elements \u2264 7.
  - With reference video: reference images + Elements \u2264 4.`,zh:`- \u901A\u8FC7JSON\u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A

\`\`\`json
{
  "type": "element", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aelement\uFF1B\u5FC5\u586B
  "element_id": "string", // \u4E3B\u4F53ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210\uFF0C\u901A\u8FC7\u67E5\u8BE2\u4E3B\u4F53\u76F8\u5173API\u8FD4\u56DE\uFF1B\u5FC5\u586B
  "id": "string" // \u7D20\u6750\u7D22\u5F15ID\uFF0C\u7528\u4E8E\u5728prompt\u4E2D\u6307\u5B9A\uFF0C\u540C\u4EFB\u52A1\u4E2D\u5F53\u524D\u53C2\u6570\u4E0D\u5F97\u91CD\u590D\uFF1B\u5FC5\u586B
}
\`\`\`

- \u4E3B\u4F53\u5206\u4E3A\u901A\u8FC7\u89C6\u9891\u5B9A\u5236\u7684\u4E3B\u4F53\uFF08\u7B80\u79F0\uFF1A\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\uFF09\u548C\u901A\u8FC7\u56FE\u7247\u5B9A\u5236\u7684\u4E3B\u4F53\uFF08\u7B80\u79F0\uFF1A\u591A\u56FE\u4E3B\u4F53\uFF09\uFF1B\u5F53\u524D\u6A21\u578B\u4EC5\u652F\u6301\u591A\u56FE\u4E3B\u4F53\uFF0C\u4E0D\u652F\u6301\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u3002
- \u4E3B\u4F53\u6570\u91CF\u4E0A\u9650\u4E0E\u4E3B\u4F53\u7C7B\u578B\u3001\u53C2\u8003\u56FE\u7247\u6570\u91CF\u3001\u6709\u65E0\u53C2\u8003\u89C6\u9891\u7B49\u56E0\u7D20\u6709\u5173\uFF0C\u5176\u4E2D\uFF1A
  - \u4F7F\u7528\u9996\u5C3E\u5E27\u751F\u6210\u89C6\u9891\u65F6\uFF0C\u4E0D\u652F\u6301\u4E3B\u4F53\u3002
  - \u65E0\u53C2\u8003\u89C6\u9891\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC77\u3002
  - \u6709\u53C2\u8003\u89C6\u9891\u65F6\uFF0C\u53C2\u8003\u56FE\u7247\u4E0E\u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC74\u3002`}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Output configuration-related parameters, such as resolution, duration, etc",zh:"\u8F93\u51FA\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u6E05\u6670\u5EA6\u3001\u65F6\u957F\u7B49"},children:[{name:"audio",type:"string",required:!1,default:"off",description:{en:"Whether to generate audio for the video",zh:"\u662F\u5426\u751F\u6210\u5E26\u6709\u58F0\u97F3\u7684\u89C6\u9891"},enum:["original","off"],notes:[{en:"- Enum values: original, off:\n  - `original`: The generated video retains the original sound of the reference video.\n  - `off`: The generated video has no audio.",zh:"- \u679A\u4E3E\u503C\uFF1Aoriginal\u3001off\uFF1B\u5176\u4E2D\uFF1A\n  - `original`\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4FDD\u7559\u53C2\u8003\u89C6\u9891\u539F\u58F0\u3002\n  - `off`\uFF1A\u751F\u6210\u7684\u89C6\u9891\u4E0D\u542B\u6709\u58F0\u97F3\u3002"}]},{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The resolution of the generated video",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6"},enum:["720p","1080p"],notes:[{en:"- Enum values: 720p, 1080p:\n  - `720p`: Output video with a resolution of 720P.\n  - `1080p`: Output video with a resolution of 1080P.",zh:"- \u679A\u4E3E\u503C\uFF1A720p\u30011080p\u3002\u5176\u4E2D\uFF1A\n  - `720p`\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A720P\u7684\u89C6\u9891\u3002\n  - `1080p`\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A1080P\u7684\u89C6\u9891\u3002"}]},{name:"aspect_ratio",type:"string",required:!1,default:"16:9",description:{en:"The aspect ratio (width:height) of the generated video frames",zh:"\u751F\u6210\u89C6\u9891\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09"},enum:["16:9","9:16","1:1"],notes:[{en:"- Enum values: 16:9, 9:16, 1:1.",zh:"- \u679A\u4E3E\u503C\uFF1A16:9, 9:16, 1:1\u3002"},{en:"- When there is no first frame and reference video, the current parameter is required.",zh:"- \u5F53\u6CA1\u6709\u9996\u5E27\u56FE\u4E14\u6CA1\u6709\u53C2\u8003\u89C6\u9891\u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u5FC5\u586B\u3002"}]},{name:"duration",type:"int",required:!1,default:"5",description:{en:"Video duration in seconds",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4Ds"},enum:["3","4","5","6","7","8","9","10"],notes:[{en:"- Enum values: 3, 4, 5, 6, 7, 8, 9, 10",zh:"- \u679A\u4E3E\u503C\uFF1A3\uFF0C4\uFF0C5\uFF0C6\uFF0C7\uFF0C8\uFF0C9\uFF0C10"},{en:"- When using the first frame to generate a video without any other reference images (refer_image) or videos (feature_video/base_video), only 5-second or 10-second videos can be generated.",zh:"- \u4F7F\u7528\u9996\u5E27\u56FE\u751F\u6210\u89C6\u9891\u4E14\u65E0\u5176\u4ED6\u53C2\u8003\u56FE\uFF08refer_image\uFF09\u548C\u53C2\u8003\u89C6\u9891\uFF08feature_video/base_video\uFF09\u65F6\uFF0C\u4EC5\u652F\u6301\u751F\u62105\u79D2\u621610\u79D2\u7684\u89C6\u9891\u3002"}]}]},{name:"options",type:"object",required:!1,description:{en:"General configurations, such as callback address, whether to include watermark, etc",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49"},notes:[{en:`\`\`\`json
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
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback URL for task result notifications. If configured, the server sends a notification when the task status changes",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},notes:[{en:"- See [Callback Protocol](/document-api/api/get-started/callbacks) for the message schema.",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606Fschema\u89C1 [Callback\u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Users can provide a Custom task ID, which does not overwrite the system-generated task ID. It can be used to query task status.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that the Custom task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:"- Controlled by the enabled parameter, the specific object format is as follows:",zh:"- \u901A\u8FC7enabled\u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53object\u683C\u5F0F\u5982\u4E0B\uFF1A"},{en:'```json\n"watermark_info": {\n  "enabled": boolean // true includes watermark; false excludes watermark\n}\n```',zh:'```json\n"watermark_info": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermark is not supported at this time.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:e,codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/omni-video/kling-o1' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
    "contents": [
        {
            "type": "prompt",
            "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train."
        },
        {
            "type": "first_frame",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png",
            "id": "image_1"
        },
        {
            "type": "refer_image",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png",
            "id": "image_2"
        }
    ],
    "settings": {
        "resolution": "1080p",
        "duration": 3,
        "audio": "off"
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": ""
    }
}'`,en:`curl --location 'https://api-singapore.klingai.com/omni-video/kling-o1' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
    "contents": [
        {
            "type": "prompt",
            "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train."
        },
        {
            "type": "first_frame",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png",
            "id": "image_1"
        },
        {
            "type": "refer_image",
            "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png",
            "id": "image_2"
        }
    ],
    "settings": {
        "resolution": "1080p",
        "duration": 3,
        "audio": "off"
    },
    "options": {
        "callback_url": "https://xxx/callback",
        "external_task_id": ""
    }
}'`}}]},...t("omni-video")]};export{i as apiData};
