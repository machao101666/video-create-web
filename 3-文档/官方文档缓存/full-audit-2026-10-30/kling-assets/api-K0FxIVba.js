import{c as e,e as a,b as o,o as n}from"./kling-4-params-Crel4J22.js";import{c as i,d as s,a as r}from"./query-task-endpoints-BaBh8lnN.js";const t="/text-to-video/kling-4.0-flash",l={title:{en:"Video Generation - Text to Video",zh:"\u6587\u751F\u89C6\u9891"},endpoints:[{id:"create-text-to-video",method:"POST",path:t,title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:s,requestBody:[a,o({resolutions:["720p"],defaultResolution:"720p",maxDuration:20,aspectRatio:{enum:["21:9","16:9","9:16","1:1"],default:"16:9"}}),n],responseExample:i,codeExamples:e(t,`{
    "prompt": "A girl sat on the train, looking out the window with a melancholic expression, her head swaying with the train.",
    "settings": {
      "duration": 16,
      "resolution": "720p",
      "aspect_ratio": "9:16"
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": "",
      "watermark_info": {
        "enabled": false
      }
    }
  }`)},...r("text-to-video")]};export{l as apiData};
