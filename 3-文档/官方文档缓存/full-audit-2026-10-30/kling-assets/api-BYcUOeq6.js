import{c as t,a as n,b as i,o as a,p as r,d as o}from"./kling-4-params-Crel4J22.js";import{c as s,d,a as p}from"./query-task-endpoints-BaBh8lnN.js";const e="/image-to-video/kling-4.0",m={title:{en:"Video Generation - Image to Video",zh:"\u56FE\u751F\u89C6\u9891"},endpoints:[{id:"create-image-to-video",method:"POST",path:e,title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"Supports video generation from multiple keyframes, including first frame, middle frame and last frame, with up to 10 images per request.",zh:"\u652F\u6301\u591A\u5173\u952E\u5E27\u751F\u89C6\u9891\uFF08\u9996\u5E27\u3001\u4E2D\u95F4\u5E27\u3001\u5C3E\u5E27\uFF09\uFF0C\u56FE\u7247\u6700\u591A\u652F\u630110\u5F20\u3002"},headers:d,requestBody:[n({required:!0,description:{en:"Reference input collection, such as prompt and images",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u7B49"},example:`[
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
  }
]`,typeDescription:{en:"Input type. Supports: prompt, first frame, middle frame and last frame",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u9996\u5E27\u56FE\u3001\u4E2D\u95F4\u5E27\u56FE\u3001\u5C3E\u5E27\u56FE"},items:[r,o(["first_frame","middle_frame","last_frame"],[{en:"- Maximum number of images: 10.",zh:"- \u56FE\u7247\u6570\u91CF\u4E0D\u5F97\u8D85\u8FC710\u3002"}])]}),i({resolutions:["720p","1080p"],defaultResolution:"1080p",maxDuration:30,durationNotes:[{en:"- When this parameter is provided, the specified duration takes precedence.",zh:"- \u4F20\u5165\u8BE5\u53C2\u6570\u65F6\uFF0C\u4EE5\u53C2\u6570\u6307\u5B9A\u7684\u65F6\u957F\u4E3A\u51C6\u3002"},{en:'- When this parameter is omitted, the model detects and follows the duration intent in the Prompt, for example, "Generate a 15-second video."',zh:"- \u672A\u4F20\u5165\u8BE5\u53C2\u6570\u65F6\uFF0C\u6A21\u578B\u4F1A\u8BC6\u522B\u5E76\u9075\u5FAA Prompt \u4E2D\u7684\u65F6\u957F\u610F\u56FE\uFF0C\u4F8B\u5982\u201C\u751F\u6210\u4E00\u6BB5 15 \u79D2\u7684\u89C6\u9891\u201D\u3002"},{en:"- If no explicit duration intent is detected in the Prompt, the default duration of 10 seconds is used.",zh:"- \u5982\u82E5 Prompt \u4E2D\u672A\u8BC6\u522B\u5230\u660E\u786E\u7684\u65F6\u957F\u610F\u56FE\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u65F6\u957F 10 \u79D2\u3002"}]}),a],responseExample:s,codeExamples:t(e,`{
    "contents": [
      {
        "type": "prompt",
        "text": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train."
      },
      {
        "type": "first_frame",
        "url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-tob-release_note/image_25.png"
      }
    ],
    "settings": {
      "resolution": "1080p",
      "duration": 10
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": "",
      "watermark_info": {
        "enabled": false
      }
    }
  }`)},...p("image-to-video")]};export{m as apiData};
