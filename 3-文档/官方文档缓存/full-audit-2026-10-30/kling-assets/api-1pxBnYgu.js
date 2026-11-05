const e={name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data exchange format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},t={name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API Authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}},n={title:{en:"Drama Subtitle",zh:"\u5B57\u5E55\u8BD1\u5236"},endpoints:[{id:"create-drama-subtitle",method:"POST",path:"/solutions/drama_subtitle",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:[e,t],requestBody:[{name:"contents",type:"array",required:!0,description:{en:"The collection of input materials. The first version requires exactly one source video, and optionally accepts glossary entries.",zh:"\u8F93\u5165\u7684\u7D20\u6750\u5408\u96C6\u3002\u9996\u7248\u5FC5\u987B\u4E14\u53EA\u80FD\u4F20\u4E00\u4E2A\u6E90\u89C6\u9891\u7D20\u6750\uFF0C\u53EF\u9009\u4F20\u5165\u672F\u8BED\u8868\u3002"},notes:[{en:`- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"contents": [
  {
    "type": "source_video",
    "url": "https://your-cdn.com/drama_ep01.mp4"
  },
  {
    "type": "glossary",
    "source": "\u5B8B\u68E0",
    "target": "Song Tang"
  }
]
\`\`\``,zh:`- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"contents": [
  {
    "type": "source_video",
    "url": "https://your-cdn.com/drama_ep01.mp4"
  },
  {
    "type": "glossary",
    "source": "\u5B8B\u68E0",
    "target": "Song Tang"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Material type. Supported: source video, glossary.",zh:"\u7D20\u6750\u7C7B\u578B\u3002\u652F\u6301\uFF1A\u6E90\u89C6\u9891\u7D20\u6750\u3001\u672F\u8BED\u8868\u3002"},enum:["source_video","glossary"],notes:[{en:"- Enum values: `source_video`, `glossary`. Among them:\n  - `source_video`: source video identifier.\n  - `glossary`: glossary identifier.",zh:"- \u679A\u4E3E\u503C\uFF1A`source_video`\u3001`glossary`\u3002\u5176\u4E2D\uFF1A\n  - `source_video`\uFF1A\u6E90\u89C6\u9891\u7D20\u6750\u6807\u8BC6\u3002\n  - `glossary`\uFF1A\u672F\u8BED\u8868\u6807\u8BC6\u3002"}],enumDescriptions:[{value:"source_video",description:{en:"Source video.",zh:"\u6E90\u89C6\u9891\u7D20\u6750\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "source_video", // Source video identifier; required\n  "url": "string" // Material content. Only url is supported for now (base64 is not supported); must be an HTTP/HTTPS address accessible from the server; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "source_video", // \u6E90\u89C6\u9891\u7D20\u6750\u6807\u8BC6\uFF1B\u5FC5\u586B\n  "url": "string" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7 url \u65B9\u5F0F\u63D0\u4F9B\uFF0C\u6682\u4E0D\u652F\u6301 base64\uFF1B\u5FC5\u987B\u4E3A\u670D\u52A1\u7AEF\u53EF\u8BBF\u95EE\u7684 HTTP/HTTPS \u5730\u5740\uFF1B\u5FC5\u586B\n}\n```'},{en:"- The video file size must not exceed 500MB.",zh:"- \u89C6\u9891\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 500MB\u3002"},{en:"- The video duration must not exceed 300 seconds (5 minutes).",zh:"- \u89C6\u9891\u65F6\u957F\u4E0D\u80FD\u8D85\u8FC7 300 \u79D2\uFF085 \u5206\u949F\uFF09\u3002"},{en:"- The video must contain at least one video track and one audio track.",zh:"- \u5FC5\u987B\u81F3\u5C11\u5305\u542B\u4E00\u6761\u89C6\u9891\u8F68\u548C\u4E00\u6761\u97F3\u9891\u8F68\u3002"},{en:"- .mp4 (H.264 + AAC) is recommended; any format that FFmpeg can decode will be attempted.",zh:"- \u63A8\u8350 .mp4\uFF08H.264 + AAC\uFF09\uFF1BFFmpeg \u80FD\u89E3\u7801\u7684\u683C\u5F0F\u5747\u4F1A\u5C1D\u8BD5\u5904\u7406\u3002"},{en:"- There is no hard limit on resolution or frame rate; 240p\u20134K and no more than 60 FPS are recommended.",zh:"- \u5206\u8FA8\u7387\u3001\u5E27\u7387\u65E0\u786C\u9650\u5236\uFF0C\u5EFA\u8BAE 240p\uFF5E4K\u3001\u4E0D\u8D85\u8FC7 60 FPS\u3002"},{en:"- At most 1 source video is supported.",zh:"- \u6700\u591A\u652F\u6301 1 \u6761\u6E90\u89C6\u9891\u3002"}]},{value:"glossary",description:{en:"Glossary, used to pin the translation of proper nouns such as person names, place names and organization names.",zh:"\u672F\u8BED\u8868\uFF0C\u7528\u4E8E\u56FA\u5B9A\u4EBA\u540D\u3001\u5730\u540D\u3001\u7EC4\u7EC7\u540D\u7B49\u4E13\u540D\u7FFB\u8BD1\u3002"},notes:[{en:'- Defined in JSON format, where `source` is the original Chinese term and `target` is the expected English translation:\n```json\n{\n  "type": "glossary", // Glossary identifier; optional\n  "source": "\u82CF\u82B7", // The original Chinese term; required\n  "target": "Su Zhi" // The expected English translation; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C`source` \u4E3A\u4E2D\u6587\u539F\u8BCD\uFF0C`target` \u4E3A\u671F\u671B\u82F1\u6587\u8BD1\u6CD5\uFF1A\n```json\n{\n  "type": "glossary", // \u672F\u8BED\u8868\u6807\u8BC6\uFF1B\u9009\u586B\n  "source": "\u82CF\u82B7", // \u4E2D\u6587\u539F\u8BCD\uFF1B\u5FC5\u586B\n  "target": "Su Zhi" // \u671F\u671B\u82F1\u6587\u8BD1\u6CD5\uFF1B\u5FC5\u586B\n}\n```'},{en:"- At most 200 entries. After trimming leading and trailing spaces, neither side can be empty, and each entry can be at most 100 characters.",zh:"- \u6700\u591A 200 \u9879\uFF1B\u53BB\u9664\u9996\u5C3E\u7A7A\u683C\u540E\u4E0D\u80FD\u4E3A\u7A7A\uFF0C\u5355\u9879\u6700\u957F 100 \u4E2A\u5B57\u7B26\u3002"},{en:"- The glossary only constrains the translation result. Proper nouns that are not provided are translated automatically, and person names use Hanyu Pinyin by default.",zh:"- \u53EA\u7EA6\u675F\u7FFB\u8BD1\u7ED3\u679C\uFF1B\u672A\u4F20\u5165\u7684\u4E13\u540D\u7531\u7CFB\u7EDF\u81EA\u52A8\u7FFB\u8BD1\uFF0C\u4EBA\u540D\u9ED8\u8BA4\u4F7F\u7528\u6C49\u8BED\u62FC\u97F3\u3002"}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Parameters related to the output subtitle configuration.",zh:"\u8F93\u51FA\u5B57\u5E55\u914D\u7F6E\u76F8\u5173\u53C2\u6570\u3002"},children:[{name:"target_cps",type:"int",required:!1,default:"17",description:{en:"Target reading speed (characters per second, CPS), which controls how much the English subtitles are condensed.",zh:"\u76EE\u6807\u9605\u8BFB\u901F\u5EA6\uFF08\u5B57\u7B26/\u79D2\uFF0CCPS\uFF09\uFF0C\u63A7\u5236\u82F1\u6587\u5B57\u5E55\u7684\u538B\u7F29\u7A0B\u5EA6\u3002"},notes:[{en:"- Value range: an integer between 10 and 20.",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A10\uFF5E20 \u7684\u6574\u6570\u3002"},{en:"- A smaller value produces more concise and easier-to-read subtitles; a larger value keeps more of the original lines.",zh:"- \u503C\u8D8A\u5C0F\u5B57\u5E55\u8D8A\u7CBE\u7B80\u3001\u8D8A\u6613\u8BFB\uFF1B\u503C\u8D8A\u5927\u4FDD\u7559\u7684\u53F0\u8BCD\u4FE1\u606F\u8D8A\u591A\u3002"}]},{name:"target_language",type:"string",required:!1,default:"en",description:{en:"Target language.",zh:"\u76EE\u6807\u8BED\u8A00\u3002"},notes:[{en:"- Fixed value in the first version: en (English).",zh:"- \u9996\u7248\u56FA\u5B9A\u503C\uFF1Aen\uFF08\u82F1\u6587\uFF09\u3002"}]},{name:"margin_v",type:"int",required:!1,default:{en:"Auto",zh:"\u81EA\u52A8"},description:{en:"The distance in pixels between the subtitles and the bottom of the frame.",zh:"\u5B57\u5E55\u8DDD\u753B\u9762\u5E95\u90E8\u7684\u50CF\u7D20\u8DDD\u79BB\u3002"},notes:[{en:"- When omitted or set to null, the value is chosen automatically: 340 for portrait videos, 80 for landscape videos.",zh:"- \u7701\u7565\u6216\u4F20 null \u65F6\u81EA\u52A8\u9009\u62E9\uFF1A\u7AD6\u5C4F 340\uFF0C\u6A2A\u5C4F 80\u3002"},{en:"- Value range: an integer between 1 and 4096.",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A1\uFF5E4096 \u7684\u6574\u6570\u3002"},{en:"- Useful for avoiding the position of hard subtitles already burned into the source video.",zh:"- \u539F\u7247\u81EA\u5E26\u786C\u5B57\u5E55\u65F6\u53EF\u7528\u4E8E\u907F\u5F00\u539F\u5B57\u5E55\u4F4D\u7F6E\u3002"}]},{name:"font_size",type:"int",required:!1,default:{en:"Auto",zh:"\u81EA\u52A8"},description:{en:"Subtitle font size; a positive integer.",zh:"\u5B57\u5E55\u5B57\u53F7\uFF0C\u6B63\u6574\u6570\u3002"},notes:[{en:"- When omitted or set to null, the value is chosen automatically: 60 for portrait videos, 56 for landscape videos.",zh:"- \u7701\u7565\u6216\u4F20 null \u65F6\u81EA\u52A8\u9009\u62E9\uFF1A\u7AD6\u5C4F 60\uFF0C\u6A2A\u5C4F 56\u3002"},{en:"- Value range: an integer between 1 and 512.",zh:"- \u53D6\u503C\u8303\u56F4\uFF1A1\uFF5E512 \u7684\u6574\u6570\u3002"}]}]},{name:"options",type:"object",required:!1,description:{en:"General configuration, such as the callback URL and the custom task ID.",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID \u7B49\u3002"},notes:[{en:'```json\n"options": {\n  "callback_url": "https://example.com/cb", // The callback notification URL for the result of this task. If configured, the server actively sends a notification once the task reaches a final state (succeeded / failed)\n  "external_task_id": "string" // Custom task ID, can be used for queries; uniqueness must be guaranteed within the account\n}\n```',zh:'```json\n"options": {\n  "callback_url": "https://example.com/cb", // \u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u4EFB\u52A1\u5230\u8FBE\u7EC8\u6001\uFF08succeeded / failed\uFF09\u540E\u670D\u52A1\u7AEF\u4E3B\u52A8\u901A\u77E5\n  "external_task_id": "string" // \u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u53EF\u7528\u4E8E\u67E5\u8BE2\uFF0C\u9700\u5728\u8D26\u53F7\u8303\u56F4\u5185\u4FDD\u8BC1\u552F\u4E00\u6027\n}\n```'}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"The callback notification URL for the result of this task. If configured, the server actively sends a notification once the task reaches a final state (succeeded / failed); intermediate states do not trigger callbacks.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u4EFB\u52A1\u5230\u8FBE\u7EC8\u6001\uFF08succeeded / failed\uFF09\u540E\u670D\u52A1\u7AEF\u4E3B\u52A8\u901A\u77E5\uFF0C\u5904\u7406\u4E2D\u7684\u4E2D\u95F4\u72B6\u6001\u4E0D\u89E6\u53D1\u56DE\u8C03\u3002"},notes:[{en:"- For the schema of the notification message, see [Callback Protocol](/document-api/api/get-started/callbacks).",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID.",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A user-defined task ID; passing it will not overwrite the system-generated task ID, but it can be used to query the task.",zh:"- \u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Please note that uniqueness must be guaranteed within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "id": "string", // \u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID
    "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "external_id": "string" // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
  }
}`,en:`{
  "code": 0, // Error code; see Error Codes for the specific definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot issues
  "data": {
    "id": "string", // The task ID generated by the system
    "status": "string", // Task status, enum values: submitted, processing, succeeded, failed
    "create_time": 1781080778802, // Task creation time, Unix timestamp, in ms
    "update_time": 1781080794151, // Task update time, Unix timestamp, in ms
    "external_id": "string" // The custom task ID of this task (if any)
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location --request POST 'https://api-beijing.klingai.com/solutions/drama_subtitle' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "source_video",
      "url": "https://your-cdn.com/drama_ep01.mp4"
    },
    {
      "type": "glossary",
      "source": "\u5B8B\u68E0",
      "target": "Song Tang"
    },
    {
      "type": "glossary",
      "source": "\u987E\u6C0F\u96C6\u56E2",
      "target": "Gu Group"
    }
  ],
  "settings": {
    "target_cps": 17
  },
  "options": {
    "callback_url": "https://example.com/callback",
    "external_task_id": "my_task_123"
  }
}'`,en:`curl --location --request POST 'https://api-singapore.klingai.com/solutions/drama_subtitle' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "source_video",
      "url": "https://your-cdn.com/drama_ep01.mp4"
    },
    {
      "type": "glossary",
      "source": "\u5B8B\u68E0",
      "target": "Song Tang"
    },
    {
      "type": "glossary",
      "source": "\u987E\u6C0F\u96C6\u56E2",
      "target": "Gu Group"
    }
  ],
  "settings": {
    "target_cps": 17
  },
  "options": {
    "callback_url": "https://example.com/callback",
    "external_task_id": "my_task_123"
  }
}'`}}]},{id:"query-drama-subtitle-by-id",method:"GET",path:"/solutions",title:{en:"Query Task (by Specified Task ID)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09"},notices:[{en:"Task query is a platform-level general API, applicable to all Kling solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"}],headers:[e,t],queryParams:[{name:"task_ids",type:"string",required:!1,description:{en:"The system-defined task ID to be queried.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u7CFB\u7EDF\u5B9A\u4E49\u7684\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A request query parameter; append the value after the `?` in the request URL.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- You must choose one and only one of the two ID types, task_ids and external_task_ids; they cannot be used at the same time.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Batch query is supported, with up to 20 tasks queried at the same time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}]},{name:"external_task_ids",type:"string",required:!1,description:{en:"The custom task ID to be queried.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- A request query parameter; append the value after the `?` in the request URL.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- You must choose one and only one of the two ID types, task_ids and external_task_ids; they cannot be used at the same time.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Batch query is supported, with up to 20 tasks queried at the same time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [ // \u4EFB\u52A1\u5217\u8868
    {
      "id": "string", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1 ID
      "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "message": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0
      "create_time": 1787625163493, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "update_time": 1787626307663, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "external_id": "string", // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
      "outputs": [ // \u751F\u6210\u4EA7\u7269\u5217\u8868
        {
          "type": "subbed_video", // \u751F\u6210\u7ED3\u679C\u4E3A\u300C\u82F1\u6587\u786C\u5B57\u5E55\u6210\u7247\u300D\u65F6\u8FD4\u56DE
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u89C6\u9891/\u6587\u4EF6\u4F1A\u5728 30 \u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "duration": "string" // \u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4D\u79D2
        },
        {
          "type": "srt", // \u751F\u6210\u7ED3\u679C\u4E3A\u300CSRT \u5B57\u5E55\u6587\u4EF6\u300D\u65F6\u8FD4\u56DE
          "url": "string" // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        },
        {
          "type": "ass", // \u751F\u6210\u7ED3\u679C\u4E3A\u300CASS \u5B57\u5E55\u6587\u4EF6\u300D\u65F6\u8FD4\u56DE
          "url": "string" // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        }
      ],
      "billing": [ // \u4EFB\u52A1\u6D88\u8017\u4FE1\u606F
        {
          "charge_type": "unit", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF1A\u8D44\u6E90\u5305
          "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1Bunit \u65F6\u4EE3\u8868\u79EF\u5206\u6263\u51CF\u91CF\uFF1B\u5341\u8FDB\u5236
          "package_type": "string" // \u6D88\u8017\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u4EC5 charge_type=unit \u65F6\u5B58\u5728\uFF1B\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1Avideo
        },
        {
          "charge_type": "cash", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF1A\u4F59\u989D
          "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1Bcash \u65F6\u4EE3\u8868\u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7\uFF1B\u5341\u8FDB\u5236
          "cash_type": "balance", // \u989D\u5EA6\u7C7B\u578B\uFF0C\u4EC5 charge_type=cash \u65F6\u5B58\u5728\uFF1B\u679A\u4E3E\u503C\uFF1Abalance\uFF08\u6B63\u5F0F\u989D\u5EA6\uFF09\u3001test_balance\uFF08\u6D4B\u8BD5\u91D1\uFF09
          "list_price": "string", // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7\uFF0C\u4EC5 charge_type=cash \u65F6\u5B58\u5728
          "currency": "CNY" // \u8D27\u5E01\u7C7B\u578B\uFF0C\u4EC5 charge_type=cash \u65F6\u5B58\u5728\uFF1B\u679A\u4E3E\u503C\uFF1ACNY\uFF08\u4EBA\u6C11\u5E01\uFF09\u3001USD\uFF08\u7F8E\u5143\uFF09
        }
      ]
    }
  ]
}`,en:`{
  "code": 0, // Error code; see Error Codes for the specific definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, generated by the system, used to track requests and troubleshoot issues
  "data": [ // Task list
    {
      "id": "string", // The task ID being queried
      "status": "string", // Task status, enum values: submitted, processing, succeeded, failed
      "message": "string", // Task status information; when the task fails, the failure reason is shown
      "create_time": 1787625163493, // Task creation time, Unix timestamp, in ms
      "update_time": 1787626307663, // Task update time, Unix timestamp, in ms
      "external_id": "string", // The custom task ID of this task (if any)
      "outputs": [ // The list of generated outputs
        {
          "type": "subbed_video", // Returned when the output is the English hard-subtitled video
          "url": "string", // The URL of the generated result, in anti-leech format (please note that to ensure information security, generated videos/files will be cleared after 30 days, please transfer and save them in time)
          "duration": "string" // Video duration, in seconds
        },
        {
          "type": "srt", // Returned when the output is the SRT subtitle file
          "url": "string" // The URL of the generated result, in anti-leech format
        },
        {
          "type": "ass", // Returned when the output is the ASS subtitle file
          "url": "string" // The URL of the generated result, in anti-leech format
        }
      ],
      "billing": [ // Task consumption information
        {
          "charge_type": "unit", // The type of account consumed: resource package
          "amount": "string", // The deducted amount; for unit it represents the number of credits deducted; decimal
          "package_type": "string" // The type of resource package consumed, only exists when charge_type=unit; fixed enum value: video
        },
        {
          "charge_type": "cash", // The type of account consumed: balance
          "amount": "string", // The deducted amount; for cash it represents the discounted price of the quota deduction; decimal
          "cash_type": "balance", // Quota type, only exists when charge_type=cash. Enum values: balance (formal quota), test_balance (test credit)
          "list_price": "string", // The list price of the quota deduction, only exists when charge_type=cash
          "currency": "USD" // Currency type, only exists when charge_type=cash. Enum values: CNY (Chinese Yuan), USD (US Dollar)
        }
      ]
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl -X GET "https://api-beijing.klingai.com/solutions?task_ids=id1,id2" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl -X GET "https://api-singapore.klingai.com/solutions?task_ids=id1,id2" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-drama-subtitle-cursor",method:"POST",path:"/solutions",title:{en:"Query Task (by Cursor)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6E38\u6807\uFF09"},notices:[{en:"Task query is a platform-level general API, applicable to all Kling solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"}],headers:[e,t],requestBody:[{name:"start_time",type:"long",required:!1,default:{en:"end_time - 30 days",zh:"end_time - 30\u5929"},description:{en:"The start time for filtering tasks by creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u5F00\u59CB\u65F6\u95F4\u3002"},notes:[{en:"- Unix timestamp in milliseconds.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Defaults to end_time - 30 days.",zh:"- \u9ED8\u8BA4\u503C\u4E3A end_time - 30 \u5929\u3002"},{en:"- Must be earlier than end_time.",zh:"- \u5F00\u59CB\u65F6\u95F4\u9700\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4\u3002"}]},{name:"end_time",type:"long",required:!1,default:{en:"Current time",zh:"\u5F53\u524D\u65F6\u95F4"},description:{en:"The end time for filtering tasks by creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u7ED3\u675F\u65F6\u95F4\u3002"},notes:[{en:"- Defaults to the current time.",zh:"- \u9ED8\u8BA4\u503C\u4E3A\u5F53\u524D\u65F6\u95F4\u3002"},{en:"- Unix timestamp in milliseconds.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Must be later than start_time.",zh:"- \u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002"}]},{name:"cursor",type:"string",required:!1,description:{en:"The pagination cursor, indicating the starting point for the query.",zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u5373\u67E5\u8BE2\u8D77\u70B9\u3002"},notes:[{en:"- Set this parameter to the next_cursor value returned by the previous query.",zh:"- \u53C2\u6570\u503C\u6765\u81EA\u4E0A\u6B21\u67E5\u8BE2\u65F6\u8FD4\u56DE\u7684 next_cursor \u53C2\u6570\u3002"},{en:"- When this parameter is provided, the query uses the cursor first, and start_time and end_time are ignored.",zh:"- \u5F53\u524D\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u4F18\u5148\u57FA\u4E8E\u5F53\u524D\u53C2\u6570\u503C\u67E5\u8BE2\uFF0C\u6B64\u65F6\u5F00\u59CB\u65F6\u95F4\u548C\u7ED3\u675F\u65F6\u95F4\u53C2\u6570\u5C06\u5931\u6548\u3002"}]},{name:"limit",type:"int",required:!1,default:"500",description:{en:"The number of tasks to query.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u6570\u91CF\u3002"},notes:[{en:"- If 0 or a negative value is provided, it is treated as 1.",zh:"- \u4F20\u5165 0 \u6216\u8D1F\u6570\u65F6\uFF0C\u6309 1 \u5904\u7406\u3002"},{en:"- The maximum value is 500. If fewer than 500 results are available, all matching results are returned.",zh:"- \u6700\u5927\u503C 500\uFF1B\u5F53\u67E5\u8BE2\u7ED3\u679C\u6570\u91CF\u4E0D\u8DB3 500 \u65F6\u5C55\u793A\u6240\u6709\u67E5\u8BE2\u7ED3\u679C\u3002"}]},{name:"filters",type:"array",required:!1,description:{en:"Filter conditions for the task query, such as task status.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u6761\u4EF6\uFF0C\u5982\uFF1A\u4EFB\u52A1\u72B6\u6001\u3002"},notes:[{en:`- Specify filter conditions using key and values. For example, to query tasks with a status of succeeded:
- The reference format is as follows; see below for parameter descriptions:
\`\`\`json
"filters": [
  {
    "key": "status",
    "values": ["succeeded"]
  }
]
\`\`\``,zh:`- \u901A\u8FC7 key & value \u7684\u65B9\u5F0F\u8BBE\u7F6E\u67E5\u8BE2\u6761\u4EF6\uFF0C\u5982\uFF1A\u67E5\u8BE2\u72B6\u6001\u4E3A succeeded \u7684\u4EFB\u52A1\u3002
- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"filters": [
  {
    "key": "status",
    "values": ["succeeded"]
  }
]
\`\`\``}],children:[{name:"key",type:"string",required:!1,description:{en:"The filter dimension; currently filtering by conditions such as task status is supported.",zh:"\u7B5B\u9009\u7EF4\u5EA6\uFF0C\u76EE\u524D\u652F\u6301\u6309\u4EFB\u52A1\u72B6\u6001\u7B49\u6761\u4EF6\u7B5B\u9009\u3002"},enum:["status"],notes:[{en:"- Enum values: `status`. Among them:\n  - `status`: task status",zh:"- \u679A\u4E3E\u503C\uFF1A`status`\u3002\u5176\u4E2D\uFF1A\n  - `status`\uFF1A\u4EFB\u52A1\u72B6\u6001"}],enumDescriptions:[{value:"status",description:{en:"Filter by task status.",zh:"\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "key": "status", // The filter dimension; filter by task status, fixed parameter value: status; required\n  "values": ["succeeded"] // The conditions corresponding to the filter dimension, enum values: submitted, processing, succeeded, failed, meaning respectively: submitted, generating, generated successfully, generation failed; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "key": "status", // \u7B5B\u9009\u7EF4\u5EA6\uFF0C\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Astatus\uFF1B\u5FC5\u586B\n  "values": ["succeeded"] // \u7B5B\u9009\u7EF4\u5EA6\u5BF9\u5E94\u6761\u4EF6\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\u3001processing\u3001succeeded\u3001failed\uFF0C\u4F9D\u6B21\u4E3A\uFF1A\u5DF2\u63D0\u4EA4\u3001\u751F\u6210\u4E2D\u3001\u751F\u6210\u6210\u529F\u3001\u751F\u6210\u5931\u8D25\uFF1B\u5FC5\u586B\n}\n```'}]}]}]}],responseExample:{zh:`{
  "code": 0,
  "message": "string",
  "request_id": "string",
  "data": {
    "result": [ "... \u7ED3\u6784\u4E0E\u300C\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09\u300D\u54CD\u5E94\u4F53\u4E00\u81F4 ..." ], // \u4EFB\u52A1\u5217\u8868\uFF0C\u7ED3\u6784\u4E0E\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09\u54CD\u5E94\u4F53\u4E00\u81F4
    "count": 1, // \u67E5\u8BE2\u7ED3\u679C\u6570\u91CF
    "next_cursor": "string", // \u6E38\u6807\u4FE1\u606F\uFF0C\u53EF\u7528\u4E8E\u7EE7\u7EED\u67E5\u8BE2\u540E\u7EED
    "has_more": true // \u57FA\u4E8E\u6E38\u6807\u4FE1\u606F\uFF0C\u662F\u5426\u8FD8\u6709\u672A\u67E5\u8BE2\u5230\u7684\u6570\u636E
  }
}`,en:`{
  "code": 0,
  "message": "string",
  "request_id": "string",
  "data": {
    "result": [ "... the structure is the same as the response body of Query Task (by Specified Task ID) ..." ], // The list of tasks. The structure is the same as the response body of Query Task (by Specified Task ID).
    "count": 1, // The number of query results
    "next_cursor": "string", // The pagination cursor for querying subsequent data
    "has_more": true // Indicates whether more data is available based on the cursor
  }
}`}}]};export{n as apiData};
