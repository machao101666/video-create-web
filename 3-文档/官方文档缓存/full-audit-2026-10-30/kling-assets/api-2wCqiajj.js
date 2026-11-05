const e={title:{en:"Custom Voice",zh:"\u81EA\u5B9A\u4E49\u97F3\u8272"},endpoints:[{id:"create-custom-voice",method:"POST",path:"/v1/general/custom-voices",title:{en:"Create Custom Voice",zh:"\u521B\u5EFA\u81EA\u5B9A\u4E49\u97F3\u8272"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"voice_name",type:"string",required:!0,description:{en:"Voice Name",zh:"\u97F3\u8272\u540D\u79F0"},notes:[{en:"- The maximum length of text content is 20 characters",zh:"- \u6587\u672C\u5185\u5BB9\u6700\u5927\u957F\u5EA6 20 \u4E2A\u5B57\u7B26"},{en:"- The voices that are no longer used after creation can be deleted through the API",zh:"- \u521B\u5EFA\u540E\u4E0D\u518D\u4F7F\u7528\u7684\u97F3\u8272\u53EF\u901A\u8FC7 API \u5220\u9664"}]},{name:"voice_url",type:"string",required:!1,description:{en:"The URL of voice data file",zh:"\u97F3\u8272\u6570\u636E\u6587\u4EF6\u83B7\u53D6\u94FE\u63A5"},notes:[{en:"- Exactly one of voice_url and video_id must be provided. Providing both or neither will result in an error.",zh:"- voice_url \u4E0E video_id \u5FC5\u987B\u4E14\u53EA\u80FD\u4F20\u5165\u4E00\u4E2A\uFF1B\u540C\u65F6\u4F20\u5165\u6216\u5747\u4E0D\u4F20\u5165\u90FD\u4F1A\u62A5\u9519"},{en:"- Supports .mp3 / .wav audio file and .mp4 / .mov video file",zh:"- \u652F\u6301 .mp3 / .wav / .mp4 / .mov \u683C\u5F0F\u7684\u97F3\u89C6\u9891\u6587\u4EF6"},{en:"- The voice needs to be clean and free of noise, with only one type of human voice present, with a duration of no less than 5 seconds and no longer than 30 seconds",zh:"- \u97F3\u9891\u4E2D\u4EBA\u58F0\u9700\u5E72\u51C0\u65E0\u6742\u97F3\uFF0C\u6709\u4E14\u53EA\u80FD\u6709\u4E00\u79CD\u4EBA\u58F0\uFF0C\u65F6\u957F\u4E0D\u77ED\u4E8E 5 \u79D2\u4E14\u4E0D\u957F\u4E8E 30 \u79D2"}]},{name:"video_id",type:"string",required:!1,description:{en:"Generated video ID, which can provide audio materials by referencing historical works",zh:"\u5386\u53F2\u4F5C\u54C1 ID\uFF0C\u53EF\u901A\u8FC7\u5F15\u7528\u5386\u53F2\u4F5C\u54C1\u63D0\u4F9B\u97F3\u9891\u7D20\u6750"},notes:[{en:"- Exactly one of video_id and voice_url must be provided. Providing both or neither will result in an error.",zh:"- video_id \u4E0E voice_url \u5FC5\u987B\u4E14\u53EA\u80FD\u4F20\u5165\u4E00\u4E2A\uFF1B\u540C\u65F6\u4F20\u5165\u6216\u5747\u4E0D\u4F20\u5165\u90FD\u4F1A\u62A5\u9519"},{en:`- Only videos that meet the following conditions can be used to customize voice:
  - The video is generated on V2.6 model and the value of sound parameter is on
  - The video is generated through Avatar API
  - The video is generated through Lip-Sync API`,zh:`- \u4EC5\u6EE1\u8DB3\u4EE5\u4E0B\u6761\u4EF6\u7684\u89C6\u9891\u53EF\u4EE5\u7528\u4E8E\u5B9A\u5236\u97F3\u8272\uFF1A
  - \u4F7F\u7528 V2.6 \u7248\u672C\u6A21\u578B\u751F\u6210\u4E14\u5F00\u542F sound \u53C2\u6570\u503C\u4E3A on \u7684\u89C6\u9891
  - \u901A\u8FC7\u6570\u5B57\u4EBA API \u751F\u6210\u7684\u89C6\u9891
  - \u901A\u8FC7\u5BF9\u53E3\u578B API \u751F\u6210\u7684\u89C6\u9891`},{en:"- The voice needs to be clean and free of noise, with only one type of human voice present, with a duration of no less than 5 seconds and no longer than 30 seconds",zh:"- \u97F3\u9891\u4E2D\u4EBA\u58F0\u9700\u5E72\u51C0\u65E0\u6742\u97F3\uFF0C\u6709\u4E14\u53EA\u80FD\u6709\u4E00\u79CD\u4EBA\u58F0\uFF0C\u65F6\u957F\u4E0D\u77ED\u4E8E 5 \u79D2\u4E14\u4E0D\u957F\u4E8E 30 \u79D2"}]},{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification address for the result of this task. If configured, the server will actively notify when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\uFF0C\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- For specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:"- Will not overwrite system-generated task ID, but supports querying task by this ID",zh:"- \u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Please note that the customized task ID must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]}],responseExample:{zh:`{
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
  "code": 0, // Error Codes\uFF1BSpecific definitions can be found in Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "task_status": "string", // Task status, Enum values\uFF1Asubmitted\u3001processing\u3001succeed\u3001failed
    "created_at": 1722769557708, // Task creation time, Unix timestamp, unit ms
    "updated_at": 1722769557708 // Task update time, Unix timestamp, unit ms
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/general/custom-voices \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "voice_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/out.mp3",
    "voice_name": "\u5B9A\u5236\u4EBA\u58F0",
    "callback_url": ""
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/general/custom-voices \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "voice_url": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/out.mp3",
    "voice_name": "Custom Voice",
    "callback_url": ""
  }'`}}]},{id:"query-custom-voice-single",method:"GET",path:"/v1/general/custom-voices/{id}",title:{en:"Query Custom Voice (Single)",zh:"\u67E5\u8BE2\u81EA\u5B9A\u4E49\u97F3\u8272\uFF08\u5355\u4E2A\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],pathParams:[{name:"task_id",type:"string",required:!1,description:{en:"The task ID returned when creating the custom voice. Use either task_id or external_task_id as the {id} path parameter; exactly one is required.",zh:"\u521B\u5EFA\u81EA\u5B9A\u4E49\u97F3\u8272\u4EFB\u52A1\u65F6\u8FD4\u56DE\u7684\u4EFB\u52A1 ID\u3002task_id \u4E0E external_task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u586B\u5199\u5230\u8DEF\u5F84\u53C2\u6570 {id} \u4E2D"}},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID for voice customization",zh:"\u97F3\u8272\u5B9A\u5236\u4EFB\u52A1\u7684\u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID"},notes:[{en:`- Use either external_task_id or task_id as the {id} path parameter; exactly one is required
- external_task_id must be unique for each user`,zh:`- external_task_id \u4E0E task_id \u5FC5\u987B\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u4E2A\uFF0C\u5E76\u5C06\u6240\u9009\u503C\u586B\u5199\u5230\u8DEF\u5F84\u53C2\u6570 {id} \u4E2D
- external_task_id \u5728\u5355\u7528\u6237\u4E0B\u5FC5\u987B\u4FDD\u8BC1\u552F\u4E00\u6027`}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "task_info": { // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F
      "external_task_id": "string" // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
    },
    "task_result": {
      "voices": [
        {
          "voice_id": "string", // \u5B9A\u5236\u7684\u97F3\u8272\u7684ID\uFF1B\u5168\u5C40\u552F\u4E00
          "voice_name": "string", // \u5B9A\u5236\u7684\u97F3\u8272\u7684\u540D\u79F0
          "trial_url": "string", // \u5B9A\u5236\u7684\u97F3\u8272\u7684\u8BD5\u542C\u97F3\u9891\u4E0B\u8F7DURL
          "owned_by": "kling" // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
        }
      ]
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
  "code": 0, // Error codes\uFF1BSpecific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values\uFF1Asubmitted\u3001processing\u3001succeed\u3001failed
    "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
    "task_info": { // Task creation parameters
      "external_task_id": "string" // Customer-defined task ID
    },
    "task_result": {
      "voices": [
        {
          "voice_id": "string", // Generated voice ID; globally unique
          "voice_name": "string", // Generated voice name
          "trial_url": "string", // Preview audio URL for the custom voice
          "owned_by": "kling" // Voice source, kling is the official voice library, and others are the creator's ID
        }
      ]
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
  --url 'https://api-beijing.klingai.com/v1/general/custom-voices/{id}' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/general/custom-voices/{id}' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-custom-voices-list",method:"GET",path:"/v1/general/custom-voices",title:{en:"Query Custom Voice (List)",zh:"\u67E5\u8BE2\u81EA\u5B9A\u4E49\u97F3\u8272\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1,1000]"}]}],responseExample:{zh:`{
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
        "voices": [
          {
            "voice_id": "string", // \u5B9A\u5236\u7684\u58F0\u97F3\u7684ID\uFF1B\u5168\u5C40\u552F\u4E00
            "voice_name": "string", // \u5B9A\u5236\u7684\u97F3\u8272\u7684\u540D\u79F0
            "trial_url": "string", // \u5B9A\u5236\u7684\u97F3\u8272\u7684\u8BD5\u542C\u97F3\u9891\u4E0B\u8F7DURL
            "owned_by": "kling" // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
          }
        ]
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
  "code": 0, // Error codes\uFF1BSpecific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status, Enum values\uFF1Asubmitted\u3001processing\u3001succeed\u3001failed
      "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "task_info": { // Task creation parameters
        "external_task_id": "string" // Customer-defined task ID
      },
      "task_result": {
        "voices": [
          {
            "voice_id": "string", // Generated voice ID; globally unique
            "voice_name": "string", // Generated voice name
            "trial_url": "string", // Preview audio URL for the custom voice
            "owned_by": "kling" // Voice source, kling is the official voice library, and others are the creator's ID
          }
        ]
      },
      "final_unit_deduction": "string", // The deduction units of task
      "final_balance_deduction": { // Balance deduction information
        "quota": "string", // Balance deduction discount price
        "list_price": "string" // Balance deduction list price
      },
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
      "updated_at": 1722769557708, // Task update time, Unix timestamp, unit: ms
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/general/custom-voices?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/general/custom-voices?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-presets-voices-list",method:"GET",path:"/v1/general/presets-voices",title:{en:"Query Presets Voice (List)",zh:"\u67E5\u8BE2\u5B98\u65B9\u97F3\u8272\uFF08\u5217\u8868\uFF09"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],queryParams:[{name:"pageNum",type:"int",required:!1,default:"1",description:{en:"Page number",zh:"\u9875\u7801"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1, 1000]"}]},{name:"pageSize",type:"int",required:!1,default:"30",description:{en:"Data volume per page",zh:"\u6BCF\u9875\u6570\u636E\u91CF"},notes:[{en:"Value range: [1, 1000]",zh:"\u53D6\u503C\u8303\u56F4\uFF1A[1,1000]"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
      "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "task_result": {
        "voices": [
          {
            "voice_id": "string", // \u7CFB\u7EDF\u9884\u7F6E\u7684\u97F3\u8272\u7684ID\uFF1B\u5168\u5C40\u552F\u4E00
            "voice_name": "string", // \u7CFB\u7EDF\u9884\u7F6E\u7684\u97F3\u8272\u7684\u540D\u79F0
            "trial_url": "string", // \u7CFB\u7EDF\u9884\u7F6E\u7684\u97F3\u8272\u7684\u8BD5\u542C\u97F3\u9891\u4E0B\u8F7DURL
            "owned_by": "kling" // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
          }
        ]
      },
      "created_at": 1722769557708, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
      "updated_at": 1722769557708 // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
    }
  ]
}`,en:`{
  "code": 0, // Error codes\uFF1BSpecific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": [
    {
      "task_id": "string", // Task ID, generated by the system
      "task_status": "string", // Task status, Enum values\uFF1Asubmitted\u3001processing\u3001succeed\u3001failed
      "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "created_at": 1722769557708, // Task creation time, Unix timestamp, unit: ms
      "updated_at": 1722769557708, // Task update time, Unix timestamp, unit: ms
      "task_result": {
        "voices": [
          {
            "voice_id": "string", // Official voice ID; globally unique
            "voice_name": "string", // Official voice name
            "trial_url": "string", // Preview audio URL for the preset voice
            "owned_by": "kling" // Voice source, kling is the official voice library, and others are the creator's ID
          }
        ]
      }
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request GET \\
  --url 'https://api-beijing.klingai.com/v1/general/presets-voices?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --request GET \\
  --url 'https://api-singapore.klingai.com/v1/general/presets-voices?pageNum=1&pageSize=30' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"delete-custom-voice",method:"POST",path:"/v1/general/delete-voices",title:{en:"Delete Custom Voice",zh:"\u5220\u9664\u81EA\u5B9A\u4E49\u97F3\u8272"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"voice_id",type:"string",required:!0,description:{en:"The ID of the voice to be deleted, only supports deleting custom voices",zh:"\u5F85\u5220\u9664\u7684\u97F3\u8272\u7684 ID\uFF0C\u4EC5\u652F\u6301\u5220\u9664\u81EA\u5B9A\u4E49\u97F3\u8272"}}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string" // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
  }
}`,en:`{
  "code": 0, // Error codes\uFF1BSpecific definitions can be found in "Error Code"
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string" // Task status, Enum values\uFF1Asubmitted\u3001processing\u3001succeed\u3001failed
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/general/delete-voices \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "voice_id": "850087542757535834"
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/general/delete-voices \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "voice_id": "850087542757535834"
  }'`}}]}]};export{e as apiData};
