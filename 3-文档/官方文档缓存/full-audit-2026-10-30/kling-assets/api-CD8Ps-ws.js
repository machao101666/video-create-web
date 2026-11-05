const e={title:{en:"TTS",zh:"\u8BED\u97F3\u5408\u6210"},endpoints:[{id:"create-tts",method:"POST",path:"/v1/audio/tts",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},description:{en:"Text-to-Speech synthesis API for generating audio from text.",zh:"\u6587\u5B57\u8F6C\u8BED\u97F3\u5408\u6210 API\uFF0C\u7528\u4E8E\u4ECE\u6587\u672C\u751F\u6210\u97F3\u9891\u3002"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"text",type:"string",required:!0,description:{en:"Text Content for Audio Synthesis",zh:"\u5408\u6210\u97F3\u9891\u7684\u6587\u6848"},notes:[{en:"- The maximum length of the text content is 1000 characters; content that is too long will return an error code and other information.",zh:"- \u6587\u672C\u5185\u5BB9\u6700\u5927\u957F\u5EA61000\uFF0C\u5185\u5BB9\u8FC7\u957F\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F"},{en:"- The system will validate the text content; if there are issues, it will return an error code and other information.",zh:"- \u7CFB\u7EDF\u4F1A\u6821\u9A8C\u6587\u672C\u5185\u5BB9\uFF0C\u5982\u6709\u95EE\u9898\u4F1A\u8FD4\u56DE\u9519\u8BEF\u7801\u7B49\u4FE1\u606F"}]},{name:"voice_id",type:"string",required:!0,description:{en:"Voice ID",zh:"\u97F3\u8272 ID"},notes:[{en:"- The system offers a variety of voice options to choose from. For specific voice effects, voice IDs, and corresponding voice languages, see [Voice Guide](https://docs.qingque.cn/s/home/eZQDvafJ4vXQkP8T9ZPvmye8S?identityId=2E1MlYrrPk4). Voice previews do not support custom scripts.",zh:"- \u7CFB\u7EDF\u63D0\u4F9B\u591A\u79CD\u97F3\u8272\u53EF\u4F9B\u9009\u62E9\uFF0C\u5177\u4F53\u97F3\u8272\u6548\u679C\u3001\u97F3\u8272ID\u3001\u97F3\u8272\u8BED\u79CD\u5BF9\u5E94\u5173\u7CFB[\u70B9\u6B64\u67E5\u770B](https://docs.qingque.cn/s/home/eZQDvafJ4vXQkP8T9ZPvmye8S?identityId=2E1MlYrrPk4)\uFF1B\u97F3\u8272\u8BD5\u542C\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6587\u6848"},{en:"- Voice preview file naming convention: Voice Name#Voice ID#Voice Language",zh:"- \u97F3\u8272\u8BD5\u542C\u6587\u4EF6\u547D\u540D\u89C4\u8303\uFF1A\u97F3\u8272\u540D\u79F0#\u97F3\u8272ID#\u97F3\u8272\u8BED\u79CD"}]},{name:"voice_language",type:"string",required:!0,default:"zh",description:{en:"Voice Language",zh:"\u97F3\u8272\u8BED\u79CD"},enum:["zh","en"],notes:[{en:"- The voice language corresponds to the Voice ID, as detailed above.",zh:"- \u97F3\u8272\u8BED\u79CD\u4E0E\u97F3\u8272ID\u5BF9\u5E94\uFF0C\u8BE6\u89C1\u4E0A\u6587"}]},{name:"voice_speed",type:"float",required:!1,default:"1.0",description:{en:"Speech Rate",zh:"\u8BED\u901F"},notes:[{en:"- Valid range: [0.8, 2.0], accurate to one decimal place; values outside this range will be automatically rounded.",zh:"- \u6709\u6548\u8303\u56F4\uFF1A0.8~2.0\uFF0C\u7CBE\u786E\u81F3\u5C0F\u6570\u70B9\u540E1\u4F4D\uFF0C\u8D85\u51FA\u90E8\u5206\u5C06\u81EA\u52A8\u56DB\u820D\u4E94\u5165"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_id": "string", // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
    "task_status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "task_status_msg": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
    "task_result": {
      "audios": [
        {
          "id": "string", // \u751F\u6210\u7684\u97F3\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00\uFF0C\u5C06\u572830\u5929\u540E\u88AB\u6E05\u7406
          "url": "string", // \u751F\u6210\u97F3\u9891\u7684URL\uFF0C\u5982 https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.mp3\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "duration": "string" // \u97F3\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds\uFF08\u79D2\uFF09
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
  "code": 0, // Error codes; Specific definitions can be found in Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": {
    "task_id": "string", // Task ID, generated by the system
    "task_status": "string", // Task status, Enum values: submitted, processing, succeed, failed
    "task_status_msg": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
    "task_result": {
      "audios": [
        {
          "id": "string", // Generated sound ID; globally unique, will be cleared after 30 days
          "url": "string", // URL for generating sounds\uFF0Csuch as https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.mp3(To ensure information security, generated images/videos will be cleared after 30 days. Please make sure to save them promptly.)
          "duration": "string" // Total audio duration, unit: s (seconds)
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
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/audio/tts \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "text": "Throughout my time in college, several memorable event left a significant impact on my life",
    "voice_id": "oversea_male1",
    "voice_language": "en",
    "voice_speed": 1
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/audio/tts \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "text": "Throughout my time in college, several memorable event left a significant impact on my life",
    "voice_id": "oversea_male1",
    "voice_language": "en",
    "voice_speed": 1
  }'`}}]}]};export{e as apiData};
