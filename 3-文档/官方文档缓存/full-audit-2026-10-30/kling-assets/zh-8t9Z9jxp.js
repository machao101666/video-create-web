const n=`# \u56DE\u8C03\u534F\u8BAE

<hr />

\`\`\`highlight-block
\u672C\u6587\u4ECB\u7ECD\u56DE\u8C03\uFF08Callback) \u673A\u5236\u53CA\u56DE\u8C03\u7B7E\u540D\u9274\u6743\uFF08Webhook Signature\uFF09\u80FD\u529B\u3002

\u5982\u679C\u60A8\u5DF2\u914D\u7F6E \`callback_url\`\uFF0C\u8BF7\u5148\u9605\u8BFB**\u56DE\u8C03\u8BF4\u660E**\uFF0C\u4E86\u89E3\u56DE\u8C03\u6570\u636E\u7ED3\u6784\u3002\u5982\u9700\u9A8C\u8BC1\u56DE\u8C03\u8BF7\u6C42\u6765\u6E90\uFF0C\u53EF\u7EE7\u7EED\u9605\u8BFB **Webhook Signature** \u5B8C\u6210\u9274\u6743\u914D\u7F6E\u3002
\`\`\`

## \u56DE\u8C03\u673A\u5236\u53CA\u51FD\u6570

\u5BF9\u4E8E\u5F02\u6B65\u4EFB\u52A1\uFF08\u56FE\u50CF\u751F\u6210 / \u89C6\u9891\u751F\u6210 / \u865A\u62DF\u8BD5\u7A7F\uFF09\uFF0C\u82E5\u60A8\u5728\u521B\u5EFA\u4EFB\u52A1\u65F6\u4E3B\u52A8\u8BBE\u7F6E\u4E86\`callback_url\`\uFF0C\u5219\u5F53\u4EFB\u52A1\u72B6\u6001\u53D1\u751F\u53D8\u66F4\u65F6\u3001\u670D\u52A1\u7AEF\u4F1A\u4E3B\u52A8\u901A\u77E5\uFF0C\u534F\u8BAE\u5982\u4E0B\uFF1A

### \u65B0\u7248\u56DE\u8C03\u51FD\u6570

\u9002\u7528\u4E8E\u57FA\u4E8E\u65B0\u7248\u8BBE\u8BA1\u6807\u51C6\u7684 API<InfoTooltip content="\u5982\u4F55\u533A\u5206\u65B0\u65E7API\u8BBE\u8BA1\u6807\u51C6\uFF1F\u6A21\u578B\u7248\u672C\u4FE1\u606F\u4F4D\u4E8E\u8DEF\u5F84\u4E2D\u7684\u662F\u65B0\u7248\uFF0C\u4F5C\u4E3Amodel_name\u53C2\u6570\u503C\u8BBE\u7F6E\u7684\u662F\u65E7\u7248\u3002" />

::: code-group

\`\`\`JSON
{
  "id": "string",                       // \u88AB\u67E5\u8BE2\u7684\u4EFB\u52A1ID
  "status": "string",                   // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeeded\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
  "message": "string",                  // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
  "create_time": 1722769557708,         // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  "update_time": 1722769557708,         // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  "external_id": "string",              // \u8BE5\u4EFB\u52A1\u7684\u81EA\u5B9A\u4E49\u4EFB\u52A1ID\uFF08\u5982\u6709\uFF09
  "outputs": [
    {
      "type": "video",                  // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u89C6\u9891\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
      "id": "string",                   // \u89C6\u9891ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
      "url": "string",                  // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
      "watermark_url": "string",        // \u542B\u6C34\u5370\u89C6\u9891\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
      "duration": "string"              // \u751F\u6210\u7684\u89C6\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\uFF1A\u79D2
    },
    {
      "type": "image",                  // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u56FE\u7247\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
      "url": "string",                  // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
      "watermark_url": "string",        // \u542B\u6C34\u5370\u56FE\u7247\u4E0B\u8F7DURL\uFF0C\u9632\u76D7\u94FE\u683C\u5F0F
      "group_id": "string"              // \u4EC5\u5728\u751F\u6210\u7EC4\u56FE\u65F6\u51FA\u73B0\uFF0C\u7528\u4E8E\u6807\u8BB0\u5206\u7EC4\u5173\u7CFB
    },
    {
      "type": "audio",                  // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u97F3\u9891\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
      "id": "string",                   // \u97F3\u9891ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
      "mp3_url": "string",              // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0Cmp3+\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
      "wav_url": "string",              // \u751F\u6210\u7ED3\u679C\u7684URL\uFF0Cwav+\u9632\u76D7\u94FE\u683C\u5F0F\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
      "mp3_duration": "string",         // \u751F\u6210\u7684mp3\u683C\u5F0F\u7684\u97F3\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\uFF1A\u79D2
      "wav_duration": "string"          // \u751F\u6210\u7684wav\u683C\u5F0F\u7684\u97F3\u9891\u7684\u65F6\u957F\uFF0C\u5355\u4F4D\uFF1A\u79D2
    },
    {
      "type": "voice",                  // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u97F3\u8272\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
      "id": "string",                   // \u97F3\u8272ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
      "name": "string",                 // \u97F3\u9891\u540D\u79F0
      "url": "string",                  // \u8BD5\u542C\u97F3\u9891\u4E0B\u8F7D\u94FE\u63A5
      "owned_by": "string",             // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
      "status": "succeeded"             // \u97F3\u8272\u72B6\u6001\uFF0C\u5206\u4E3A\u6B63\u5E38\u548C\u5DF2\u88AB\u5220\u9664\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Asucceeded, deleted
    },
    {
      "type": "element",                // \u751F\u6210\u7ED3\u679C\u4E3A\u201C\u4E3B\u4F53\u201D\u65F6\u8FD4\u56DE\uFF0C\u4E0D\u540C\u751F\u6210\u5185\u5BB9\u7C7B\u578B\u8FD4\u56DE\u503C\u53CA\u76F8\u5173\u5B57\u6BB5\u4F1A\u6709\u533A\u522B\uFF1B\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, audio, element, voice
      "id": "string",                   // \u4E3B\u4F53ID\uFF0C\u7531\u7CFB\u7EDF\u751F\u6210
      "name": "string",                 // \u4E3B\u4F53\u540D\u79F0
      "description": "string",          // \u4E3B\u4F53\u63CF\u8FF0
      "element_type": "string",         // \u4E3B\u4F53\u7C7B\u578B\uFF0C\u5206\u4E3A\u89C6\u9891\u89D2\u8272\u4E3B\u4F53\u548C\u591A\u56FE\u4E3B\u4F53\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Avideo_character_elements\u548Cmulti_image_elements
      "materials": [                    // \u4E3B\u4F53\u76F8\u5173\u7D20\u6750
        {
          "type": "image",              // \u201C\u56FE\u7247\u201D\u7D20\u6750\u65F6\u8FD4\u56DE\uFF0C\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, voice
          "role": "string",             // \u56FE\u7247\u53C2\u8003\u7D20\u6750\u5C5E\u6027\uFF0C\u5206\u4E3A\u6B63\u9762\u53C2\u8003\u56FE\u548C\u5176\u4ED6\u53C2\u8003\u56FE\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Afrontal, refer
          "url": "string"               // \u7D20\u6750\u4E0B\u8F7D\u94FE\u63A5
        },
        {
          "type": "video",              // \u201C\u89C6\u9891\u201D\u7D20\u6750\u65F6\u8FD4\u56DE\uFF0C\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, voice
          "role": "refer",              // \u89C6\u9891\u53C2\u8003\u7D20\u6750\u5C5E\u6027\uFF0C\u56FA\u5B9A\u503C\uFF1Arefer
          "url": "string"               // \u7D20\u6750\u4E0B\u8F7D\u94FE\u63A5
        },
        {
          "type": "voice",              // \u201C\u97F3\u8272\u201D\u7D20\u6750\u65F6\u8FD4\u56DE\uFF0C\u5404\u5185\u5BB9\u7C7B\u578B\u679A\u4E3E\u503C\uFF1Aimage, video, voice
          "role": "refer",              // \u97F3\u8272\u53C2\u8003\u7D20\u6750\u5C5E\u6027\uFF0C\u56FA\u5B9A\u503C\uFF1Arefer
          "url": "string",              // \u7D20\u6750\u4E0B\u8F7D\u94FE\u63A5
          "id": "string",               // \u97F3\u8272ID
          "name": "string",             // \u97F3\u8272\u540D\u79F0
          "owned_by": "string"          // \u97F3\u8272\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u97F3\u8272\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
        }
      ],
      "owned_by": "string",             // \u4E3B\u4F53\u6765\u6E90\uFF0Ckling\u4E3A\u5B98\u65B9\u4E3B\u4F53\u5E93\uFF0C\u6570\u5B57\u4E3A\u521B\u4F5C\u8005ID
      "status": "string",               // \u4E3B\u4F53\u72B6\u6001\uFF0C\u5206\u4E3A\u6B63\u5E38\u548C\u5DF2\u88AB\u5220\u9664\uFF0C\u679A\u4E3E\u503C\u5206\u522B\u4E3A\uFF1Asucceeded, deleted
      "tags": [                         // \u4E3B\u4F53\u6807\u7B7E\u76F8\u5173\u4FE1\u606F
        {
          "id": 1,                       // \u6807\u7B7EID
          "name": "string",             // \u6807\u7B7E\u540D\u79F0
          "description": "string"       // \u6807\u7B7E\u63CF\u8FF0
        }
      ]
    }
  ],
  "billing": [                           // \u4EFB\u52A1\u6D88\u8017\u4FE1\u606F
    {
      "charge_type": "string",          // \u6D88\u8017\u8D26\u6237\u7C7B\u578B\uFF0C\u5982\u679C\u6D88\u8017\u7684\u662F\u989D\u5EA6\u5219\u53C2\u6570\u503C\u4E3Acash\uFF0C\u5982\u679C\u662F\u6D88\u8017\u8D44\u6E90\u5305\u5219\u53C2\u6570\u503C\u4E3Aunit
      "cash_type": "string",            // \u989D\u5EA6\u7C7B\u578B\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09\uFF1B\u5982\u679C\u6D88\u8017\u7684\u662F\u6B63\u5F0F\u989D\u5EA6\u5219\u53C2\u6570\u503C\u4E3Abalance\uFF0C\u5982\u679C\u662F\u6D88\u8017\u7684\u662F\u6D4B\u8BD5\u91D1\u5219\u53C2\u6570\u503C\u4E3Atest_balance
      "amount": "string",               // \u6263\u51CF\u6570\u989D\uFF1B\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09\u65F6\u4EE3\u8868\u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7\uFF0C\u6D88\u8017\u8D44\u6E90\u5305\u573A\u666F\uFF08charge_type=unit\uFF09\u65F6\u4EE3\u8868\u79EF\u5206\u6263\u51CF\u91CF\uFF1B\u5341\u8FDB\u5236
      "currency": "string",             // \u6D88\u8017\u5355\u4F4D\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u4F59\u989D\u573A\u666F\uFF08charge_type=cash\uFF09\uFF0C\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1ACNY, USD
      "package_type": "string",         // \u6D88\u8017\u8D44\u6E90\u5305\u7C7B\u578B\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u8D44\u6E90\u5305\u573A\u666F\uFF08charge_type=unit\uFF09\uFF0C\u56FA\u5B9A\u679A\u4E3E\u503C\uFF1Avideo, image, audio
      "list_price": "string"            // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7\uFF0C\u4EC5\u5B58\u5728\u4E8E\u6D88\u8017\u989D\u5EA6\u573A\u666F\uFF08charge_type=cash\uFF09
    }
  ]
}
\`\`\`

:::

### \u65E7\u7248\u56DE\u8C03\u51FD\u6570

\u9002\u7528\u4E8E\u53EF\u7075 3.0 Omni \u53CA\u66F4\u65E9\u7248\u672C\u6A21\u578B\u3002

::: code-group

\`\`\`JSON
{
  "task_id": "string",               // \u4EFB\u52A1ID\uFF0C\u7CFB\u7EDF\u751F\u6210
  "task_status": "string",           // \u4EFB\u52A1\u72B6\u6001\uFF0C\u679A\u4E3E\u503C\uFF1Asubmitted\uFF08\u5DF2\u63D0\u4EA4\uFF09\u3001processing\uFF08\u5904\u7406\u4E2D\uFF09\u3001succeed\uFF08\u6210\u529F\uFF09\u3001failed\uFF08\u5931\u8D25\uFF09
  "task_status_msg": "string",       // \u4EFB\u52A1\u72B6\u6001\u4FE1\u606F\uFF0C\u5F53\u4EFB\u52A1\u5931\u8D25\u65F6\u5C55\u793A\u5931\u8D25\u539F\u56E0\uFF08\u5982\u89E6\u53D1\u5E73\u53F0\u7684\u5185\u5BB9\u98CE\u63A7\u7B49\uFF09
  "created_at": 1722769557708,       // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  "updated_at": 1722769557708,       // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4\uFF0CUnix\u65F6\u95F4\u6233\u3001\u5355\u4F4Dms
  "final_unit_deduction": "string",   // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
  "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
    "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
    "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
  },
  "task_info": {                     // \u4EFB\u52A1\u521B\u5EFA\u65F6\u7684\u53C2\u6570\u4FE1\u606F\u3002\u4EFB\u52A1\u521B\u5EFA\u65F6\u7528\u6237\u586B\u5199\u7684\u8BE6\u7EC6\u4FE1\u606F
    "parent_video": {
      "id": "string",                // \u7EED\u5199\u524D\u7684\u89C6\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00
      "url": "string",               // \u7EED\u5199\u524D\u89C6\u9891\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
      "duration": "string"           // \u7EED\u5199\u524D\u7684\u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
    },
    "external_task_id": "string"     // \u5BA2\u6237\u81EA\u5B9A\u4E49\u4EFB\u52A1ID
  },
  "task_result": {
    "images": [                      // \u56FE\u7247\u7C7B\u4EFB\u52A1\u7684\u7ED3\u679C
      {
        "index": int,                // \u56FE\u7247\u7F16\u53F7
        "url": "string"              // \u751F\u6210\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982\uFF1Ahttps://h1.inkwai.com/bs2/upload-ylab-stunt/xxx.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
      }
    ],
    "videos": [                      // \u89C6\u9891\u7C7B\u4EFB\u52A1\u7684\u7ED3\u679C
      {
        "id": "string",              // \u89C6\u9891ID\uFF1B\u5168\u5C40\u552F\u4E00
        "url": "string",             // \u89C6\u9891\u7684URL\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        "duration": "string"         // \u89C6\u9891\u603B\u65F6\u957F\uFF0C\u5355\u4F4Ds
      }
    ]
  }
}
\`\`\`

:::

## Webhook Signature \u9274\u6743

### \u529F\u80FD\u4ECB\u7ECD

Webhook Signature \u662F\u53EF\u7075\u5E73\u53F0\u63D0\u4F9B\u7684\u56DE\u8C03\u8BF7\u6C42\u9A8C\u7B7E\u80FD\u529B\u3002\u914D\u7F6E\u540E\uFF0C\u5E73\u53F0\u5C06\u5728\u6BCF\u6B21\u53D1\u9001\u56DE\u8C03\u8BF7\u6C42\u65F6\uFF0C\u6839\u636E Webhook Secret \u5BF9\u8BF7\u6C42\u5185\u5BB9\u751F\u6210\u56DE\u8C03\u7B7E\u540D\uFF0C\u5E76\u5728 HTTP Header \u4E2D\u643A\u5E26\u7B7E\u540D\u4FE1\u606F\u3002\u6536\u5230\u56DE\u8C03\u8BF7\u6C42\u540E\uFF0C\u60A8\u53EF\u4EE5\u4F7F\u7528 Webhook Secret \u5BF9\u56DE\u8C03\u7B7E\u540D\u8FDB\u884C\u9A8C\u8BC1\uFF0C\u4EE5\u786E\u8BA4\uFF1A

- \u56DE\u8C03\u8BF7\u6C42\u6765\u81EA\u53EF\u7075\u5E73\u53F0\u3002
- \u56DE\u8C03\u5185\u5BB9\u672A\u88AB\u7BE1\u6539\u3002
- \u56DE\u8C03\u8BF7\u6C42\u672A\u8D85\u8FC7\u6709\u6548\u65F6\u95F4\u7A97\u53E3\u3002

\`\`\`highlight-block
Webhook Secret \u4E0E API Key **\u76F8\u4E92\u72EC\u7ACB**\uFF0C\u4E0D\u53EF\u6DF7\u7528\u3002

Webhook Signature \u4E0D\u4F1A\u6539\u53D8\u539F\u6709\u56DE\u8C03\u8C03\u7528\u65B9\u5F0F\uFF0C**\u4EC5\u65B0\u589E\u8BF7\u6C42\u5934**\u3002
\`\`\`

### \u4F7F\u7528\u524D\u63D0

\u4F7F\u7528\u56DE\u8C03\u7B7E\u540D\u9274\u6743\u524D\uFF0C\u9700\u8981\u5B8C\u6210\u4EE5\u4E0B\u51C6\u5907\u5DE5\u4F5C\uFF1A

- \u5DF2\u6210\u529F\u8C03\u7528\u53EF\u7075 API\uFF0C\u5E76\u914D\u7F6E\u56DE\u8C03\u5730\u5740\uFF08\`options.callback_url\`\uFF09\u3002
- \u5DF2\u90E8\u7F72\u53EF\u901A\u8FC7 HTTPS \u63A5\u6536\u56DE\u8C03\u8BF7\u6C42\u7684\u670D\u52A1\u3002

## \u914D\u7F6EWebhook Signature

### \u521B\u5EFA Webhook Secret

\u5EFA\u8BAE\u60A8\u5C06 Webhook Secret \u4FDD\u5B58\u5728\u670D\u52A1\u5668\u73AF\u5883\u53D8\u91CF\u4E2D\uFF0C\u8BF7\u52FF\u63D0\u4EA4\u81F3\u4EE3\u7801\u4ED3\u5E93\u3002

| Step-1 \u767B\u5F55\u63A7\u5236\u53F0\uFF0C\u8FDB\u5165\u300C\u57FA\u7840\u8BBE\u7F6E\u300D - [\u300CWebhook\u300D](/dev/account-info?tab=webhooks) \u9875\u9762\uFF0C\u70B9\u51FB **\u300C\u521B\u5EFA Webhook Secret\u300D**\u3002 | Step-2 **\u590D\u5236\u5E76\u4FDD\u5B58**\u751F\u6210\u7684 Secret\uFF0C\u5E76\u5728\u60A8\u7684\u670D\u52A1\u7AEF\u914D\u7F6E\u8BE5 Secret\u3002                                           |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage(0).828b41bd2408180c.png>)                     | ![](<https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(1).a6505fef1e0a4101.png>) |

### \u8F6E\u6362Webhook Secret

\u5982\u679C Webhook Secret \u5B58\u5728\u6CC4\u9732\u98CE\u9669\uFF0C\u6216\u9700\u8981\u5B9A\u671F\u66F4\u65B0\uFF0C\u5EFA\u8BAE\u60A8**\u8F6E\u6362 Webhook Secret**\u3002\u8F6E\u6362\u540E\uFF0C\u60A8\u53EF\u505C\u7528\u65E7 Webhook Secret \u5B8C\u6210\u66F4\u65B0\uFF1B\u5982\u4E0D\u518D\u4F7F\u7528 Webhook Signature\uFF0C\u53EF\u4E00\u952E\u5220\u9664\u5168\u90E8 Webhook Secret \u4EE5\u505C\u7528\u8BE5\u529F\u80FD\u3002

#### \u6807\u51C6\u8F6E\u6362

**\u8BF4\u660E**\uFF1A\u65B0\u65E7 Webhook Secret \u5728 7 \u5929\u7F13\u51B2\u671F\u5185\u5747\u53EF\u7528\u4E8E\u9A8C\u7B7E\uFF0C\u60A8\u53EF\u968F\u65F6\u505C\u7528\u65E7\u7684 Webhook Secret\u3002\u82E5\u672A\u624B\u52A8\u505C\u7528\uFF0C\u65E7\u7684 Webhook Secret \u5C06\u5728 7 \u5929\u540E\u81EA\u52A8\u5931\u6548\u3002

\u66F4\u591A\u4FE1\u606F\u8BF7\u53C2\u89C1\u4E0B\u6587 **"\u7F13\u51B2\u671F\u5185\u7684\u7B7E\u540D\u9A8C\u8BC1"**\u3002

| Step-1 \u8FDB\u5165 **[\u300CWebhook\u300D](/dev/account-info?tab=webhooks)** \u9875\u9762\uFF0C\u70B9\u51FB **\u300C\u8F6E\u6362 Secret\u300D**\u3002              | Step-2 \u9009\u62E9 **\u300C\u6807\u51C6\u8F6E\u6362\u300D**\uFF0C\u751F\u6210\u65B0\u7684 Webhook Secret\u3002                                                     | Step-3 \u70B9\u51FB **\u300C\u590D\u5236 Secret\u300D**\uFF0C\u5E76\u5C3D\u5FEB\u66F4\u65B0\u81F3\u60A8\u7684\u670D\u52A1\u7AEF\u914D\u7F6E\u3002                                               |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![](<https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(2).8b0986a0b6a591e0.png>) | ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(3).5ee004804a757ccc.png>) | ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(4).91ab7b9140e76e67.png>) |

#### \u7D27\u6025\u91CD\u7F6E

**\u8BF4\u660E**\uFF1A\u65B0\u7684 Webhook Secret \u751F\u6210\u540E\uFF0C**\u65E7\u7684 Secret \u5C06\u7ACB\u5373\u5931\u6548**\uFF0C\u4F7F\u7528\u65E7\u7684 Secret \u5C06\u65E0\u6CD5\u901A\u8FC7\u7B7E\u540D\u9A8C\u8BC1\u3002\u4E3A\u907F\u514D\u56DE\u8C03\u9A8C\u7B7E\u5931\u8D25\uFF0C\u8BF7\u5728\u751F\u6210\u65B0\u7684 Secret \u540E\u5C3D\u5FEB\u5B8C\u6210\u670D\u52A1\u7AEF\u914D\u7F6E\u66F4\u65B0\u3002

| Step-1 \u8FDB\u5165 **[\u300CWebhook\u300D](/dev/account-info?tab=webhooks)** \u9875\u9762\uFF0C\u70B9\u51FB **\u300C\u8F6E\u6362 Secret\u300D**\u3002              | Step-2 \u9009\u62E9 **\u300C\u7D27\u6025\u91CD\u7F6E\u300D**\uFF0C\u751F\u6210\u65B0\u7684 Webhook Secret\u3002                                                     | Step-3 \u70B9\u51FB **\u300C\u590D\u5236 Secret\u300D**\uFF0C\u5E76**\u7ACB\u5373**\u66F4\u65B0\u81F3\u60A8\u7684\u670D\u52A1\u7AEF\u914D\u7F6E\u3002                                           |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![](<https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(2).8b0986a0b6a591e0.png>) | ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(6).48f872c0d307320a.png>) | ![](<https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(7).316a7bfe7ac88f28.png>) |

#### \u7F13\u51B2\u671F\u5185\u7684\u7B7E\u540D\u9A8C\u8BC1

7\u5929\u7F13\u51B2\u671F\u5185\uFF0C\`webhook-signature\` \u8BF7\u6C42\u5934\u4E2D\u53EF\u80FD\u5305\u542B\u591A\u4E2A\u7B7E\u540D\u3002

- \u6BCF\u4E2A\u7B7E\u540D\u683C\u5F0F\u4E3A\uFF1A\`version,signature\`
- \u591A\u4E2A\u7B7E\u540D\u4E4B\u95F4\u4F7F\u7528\u82F1\u6587\u7A7A\u683C\u5206\u9694
- \u9A8C\u7B7E\u65F6\uFF0C\u4EFB\u610F\u4E00\u4E2A\u7B7E\u540D\u9A8C\u8BC1\u6210\u529F\u5373\u53EF\u901A\u8FC7

\u7B7E\u540D\u793A\u4F8B\uFF1A

\`\`\`text
webhook-signature: v1,K5oZfzeVuQvI4x1jrjAgMlkpJDoe1JhVmAbjR6eKeTM= v1,7qGhfzeVuQvI4x1jrjAgMlkpJDoe1JhVmAbjR6eKeTM=
\`\`\`

#### \u5220\u9664\u65E7\u7684 Webhook Secret

\u5B8C\u6210\u670D\u52A1\u66F4\u65B0\u540E\uFF0C\u53EF\u5220\u9664\u4F5C\u5E9F\u65E7\u7684 Webhook Secret\u3002**\u5220\u9664\u540E**\uFF1A\u65B0\u7684 Secret \u4FDD\u6301\u6709\u6548\uFF0C\u65E7\u7684 Secret \u7ACB\u5373\u5931\u6548\u3002

| Step-1 \u8FDB\u5165 **[\u300CWebhook\u300D](/dev/account-info?tab=webhooks)** \u9875\u9762\u3002                                        | Step-2 \u627E\u5230\u65E7\u7684 Webhook Secret\uFF0C\u70B9\u51FB **\u300C\u5220\u9664\u65E7 Secret\u300D** \u5E76\u786E\u8BA4\u3002                                         |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![](<https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(8).d61c8f426294b734.png>) | ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(9).1bca792beabdb23e.png>) |

#### \u5220\u9664\u5168\u90E8Webhook Secret

\u5982\u9700\u505C\u6B62\u4F7F\u7528\u56DE\u8C03\u7B7E\u540D\uFF0C\u53EF\u5220\u9664\u5168\u90E8 Webhook Secret\u3002**\u5220\u9664\u540E**\uFF1A\u6240\u6709 Webhook Secret \u5C06\u7ACB\u5373\u5931\u6548\uFF0C\u5E73\u53F0\u5373\u523B\u505C\u6B62\u4E3A\u56DE\u8C03\u8BF7\u6C42\u751F\u6210 Webhook Signature\u3002

| Step-1 \u8FDB\u5165 **[\u300CWebhook\u300D](/dev/account-info?tab=webhooks)** \u9875\u9762\u3002                                         | Step-2 \u70B9\u51FB **\u300C\u5220\u9664\u5168\u90E8\u300D** \u5E76 \u786E\u8BA4\u5220\u9664\u3002                                                                   |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(30).33968170e3ccf3fe.png>) | ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(11).9cc20cc3f1fedeca.png>) |

\`\`\`highlight-block
\u8F6E\u6362\u671F\u95F4\uFF0C\u8BF7**\u5C3D\u5FEB**\u5C06\u670D\u52A1\u7AEF\u914D\u7F6E\u66F4\u65B0\u4E3A\u65B0\u7684 Webhook Secret\u3002

\u5728\u786E\u8BA4\u670D\u52A1\u5DF2\u5B8C\u6210\u4FEE\u6539\u524D\uFF0C\u4E0D\u5EFA\u8BAE\u505C\u7528\u65E7\u7684 Webhook Secret\u3002

\u5220\u9664**\u65E7**\u7684 Webhook Secret \u540E\uFF0C\u60A8\u5C06**\u65E0\u6CD5\u4F7F\u7528**\u8BE5 Secret \u9A8C\u8BC1\u56DE\u8C03\u7B7E\u540D\u3002
\`\`\`

<hr />

## \u6D4B\u8BD5\u56DE\u8C03\u9274\u6743

### \u53D1\u9001\u6D4B\u8BD5\u56DE\u8C03

\u4F7F\u7528\u300C\u53D1\u9001\u6D4B\u8BD5\u56DE\u8C03\u300D\u9A8C\u8BC1\u60A8\u7684\u56DE\u8C03\u5730\u5740\u662F\u5426\u53EF\u8BBF\u95EE\uFF0C\u4EE5\u53CA\u56DE\u8C03\u7B7E\u540D\u662F\u5426\u53EF\u4EE5\u6210\u529F\u9A8C\u8BC1\u3002\u9A8C\u8BC1\u6210\u529F\u65F6\uFF0C\u60A8\u7684\u670D\u52A1\u7AEF\u5E94\u8FD4\u56DE HTTP 200 \u72B6\u6001\u7801\u3002

**\u9650\u5236**\uFF1A\u6BCF\u6B21\u53D1\u9001\u6D4B\u8BD5\u56DE\u8C03\u81F3\u5C11**\u95F4\u9694 6 \u79D2**\u3002

| Step-1 \u8FDB\u5165 **[\u300CWebhook\u300D](/dev/account-info?tab=webhooks)** \u9875\u9762\uFF0C\u70B9\u51FB **\u300C\u6D4B\u8BD5\u56DE\u8C03\u300D**\u3002                  | Step-2 \u586B\u5199 **\`callback_url\`**, \u70B9\u51FB **\u300C\u53D1\u9001\u6D4B\u8BD5\u56DE\u8C03\u300D**,\u5E73\u53F0\u5C06\u7ACB\u5373\u5411\u914D\u7F6E\u7684 \`callback_url\` \u53D1\u9001\u6D4B\u8BD5\u56DE\u8C03\u8BF7\u6C42\u3002 | Step-3 \u63A5\u6536\u56DE\u8C03\u8BF7\u6C42\uFF0C\u5B8C\u6210\u7B7E\u540D\u9A8C\u8BC1\uFF0C\u5E76\u786E\u8BA4\u670D\u52A1\u8FD4\u56DE HTTP 200\u3002                                                 |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(12).f155f92e39e0314e.png>) | ![](<https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(13).0a78653c3ee84b2c.png>)   | ![](<https://p4-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/images/loadimage%20(14).1c224a8a2fc831e3.png>) |

### \u63A5\u6536\u6D4B\u8BD5\u56DE\u8C03\u8BF7\u6C42

\u914D\u7F6E\u56DE\u8C03\u7B7E\u540D\u9274\u6743\u540E\uFF0C\u5E73\u53F0\u5C06\u5728\u539F\u6709\u56DE\u8C03\u8BF7\u6C42\u57FA\u7840\u4E0A\u65B0\u589E\u4EE5\u4E0B\u8BF7\u6C42\u5934\u3002

| \u65B0\u589E\u8BF7\u6C42\u5934          | \u8BF4\u660E                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`webhook-id\`        | \u56DE\u8C03\u8BF7\u6C42\u7684\u552F\u4E00\u6807\u8BC6\uFF0C\u53EF\u7528\u4E8E\u5E42\u7B49\u5904\u7406\u3002                                                                                                                          |
| \`webhook-timestamp\` | \u56DE\u8C03\u53D1\u9001\u65F6\u95F4\uFF08Unix \u65F6\u95F4\u6233\uFF0C\u5355\u4F4D\uFF1A\u79D2\uFF09\u3002\u53EF\u7075\u5E73\u53F0\u53D1\u9001\u56DE\u8C03\u8BF7\u6C42\u65F6\u751F\u6210\u3002\u60A8\u9A8C\u7B7E\u65F6\uFF0C\u9700\u6821\u9A8C\u8BE5\u65F6\u95F4\u6233\u4E0E\u670D\u52A1\u5668\u5F53\u524D\u65F6\u95F4\u7684\u5DEE\u503C\u662F\u5426\u5728 \xB15 \u5206\u949F\u4EE5\u5185\uFF0C\u8D85\u65F6\u8BF7\u6C42\u5C06\u65E0\u6CD5\u901A\u8FC7\u9A8C\u7B7E\u3002 |
| \`webhook-signature\` | \u56DE\u8C03\u7B7E\u540D\uFF0C\u7528\u4E8E\u9A8C\u8BC1\u56DE\u8C03\u8BF7\u6C42\u662F\u5426\u6765\u81EA\u53EF\u7075\u5E73\u53F0\u3002                                                                                                                  |

\`\`\`highlight-block
\u65B0\u589E\u56DE\u8C03\u8BF7\u6C42\u5934\u4E0D\u533A\u5206\u5927\u5C0F\u5199\u3002

\u63A5\u6536 Webhook \u56DE\u8C03\u8BF7\u6C42\u65F6\uFF0C\u9700\u8981**\u517C\u5BB9\u5927\u5C0F\u5199\u8BFB\u53D6\u4EE5\u4E0A\u4E09\u4E2A\u8BF7\u6C42\u5934**\u3002

\u5F53\u672A\u521B\u5EFA Webhook Secret \u65F6\uFF0C\u53EF\u7075\u5E73\u53F0\u4E0D\u4F1A\u53D1\u9001\u4EE5\u4E0A\u8BF7\u6C42\u5934\u3002
\`\`\`

##### \u8BF7\u6C42\u5934\u793A\u4F8B

::: code-group

\`\`\`bash
curl -X POST 'http://example.com/your/callback/path' \\   # \u56DE\u8C03\u8BF7\u6C42\u5730\u5740
  -H 'Content-Type: application/json; charset=utf-8' \\  # JSON \u8BF7\u6C42\u4F53
  -H 'webhook-id: 8674665223082153551' \\                # \u56DE\u8C03\u552F\u4E00\u6807\u8BC6
  -H 'webhook-timestamp: 1781080794' \\                  # \u56DE\u8C03\u65F6\u95F4\u6233
  -H 'webhook-signature: v1,K5oZfzeVuQvI4x1jrjAgMlkpJDoe1JhVmAbjR6eKeTM=' \\ # \u56DE\u8C03\u7B7E\u540D
  -d '{"id":"913827032734642185","status":"submitted","outputs":[],"message":"","create_time":1785901861504,"update_time":1785901861504}' # \u56DE\u8C03\u8BF7\u6C42\u4F53
\`\`\`

:::

##### \u8BF7\u6C42\u4F53\u793A\u4F8B

::: code-group

\`\`\`JSON
{
  "id": "913827032734642185",             // \u4EFB\u52A1 ID
  "status": "submitted",                  // \u4EFB\u52A1\u72B6\u6001\uFF0C\u6D4B\u8BD5\u56DE\u8C03\u56FA\u5B9A\u4E3A submitted
  "outputs": [],                          // \u8F93\u51FA\u7ED3\u679C\uFF0C\u6D4B\u8BD5\u56DE\u8C03\u56FA\u5B9A\u4E3A\u7A7A\u6570\u7EC4
  "message": "",                          // \u63D0\u793A\u4FE1\u606F\uFF0C\u6D4B\u8BD5\u56DE\u8C03\u56FA\u5B9A\u4E3A\u7A7A\u5B57\u7B26\u4E32
  "create_time": 1785901861504,           // \u4EFB\u52A1\u521B\u5EFA\u65F6\u95F4 (Unix \u65F6\u95F4\u6233\uFF0C\u6BEB\u79D2)
  "update_time": 1785901861504            // \u4EFB\u52A1\u66F4\u65B0\u65F6\u95F4 (Unix \u65F6\u95F4\u6233\uFF0C\u6BEB\u79D2)
}
\`\`\`

:::

## \u9A8C\u8BC1\u56DE\u8C03\u7B7E\u540D

\u6536\u5230\u56DE\u8C03\u8BF7\u6C42\u540E\uFF0C\u53EF\u4F7F\u7528\u4EE5\u4E0B\u4EFB\u4E00\u65B9\u5F0F\u5B8C\u6210\u56DE\u8C03\u7B7E\u540D\u9A8C\u8BC1\uFF1A

- \u4F7F\u7528\u5B98\u65B9 SDK: \u5B98\u65B9 SDK \u5DF2\u5C01\u88C5\u56DE\u8C03\u7B7E\u540D\u9A8C\u8BC1\u903B\u8F91\uFF0C\u63A8\u8350\u4F18\u5148\u4F7F\u7528\u3002\u8BF7\u53C2\u8003 **\u9644\u5F55 A SDK\u793A\u4F8B**\u3002[\u67E5\u770B\u793A\u4F8B \u2192](#\u9644\u5F55a\uFF1Asdk-\u793A\u4F8B)
- \u624B\u52A8\u9A8C\u7B7E: \u82E5\u60A8\u9700\u8981\u81EA\u884C\u5B9E\u73B0\u9A8C\u7B7E\u903B\u8F91\uFF0C\u8BF7\u53C2\u8003 **\u9644\u5F55 B \u624B\u52A8\u9A8C\u7B7E\u6D41\u7A0B**\u3002[\u67E5\u770B\u6D41\u7A0B \u2192](#\u9644\u5F55b\uFF1A\u624B\u52A8\u9A8C\u7B7E\u6D41\u7A0B)

## \u5E38\u89C1\u95EE\u9898

#### 1. \u5220\u9664\u5168\u90E8 Webhook Secret \u540E\u4F1A\u53D1\u751F\u4EC0\u4E48\uFF1F

\u5220\u9664\u5168\u90E8 Webhook Secret \u540E\uFF0C\u53EF\u7075\u5E73\u53F0\u5C06\u4E0D\u518D\u5728\u540E\u7EED\u56DE\u8C03\u8BF7\u6C42\u4E2D\u643A\u5E26\u7B7E\u540D\u8BF7\u6C42\u5934\uFF08Webhook-Signature\uFF09\u3002\u8FD9\u610F\u5473\u7740\u60A8\u7684\u670D\u52A1\u7AEF\u5C06\u65E0\u6CD5\u7EE7\u7EED\u901A\u8FC7 Webhook Signature \u9A8C\u8BC1\u56DE\u8C03\u8BF7\u6C42\u7684\u771F\u5B9E\u6027\u3002\u5982\u679C\u60A8\u7684\u670D\u52A1\u7AEF\u4F9D\u8D56 Webhook Signature \u9A8C\u8BC1\u56DE\u8C03\u8BF7\u6C42\uFF0C\u53EF\u80FD\u65E0\u6CD5\u6B63\u5E38\u5904\u7406\u4EFB\u52A1\u7ED3\u679C\u3002

\u60A8\u53EF\u4EE5\u6839\u636E\u4E1A\u52A1\u9700\u6C42\u9009\u62E9\u4EE5\u4E0B\u65B9\u5F0F\uFF1A

- \u7EE7\u7EED\u4F7F\u7528 Webhook Signature\uFF1A\u91CD\u65B0\u521B\u5EFA Webhook Secret\uFF0C\u5E76\u66F4\u65B0\u670D\u52A1\u7AEF\u914D\u7F6E\u3002
- \u4E0D\u518D\u4F7F\u7528 Webhook Signature\uFF1A\u540C\u6B65\u8C03\u6574\u60A8\u7684\u670D\u52A1\u7AEF\u56DE\u8C03\u5904\u7406\u903B\u8F91\u3002

#### 2. \u5220\u9664\u5168\u90E8 Webhook Secret \u540E\uFF0C\u4F1A\u5F71\u54CD\u4EFB\u52A1\u63D0\u4EA4\u6216\u4EFB\u52A1\u6267\u884C\u5417\uFF1F

**\u4E0D\u4F1A\u5F71\u54CD**\u3002\u5220\u9664\u5168\u90E8 Webhook Secret \u540E\uFF0C\u60A8\u4ECD\u53EF\u4EE5\u6B63\u5E38\u8C03\u7528 API \u521B\u5EFA\u4EFB\u52A1\uFF0C\u4EFB\u52A1\u5904\u7406\u6D41\u7A0B\u4E0D\u4F1A\u53D7\u5230\u5F71\u54CD\u3002

\u5BF9\u4E8E\u5220\u9664 Secret \u65F6\u4ECD\u5728\u5904\u7406\u4E2D\u7684\u4EFB\u52A1\uFF1A

- \u4EFB\u52A1\u5C06\u7EE7\u7EED\u6B63\u5E38\u6267\u884C\uFF1B
- \u4EFB\u52A1\u5B8C\u6210\u540E\u4ECD\u4F1A\u53D1\u9001\u56DE\u8C03\u8BF7\u6C42\uFF1B
- \u4F46\u5982\u679C\u6B64\u65F6\u672A\u914D\u7F6E\u6709\u6548\u7684 Webhook Secret\uFF0C\u56DE\u8C03\u8BF7\u6C42\u5C06\u4E0D\u4F1A\u643A\u5E26\u7B7E\u540D\u4FE1\u606F\uFF1B
- \u5982\u679C\u60A8\u7684\u670D\u52A1\u7AEF\u4F9D\u8D56\u7B7E\u540D\u9A8C\u8BC1\u5904\u7406\u56DE\u8C03\u7ED3\u679C\uFF0C\u53EF\u80FD\u65E0\u6CD5\u6B63\u5E38\u63A5\u6536\u4EFB\u52A1\u7ED3\u679C\u3002

#### 3. \u5982\u4F55\u6062\u590D Webhook Signature\uFF1F

Step-1 \u5728\u63A7\u5236\u53F0\u91CD\u65B0\u521B\u5EFA Webhook Secret\u3002

Step-2 \u590D\u5236\u65B0\u7684 Secret\uFF0C\u5E76\u5B89\u5168\u4FDD\u5B58\u81F3\u670D\u52A1\u7AEF\u3002

Step-3 \u66F4\u65B0\u670D\u52A1\u7AEF\u914D\u7F6E\uFF0C\u4F7F\u7528\u65B0\u7684 Secret \u9A8C\u8BC1\u56DE\u8C03\u8BF7\u6C42\u3002

\u5B8C\u6210\u914D\u7F6E\u540E\uFF0C\u540E\u7EED\u56DE\u8C03\u8BF7\u6C42\u5C06\u6062\u590D\u7B7E\u540D\u9A8C\u8BC1\u3002

## \u9644\u5F55A\uFF1ASDK \u793A\u4F8B

\u63A8\u8350\u4F7F\u7528\u53EF\u7075\u5E73\u53F0\u63D0\u4F9B\u7684 SDK \u5B8C\u6210 Signature \u9A8C\u8BC1\uFF0C\u5B8C\u6574\u793A\u4F8B\u8BF7\u53C2\u8003\u672C\u9644\u5F55\u3002

##### Python

::: code-group

\`\`\`python
# Python\uFF1A\u63A8\u8350\u4F7F\u7528 Standard Webhooks \u5B98\u65B9\u5E93
# pip install standardwebhooks

from standardwebhooks import Webhook

wh = Webhook("whsec_XXXX")  # \u63A7\u5236\u53F0\u751F\u6210\u7684 Webhook Secret

payload = wh.verify(raw_body, {
    "webhook-id": headers["webhook-id"],
    "webhook-timestamp": headers["webhook-timestamp"],
    "webhook-signature": headers["webhook-signature"],
})

# \u9A8C\u7B7E\u5931\u8D25\u65F6\u5C06\u629B\u51FA WebhookVerificationError
# SDK \u81EA\u52A8\u5B8C\u6210\u591A\u7B7E\u540D\u53CA\u65F6\u95F4\u7A97\u53E3\u6821\u9A8C
\`\`\`

:::

##### Java

::: code-group

\`\`\`java
package test;

import com.standardwebhooks.Webhook;
import com.standardwebhooks.exceptions.WebhookVerificationException;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class WebhookVerifyDemo {

    static String secret = System.getenv("KLING_WEBHOOK_SECRET"); // \u4ECE\u73AF\u5883\u53D8\u91CF\u8BFB\u53D6 Webhook Secret

    public static void main(String[] args) {
        String rawBody = ""; // \u586B\u5199 HTTP \u8BF7\u6C42\u539F\u59CB Body
        String webhookId = ""; // \u586B\u5199\u56DE\u8C03\u8BF7\u6C42 Header \u4E2D\u7684 webhook-id
        String webhookTimestamp = ""; // \u586B\u5199\u56DE\u8C03\u8BF7\u6C42 Header \u4E2D\u7684 webhook-timestamp
        String webhookSignature = ""; // \u586B\u5199\u56DE\u8C03\u8BF7\u6C42 Header \u4E2D\u7684 webhook-signature

        boolean verified = verify(secret, rawBody, webhookId, webhookTimestamp, webhookSignature);
        System.out.println(verified); // \u6253\u5370\u9A8C\u7B7E\u7ED3\u679C

        if (verified) {
            // \u9A8C\u7B7E\u6210\u529F\u540E\u89E3\u6790\u8BF7\u6C42 Body \u5E76\u5904\u7406\u4E1A\u52A1\u903B\u8F91\uFF0C\u8FD4\u56DE HTTP 200
        } else {
            // \u9A8C\u7B7E\u5931\u8D25\u6216 Timestamp \u8D85\u51FA\u6709\u6548\u65F6\u95F4\u7A97\u53E3\uFF0C\u8FD4\u56DE HTTP 4xx
        }
    }

    static boolean verify(String secret, String rawBody, String webhookId, String webhookTimestamp, String webhookSignature) {
        try {
            Webhook webhook = new Webhook(secret);

            // \u6784\u9020\u9A8C\u7B7E\u6240\u9700 Header
            Map<String, List<String>> webhookHeaders = new HashMap<String, List<String>>();
            webhookHeaders.put("webhook-id", Collections.singletonList(webhookId));
            webhookHeaders.put("webhook-timestamp", Collections.singletonList(webhookTimestamp));
            webhookHeaders.put("webhook-signature", Collections.singletonList(webhookSignature));

            // \u9A8C\u8BC1 Callback Signature
            webhook.verify(rawBody, webhookHeaders);
            return true;
        } catch (WebhookVerificationException e) {
            e.printStackTrace();
            return false;
        }
    }
}
\`\`\`

:::

## \u9644\u5F55B\uFF1A\u624B\u52A8\u9A8C\u7B7E\u6D41\u7A0B

\u5982\u679C\u5F53\u524D\u65E0\u6CD5\u4F7F\u7528\u5B98\u65B9 SDK\uFF0C\u53EF\u53C2\u8003\u4EE5\u4E0B\u6B65\u9AA4\u624B\u52A8\u5B8C\u6210\u56DE\u8C03\u7B7E\u540D\u9A8C\u8BC1\u3002

\`\`\`highlight-block
Step-1 \u83B7\u53D6\u8BF7\u6C42\u5934\u4E2D\u7684 \`webhook-id\`\u3001\`webhook-timestamp\` \u4E0E\u539F\u59CB\u8BF7\u6C42\u4F53\u5B57\u8282 **\`rawBody\`**

Step-2 \u6784\u9020\u7B7E\u540D\u4E32, (\u4EE5\u82F1\u6587 . \u8FDE\u63A5\uFF09\`{webhook-id}.{webhook-timestamp}.{rawBody}\`

Step-3 \u4F7F\u7528 Webhook Secret \u5BF9\u5F85\u7B7E\u540D\u5185\u5BB9\u751F\u6210\u7B7E\u540D\uFF0C\u5E76\u8FDB\u884C Base64 \u7F16\u7801\uFF1A**\`base64(HMAC-SHA256(key, \u7B7E\u540D\u4E32))\`** \uFF0C\u5176\u4E2D **\`key = base64Decode\`**\`(secret \u53BB\u6389 whsec_ \u524D\u7F00\u7684\u90E8\u5206)\`\uFF1B

Step-4 \u5C06\u751F\u6210\u7684\u7B7E\u540D\u4E0E \`webhook-signature\` \u4E2D\u6BCF\u4E2A **\`v1,\`** \u540E\u7684\u7B7E\u540D\u503C\u505A\u6BD4\u8F83\uFF08**\u63A8\u8350\u5E38\u91CF\u65F6\u95F4\u6BD4\u8F83**\uFF09\uFF0C\u4EFB\u4E00\u7B7E\u540D\u5339\u914D\u5373\u8868\u793A\u9A8C\u8BC1\u6210\u529F\uFF1B

Step-5 \u6821\u9A8C \`webhook-timestamp\` \u4E0E\u672C\u5730\u65F6\u95F4\u504F\u5DEE\u4E0D\u8D85\u8FC7 **5 \u5206\u949F**\u3002
\`\`\`

##### Java \u624B\u52A8\u9A8C\u7B7E\u53C2\u8003\u5B9E\u73B0

::: code-group

\`\`\`java
package test;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;

public class WebhookManualVerifyDemo {

    static String secret = System.getenv("KLING_WEBHOOK_SECRET"); // \u4ECE\u73AF\u5883\u53D8\u91CF\u8BFB\u53D6 Webhook Secret
    static long tolerance = 5 * 60; // Timestamp \u6709\u6548\u65F6\u95F4\u7A97\u53E3\uFF0C\u6B64\u5904\u793A\u4F8B\u4EE3\u8868 5 \u5206\u949F\uFF08\u5355\u4F4D\uFF1A\u79D2\uFF09

    public static void main(String[] args) {
        String rawBody = ""; // \u586B\u5199 HTTP \u8BF7\u6C42\u539F\u59CB Body
        String webhookId = ""; // \u586B\u5199\u56DE\u8C03\u8BF7\u6C42 Header \u4E2D\u7684 webhook-id
        String webhookTimestamp = ""; // \u586B\u5199\u56DE\u8C03\u8BF7\u6C42 Header \u4E2D\u7684 webhook-timestamp
        String webhookSignature = ""; // \u586B\u5199\u56DE\u8C03\u8BF7\u6C42 Header \u4E2D\u7684 webhook-signature\uFF0C\u683C\u5F0F\u5F62\u5982 "v1,xxx" \u6216 "v1,xxx v1,yyy"

        boolean verified = verify(secret, rawBody, webhookId, webhookTimestamp, webhookSignature);
        System.out.println(verified); // \u6253\u5370\u9A8C\u7B7E\u7ED3\u679C

        if (verified) {
            // \u9A8C\u7B7E\u6210\u529F\u540E\u89E3\u6790\u8BF7\u6C42 Body \u5E76\u5904\u7406\u4E1A\u52A1\u903B\u8F91\uFF0C\u8FD4\u56DE HTTP 200
        } else {
            // \u9A8C\u7B7E\u5931\u8D25\u6216 Timestamp \u8D85\u51FA\u6709\u6548\u65F6\u95F4\u7A97\u53E3\uFF0C\u8FD4\u56DE HTTP 4xx
        }
    }

    static boolean verify(String secret, String rawBody, String webhookId, String webhookTimestamp, String webhookSignature) {
        try {
            // \u6821\u9A8C Timestamp \u662F\u5426\u5728\u6709\u6548\u65F6\u95F4\u7A97\u53E3\u5185\uFF0C\u9632\u6B62\u91CD\u653E\u653B\u51FB
            long timestamp = Long.parseLong(webhookTimestamp);
            long now = System.currentTimeMillis() / 1000;
            if (Math.abs(now - timestamp) > tolerance) {
                return false;
            }

            // \u62FC\u63A5\u5F85\u7B7E\u540D\u5185\u5BB9\uFF1Awebhook-id.webhook-timestamp.rawBody
            String signedContent = webhookId + "." + webhookTimestamp + "." + rawBody;

            // \u53BB\u6389 Secret \u7684 whsec_ \u524D\u7F00\u540E Base64 \u89E3\u7801\uFF0C\u5F97\u5230 HMAC \u5BC6\u94A5
            byte[] key = Base64.getDecoder().decode(secret.replaceFirst("^whsec_", ""));

            // \u4F7F\u7528 HmacSHA256 \u8BA1\u7B97\u671F\u671B\u7684 Signature
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(key, "HmacSHA256"));
            String expected = Base64.getEncoder()
                    .encodeToString(mac.doFinal(signedContent.getBytes(StandardCharsets.UTF_8)));

            // webhook-signature \u53EF\u80FD\u5305\u542B\u591A\u4E2A\u4EE5\u7A7A\u683C\u5206\u9694\u7684\u7B7E\u540D\uFF0C\u683C\u5F0F\u4E3A "\u7248\u672C\u53F7,\u7B7E\u540D\u503C"\uFF0C\u9010\u4E2A\u6BD4\u5BF9
            for (String versionedSignature : webhookSignature.split(" ")) {
                String[] parts = versionedSignature.split(",", 2);
                if (parts.length < 2 || !"v1".equals(parts[0])) {
                    continue;
                }
                // \u4F7F\u7528\u5E38\u91CF\u65F6\u95F4\u6BD4\u8F83\uFF0C\u9632\u6B62\u65F6\u5E8F\u653B\u51FB
                if (MessageDigest.isEqual(
                        expected.getBytes(StandardCharsets.UTF_8),
                        parts[1].getBytes(StandardCharsets.UTF_8))) {
                    return true;
                }
            }
            return false;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }
}
\`\`\`

:::

##### \u9A8C\u8BC1\u6837\u4F8B

\u60A8\u53EF\u4EE5\u4F7F\u7528\u4EE5\u4E0B\u6D4B\u8BD5\u6570\u636E\u9A8C\u8BC1\u60A8\u7684 Webhook Signature \u5B9E\u73B0\u662F\u5426\u6B63\u786E\u3002

\`\`\`text
secret:
whsec_dGVzdHNlY3JldHRlc3RzZWNyZXR0ZXN0c2VjcmV0MTI=

webhook-id:
9876543210

webhook-timestamp:
1781080794

\u8BF7\u6C42\u4F53\uFF08\u539F\u59CB\u5B57\u8282\u3001\u5355\u884C\u3001\u65E0\u9996\u5C3E\u7A7A\u767D\uFF09\uFF1A
{"id":"1234567890","status":"succeeded","message":"","create_time":1781080778802,"update_time":1781080794151}

\u671F\u671B\u7B7E\u540D\uFF1A
v1,UsKlJP00XoQyOn410NM9xv34sP+Gl0jnOO9Lcpr7NJ4=
\`\`\`
`;export{n as default};
