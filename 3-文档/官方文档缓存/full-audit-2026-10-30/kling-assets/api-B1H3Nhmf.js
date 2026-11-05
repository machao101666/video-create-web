function d(y,A){return y}const a="- \u5F53\u524D\u53C2\u6570\u4E0Ecursor\u53C2\u6570\u4E92\u65A5\uFF1A",r="  - cursor\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u5F53\u524D\u53C2\u6570\u65E0\u6548\u3002",c="  - \u9996\u8F6E\u67E5\u8BE2\u65F6\u5F53\u524D\u53C2\u6570\u5FC5\u586B\uFF0C\u5373cursor\u53C2\u6570\u4E3A\u7A7A\u65F6\u5FC5\u586B\u3002",o="- The current parameter is mutually exclusive with the cursor parameter:",s="  - When the cursor parameter is not empty, the current parameter is invalid.",l="  - Required when cursor is empty.",f={zh:["- Unix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms\u3002","- \u5F00\u59CB\u65F6\u95F4\u9700\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4\u3002",a,c,r].join(`
`),en:["- Unix timestamp, in milliseconds.","- The start time must be earlier than the end time.",o,l,s].join(`
`)},k={zh:["- Unix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms\u3002","- \u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002",a,c,r].join(`
`),en:["- Unix timestamp, in milliseconds.","- The end time must be later than the start time.",o,l,s].join(`
`)},v={zh:["- \u6700\u5927\u503C500\uFF1B\u5F53\u7B5B\u9009\u7ED3\u679C\u6570\u91CF\u4E0D\u8DB3500\u65F6\u5019\uFF0C\u5C55\u793A\u6240\u6709\u7ED3\u679C",a,r].join(`
`),en:["- Maximum: 500. If the number of filtered results is less than 500, exact numbers will be displayed.",o,s].join(`
`)},b={zh:[a,r].join(`
`),en:[o,s].join(`
`)},p="```JSON",m="```",g='"filters": [',u="  {",h='    "key": "api_key_name",',e='    "values": [',n='      "string"',t="    ]",i="  },",I={name:"start_time",type:"long",required:!1,description:{zh:"\u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\u7B5B\u9009\u7684\u5F00\u59CB\u65F6\u95F4\u3002",en:"Start time for task creation filtering."},notes:[f]},z={name:"end_time",type:"long",required:!1,description:{zh:"\u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\u7B5B\u9009\u7684\u7ED3\u675F\u65F6\u95F4\u3002",en:"End time for task creation filtering."},notes:[k]},P={name:"limit",type:"int",required:!1,default:"500",description:{zh:"\u67E5\u8BE2\u4EFB\u52A1\u6570\u91CF\u3002",en:"Query the number of tasks."},notes:[v]},D={zh:[p,g,u,h,e,n,t,i,u,'    "key": "product_type",',e,n,t,i,"  {",'    "key": "package_name",',e,n,t,i,"  {",'    "key": "package_id",',e,n,t,"  }","]",m].join(`
`),en:[p,g,u,h,e,n,t,i,u,'    "key": "product_type",',e,n,t,i,"  {",'    "key": "package_name",',e,n,t,i,"  {",'    "key": "package_id",',e,n,t,"  }","]",m].join(`
`)},q={name:"key",type:"string",required:!0,description:{zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u7EF4\u5EA6\uFF0C\u652F\u6301\uFF1AAPI Key\u540D\u79F0\u3001\u8D44\u6E90\u5305\u7C7B\u578B\u3001\u8D44\u6E90\u5305\u540D\u79F0\u3001\u8D44\u6E90\u5305ID\u3002",en:"Query task filtering dimensions, supporting: API Key Name, Resource Package Type, Resource Package Name, Resource Package ID."},enum:["api_key_name","product_type","package_name","package_id"],notes:[{zh:["- \u679A\u4E3E\u503C\u8BF4\u660E\uFF1A","  - api_key_name\uFF1A\u6309API Key\u540D\u79F0\u67E5\u8BE2\uFF0Cvalues\u586B\u5199\u8981\u7B5B\u9009\u7684API Key\u540D\u79F0\u3002","  - product_type\uFF1A\u6309\u8D44\u6E90\u5305\u7C7B\u578B\u67E5\u8BE2\uFF0Cvalues\u586B\u5199\u8981\u7B5B\u9009\u7684\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u679A\u4E3E\u503C\uFF1Avideo\u3001image\u3001try-on\uFF0C\u4F9D\u6B21\u5BF9\u5E94\u89C6\u9891\u8D44\u6E90\u5305\u3001\u56FE\u7247\u8D44\u6E90\u5305\u3001\u865A\u62DF\u8BD5\u7A7F\u8D44\u6E90\u5305\u3002","  - package_name\uFF1A\u6309\u8D44\u6E90\u5305\u540D\u79F0\u67E5\u8BE2\uFF0Cvalues\u586B\u5199\u8981\u7B5B\u9009\u7684\u8D44\u6E90\u5305\u540D\u79F0\u3002","  - package_id\uFF1A\u6309\u8D44\u6E90\u5305ID\u67E5\u8BE2\uFF0Cvalues\u586B\u5199\u8981\u7B5B\u9009\u7684\u8D44\u6E90\u5305ID\u3002","- \u8BBE\u7F6E\u591A\u4E2A\u4E0D\u540C\u7EF4\u5EA6\u7B5B\u9009\u6761\u4EF6\u65F6\uFF0C\u7B5B\u9009\u7ED3\u679C\u53D6\u4EA4\u96C6\u3002","- package_name \u53C2\u6570\u4E0E package_id \u53C2\u6570\u4E92\u65A5\uFF0C\u4E0D\u53EF\u540C\u65F6\u8BBE\u7F6E\u4E3A\u7B5B\u9009\u6761\u4EF6\u3002"].join(`
`),en:["- Enum value details:","  - api_key_name: Search by API Key name. Set values to the API Key names to be filtered.","  - product_type: Search by resource package type. Set values to the resource package types to be filtered. Enum values: video, image, try-on, corresponding to video, image, and virtual try-on resource packages in sequence.","  - package_name: Search by resource package name. Set values to the resource package names to be filtered.","  - package_id: Search by resource package ID. Set values to the resource package IDs to be filtered.","- When setting multiple filtering criteria for different dimensions, the intersection of the filtering results is taken.","- The package_name parameter and package_id parameter are mutually exclusive and cannot be set as filtering conditions at the same time."].join(`
`)}]},_=`curl --location --request POST 'https://api-beijing.klingai.com/account/billing/package' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "start_time": 1751284003293,
  "end_time": 1782219793736,
  "cursor": "",
  "limit": 50,
  "filters": [
    {
      "key": "product_type",
      "values": []
    },
    {
      "key": "api_key_name",
      "values": []
    },
    {
      "key": "package_name",
      "values": []
    },
    {
      "key": "package_id",
      "values": []
    }
  ]
}'`,x={title:{zh:"\u8D44\u6E90\u5305\u62B5\u6263\u660E\u7EC6",en:"Unit Deduction Detail"},endpoints:[{id:"query-package-deduction-details",method:"POST",path:"/account/billing/package",title:{zh:"\u5BFC\u51FA\u8D44\u6E90\u5305\u62B5\u6263\u660E\u7EC6",en:"Unit Deduction Detail"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F",en:"Data exchange format"}},{name:"Authorization",type:"string",required:!0,description:{zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743",en:"Authentication info. See API Authentication."}}],requestBody:[I,z,P,{name:"filters",type:"array",required:!1,description:{zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u7EF4\u5EA6\uFF0C\u5982\uFF1AAPI Key\u540D\u79F0\u3001\u8D44\u6E90\u5305\u7C7B\u578B\u3001\u8D44\u6E90\u5305\u540D\u79F0\u3001\u8D44\u6E90\u5305ID\u3002",en:"Query task filtering dimensions, such as API Key Name, Resource Package Type, Resource Package Name, Resource Package ID."},notes:[{zh:["- \u53EF\u901A\u8FC7\u8BBE\u7F6E\u591A\u4E2A\u540C\u7C7B\u578B\u67E5\u8BE2\u6761\u4EF6\u5B9E\u73B0\u591A\u9009\uFF0C\u7B5B\u9009\u7ED3\u679C\u53D6\u5E76\u96C6\uFF1B\u8BBE\u7F6E\u591A\u4E2A\u4E0D\u540C\u7EF4\u5EA6\u7B5B\u9009\u6761\u4EF6\u65F6\uFF0C\u7B5B\u9009\u7ED3\u679C\u53D6\u4EA4\u96C6\u3002","- \u901A\u8FC7key&value\u7684\u65B9\u5F0F\u8BBE\u7F6E\u67E5\u8BE2\u6761\u4EF6\uFF0C\u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A"].join(`
`),en:["- Same-type filters use OR logic (union); different-type filters use AND logic (intersection).","- Set query conditions through key&value, with the following reference format and detailed parameter descriptions in the following text:"].join(`
`)},D,b],children:[q,{name:"values",type:"array",required:!0,description:{zh:"\u8981\u7B5B\u9009\u7684\u67E5\u8BE2\u6761\u4EF6\u3002",en:"Query criteria to be filtered."},notes:[{zh:"- \u53EF\u901A\u8FC7\u8BBE\u7F6E\u591A\u4E2Avalues\u53C2\u6570\u7684\u503C\u5B9E\u73B0\u9009\u62E9\u591A\u4E2A\u67E5\u8BE2\u6761\u4EF6\uFF0C\u7B5B\u9009\u7ED3\u679C\u53D6\u5E76\u96C6\u3002",en:"- You can specify multiple values for the values parameter to apply multiple query conditions, and the filtered results will return the union of all matches."}]}]},{name:"cursor",type:"string",required:!1,description:{zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u5373\u67E5\u8BE2\u8D77\u70B9\u3002",en:"Cursor for fetching additional results."},notes:[{zh:"\u53C2\u6570\u503C\u6765\u81EA\u4E0A\u6B21\u67E5\u8BE2\u65F6\u8FD4\u56DE\u7684next_cursor\u53C2\u6570\u3002",en:"The value comes from the next_cursor field of the previous response."},{zh:"\u5F53\u524D\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u4F1A\u4F18\u5148\u57FA\u4E8E\u5F53\u524D\u53C2\u6570\u503C\u67E5\u8BE2\uFF0C\u6B64\u65F6\u5176\u4ED6\u53C2\u6570\u65E0\u6548\uFF0C\u5305\u62EC\u65F6\u95F4\u8303\u56F4\uFF08start_time&end_time\uFF09\u3001\u7B5B\u9009\u6761\u4EF6\uFF08filters\uFF09\u3001\u6700\u5927\u67E5\u8BE2\u91CF\uFF08limit\uFF09\u3002",en:"When cursor is provided, it overrides all other parameters (start_time, end_time, filters, limit)."}]}],responseExample:{zh:`{
  "code": 0, //\u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", //\u9519\u8BEF\u4FE1\u606F
  "request_id": "string", //\u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "result": {
      "detail": [
        {
          "package_id": "string", // \u8D44\u6E90\u5305ID
          "product_type": "video", // \u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u679A\u4E3E\u503C\uFF1Avideo\u3001image\u3001try-on\uFF1B\u4F9D\u6B21\u5BF9\u5E94\u89C6\u9891\u8D44\u6E90\u5305\u3001\u56FE\u7247\u8D44\u6E90\u5305\u3001\u865A\u62DF\u8BD5\u7A7F\u8D44\u6E90\u5305
          "task_id": "string", // \u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID
          "api_key_name": "string", // API Key\u540D\u79F0
          "product_function": "string", // \u4EFB\u52A1\u76F8\u5173\u529F\u80FD\uFF0C\u5982\uFF1AImage to Video
          "model_name": "string", // \u4EFB\u52A1\u6240\u7528\u6A21\u578B\u7248\u672C\uFF0C\u4E0E\u521B\u5EFA\u4EFB\u52A1\u65F6\u6240\u9009\u6A21\u578B\u7248\u672C\u4E00\u81F4
          "resolution": "string", // \u751F\u6210\u7ED3\u679C\u7684\u5206\u8FA8\u7387\uFF0C\u679A\u4E3E\u503C\uFF1A720p\u30011080p\u30014k\uFF08\u8F83\u65E9\u7248\u672CAPI\u901A\u8FC7mode\u53C2\u6570\u5B9A\u4E49\u5206\u8FA8\u7387\uFF0C\u4E0E\u5F53\u524D\u53C2\u6570\u5BF9\u5E94\u5173\u7CFB\u4E3A\uFF1A720p=std\u30011080p=pro\uFF09
          "input_duration": "8.03", // \u8F93\u5165\u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5305\u62ECfeature_video\u3001base_video\u3001\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u89C6\u9891\u65F6\u957F\u52A0\u603B
          "duration": "5.04", // \u751F\u6210\u89C6\u9891\u7684\u65F6\u957F\uFF08\u5F53\u524D\u53C2\u6570\u4EC5\u751F\u6548\u4E8E\u751F\u6210\u89C6\u9891\u4EFB\u52A1\u76F8\u5173\u660E\u7EC6\uFF09
          "refer_video_input": true, // \u751F\u6210\u89C6\u9891\u65F6\u662F\u5426\u6709\u53C2\u8003\u89C6\u9891\uFF0C\u5E03\u5C14\u503C\uFF1Atrue, false\uFF08\u5F53\u524D\u53C2\u6570\u4EC5\u751F\u6548\u4E8E\u751F\u6210\u89C6\u9891\u4EFB\u52A1\u76F8\u5173\u660E\u7EC6\uFF1B\u5982\u4F7F\u7528\u6A21\u578B\u4E3AKling 4.0\u3001Kling 4.0 Flash\uFF0C\u5F53\u8F93\u5165\u5305\u542Bfeature_video\u3001base_video\u548C\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u4EFB\u610F\u4E00\u79CD\u65F6\uFF0C\u8BE5\u53C2\u6570\u4E3Atrue\uFF09
          "video_sound": "native", // \u751F\u6210\u7684\u89C6\u9891\u662F\u5426\u5305\u542B\u58F0\u97F3\uFF0C\u679A\u4E3E\u503C\uFF1Anative\u3001original\u3001off\uFF1B\u4F9D\u6B21\u5BF9\u5E94\u968F\u753B\u9762\u751F\u6210\u58F0\u97F3\u3001\u4FDD\u7559\u53C2\u8003\u89C6\u9891\u539F\u58F0\u3001\u65E0\u58F0\u97F3\uFF08\u5F53\u524D\u53C2\u6570\u4EC5\u751F\u6548\u4E8E\u751F\u6210\u89C6\u9891\u4EFB\u52A1\u76F8\u5173\u660E\u7EC6\uFF09
          "voice_control": false, // \u751F\u6210\u7684\u89C6\u9891\u662F\u5426\u6709\u6307\u5B9A\u97F3\u8272\uFF0C\u5E03\u5C14\u503C\uFF1Atrue, false\uFF1B\u4F9D\u6B21\u5BF9\u5E94\u6709\u6307\u5B9A\u97F3\u8272\u3001\u672A\u6307\u5B9A\u97F3\u8272\uFF08\u5F53\u524D\u53C2\u6570\u4EC5\u751F\u6548\u4E8E\u751F\u6210\u89C6\u9891\u4EFB\u52A1\u76F8\u5173\u660E\u7EC6\uFF09
          "deduction_time": "1779549455861", // \u79EF\u5206\u62B5\u6263\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms\u65F6\u95F4
          "unit_before_deduction": 13037.3, // \u79EF\u5206\u62B5\u6263\u524D\u4F59\u989D
          "deduction_amount": 5.0, // \u79EF\u5206\u62B5\u6263\u91CF
          "unit_after_deduction": 13032.3 // \u79EF\u5206\u62B5\u6263\u540E\u4F59\u989D
        }
      ],
      "count": 20 // \u672C\u6B21\u67E5\u8BE2\u7684\u7ED3\u679C\u7684\u6570\u91CF
    },
    "next_cursor": "string", // \u6E38\u6807\u4FE1\u606F\uFF0C\u53EF\u7528\u7EE7\u7EED\u67E5\u8BE2\u540E\u7EED
    "has_more": true // \u57FA\u4E8E\u6E38\u6807\u4FE1\u606F\uFF0C\u662F\u5426\u8FD8\u6709\u672A\u67E5\u8BE2\u5230\u7684\u6570\u636E\uFF0Cboolean\u503C
  }
}`,en:`{
  "code": 0, // Error code. See Error Codes for details.
  "message": "string", // Error message
  "request_id": "769a8903-3804-4e70-a0a3-aa021402292c", // System-generated request ID for tracking and troubleshooting
  "data": {
    "result": {
      "detail": [
        {
          "package_id": "string", // Resource package ID
          "product_type": "video", // Resource package type. Enum values: video, image, try-on; video resource package, image resource package, and virtual try-on resource package respectively
          "task_id": "string", // System-generated task ID
          "api_key_name": "string", // API Key Name
          "product_function": "string", // Task function, e.g. Image to Video
          "model_name": "string", // Model version used for the task
          "resolution": "string", // Resolution of generated results. Enum values: 720p, 1080p, 4k (Legacy: mode parameter mapped as 720p=std, 1080p=pro)
          "input_duration": "8.03", // Total duration of all input videos, including feature_video, base_video, and Video Character Elements
          "duration": "5.04", // Video duration in seconds (only applicable to video generation tasks)
          "refer_video_input": true, // Whether a reference video was used. Boolean: true, false (only applicable to video generation tasks). For Kling 4.0 and Kling 4.0 Flash, this field is true whenever the input includes a feature_video, a base_video, or a Video Character Element
          "video_sound": "native", // Whether the generated video contains sound. Enum values: native, original, off. native = audio generated to match visuals; original = retains reference video's original audio; off = no audio (only applicable to video generation tasks)
          "voice_control": false, // Whether a designated voice was used. Boolean: true, false (only applicable to video generation tasks)
          "deduction_time": "1779549455861", // Units deduction time, Unix timestamp, unit ms time
          "unit_before_deduction": 13037.3, // Units before deduction
          "deduction_amount": 5.0, // Points deduction amount
          "unit_after_deduction": 13032.3 // Units after deduction
        }
      ],
      "count": 20 // Number of results in this response
    },
    "next_cursor": "string", // Cursor for fetching additional results.
    "has_more": true // Whether more results are available. Boolean.
  }
}`},codeExamples:[{language:"Bash",code:{zh:d(_),en:d(_)}}]}]};export{x as apiData};
