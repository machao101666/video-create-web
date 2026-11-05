import{c as n,a as i,b as r,o as a,p as o,f as s,g as d,h as p,v as m}from"./kling-4-params-Crel4J22.js";import{c as l,d as c,a as h}from"./query-task-endpoints-BaBh8lnN.js";const t="/omni-video/kling-4.0",e={en:"- The combined number of images, videos, Elements and voices must not exceed 15.",zh:"- \u56FE\u7247\u6570\u91CF + \u89C6\u9891\u6570\u91CF + \u4E3B\u4F53\u6570\u91CF + \u97F3\u8272\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC715\u3002"},f={title:{en:"Omni Video",zh:"\u5168\u80FD\u53C2\u8003\u751F\u89C6\u9891"},endpoints:[{id:"create-omni-video",method:"POST",path:t,title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:c,requestBody:[i({required:!0,description:{en:"Reference input collection, including prompt, images, videos, Elements and voice",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u3001\u89C6\u9891\u3001\u4E3B\u4F53\u3001\u97F3\u8272\u7B49"},example:`[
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
    "type": "middle_frame",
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
  },
  {
    "type": "voice",
    "voice_id": "string",
    "id": "string"
  }
]`,typeDescription:{en:"Input type. Supports: prompt, images, videos, Element and voice",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u3001\u89C6\u9891\u3001\u4E3B\u4F53\u3001\u97F3\u8272"},items:[{...o,description:{en:"Prompt input. A prompt item is required in contents",zh:"\u63D0\u793A\u8BCD\u7D20\u6750\uFF0Ccontents \u4E2D\u5FC5\u987B\u5305\u542B\u4E00\u9879 prompt"}},s(["first_frame","middle_frame","last_frame","refer_image"],[{en:"- The id field is required when multiple middle_frame or refer_image inputs are provided.",zh:"- \u5982\u679C\u6709\u591A\u5F20middle_frame\u3001\u591A\u5F20refer_image\uFF0Cid \u53C2\u6570\u5FC5\u586B\u3002"},{en:"- Maximum number of images: 10.",zh:"- \u56FE\u7247\u6570\u91CF\u4E0D\u5F97\u8D85\u8FC710\u3002"},e]),d(30,e),p(e),m]}),r({resolutions:["720p","1080p"],defaultResolution:"1080p",maxDuration:30,aspectRatio:{enum:["21:9","16:9","9:16","1:1","adaptive"],default:"adaptive",notes:[{en:"- When an explicit aspect ratio is provided, the specified ratio takes precedence.",zh:"- \u4F20\u5165\u660E\u786E\u7684\u6BD4\u4F8B\u503C\u65F6\uFF0C\u4EE5\u53C2\u6570\u6307\u5B9A\u7684\u6BD4\u4F8B\u4E3A\u51C6\u3002"},{en:'- When this parameter is omitted or set to adaptive, the model detects and follows the aspect ratio intent in the Prompt, for example, "Generate a 9:16 vertical video."',zh:"- \u672A\u4F20\u5165\u8BE5\u53C2\u6570\uFF0C\u6216\u7528\u6237\u4F20\u5165 adaptive \u65F6\uFF0C\u6A21\u578B\u4F1A\u8BC6\u522B\u5E76\u9075\u5FAA Prompt \u4E2D\u7684\u753B\u9762\u6BD4\u4F8B\u610F\u56FE\uFF0C\u4F8B\u5982\u201C\u751F\u6210\u4E00\u6BB5 9:16 \u7684\u7AD6\u5C4F\u89C6\u9891\u201D\u3002"},{en:"- If no explicit aspect ratio intent is detected in the Prompt, the output ratio is determined in order from the base_video, keyframe images, and other input videos. If none apply, the default ratio of 16:9 is used. When multiple keyframes are provided, the first-frame ratio takes precedence; if no first frame is provided, the ratio of the first keyframe image is used.",zh:"- \u5982\u82E5 Prompt \u4E2D\u672A\u8BC6\u522B\u5230\u660E\u786E\u7684\u6BD4\u4F8B\u610F\u56FE\uFF0C\u5219\u4F9D\u6B21\u6839\u636E\u5F85\u7F16\u8F91\u89C6\u9891 base_video\u3001\u5173\u952E\u5E27\u56FE\u7247\u3001\u5176\u4ED6\u8F93\u5165\u89C6\u9891\u7684\u6BD4\u4F8B\u786E\u5B9A\u8F93\u51FA\u6BD4\u4F8B\uFF1B\u5747\u4E0D\u9002\u7528\u65F6\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u6BD4\u4F8B 16:9\u3002\u5B58\u5728\u591A\u5F20\u5173\u952E\u5E27\u65F6\uFF0C\u4F18\u5148\u91C7\u7528\u9996\u5E27\u6BD4\u4F8B\uFF1B\u672A\u63D0\u4F9B\u9996\u5E27\u65F6\uFF0C\u91C7\u7528\u7B2C\u4E00\u5F20\u5173\u952E\u5E27\u56FE\u7247\u7684\u6BD4\u4F8B\u3002"}]},durationNotes:[{en:"- When this parameter is provided, the specified duration takes precedence.",zh:"- \u4F20\u5165\u8BE5\u53C2\u6570\u65F6\uFF0C\u4EE5\u53C2\u6570\u6307\u5B9A\u7684\u65F6\u957F\u4E3A\u51C6\u3002"},{en:'- When this parameter is omitted, the model detects and follows the duration intent in the Prompt, for example, "Generate a 15-second video."',zh:"- \u672A\u4F20\u5165\u8BE5\u53C2\u6570\u65F6\uFF0C\u6A21\u578B\u4F1A\u8BC6\u522B\u5E76\u9075\u5FAA Prompt \u4E2D\u7684\u65F6\u957F\u610F\u56FE\uFF0C\u4F8B\u5982\u201C\u751F\u6210\u4E00\u6BB5 15 \u79D2\u7684\u89C6\u9891\u201D\u3002"},{en:"- If no explicit duration intent is detected in the Prompt, the duration of the base_video takes precedence; if no base_video is provided, the default duration of 10 seconds is used.",zh:"- \u5982\u82E5 Prompt \u4E2D\u672A\u8BC6\u522B\u5230\u660E\u786E\u7684\u65F6\u957F\u610F\u56FE\uFF0C\u5219\u4F18\u5148\u91C7\u7528\u5F85\u7F16\u8F91\u89C6\u9891 base_video \u7684\u65F6\u957F\uFF1B\u672A\u63D0\u4F9B base_video \u65F6\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u65F6\u957F 10 \u79D2\u3002"}]}),a],responseExample:l,codeExamples:n(t,`{
    "contents": [
      {
        "type": "prompt",
        "text": "Change the color of the parrot\u2019s feathers to match the reference image. Keep all other elements of the video unchanged."
      },
      {
        "type": "first_frame",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_7.1.png",
        "id": "image_1"
      },
      {
        "type": "refer_image",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_7.1.png",
        "id": "image_2"
      }
    ],
    "settings": {
      "resolution": "1080p",
      "duration": 10,
      "aspect_ratio": "adaptive"
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": ""
    }
  }`)},...h("omni-video",!0)]};export{f as apiData};
