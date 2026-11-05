const e=[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],n={en:"```highlight-block\nNote: The API currently supports querying async tasks only\n```",zh:"```highlight-block\n\u6CE8\u610F\uFF1A\u5F53\u524DAPI\u4EC5\u652F\u6301\u67E5\u8BE2\u975E\u5B9E\u65F6/\u5F02\u6B65\u4EFB\u52A1\n```"},t=`[
        {
          "type": "video", // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u89C6\u9891\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
          "id": "string", // \u89C6\u9891ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string", // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          "duration": "string" // \u751F\u6210\u7684\u89C6\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\uFF1A\u79D2
        },
        {
          "type": "image", // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u56FE\u7247\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
          "url": "string", // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "watermark_url": "string", // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
          "group_id": "string" // \u4EC5\u5728\u751F\u6210\u7EC4\u56FE\u65F6\u51FA\u73B0\uFF0C\u7528\u4E8E\u6807\u8BB0\u5206\u7EC4\u5173\u7CFB
        },
        {
          "type": "audio", // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u97F3\u9891\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
          "id": "string", // \u97F3\u9891ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
          "mp3_url": "string", // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0Cmp3+\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "wav_url": "string", // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0Cwav+\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
          "mp3_duration": "string", // \u751F\u6210\u7684mp3\u683C\u5F0F\u7684\u97F3\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\uFF1A\u79D2
          "wav_duration": "string" // \u751F\u6210\u7684wav\u683C\u5F0F\u7684\u97F3\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\uFF1A\u79D2
        },
        {
          "type": "voice", // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u97F3\u8272\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
          "id": "string", // \u97F3\u8272ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
          "name": "string", // \u97F3\u9891\u540D\u79F0
          "url": "string", // \u8BD5\u542C\u97F3\u9891\u4E0B\u8F7D\u94FE\u63A5
          "owned_by": "string", // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
          "status": "succeeded" // \u97F3\u8272\u72B6\u6001\uFF0C\u5206\u4E3A\u6B63\u5E38\u548C\u5DF2\u88AB\u5220\u9664\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Asucceeded, deleted
        },
        {
          "type": "element", // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u4E3B\u4F53\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
          "id": "string", // \u4E3B\u4F53ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
          "name": "string", // \u4E3B\u4F53\u540D\u79F0
          "description": "string", // \u4E3B\u4F53\u63CF\u8FF0
          "element_type": "string", // \u4E3B\u4F53\u7C7B\u578B\uFF0C\u5206\u4E3A\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u548C\u591A\u56FE\u4E3B\u4F53\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Avideo_character_elements\u548Cmulti_image_elements
          "references": [ // \u4E3B\u4F53\u76F8\u5173\u7D20\u6750
            {
              "type": "image", // \u201C\u56FE\u7247\u201D\u7D20\u6750\u65F6\u8FD4\u56DE\uFF0C\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, voice
              "role": "string", // \u56FE\u7247\u53C2\u8003\u7D20\u6750\u5C5E\u6027\uFF0C\u5206\u4E3A\u6B63\u9762\u53C2\u8003\u56FE\u548C\u5176\u4ED6\u53C2\u8003\u56FE\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Afrontal, refer
              "url": "string" // \u7D20\u6750\u4E0B\u8F7D\u94FE\u63A5
            },
            {
              "type": "video", // \u201C\u89C6\u9891\u201D\u7D20\u6750\u65F6\u8FD4\u56DE\uFF0C\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, voice
              "role": "refer", // \u89C6\u9891\u53C2\u8003\u7D20\u6750\u5C5E\u6027\uFF0C\u56FA\u5B9A\u503C\uFF1Arefer
              "url": "string" // \u7D20\u6750\u4E0B\u8F7D\u94FE\u63A5
            },
            {
              "type": "voice", // \u201C\u97F3\u8272\u201D\u7D20\u6750\u65F6\u8FD4\u56DE\uFF0C\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, voice
              "role": "refer", // \u97F3\u8272\u53C2\u8003\u7D20\u6750\u5C5E\u6027\uFF0C\u56FA\u5B9A\u503C\uFF1Arefer
              "url": "string", // \u7D20\u6750\u4E0B\u8F7D\u94FE\u63A5
              "id": "string", // \u97F3\u8272ID
              "name": "string", // \u97F3\u8272\u540D\u79F0
              "owned_by": "string" // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
            }
          ],
          "owned_by": "string", // \u4E3B\u4F53\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u4E3B\u4F53\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
          "status": "string", // \u4E3B\u4F53\u72B6\u6001\uFF0C\u5206\u4E3A\u6B63\u5E38\u548C\u5DF2\u88AB\u5220\u9664\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Asucceeded, deleted
          "tags": [ // \u4E3B\u4F53\u6807\u7B7E\u76F8\u5173\u4FE1\u606F
            {
              "id": 1, // \u6807\u7B7EID
              "name": "string", // \u6807\u7B7E\u540D\u79F0
              "description": "string" // \u6807\u7B7E\u63CF\u8FF0
            }
          ]
        }
      ]`,i=`[
        {
          "type": "video", // When the generated result is "video", the return value and related fields will vary depending on the type of generated content. Enum values: image, video, audio, element, voice
          "id": "string", // Video ID, generated by the system
          "url": "string", // Generated result URL with hotlink protection. (Generated results are retained for 30 days; save them promptly.)
          "watermark_url": "string", // URL for generating result with watermark, hotlink protection format
          "duration": "string" // The duration of the generated video, in seconds
        },
        {
          "type": "image", // When the generated result is "image", the return value and related fields will vary depending on the type of generated content. Enum values: image, video, audio, element, voice
          "url": "string", // Generated result URL with hotlink protection. (Generated results are retained for 30 days; save them promptly.)
          "watermark_url": "string", // Image download URL with watermark, anti-theft link format
          "group_id": "string" // Only appears when generating grouped images, used to mark grouping relationships
        },
        {
          "type": "audio", // When the generated result is "audio", the return value and related fields will vary depending on the type of generated content. Enum values: image, video, audio, element, voice
          "id": "string", // Audio ID, generated by the system
          "mp3_url": "string", // Generated MP3 URL with hotlink protection. (Generated results are retained for 30 days; save them promptly.)
          "wav_url": "string", // Generated WAV URL with hotlink protection. (Generated results are retained for 30 days; save them promptly.)
          "mp3_duration": "string", // The duration of the generated MP3 format audio, in seconds
          "wav_duration": "string" // The duration of the generated WAV format audio, in seconds
        },
        {
          "type": "voice", // When the generated result is "voice", the return value and related fields will vary depending on the type of generated content. Enum values: image, video, audio, element, voice
          "id": "string", // Audio ID, generated by the system
          "name": "string", // Audio name
          "url": "string", // Material download link
          "owned_by": "string", // Voice source, kling is the official voice library, and the number is the creator ID
          "status": "succeeded" // The status of the element can be divided into normal status and deleted status. The enumeration values are: succeeded, deleted
        },
        {
          "type": "element", // When the generated result is "element", the return value and related fields will be different for different generated content types. Enum values: image, video, audio, element, voice
          "id": "string", // Element ID, generated by the system
          "name": "string", // Element name
          "description": "string", // Element description
          "element_type": "string", // Element type, divided into video character element and multi-image element, enumeration values are: video_character_elements and multi_image_elements
          "references": [ // Related materials of element
            {
              "type": "image", // When returning 'image' materials, the enumeration values for each content type are: image, video, voice
              "role": "string", // Image reference material attributes are divided into frontal reference images and other reference images, with enumeration values of frontal and reference, respectively
              "url": "string" // Material download link
            },
            {
              "type": "video", // When returning "video" materials, the enumeration values for each content type are: image, video, voice
              "role": "refer", // Video reference material attribute, fixed value: refer
              "url": "string" // Material download link
            },
            {
              "type": "voice", // When "voice" material is returned, enumeration values of each content type: image, video, voice
              "role": "refer", // Voice reference material attribute, fixed value: refer
              "url": "string", // Material download link
              "id": "string", // Voice ID
              "name": "string", // Voice name
              "owned_by": "string" // Voice source. kling means official voice library; numbers are creator IDs
            }
          ],
          "owned_by": "string", // Element source. kling means the official Element library; numbers are creator IDs
          "status": "string", // The status of the element can be divided into normal status and deleted status. The enumeration values are: succeeded, deleted
          "tags": [ // Element label related information
            {
              "id": 1, // Tag ID
              "name": "string", // Tag name
              "description": "string" // Tag description
            }
          ]
        }
      ]`,a={title:{en:"Image to Video",zh:"\u56FE\u751F\u89C6\u9891"},endpoints:[{id:"create-image-to-video",method:"POST",path:"/image-to-video/kling-3.0-turbo",title:{en:"Create Task",zh:"\u521B\u5EFA\u4EFB\u52A1"},headers:e,requestBody:[{name:"contents",type:"array",required:!0,description:{en:"Refer to the collection of reference, such as prompts, images, etc",zh:"\u53C2\u8003\u7D20\u6750\u5408\u96C6\uFF0C\u5982\u63D0\u793A\u8BCD\u3001\u56FE\u7247\u7B49"},notes:[{en:"- Place fields related to the same material in the same object",zh:"- \u540C\u4E00\u4E2A\u7D20\u6750\u7684\u76F8\u5173\u5B57\u6BB5\u8BF7\u653E\u5728\u540C\u4E00\u4E2A\u76EE\u5F55\u7ED3\u6784\u4E2D"},{en:'Reference format:\n```json\n"contents": [\n  { "type": "prompt", "text": "string" },\n  { "type": "first_frame", "url": "https://your-cdn.com/start-frame.jpg" }\n]\n```',zh:'\u53C2\u8003\u683C\u5F0F\uFF1A\n```json\n"contents": [\n  { "type": "prompt", "text": "string" },\n  { "type": "first_frame", "url": "https://your-cdn.com/start-frame.jpg" }\n]\n```'}],children:[{name:"type",type:"string",required:!0,description:{en:"Reference type, supported by: prompt words, first_frame image",zh:"\u7D20\u6750\u7C7B\u578B\uFF0C \u652F\u6301\uFF1A\u63D0\u793A\u8BCD\u3001\u9996\u5E27\u56FE"},enum:["prompt","first_frame"],notes:[{en:"- prompt: prompt material identifier",zh:"- prompt\uFF1A\u63D0\u793A\u8BCD\u7D20\u6750\u6807\u8BC6"},{en:"- first_frame: first-frame image material identifier",zh:"- first_frame\uFF1A\u9996\u5E27\u56FE\u7D20\u6750\u6807\u8BC6"}]},{name:"text",type:"string",required:!1,description:{en:"Text prompts can include both positive and negative descriptions",zh:"type=prompt \u65F6\u7684\u6587\u672C\u63D0\u793A\u8BCD"},notes:[{en:'Defined in JSON format as follows:\n```json\n{\n  "type": "prompt", // Material type, fixed value: prompt; Required\n  "text": "string" // Text prompt; can include positive and negative descriptions; cannot exceed 2500 characters; Required\n}\n```',zh:'\u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "prompt", // \u7D20\u6750\u7C7B\u578B\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aprompt\uFF1B\u5FC5\u586B\n  "text": "string" // \u6587\u672C\u63D0\u793A\u8BCD\uFF0C\u53EF\u5305\u542B\u6B63\u5411\u63CF\u8FF0\u548C\u8D1F\u5411\u63CF\u8FF0\uFF0C\u5185\u5BB9\u4E0D\u8D85\u8FC7 2500 \u4E2A\u5B57\u7B26\uFF1B\u5FC5\u586B\n}\n```'},{en:"- The prompt words can be templated to meet different video generation requirements",zh:"- \u53EF\u5C06\u63D0\u793A\u8BCD\u6A21\u677F\u5316\u6765\u6EE1\u8DB3\u4E0D\u540C\u7684\u89C6\u9891\u751F\u6210\u9700\u6C42"},{en:`\`\`\`highlight-block
**The Kling 3.0 Turbo model can achieve various capabilities through Prompt and other content.**

1. Multi-shot videos can be generated in a fixed format, with the format being "shot n, m, words; shot n, m, words;", separated by half-width semicolons; where:

    a. n: shot sequence number; supports up to 6 storyboards and at least 1 storyboard

    b. m: shot duration; each shot duration must be no less than 1 second, and the sum of all storyboard durations equals the total duration of the currently generated video

    c. words: shot prompt; maximum length 512

2. For more information, see [Kling VIDEO 3.0 Model User Guide](/quickstart/klingai-video-3-model-user-guide).
\`\`\``,zh:`\`\`\`highlight-block
**\u53EF\u7075\u89C6\u98913.0 Turbo\u6A21\u578B\u53EF\u901A\u8FC7Prompt\u7B49\u5185\u5BB9\u5B9E\u73B0\u591A\u79CD\u80FD\u529B**

1. \u53EF\u901A\u8FC7\u56FA\u5B9A\u683C\u5F0F\u751F\u6210\u591A\u955C\u5934\u89C6\u9891\uFF0C\u683C\u5F0F\u4E3A\u201C\u955C\u5934 n, m, words; \u955C\u5934 n, m, words;\u201D\uFF0C\u7528\u534A\u89D2\u7B26\u53F7\u5206\u9694\uFF1B\u5176\u4E2D\uFF1A

    a. n\uFF1A\u5206\u955C\u5E8F\u53F7\uFF1B\u6700\u591A\u652F\u63016\u4E2A\u5206\u955C\uFF0C\u6700\u5C11\u652F\u63011\u4E2A\u5206\u955C

    b. m\uFF1A\u5206\u955C\u65F6\u957F\uFF1B\u6BCF\u4E2A\u5206\u955C\u65F6\u957F\u4E0D\u5C0F\u4E8E1\uFF0C\u6240\u6709\u5206\u955C\u65F6\u957F\u4E4B\u548C\u7B49\u4E8E\u5F53\u524D\u6240\u751F\u6210\u89C6\u9891\u603B\u65F6\u957F

    c. words\uFF1A\u5206\u955C\u63D0\u793A\u8BCD\uFF1B\u6700\u5927\u957F\u5EA6512

2. \u66F4\u591A\u4FE1\u606F\u8BE6\u89C1\uFF1A[\u53EF\u7075\u89C6\u9891 3.0 \u6A21\u578B\u4F7F\u7528\u6307\u5357](https://docs.qingque.cn/d/home/eZQCqDGoymg61UKgMckSB2oMh?identityId=2Cn18n4EIHT)\u3002
\`\`\``}]},{name:"url",type:"string",required:!1,description:{en:"Reference material for the first frame",zh:"\u9996\u5E27\u56FE\u53C2\u8003\u7D20\u6750"},notes:[{en:'Defined in JSON format, as follows:\n```json\n{\n  "type": "first_frame", // First frame material identifier, fixed parameter value: first_frame; Required\n  "url": "string" // The content of the material can be provided via URL or Base64; simply fill in the relevant information; Required\n}\n```',zh:'\u901A\u8FC7 JSON \u7684\u683C\u5F0F\u5B9A\u4E49\uFF0C\u5177\u4F53\u5982\u4E0B\uFF1A\n```json\n{\n  "type": "first_frame", // \u9996\u5E27\u7D20\u6750\u6807\u8BC6\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Afirst_frame\uFF1B\u5FC5\u586B\n  "url": "string" // \u7D20\u6750\u5185\u5BB9\uFF0C\u652F\u6301\u901A\u8FC7 url \u6216 base64 \u7684\u65B9\u5F0F\u63D0\u4F9B\uFF1B\u76F4\u63A5\u5C06\u76F8\u5173\u4FE1\u606F\u586B\u5165\u5373\u53EF\uFF1B\u5FC5\u586B\n}\n```'},{en:"- Image format support: .jpg, .jpeg, .png",zh:"- \u56FE\u7247\u683C\u5F0F\u652F\u6301 .jpg / .jpeg / .png"},{en:"- The size of the image file cannot exceed 50MB",zh:"- \u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7 50MB"},{en:"- The width and height of the image must be no less than 300px, and the aspect ratio of the image should fall within the range of 1:2.5 to 2.5:1",zh:"- \u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E 300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u8981\u5728 1:2.5 ~ 2.5:1 \u4E4B\u95F4"},{en:"- Currently, only First Frame is supported. First Frame + Last Frame and Last Frame-only are not supported yet",zh:"- \u652F\u6301\u4EC5\u9996\u5E27\uFF0C\u6682\u4E0D\u652F\u6301\u9996\u5E27+\u5C3E\u5E27\u548C\u4EC5\u5C3E\u5E27"}]}]},{name:"settings",type:"object",required:!1,description:{en:"Output configuration-related parameters, such as resolution, duration, etc",zh:"\u8F93\u51FA\u914D\u7F6E\u76F8\u5173\u53C2\u6570\uFF0C\u5982\u6E05\u6670\u5EA6\u3001\u65F6\u957F\u7B49"},children:[{name:"resolution",type:"string",required:!1,default:"720p",description:{en:"The clarity of the generated video",zh:"\u751F\u6210\u89C6\u9891\u7684\u6E05\u6670\u5EA6"},enum:["720p","1080p"],notes:[{en:"- 720p: output video with a resolution of 720P",zh:"- 720p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 720P \u7684\u89C6\u9891"},{en:"- 1080p: output video with a resolution of 1080P",zh:"- 1080p\uFF1A\u8F93\u51FA\u6E05\u6670\u5EA6\u4E3A 1080P \u7684\u89C6\u9891"}]},{name:"duration",type:"int",required:!1,default:"5",description:{en:"Video length, unit: s (seconds)",zh:"\u751F\u6210\u89C6\u9891\u65F6\u957F\uFF0C\u5355\u4F4D s"},enum:["3","4","5","6","7","8","9","10","11","12","13","14","15"]}]},{name:"options",type:"object",required:!1,description:{en:"General configurations, such as callback address, whether to include watermark, etc",zh:"\u901A\u7528\u914D\u7F6E\uFF0C\u5982\u56DE\u8C03\u5730\u5740\u3001\u662F\u5426\u542B\u6C34\u5370\u7B49"},children:[{name:"callback_url",type:"string",required:!1,description:{en:"Callback notification URL for task result",zh:"\u672C\u6B21\u4EFB\u52A1\u7ED3\u679C\u56DE\u8C03\u901A\u77E5\u5730\u5740"},notes:[{en:"- If configured, the server will actively notify when the task status changes",zh:"- \u5982\u679C\u914D\u7F6E\uFF0C\u670D\u52A1\u7AEF\u4F1A\u5728\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u4E3B\u52A8\u901A\u77E5"},{en:"- For specific message schema, see [Callback Protocol](/document-api/api/get-started/callbacks)",zh:"- \u5177\u4F53\u901A\u77E5\u7684\u6D88\u606F schema \u89C1 [Callback \u534F\u8BAE](/document-api/api/get-started/callbacks)"}]},{name:"external_task_id",type:"string",required:!1,description:{en:"Customized Task ID",zh:"\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Will not overwrite the system-generated task ID, but can be used for task queries",zh:"- \u4F20\u5165\u4E0D\u4F1A\u8986\u76D6\u7CFB\u7EDF\u751F\u6210\u7684\u4EFB\u52A1ID\uFF0C\u4F46\u652F\u6301\u901A\u8FC7\u8BE5ID\u8FDB\u884C\u4EFB\u52A1\u67E5\u8BE2"},{en:"- Must be unique within a single user account",zh:"- \u8BF7\u6CE8\u610F\uFF0C\u5355\u7528\u6237\u4E0B\u9700\u8981\u4FDD\u8BC1\u552F\u4E00\u6027"}]},{name:"watermark_info",type:"object",required:!1,description:{en:"Whether to generate watermarked results simultaneously",zh:"\u662F\u5426\u540C\u65F6\u751F\u6210\u542B\u6C34\u5370\u7684\u7ED3\u679C"},notes:[{en:'Defined through the enabled parameter:\n```json\n"watermark_info": {\n  "enabled": false // true: generate watermarked result; false: do not generate; default: false\n}\n```',zh:'\u901A\u8FC7 enabled \u53C2\u6570\u5B9A\u4E49\uFF1A\n```json\n"watermark_info": {\n  "enabled": false // \u662F\u5426\u751F\u6210\u542B\u6C34\u5370\u7ED3\u679C\uFF0Ctrue \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210\uFF1B\u9ED8\u8BA4\u4E3A false\n}\n```'},{en:"- Custom watermarks are not currently supported",zh:"- \u6682\u4E0D\u652F\u6301\u81EA\u5B9A\u4E49\u6C34\u5370"}],children:[{name:"enabled",type:"boolean",required:!1,default:"false",description:{en:"true: generate watermarked result; false: do not generate",zh:"true \u4E3A\u751F\u6210\uFF0Cfalse \u4E3A\u4E0D\u751F\u6210"}}]}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "id": "893605946402811985", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1ID
    "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
    "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
    "external_id": "string" // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF08\u5982\u6709\uFF09
  }
}`,en:`{
  "code": 0, // Error code. See Error Codes for details
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": {
    "id": "893605946402811985", // The task ID being queried
    "status": "string", // Task status, Enum values: submitted, processing, succeeded, failed
    "create_time": 1781080778802, // Task creation time, Unix timestamp, unit ms
    "update_time": 1781080794151, // Task update time, Unix timestamp, unit ms
    "external_id": "string" // The custom task ID for this task (if any)
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/image-to-video/kling-3.0-turbo' \\
  --header 'Content-Type: application/json' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --data-raw '{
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
        "enabled": true
      }
    }
}'`,en:`curl --location 'https://api-singapore.klingai.com/image-to-video/kling-3.0-turbo' \\
  --header 'Content-Type: application/json' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --data-raw '{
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
        "enabled": true
      }
    }
}'`}}]},{id:"query-image-to-video-single",method:"GET",path:"/tasks",title:{en:"Query Task (By task ID)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6309\u4EFB\u52A1ID\uFF09"},description:n,headers:e,queryParams:[{name:"task_ids",type:"string",required:!1,description:{en:"The task ID defined by the system that needs to be queried",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u7CFB\u7EDF\u5B9A\u4E49\u7684\u4EFB\u52A1ID"},notes:[{en:"- Request path parameter, fill the value directly in the request path",zh:"- \u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D"},{en:"- When querying a task, you can choose between two query methods: task_ids and external_task_ids, but you cannot use them simultaneously",zh:"- \u67E5\u8BE2\u4EFB\u52A1\u65F6\uFF0Ctask_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528"},{en:'- Support batch queries, separated by ","',zh:'- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u7528 "," \u5206\u9694'}]},{name:"external_task_ids",type:"string",required:!1,description:{en:"The custom task ID that needs to be queried",zh:"\u9700\u8981\u67E5\u8BE2\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID"},notes:[{en:"- Request path parameter, fill the value directly in the request path",zh:"- \u8BF7\u6C42\u8DEF\u5F84\u53C2\u6570\uFF0C\u76F4\u63A5\u5C06\u503C\u586B\u5199\u5728\u8BF7\u6C42\u8DEF\u5F84\u4E2D"},{en:"- When querying a task, you can choose between two query methods: task_ids and external_task_ids, but you cannot use them simultaneously",zh:"- \u67E5\u8BE2\u4EFB\u52A1\u65F6\uFF0Ctask_ids \u4E0E external_task_ids \u4E24\u79CD ID \u81F3\u5C11\u4E14\u53EA\u80FD\u9009\u62E9\u4E00\u79CD\uFF0C\u4E0D\u53EF\u540C\u65F6\u4F7F\u7528"},{en:'- Support batch queries, separated by ","',zh:'- \u652F\u6301\u6279\u91CF\u67E5\u8BE2\uFF0C\u7528 "," \u5206\u9694'}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": [
    {
      "id": "893605946402811985", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1ID
      "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
      "message": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
      "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
      "external_id": "string", // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF08\u5982\u6709\uFF09
      "outputs": ${t},
      "billing": [
        {
          "charge_type": "string", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF0C\u5982\u679C\u6D88\u8017\u7684\u662F\u989D\u5EA6\u5219\u53C2\u6570\u503C\u4E3Acash\uFF0C\u5982\u679C\u662F\u6D88\u8017\u8D44\u6E90\u5305\u5219\u53C2\u6570\u503C\u4E3Aunit
          "cash_type": "string", // \u989D\u5EA6\u7C7B\u578B\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09\uFF1B\u5982\u679C\u6D88\u8017\u7684\u662F\u6B63\u5F0F\u989D\u5EA6\u5219\u53C2\u6570\u503C\u4E3Abalance\uFF0C\u5982\u679C\u662F\u6D88\u8017\u7684\u662F\u6D4B\u8BD5\u91D1\u5219\u53C2\u6570\u503C\u4E3Atest_balance
          "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1B\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09\u65F6\u4EE3\u8868\u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7\uFF0C\u6D88\u8017\u8D44\u6E90\u5305\u573A\u666F\uFF08charge_type=unit\uFF09\u65F6\u4EE3\u8868\u79EF\u5206\u6263\u51CF\u91CF\uFF1B\u5341\u8FDB\u5236
          "currency": "string", // \u6D88\u8017\u5355\u4F4D\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u4F59\u989D\u573A\u666F\uFF08charge_type=cash\uFF09\uFF0C\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1ACNY, USD
          "package_type": "string", // \u6D88\u8017\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u8D44\u6E90\u5305\u573A\u666F\uFF08charge_type=unit\uFF09\uFF0C\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1Avideo, image, audio
          "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09
        }
      ]
    }
  ]
}`,en:`{
  "code": 0, // Error code. See Error Codes for details
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": [
    {
      "id": "893605946402811985", // The task ID being queried
      "status": "string", // Task status, Enum values: submitted, processing, succeeded, failed
      "message": "string", // Task status information, displaying the failure reason when the task fails (such as triggering the content risk control of the platform, etc.)
      "create_time": 1781080778802, // Task creation time, Unix timestamp, unit ms
      "update_time": 1781080794151, // Task update time, Unix timestamp, unit ms
      "external_id": "string", // The custom task ID for this task (if any)
      "outputs": ${i},
      "billing": [
        {
          "charge_type": "string", // Consumption account type: If the consumption is of balance, the parameter value is "cash"; if it is of resource package, the parameter value is "unit"
          "cash_type": "string", // Balance type, only exists in the consumption limit scenario (charge_type=cash). If the consumption is the official quota, the parameter value is balance. If the consumption is the test quota, the parameter value is test_balance
          "amount": "string", // Deduction amount; In the balance deduction situation (charge_type=cash), it represents the discount price deducted from the balance, and in the resource package deduction situation (charge_type=unit), it represents the deduction amount of units; decimal system
          "currency": "string", // Consumption unit, which only exists in the consumption balance scenario (charge_type=cash), with a fixed parameter value of CNY/USD
          "package_type": "string", // Consumable resource bundle type, which only exists in the consumable resource bundle scenario (charge_type=unit), with fixed enumeration values: video, image, audio
          "list_price": "string" // Balance deduction list price only exists in the consumption limit scenario (charge_type=cash)
        }
      ]
    }
  ]
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/tasks?external_task_ids=123' \\
  --header 'Content-Type: application/json' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`,en:`curl --location 'https://api-singapore.klingai.com/tasks?external_task_ids=123' \\
  --header 'Content-Type: application/json' \\
  --header "Authorization: Bearer \${KLING_API_KEY}"`}}]},{id:"query-image-to-video-list",method:"POST",path:"/tasks",title:{en:"Query Task (By Cursor)",zh:"\u67E5\u8BE2\u4EFB\u52A1\uFF08\u6309\u6E38\u6807\u67E5\u8BE2\uFF09"},description:n,headers:e,requestBody:[{name:"start_time",type:"long",required:!1,default:{en:"end_time - 30 days",zh:"end_time - 30 \u5929"},description:{en:"Start time for task creation filtering",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u5F00\u59CB\u65F6\u95F4"},notes:[{en:"- Unix timestamp, in milliseconds",zh:"- Unix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms"},{en:"- The default value is end_time - 30 days",zh:"- \u9ED8\u8BA4\u503C\u4E3A end_time - 30 \u5929"},{en:"- Start time must be earlier than end time",zh:"- \u5F00\u59CB\u65F6\u95F4\u9700\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4"}]},{name:"end_time",type:"long",required:!1,default:{en:"current time",zh:"\u5F53\u524D\u65F6\u95F4"},description:{en:"End time for task creation filtering",zh:"\u4EFB\u52A1\u521B\u5EFA\u7B5B\u9009\u7684\u7ED3\u675F\u65F6\u95F4"},notes:[{en:"- The default value is current time",zh:"- \u9ED8\u8BA4\u503C\u4E3A\u5F53\u524D\u65F6\u95F4"},{en:"- Unix timestamp, in milliseconds",zh:"- Unix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms"},{en:"- End time must be later than start time",zh:"- \u7ED3\u675F\u65F6\u95F4\u9700\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4"}]},{name:"cursor",type:"string",required:!1,description:{en:"Continuation cursor, i.e. query starting point",zh:"\u7EED\u9875\u6E38\u6807\uFF0C\u5373\u67E5\u8BE2\u8D77\u70B9"},notes:[{en:"- Use the next_cursor returned by the previous query",zh:"- \u53C2\u6570\u503C\u6765\u81EA\u4E0A\u6B21\u67E5\u8BE2\u65F6\u8FD4\u56DE\u7684 next_cursor \u53C2\u6570"},{en:"- When cursor is not empty, start_time and end_time are ignored",zh:"- \u5F53\u524D\u53C2\u6570\u4E0D\u4E3A\u7A7A\u65F6\uFF0C\u4F18\u5148\u57FA\u4E8E\u5F53\u524D\u53C2\u6570\u503C\u67E5\u8BE2\uFF0C\u6B64\u65F6\u5F00\u59CB\u65F6\u95F4\u548C\u7ED3\u675F\u65F6\u95F4\u53C2\u6570\u5C06\u5931\u6548"}]},{name:"limit",type:"int",required:!1,default:"100",description:{en:"Query the number of tasks",zh:"\u67E5\u8BE2\u4EFB\u52A1\u6570\u91CF"},notes:[{en:"- Maximum value: 500",zh:"- \u6700\u5927\u503C 500\uFF1B\u5F53\u6570\u91CF\u4E0D\u8DB3 500 \u65F6\u6709\u591A\u5C11\u5C55\u793A\u591A\u5C11"}]},{name:"filters",type:"array",required:!1,description:{en:"Query task filtering criteria, such as task status and function type",zh:"\u67E5\u8BE2\u4EFB\u52A1\u7B5B\u9009\u6761\u4EF6\uFF0C\u5982\u4EFB\u52A1\u72B6\u6001\u3001\u529F\u80FD\u7C7B\u578B"},notes:[{en:`Load with key/value format:
