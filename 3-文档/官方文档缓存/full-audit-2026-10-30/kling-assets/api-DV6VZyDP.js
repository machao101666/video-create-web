import{c as t,a as i,b as a,o as r,p as s,f as o,g as p,h as m}from"./kling-4-params-Crel4J22.js";import{c as d,d as l,a as g}from"./query-task-endpoints-BaBh8lnN.js";const n="/omni-video/kling-4.0-flash",e={en:"- The combined number of images (including first_frame and refer_image), videos and Elements must not exceed 15.",zh:"- \u56FE\u7247\uFF08\u5305\u62EC\u9996\u5E27\u56FE\u3001\u53C2\u8003\u56FE\uFF09+ \u89C6\u9891\u6570\u91CF + \u4E3B\u4F53\u6570\u91CF\u4E4B\u548C\u4E0D\u5F97\u8D85\u8FC715\u3002"},c={title:{en:"Omni Video",zh:"\u5168\u80FD\u53C2\u8003\u751F\u89C6\u9891"},endpoints:[{id:"create-omni-video",method:"POST",path:n,title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:l,requestBody:[i({required:!0,description:{en:"Reference input collection, including prompt, images (first_frame, refer_image), videos, Elements, etc",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u53C2\u8003\u56FE\u7247\uFF08\u9996\u5E27\u56FE\u3001\u53C2\u8003\u56FE\uFF09\u3001\u89C6\u9891\u3001\u4E3B\u4F53\u7B49"},example:`[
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
]`,typeDescription:{en:"Input type. Supports: prompt, reference images, reference videos, Element",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C\u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u53C2\u8003\u56FE\u7247\u3001\u53C2\u8003\u89C6\u9891\u3001\u4E3B\u4F53"},items:[s,o(["first_frame","refer_image"],[{en:"- Maximum number of images: 10.",zh:"- \u56FE\u7247\u6570\u91CF\u4E0D\u5F97\u8D85\u8FC710\u3002"},e]),p(20,e),m(e)]}),a({resolutions:["720p"],defaultResolution:"720p",maxDuration:20,aspectRatio:{enum:["21:9","16:9","9:16","1:1","adaptive"],default:"adaptive"}}),r],responseExample:d,codeExamples:t(n,`{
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
      "resolution": "720p",
      "duration": 10,
      "aspect_ratio": "adaptive"
    },
    "options": {
      "callback_url": "https://xxx/callback",
      "external_task_id": ""
    }
  }`)},...g("omni-video")]};export{c as apiData};
