import{c as n,a as t,b as a,o as i,p as o,d as r}from"./kling-4-params-Crel4J22.js";import{c as s,d as p,a as l}from"./query-task-endpoints-BaBh8lnN.js";const e="/image-to-video/kling-4.0-flash",m={title:{en:"Video Generation - Image to Video",zh:"\u56FE\u751F\u89C6\u9891"},endpoints:[{id:"create-image-to-video",method:"POST",path:e,title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:p,requestBody:[t({required:!0,description:{en:"Reference input collection, such as prompt and images",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u7B49"},example:`[
  {
    "type": "prompt",
    "text": "string"
  },
  {
    "type": "first_frame",
    "url": "string"
  }
]`,typeDescription:{en:"Input type. Supports: prompt, first frame",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u9996\u5E27\u56FE"},items:[o,r(["first_frame"],[{en:"- Only first-frame-to-video generation is supported.",zh:"- \u4EC5\u652F\u6301\u9996\u5E27\u56FE\u751F\u89C6\u9891\u3002"}])]}),a({resolutions:["720p"],defaultResolution:"720p",maxDuration:20}),i],responseExample:s,codeExamples:n(e,`{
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
      "resolution": "720p",
      "duration": 16
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": "",
      "watermark_info": {
        "enabled": true
      }
    }
  }`)},...l("image-to-video")]};export{m as apiData};
