const e={name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data exchange format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},n={name:"Authorization",type:"string",required:!0,description:{en:"Auth credentials, see API Authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}},t={title:{en:"AI Apparel Replicator",zh:"\u4E00\u952E\u6362\u88C5"},endpoints:[{id:"create-clothing-dupe",method:"POST",path:"/solutions/e-commerce/clothing_dupe",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:[e,n],requestBody:[{name:"contents",type:"array",required:!0,description:{en:"A collection of reference inputs (prompts, images, videos, audio assets such as BGM and voiceover, etc.).",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u5546\u54C1\u63CF\u8FF0\u3001\u53C2\u8003\u89C6\u9891\u3001\u5546\u54C1\u56FE\u3001\u6A21\u7279\u56FE\u3001\u97F3\u9891\u7D20\u6750\uFF08BGM\u3001\u914D\u97F3\u97F3\u8272\uFF09\u7B49\u3002"},notes:[{en:`- The reference format is as follows, with detailed parameter descriptions provided below:
\`\`\`json
"contents": [
  {
    "type": "product_info",
    "text": "string"
  },
  {
    "type": "source_video",
    "url": "https://your-cdn.com/ref_video.mp4"
  },
  {
    "type": "product_image",
    "url": "https://your-cdn.com/product.jpg"
  },
  {
    "type": "model_image",
    "url": "https://your-cdn.com/model.jpg"
  },
  {
    "type": "bgm",
    "url": "https://cdn.example.com/b.mp3"
  },
  {
    "type": "voice",
    "voice_id": "calm_sales_woman"
  }
]
\`\`\``,zh:`- \u53C2\u8003\u683C\u5F0F\u5982\u4E0B\uFF0C\u53C2\u6570\u8BF4\u660E\u8BE6\u89C1\u4E0B\u6587\uFF1A
\`\`\`json
"contents": [
  {
    "type": "product_info",
    "text": ""
  },
  {
    "type": "source_video",
    "url": "https://your-cdn.com/ref_video.mp4"
  },
  {
    "type": "product_image",
    "url": "https://your-cdn.com/product.jpg"
  },
  {
    "type": "model_image",
    "url": "https://your-cdn.com/model.jpg"
  },
  {
    "type": "bgm",
    "url": "https://cdn.example.com/b.mp3"
  },
  {
    "type": "voice",
    "voice_id": "calm_sales_woman"
  }
]
\`\`\``}],children:[{name:"type",type:"string",required:!0,description:{en:"Input type. Supports: product info, source video, product image, model image, background music, and voice.",zh:"\u7D20\u6750\u7C7B\u578B\u3002\u652F\u6301\uFF1A\u5546\u54C1\u63CF\u8FF0\u3001\u53C2\u8003\u89C6\u9891\u3001\u5546\u54C1\u56FE\u3001\u6A21\u7279\u56FE\u3001\u80CC\u666F\u97F3\u4E50\u3001TTS \u97F3\u8272\u3002"},enum:["product_info","source_video","product_image","model_image","bgm","voice"],notes:[{en:"- Enum values: `product_info`, `source_video`, `product_image`, `model_image`, `bgm`, `voice`; where:\n  - `product_info`: product description input identifier.\n  - `source_video`: reference video input identifier.\n  - `product_image`: product image input identifier.\n  - `model_image`: model image input identifier (optional).\n  - `bgm`: background music for the output video (optional).\n  - `voice`: TTS voiceover for the output video (optional).",zh:"- \u679A\u4E3E\u503C\uFF1A`product_info`\u3001`source_video`\u3001`product_image`\u3001`model_image`\u3001`bgm`\u3001`voice`\u3002\u5176\u4E2D\uFF1A\n  - `product_info`\uFF1A\u5546\u54C1\u63CF\u8FF0\u6807\u8BC6\u3002\n  - `source_video`\uFF1A\u53C2\u8003\u89C6\u9891\u7D20\u6750\u6807\u8BC6\u3002\n  - `product_image`\uFF1A\u5546\u54C1\u56FE\u7D20\u6750\u6807\u8BC6\u3002\n  - `model_image`\uFF1A\u6A21\u7279\u56FE\u7D20\u6750\u6807\u8BC6\uFF08\u9009\u586B\uFF09\u3002\n  - `bgm`\uFF1A\u6700\u7EC8\u8F93\u51FA\u89C6\u9891\u80CC\u666F\u97F3\u4E50\u7D20\u6750\uFF08\u9009\u586B\uFF09\u3002\n  - `voice`\uFF1A\u6700\u7EC8\u8F93\u51FA\u89C6\u9891 TTS \u97F3\u8272\u7D20\u6750\uFF08\u9009\u586B\uFF09\u3002"}],enumDescriptions:[{value:"product_info",description:{en:"Product description.",zh:"\u5546\u54C1\u63CF\u8FF0\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "product_info", // Input type, fixed value: product_info; required\n  "text": "string" // Text prompt content, max length 2500 characters; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "product_info", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aproduct_info\uFF1B\u5FC5\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\u5185\u5BB9\uFF0C\u5185\u5BB9\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC72500\u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'}]},{value:"source_video",description:{en:"Reference video input.",zh:"\u53C2\u8003\u89C6\u9891\u7D20\u6750\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "source_video", // Reference video input identifier; required\n  "url": "string" // Input content, provided via URL only; required\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "source_video", // \u53C2\u8003\u89C6\u9891\u7D20\u6750\u6807\u8BC6\uFF1B\u5FC5\u586B\n  "url": "string" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u65B9\u5F0F\u63D0\u4F9B\uFF0C\u6682\u4E0D\u652F\u6301base64\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B\n}\n```'},{en:"- The video file size cannot exceed 100MB.",zh:"- \u89C6\u9891\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 100MB\u3002"},{en:"- The video duration should be between 5 seconds (inclusive) and 180 seconds (inclusive).",zh:"- \u89C6\u9891\u65F6\u957F\u9700\u4ECB\u4E8E 5 \u79D2\uFF08\u542B\uFF09\u548C 180 \u79D2\uFF08\u542B\uFF09\u4E4B\u95F4\u3002"},{en:"- Video format: .mp4, .mov.",zh:"- \u89C6\u9891\u683C\u5F0F\u652F\u6301 .mp4 / .mov\u3002"},{en:"- The width and height dimensions of the video should be between 576px (inclusive) and 4553px (inclusive), with a total pixel area not exceeding 8,294,400. The aspect ratio of the video should be between 0.4 and 2.",zh:"- \u89C6\u9891\u5BBD\u9AD8\u5C3A\u5BF8\u9700\u4ECB\u4E8E 576px\uFF08\u542B\uFF09\u548C 4553px\uFF08\u542B\uFF09\u4E4B\u95F4\uFF0C\u50CF\u7D20\u603B\u9762\u79EF\u4E0D\u8D85\u8FC7 8294400\u3002\u5176\u4E2D\uFF1A\u89C6\u9891\u7684\u5BBD\u9AD8\u6BD4\u9700\u5728 0.4~2 \u4E4B\u95F4\u3002"},{en:"- Supported input frame rates range from 24 fps (inclusive) to 60 fps (inclusive). Generated videos are output at 24 fps.",zh:"- \u89C6\u9891\u5E27\u7387\u652F\u6301 24fps\uFF08\u542B\uFF09\uFF5E60fps\uFF08\u542B\uFF09\uFF08\u751F\u6210\u89C6\u9891\u7684\u5E27\u7387\u4E3A 24fps\uFF09\u3002"}]},{value:"product_image",description:{en:"Product image reference input.",zh:"\u5546\u54C1\u56FE\u53C2\u8003\u7D20\u6750\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "product_image", // Product image input identifier; required\n  "url": "string" // Input content, can be provided via URL or Base64; required\n}\n```',zh:`- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A
\`\`\`json
{
  "type": "product_image", // \u5546\u54C1\u56FE\u7D20\u6750\u6807\u8BC6\uFF1B\u5FC5\u586B
  "url": "https://cdn.example.com/1.jpg" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B
},
{
  "type": "product_image",
  "url": "https://cdn.example.com/2.jpg"
}
\`\`\``},{en:"- Image format: .jpg, .jpeg, .png, .webp.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png / .webp\u3002"},{en:"- The size of the image file cannot exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB\u3002"},{en:"- The width and height dimensions of the image should not be less than 300px, and the aspect ratio should be between 1:2.5 and 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4\u3002"},{en:"- Maximum 5 product images can be uploaded simultaneously.",zh:"- \u6700\u591A\u652F\u6301\u540C\u65F6\u4E0A\u4F20 5 \u5F20\u5546\u54C1\u56FE\u3002"}]},{value:"model_image",description:{en:"Model image reference input.",zh:"\u6A21\u7279\u56FE\u53C2\u8003\u7D20\u6750\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "model_image", // Model image input identifier; optional\n  "url": "string" // Input content, can be provided via URL or Base64; optional\n}\n```',zh:`- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A
\`\`\`json
{
  "type": "model_image", // \u6A21\u7279\u56FE\u7D20\u6750\u6807\u8BC6\uFF1B\u9009\u586B
  "url": "https://cdn.example.com/a.jpg" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u6216base64\u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u9009\u586B
},
{
  "type": "model_image",
  "url": "https://cdn.example.com/b.jpg"
}
\`\`\``},{en:"- Image format: .jpg, .jpeg, .png, .webp.",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png / .webp\u3002"},{en:"- The size of the image file cannot exceed 50MB.",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB\u3002"},{en:"- The width and height dimensions of the image should not be less than 300px, and the aspect ratio should be between 1:2.5 and 2.5:1.",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4\u3002"},{en:"- Maximum 5 model images can be uploaded simultaneously.",zh:"- \u6700\u591A\u652F\u6301\u540C\u65F6\u4E0A\u4F20 5 \u5F20\u6A21\u7279\u56FE\u3002"},{en:"- This field is optional. If not provided, the system uses the person/model from the reference video by default.",zh:"- \u6B64\u9879\u4E3A\u9009\u586B\uFF0C\u4E0D\u4F20\u5219\u9ED8\u8BA4\u4F7F\u7528\u53C2\u8003\u89C6\u9891\u4E2D\u7684\u4EBA\u7269\u5F62\u8C61\u3002"}]},{value:"bgm",description:{en:"Background music for the output video.",zh:"\u6700\u7EC8\u8F93\u51FA\u89C6\u9891\u80CC\u666F\u97F3\u4E50\u7D20\u6750\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "bgm", // Output video BGM identifier; optional\n  "url": "string" // Audio file, provided via URL only; optional\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "bgm", // \u8F93\u51FA\u89C6\u9891\u80CC\u666F\u97F3\u4E50\uFF1B\u9009\u586B\n  "url": "https://cdn.example.com/b.mp3" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7url\u65B9\u5F0F\u63D0\u4F9B\uFF0C\u6682\u4E0D\u652F\u6301base64\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u9009\u586B\n}\n```'},{en:"- Supported formats: .mp3, .m4a, .wav, .wave.",zh:"- \u97F3\u9891\u683C\u5F0F\u652F\u6301 .mp3 / .m4a / .wav / .wave\u3002"},{en:"- File size cannot exceed 50MB.",zh:"- \u97F3\u9891\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB\u3002"},{en:"- Recommended duration: 5s\u201310min. If the audio duration is shorter than the video, it will be looped. If longer, it will be trimmed to match the video duration.",zh:"- \u97F3\u9891\u6587\u4EF6\u65F6\u957F\u5EFA\u8BAE\u5728 5s~10min\u3002\u82E5\u97F3\u9891\u65F6\u957F\u77ED\u4E8E\u89C6\u9891\uFF1A\u5FAA\u73AF\u64AD\u653E\u81F3\u89C6\u9891\u7ED3\u675F\uFF1B\u82E5\u97F3\u9891\u65F6\u957F\u957F\u4E8E\u89C6\u9891\uFF1A\u4ECE\u5F00\u5934\u5BF9\u9F50\u622A\u53D6\uFF0C\u4EC5\u4FDD\u7559\u4E0E\u89C6\u9891\u7B49\u957F\u7684\u90E8\u5206\u3002"},{en:"- Maximum 1 audio file.",zh:"- \u6700\u591A\u652F\u6301\u4E0A\u4F20 1 \u6761\u97F3\u9891\u6587\u4EF6\u3002"},{en:"- This field is optional. If not provided, BGM is automatically matched from the system BGM library.",zh:"- \u6B64\u9879\u4E3A\u9009\u586B\uFF0C\u672A\u4F20\u5219\u4ECE bgm \u5E93\u81EA\u52A8\u5339\u914D\u63A8\u8350\u3002"}]},{value:"voice",description:{en:"TTS voiceover for the output video.",zh:"\u6700\u7EC8\u8F93\u51FA\u89C6\u9891 TTS \u914D\u97F3\u7D20\u6750\u3002"},notes:[{en:'- Defined in JSON format, as follows:\n```json\n{\n  "type": "voice", // TTS voiceover identifier; optional\n  "voice_id": "calm_sales_woman" // TTS voice ID string. Custom voice uploads are not supported; select a voice ID from the official voice library. If provided, the specified TTS voice will be used; if omitted, the video defaults to Talking Head; optional\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "voice", // \u8F93\u51FA\u89C6\u9891\u914D\u97F3\uFF1B\u9009\u586B\n  "voice_id": "calm_sales_woman" // TTS\u97F3\u8272ID\u5B57\u7B26\u4E32\uFF0C\u6682\u4E0D\u652F\u6301\u4F20\u5165\u81EA\u5B9A\u4E49\u97F3\u8272\uFF0C\u53EF\u4ECE\u5B98\u65B9\u97F3\u8272\u5E93\u9009\u586B\u97F3\u8272ID\uFF1B\u4F20\u5165\u5219\u8D70\u6307\u5B9ATTS\u914D\u97F3\uFF0C\u4E0D\u4F20\u5219\u9ED8\u8BA4\u97F3\u753B\u540C\u51FA\uFF1B\u9009\u586B\n}\n```'},{en:"- This field is optional. If provided, TTS voiceover mode is used. If not provided, the model generates talking head video with native audio.",zh:"- \u6B64\u9879\u4E3A\u9009\u586B\uFF0C\u4F20\u5165\u5219\u8D70 TTS \u97F3\u8272\uFF0C\u672A\u4F20\u5219\u9ED8\u8BA4\u97F3\u753B\u540C\u51FA\u3002"},{en:`- When type=voice, set the voice_id field to one of the following values. This solution uses a dedicated voice library; all voices are identified by a voice_id string.

| voice_id | Voice Name |
| --- | --- |
| energetic_sales_girl | Energetic Sales Girl |
| gentle_sales_woman | Gentle Sales Woman |
| crisp_sales_girl | Crisp Sales Girl |
| mature_sales_woman | Mature Sales Woman |
| calm_sales_woman | Calm Sales Woman |
| soft_sales_woman | Soft Sales Woman |
| energetic_sales_boy | Energetic Sales Boy |
| enthusiastic_sales_man | Enthusiastic Sales Man |
| steady_sales_man | Steady Sales Man |
| calm_sales_man | Calm Sales Man |`,zh:`- \u5F53 type=voice \u65F6\uFF0Cvoice_id \u5B57\u6BB5\u586B\u5165\u4EE5\u4E0B\u679A\u4E3E\u503C\u4E4B\u4E00\u3002\u672C\u89E3\u51B3\u65B9\u6848\u4F7F\u7528\u72EC\u7ACB\u97F3\u8272\u5E93\uFF0C\u6240\u6709\u97F3\u8272\u5747\u901A\u8FC7 voice_id \u5B57\u7B26\u4E32\u6807\u8BC6\uFF0C\u7CFB\u7EDF\u81EA\u52A8\u5339\u914D\u5BF9\u5E94\u914D\u7F6E\u3002

| voice_id | \u4E2D\u6587\u540D\u79F0 |
| --- | --- |
| energetic_sales_girl | \u6D3B\u529B\u5E26\u8D27\u5973 |
| gentle_sales_woman | \u6E29\u67D4\u5E26\u8D27\u5973 |
| crisp_sales_girl | \u6E05\u8106\u5E26\u8D27\u5973 |
| mature_sales_woman | \u77E5\u6027\u5E26\u8D27\u5973 |
| calm_sales_woman | \u5E73\u9759\u5E26\u8D27\u5973 |
| soft_sales_woman | \u67D4\u548C\u5E26\u8D27\u5973 |
| energetic_sales_boy | \u6D3B\u529B\u5E26\u8D27\u7537 |
| enthusiastic_sales_man | \u70ED\u60C5\u5E26\u8D27\u7537 |
| steady_sales_man | \u6C89\u7A33\u5E26\u8D27\u7537 |
| calm_sales_man | \u5E73\u9759\u5E26\u8D27\u7537 |`}]}]}]},{name:"settings",type:"object",required:!1,description:{en:"Output video configuration parameters.",zh:"\u8F93\u51FA\u89C6\u9891\u914D\u7F6E\u76F8\u5173\u53C2\u6570\u3002"},children:[{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The resolution of the generated video.",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6\u3002"},enum:["720p","1080p"],notes:[{en:`- Enum values: 720p, 1080p; where:
  - 720p: Output video with a resolution of 720P.
  - 1080p: Output video with a resolution of 1080P.`,zh:`- \u679A\u4E3E\u503C\uFF1A720p\u30011080p\u3002\u5176\u4E2D\uFF1A
  - 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 720P \u7684\u89C6\u9891\u3002
  - 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 1080P \u7684\u89C6\u9891\u3002`}]},{name:"aspect_ratio",type:"string",required:!1,description:{en:"The aspect ratio (width:height) of the generated video frames.",zh:"\u751F\u6210\u89C6\u9891\u7684\u753B\u9762\u7EB5\u6A2A\u6BD4\uFF08\u5BBD:\u9AD8\uFF09\u3002"},enum:["9:16","2:3","3:4","1:1","4:3","3:2","16:9","21:9"],notes:[{en:"- Enum values: 9:16, 2:3, 3:4, 1:1, 4:3, 3:2, 16:9, 21:9.",zh:"- \u679A\u4E3E\u503C\uFF1A9:16\u30012:3\u30013:4\u30011:1\u30014:3\u30013:2\u300116:9\u300121:9\u3002"},{en:"- Optional; validated if provided.",zh:"- \u53EF\u9009\uFF1B\u4F20\u5165\u5219\u6821\u9A8C\u3002"}]}]},{name:"options",type:"object",required:!1,description:{en:"General task configuration parameters, including callback URL and watermark settings.",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49\u3002"},notes:[{en:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb",
  "external_task_id": "string",
  "watermark_info": {
    "enabled": false
  }
}
\`\`\``,zh:`\`\`\`json
"options": {
  "callback_url": "https://example.com/cb", // \u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5
  "external_task_id": "string", // \u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF0C\u53EF\u7528\u4E8E\u67E5\u8BE2\uFF0C\u9700\u5728\u8D26\u53F7\u8303\u56F4\u5185\u4FDD\u8BC1\u552F\u4E00\u6027
  "watermark_info": {
    "enabled": false // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse
  }
}
\`\`\``}],children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback URL for task result notifications. If configured, the server sends a notification when the task status changes.",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740\u3002\u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5\u3002"},notes:[{en:"- See [Callback Protocol](/document-api/api/get-started/callbacks) for the message schema.",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)\u3002"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Custom task ID.",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- Does not overwrite the system-generated task ID. Can be used to query task status.",zh:"- \u7528\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF0C\u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1 ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5 ID \u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2\u3002"},{en:"- Must be unique within a single user account.",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027\u3002"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to also generate a watermarked result. Controlled by the enabled parameter:",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C\u3002\u901A\u8FC7 enabled \u53C2\u6570\u5B9A\u4E49\uFF0C\u5177\u4F53 object \u683C\u5F0F\u5982\u4E0B\uFF1A"},notes:[{en:'```json\n"watermark_info": {\n  "enabled": boolean // true includes watermark, false does not; default: false\n}\n```',zh:'```json\n"watermark_info": {\n  "enabled": boolean // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue\u4E3A\u751F\u6210\uFF0Cfalse\u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3Afalse\n}\n```'},{en:"- Custom watermark is not supported at this time.",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370\u3002"}]}]}],responseExample:{zh:`{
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
  "code": 0, // Error code; see Error Codes for definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, system generated, for tracking and troubleshooting
  "data": {
    "id": "string", // System-generated task ID
    "status": "string", // Task status. Enum: submitted, processing, succeeded, failed
    "create_time": 1781080778802, // Task creation time, Unix timestamp in ms
    "update_time": 1781080794151, // Task update time, Unix timestamp in ms
    "external_id": "string" // Custom task ID (if provided)
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location --request POST 'https://api-beijing.klingai.com/solutions/e-commerce/clothing_dupe' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "product_info",
      "text": "\u8F7B\u76C8\u900F\u6C14\u77ED\u8896\u886C\u886B\uFF0C\u5546\u52A1\u4F11\u95F2\u767E\u642D"
    },
    {
      "type": "source_video",
      "url": "https://your-cdn.com/ref_video.mp4"
    },
    {
      "type": "product_image",
      "url": "https://your-cdn.com/product_shirt.jpg"
    },
    {
      "type": "model_image",
      "url": "https://your-cdn.com/model.jpg"
    }
  ],
  "settings": {
    "resolution": "720p",
    "aspect_ratio": "16:9"
  },
  "options": {
    "callback_url": "https://example.com/callback",
    "external_task_id": "my_task_123",
    "watermark_info": {
      "enabled": false
    }
  }
}'`,en:`curl --location --request POST 'https://api-singapore.klingai.com/solutions/e-commerce/clothing_dupe' \\
--header "Authorization: Bearer \${KLING_API_KEY}" \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "contents": [
    {
      "type": "product_info",
      "text": "Lightweight breathable short-sleeve shirt, versatile for business casual"
    },
    {
      "type": "source_video",
      "url": "https://your-cdn.com/ref_video.mp4"
    },
    {
      "type": "product_image",
      "url": "https://your-cdn.com/product_shirt.jpg"
    },
    {
      "type": "model_image",
      "url": "https://your-cdn.com/model.jpg"
    }
  ],
  "settings": {
    "resolution": "720p",
    "aspect_ratio": "16:9"
  },
  "options": {
    "callback_url": "https://example.com/callback",
    "external_task_id": "my_task_123",
    "watermark_info": {
      "enabled": false
    }
  }
}'`}}]},{id:"query-clothing-dupe-by-id",method:"GET",path:"/solutions",title:{en:"Query Task (by Task ID)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6307\u5B9A\u4EFB\u52A1ID\uFF09"},notices:[{en:"Task query is a platform-level API shared by all Kling Solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"}],headers:[e,n],queryParams:[{name:"task_ids",type:"string",required:!1,description:{en:"System-generated task IDs to query.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u7CFB\u7EDF\u5B9A\u4E49\u7684\u4EFB\u52A1 ID\u3002"},notes:[{en:"- Query parameter \u2014 append the values to the request URL after `?`.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- Only one of task_ids and external_task_ids can be used; they cannot be combined.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Supports batch query, up to 20 tasks at a time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}]},{name:"external_task_ids",type:"string",required:!1,description:{en:"Custom task IDs to query.",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\u3002"},notes:[{en:"- Query parameter \u2014 append the values to the request URL after `?`.",zh:"- \u8BF7\u6C42\u67E5\u8BE2\u53C2\u6570\uFF0C\u5C06\u503C\u62FC\u63A5\u5728\u8BF7\u6C42 URL \u7684 `?` \u4E4B\u540E\u3002"},{en:"- Only one of task_ids and external_task_ids can be used; they cannot be combined.",zh:"- task_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528\u3002"},{en:"- Supports batch query, up to 20 tasks at a time.",zh:"- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u6700\u591A\u53EF\u540C\u65F6\u67E5\u8BE2 20 \u4E2A\u4EFB\u52A1\u3002"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42 ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [ // \u4EFB\u52A1\u5217\u8868
    {
      "id": "string", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1 ID
      "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "message": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "external_id": "string", // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1 ID\uFF08\u5982\u6709\uFF09
      "outputs": [ // \u751F\u6210\u4EA7\u7269\u5217\u8868
        {
          "type": "product_image", // \u4EA7\u7269\u7C7B\u578B\uFF0C\u679A\u4E3E\u503C\uFF1Aproduct_image\uFF08\u5546\u54C1\u56FE\uFF09\u3001model_images\uFF08\u6A21\u7279\u56FE\uFF09\u3001product_video\uFF08\u5546\u54C1\u89C6\u9891\uFF09\u3002\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u5728 30 \u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u4E0B\u8F7D URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        },
        {
          "type": "model_images", // \u751F\u6210\u7ED3\u679C\u4E3A\u300C\u6A21\u7279\u56FE\u300D\u65F6\u8FD4\u56DE
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u5728 30 \u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u4E0B\u8F7D URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
        },
        {
          "type": "product_video", // \u751F\u6210\u7ED3\u679C\u4E3A\u300C\u5546\u54C1\u89C6\u9891\u300D\u65F6\u8FD4\u56DE
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684 URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u5728 30 \u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string" // \u542B\u6C34\u5370\u4E0B\u8F7D URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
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
  "code": 0, // Error code; see Error Codes for definitions
  "message": "string", // Error message
  "request_id": "string", // Request ID, system generated, for tracking and troubleshooting
  "data": [ // Task list
    {
      "id": "string", // Task ID
      "status": "string", // Task status. Enum: submitted, processing, succeeded, failed
      "message": "string", // Status message; shows failure reason on failure (e.g., content moderation)
      "create_time": 1781080778802, // Task creation time, Unix timestamp in ms
      "update_time": 1781080794151, // Task update time, Unix timestamp in ms
      "external_id": "string", // Custom task ID (if provided)
      "outputs": [ // Generated outputs
        {
          "type": "product_image", // Output type. Enum: product_image, model_images, product_video
          "url": "string", // Output URL, hotlink-protected (note: generated files will be deleted after 30 days; save them promptly)
          "watermark_url": "string" // Watermarked download URL, hotlink-protected
        },
        {
          "type": "model_images", // Returned when the output is a model image
          "url": "string", // Output URL, hotlink-protected (note: generated files will be deleted after 30 days; save them promptly)
          "watermark_url": "string" // Watermarked download URL, hotlink-protected
        },
        {
          "type": "product_video", // Returned when the output is a product video
          "url": "string", // Output URL, hotlink-protected (note: generated files will be deleted after 30 days; save them promptly)
          "watermark_url": "string" // Watermarked download URL, hotlink-protected
        }
      ],
      "billing": [ // Billing information
        {
          "charge_type": "unit", // Account type: resource package
          "amount": "string", // Deduction amount (decimal string): the number of units deducted
          "package_type": "string" // Resource package type; only when charge_type=unit. Enum: video
        },
        {
          "charge_type": "cash", // Account type: balance
          "amount": "string", // Deduction amount (decimal string): the discounted balance amount deducted
          "cash_type": "balance", // Balance type; only when charge_type=cash. Enum: balance (official quota), test_balance (test quota)
          "list_price": "string", // List price; only when charge_type=cash
          "currency": "USD" // Currency type; only when charge_type=cash. Enum: CNY (Chinese Yuan), USD (US Dollar)
        }
      ]
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl -X GET "https://api-beijing.klingai.com/solutions?task_ids=id1,id2" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl -X GET "https://api-singapore.klingai.com/solutions?task_ids=id1,id2" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-clothing-dupe-cursor",method:"POST",path:"/solutions",title:{en:"Query Tasks (Cursor-based)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6E38\u6807\uFF09"},notices:[{en:"Task query is a platform-level API shared by all Kling Solution APIs.",zh:"\u4EFB\u52A1\u67E5\u8BE2\u4E3A\u5E73\u53F0\u7EA7\u901A\u7528\u63A5\u53E3\uFF0C\u9002\u7528\u4E8E\u6240\u6709\u53EF\u7075\u89E3\u51B3\u65B9\u6848API\u3002"}],headers:[e,n],requestBody:[{name:"start_time",type:"long",required:!1,default:{en:"end_time - 30 days",zh:"end_time - 30\u5929"},description:{en:"Start time for filtering task creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u5F00\u59CB\u65F6\u95F4\u3002"},notes:[{en:"- Unix timestamp in ms.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Defaults to end_time minus 30 days.",zh:"- \u9ED8\u8BA4\u503C\u4E3A end_time - 30 \u5929\u3002"},{en:"- Must be earlier than end_time.",zh:"- \u5F00\u59CB\u65F6\u95F4\u9700\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4\u3002"}]},{name:"end_time",type:"long",required:!1,default:{en:"Current time",zh:"\u5F53\u524D\u65F6\u95F4"},description:{en:"End time for filtering task creation time.",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u7ED3\u675F\u65F6\u95F4\u3002"},notes:[{en:"- Defaults to current time.",zh:"- \u9ED8\u8BA4\u503C\u4E3A\u5F53\u524D\u65F6\u95F4\u3002"},{en:"- Unix timestamp in ms.",zh:"- Unix \u65F6\u95F4\u6233\u3001\u5355\u4F4D ms\u3002"},{en:"- Must be later than start_time.",zh:"- \u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002"}]},{name:"cursor",type:"string",required:!1,description:{en:"Pagination cursor (query starting point).",zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u5373\u67E5\u8BE2\u8D77\u70B9\u3002"},notes:[{en:"- Value comes from the next_cursor field in the previous response.",zh:"- \u53C2\u6570\u503C\u6765\u81EA\u4E0A\u6B21\u67E5\u8BE2\u65F6\u8FD4\u56DE\u7684 next_cursor \u53C2\u6570\u3002"},{en:"- When not empty, takes priority over start_time and end_time.",zh:"- \u5F53\u524D\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u4F18\u5148\u57FA\u4E8E\u5F53\u524D\u53C2\u6570\u503C\u67E5\u8BE2\uFF0C\u6B64\u65F6\u5F00\u59CB\u65F6\u95F4\u548C\u7ED3\u675F\u65F6\u95F4\u53C2\u6570\u5C06\u5931\u6548\u3002"}]},{name:"limit",type:"int",required:!1,default:"500",description:{en:"Number of tasks to query.",zh:"\u67E5\u8BE2\u4EFB\u52A1\u6570\u91CF\u3002"},notes:[{en:"- If 0 or a negative value is provided, it defaults to 1.",zh:"- \u4F20\u5165 0 \u6216\u8D1F\u6570\u65F6\uFF0C\u6309 1 \u5904\u7406\u3002"},{en:"- Maximum: 500.",zh:"- \u6700\u5927\u503C 500\uFF1B\u5F53\u67E5\u8BE2\u7ED3\u679C\u6570\u91CF\u4E0D\u8DB3 500 \u65F6\u5C55\u793A\u6240\u6709\u67E5\u8BE2\u7ED3\u679C\u3002"}]},{name:"filters",type:"array",required:!1,description:{en:"Filter conditions (task status).",zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u6761\u4EF6\uFF0C\u5982\uFF1A\u4EFB\u52A1\u72B6\u6001\u3002"},notes:[{en:`- The reference format is as follows, with detailed parameter descriptions provided below:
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
\`\`\``}],children:[{name:"key",type:"string",required:!1,description:{en:"Filter dimension.",zh:"\u7B5B\u9009\u7EF4\u5EA6\uFF0C\u76EE\u524D\u652F\u6301\u6309\u4EFB\u52A1\u72B6\u6001\u7B49\u6761\u4EF6\u7B5B\u9009\u3002"},enum:["status"],notes:[{en:"- Enum: `status` (task status).",zh:"- \u679A\u4E3E\u503C\uFF1A`status`\u3002\u5176\u4E2D\uFF1A\n  - `status`\uFF1A\u4EFB\u52A1\u72B6\u6001"}],enumDescriptions:[{value:"status",description:{en:"Filter by task status.",zh:"\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\u3002"},notes:[{en:'```json\n{\n  "key": "status",\n  "values": ["succeeded"] // Enum: submitted, processing, succeeded, failed\n}\n```',zh:'- \u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "key": "status", // \u7B5B\u9009\u7EF4\u5EA6\uFF0C\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Astatus\uFF1B\u5FC5\u586B\n  "values": ["succeeded"] // \u7B5B\u9009\u7EF4\u5EA6\u5BF9\u5E94\u6761\u4EF6\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\u3001processing\u3001succeeded\u3001failed\uFF0C\u4F9D\u6B21\u4E3A\uFF1A\u5DF2\u63D0\u4EA4\u3001\u751F\u6210\u4E2D\u3001\u751F\u6210\u6210\u529F\u3001\u751F\u6210\u5931\u8D25\uFF1B\u5FC5\u586B\n}\n```'}]}]}]}],responseExample:{zh:`{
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
    "result": [ "... same structure as Query Task by ID ..." ], // Task list, same structure as Query Task (by Task ID)
    "count": 1, // Number of results returned
    "next_cursor": "string", // Pagination cursor for the next page
    "has_more": true // Whether more data is available
  }
}`}}]};export{t as apiData};