\`\`\`json
"filters": [
  {
    "key": "status", // Filter dimension by task status, fixed value: status
    "values": ["succeeded"]
  },
  {
    "key": "product_type", // Filter dimension by function type, fixed value: product_type
    "values": ["video"]
  }
]
\`\`\``,zh:`\u901A\u8FC7 key/value \u7684\u65B9\u5F0F\u8BBE\u7F6E\u67E5\u8BE2\u6761\u4EF6\uFF1A
\`\`\`json
"filters": [
  {
    "key": "status", // \u7B5B\u9009\u7EF4\u5EA6\uFF0C\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Astatus
    "values": ["succeeded"]
  },
  {
    "key": "product_type", // \u7B5B\u9009\u7EF4\u5EA6\uFF0C\u6309\u529F\u80FD\u7C7B\u578B\u7B5B\u9009\uFF0C\u56FA\u5B9A\u53C2\u6570\u503C\uFF1Aproduct_type
    "values": ["video"]
  }
]
\`\`\``}],children:[{name:"key",type:"string",required:!1,description:{en:"Filtering dimensions, currently supporting filtering based on task status and other conditions",zh:"\u7B5B\u9009\u7EF4\u5EA6"},enum:["status","product_type"],notes:[{en:`- status: filter by task status
- product_type: filter by function type`,zh:`- status\uFF1A\u6309\u4EFB\u52A1\u72B6\u6001\u7B5B\u9009
- product_type\uFF1A\u6309\u529F\u80FD\u7C7B\u578B\u7B5B\u9009`}]},{name:"values",type:"array",required:!1,description:{en:"Filter value",zh:"\u7B5B\u9009\u7EF4\u5EA6\u5BF9\u5E94\u6761\u4EF6"},notes:[{en:"- status: submitted, processing, succeeded, failed",zh:"- status\uFF1Asubmitted\u3001processing\u3001succeeded\u3001failed\uFF0C\u4F9D\u6B21\u4E3A\u5DF2\u63D0\u4EA4\u3001\u751F\u6210\u4E2D\u3001\u751F\u6210\u6210\u529F\u3001\u751F\u6210\u5931\u8D25"},{en:"- product_type: video, image, try_on",zh:"- product_type\uFF1Avideo\u3001image\u3001try_on\uFF0C\u4F9D\u6B21\u4E3A\u89C6\u9891\u3001\u56FE\u50CF\u3001\u865A\u62DF\u8BD5\u7A7F"}]}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "result": [
      {
        "id": "string", // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1ID
        "status": "string", // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
        "message": "string", // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0
        "create_time": 1781080778802, // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
        "update_time": 1781080794151, // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D ms
        "external_id": "string", // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF08\u5982\u6709\uFF09
        "outputs": ${t},
        "billing": [
          {
            "charge_type": "string", // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF0C\u5982\u679C\u6D88\u8017\u7684\u662F\u989D\u5EA6\u5219\u53C2\u6570\u503C\u4E3Acash\uFF0C\u5982\u679C\u662F\u6D88\u8017\u8D44\u6E90\u5305\u5219\u53C2\u6570\u503C\u4E3Aunit
            "cash_type": "string", // \u989D\u5EA6\u7C7B\u578B\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09\uFF1B\u5982\u679C\u6D88\u8017\u7684\u662F\u6B63\u5F0F\u989D\u5EA6\u5219\u53C2\u6570\u503C\u4E3Abalance\uFF0C\u5982\u679C\u662F\u6D88\u8017\u7684\u662F\u6D4B\u8BD5\u91D1\u5219\u53C2\u6570\u503C\u4E3Atest_balance
            "amount": "string", // \u6263\u51CF\u6570\u989D\uFF1B\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09\u65F6\u4EE3\u8868\u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7\uFF0C\u6D88\u8017\u8D44\u6E90\u5305\u573A\u666F\uFF08charge_type=unit\uFF09\u65F6\u4EE3\u8868\u79EF\u5206\u6263\u51CF\u91CF\uFF1B\u5341\u8FDB\u5236
            "currency": "string", // \u6D88\u8017\u5355\u4F4D\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u4F59\u989D\u573A\u666F\uFF08charge_type=cash\uFF09\uFF0C\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1ACNY, USD
            "package_type": "string", // \u6D88\u8017\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u8D44\u6E90\u5305\u573A\u666F\uFF08charge_type=unit\uFF09\uFF0C\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1Avideo, image, audio
            "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09
          }
        ]
      }
    ],
    "count": 1, // \u67E5\u8BE2\u7ED3\u679C\u6570\u91CF
    "next_cursor": "string", // \u6E38\u6807\u4FE1\u606F\uFF0C\u53EF\u7528\u4E8E\u7EE7\u7EED\u67E5\u8BE2\u540E\u7EED
    "has_more": true // \u57FA\u4E8E\u6E38\u6807\u4FE1\u606F\uFF0C\u662F\u5426\u8FD8\u6709\u672A\u67E5\u8BE2\u5230\u7684\u6570\u636E
  }
}`,en:`{
  "code": 0, // Error code. See Error Codes for details
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system
  "data": {
    "result": [
      {
        "id": "string", // The task ID being queried
        "status": "string", // Task status, Enum values: submitted, processing, succeeded, failed
        "message": "string", // Task status information, displaying the failure reason when the task fails
        "create_time": 1781080778802, // Task creation time, Unix timestamp, unit ms
        "update_time": 1781080794151, // Task update time, Unix timestamp, unit ms
        "external_id": "string", // The custom task ID for this task (if any)
        "outputs": ${i},
        "billing": [
          {
            "charge_type": "string", // Consumption account type: cash for balance, unit for resource package
            "cash_type": "string", // Balance type, only exists in the consumption limit scenario (charge_type=cash). If the consumption is the official quota, the parameter value is balance. If the consumption is the test quota, the parameter value is test_balance
            "amount": "string", // Deduction amount; In the balance deduction situation (charge_type=cash), it represents the discount price deducted from the balance, and in the resource package deduction situation (charge_type=unit), it represents the deduction amount of units; decimal system
            "currency": "string", // Consumption unit, which only exists in the consumption balance scenario (charge_type=cash), with a fixed parameter value of CNY/USD
            "package_type": "string", // Consumable resource bundle type, which only exists in the consumable resource bundle scenario (charge_type=unit), with fixed enumeration values: video, image, audio
            "list_price": "string" // Balance deduction list price only exists in the consumption limit scenario (charge_type=cash)
          }
        ]
      }
    ],
    "count": 1, // Number of query results
    "next_cursor": "string", // Cursor for querying subsequent results
    "has_more": true // Whether there are more results based on cursor information
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --location 'https://api-beijing.klingai.com/tasks' \\
  --header 'Content-Type: application/json' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --data '{
    "start_time": 1781193600000,
    "end_time": 1781516352968,
    "cursor": "",
    "limit": 500,
    "filters": [
      {
        "key": "status",
        "values": ["succeeded"]
      },
      {
        "key": "product_type",
        "values": ["video"]
      }
    ]
  }'`,en:`curl --location 'https://api-singapore.klingai.com/tasks' \\
  --header 'Content-Type: application/json' \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --data '{
    "start_time": 1781193600000,
    "end_time": 1781516352968,
    "cursor": "",
    "limit": 500,
    "filters": [
      {
        "key": "status",
        "values": ["succeeded"]
      },
      {
        "key": "product_type",
        "values": ["video"]
      }
    ]
  }'`}}]}]};export{a as apiData};
