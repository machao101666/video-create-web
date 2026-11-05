import{c as t,e as n,b as o,o as a}from"./kling-4-params-Crel4J22.js";import{c as i,d as s,a as r}from"./query-task-endpoints-BaBh8lnN.js";const e="/text-to-video/kling-4.0",d={title:{en:"Video Generation - Text to Video",zh:"\u6587\u751F\u89C6\u9891"},endpoints:[{id:"create-text-to-video",method:"POST",path:e,title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:s,requestBody:[n,o({resolutions:["720p","1080p"],defaultResolution:"1080p",maxDuration:30,aspectRatio:{enum:["21:9","16:9","9:16","1:1"],default:"16:9"},durationNotes:[{en:"- When this parameter is provided, the specified duration takes precedence.",zh:"- \u4F20\u5165\u8BE5\u53C2\u6570\u65F6\uFF0C\u4EE5\u53C2\u6570\u6307\u5B9A\u7684\u65F6\u957F\u4E3A\u51C6\u3002"},{en:'- When this parameter is omitted, the model detects and follows the duration intent in the Prompt, for example, "Generate a 15-second video."',zh:"- \u672A\u4F20\u5165\u8BE5\u53C2\u6570\u65F6\uFF0C\u6A21\u578B\u4F1A\u8BC6\u522B\u5E76\u9075\u5FAA Prompt \u4E2D\u7684\u65F6\u957F\u610F\u56FE\uFF0C\u4F8B\u5982\u201C\u751F\u6210\u4E00\u6BB5 15 \u79D2\u7684\u89C6\u9891\u201D\u3002"},{en:"- If no explicit duration intent is detected in the Prompt, the default duration of 10 seconds is used.",zh:"- \u5982\u82E5 Prompt \u4E2D\u672A\u8BC6\u522B\u5230\u660E\u786E\u7684\u65F6\u957F\u610F\u56FE\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u65F6\u957F 10 \u79D2\u3002"}]}),a],responseExample:i,codeExamples:t(e,`{
    "prompt": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train.",
    "settings": {
      "duration": 10,
      "resolution": "1080p",
      "aspect_ratio": "16:9"
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": "",
      "watermark_info": {
        "enabled": false
      }
    }
  }`)},...r("text-to-video")]};export{d as apiData};
