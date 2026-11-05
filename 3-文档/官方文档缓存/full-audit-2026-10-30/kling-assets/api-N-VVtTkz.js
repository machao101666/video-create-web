const e={title:{en:"Image Recognition",zh:"\u56FE\u50CF\u8BC6\u522B"},endpoints:[{id:"create-image-recognize",method:"POST",path:"/v1/videos/image-recognize",title:{en:"Image Recognition",zh:"\u56FE\u50CF\u8BC6\u522B"},headers:[{name:"Content-Type",type:"string",required:!0,default:"application/json",description:{en:"Data Exchange Format",zh:"\u6570\u636E\u4EA4\u6362\u683C\u5F0F"}},{name:"Authorization",type:"string",required:!0,description:{en:"Authentication information, refer to API authentication",zh:"\u9274\u6743\u4FE1\u606F\uFF0C\u53C2\u8003\u63A5\u53E3\u9274\u6743"}}],requestBody:[{name:"image",type:"string",required:!0,description:{en:"Image to be recognized",zh:"\u5F85\u8BC6\u522B\u7684\u56FE\u7247"},notes:[{en:"Support inputting image Base64 encoding or image URL (ensure accessibility).",zh:"\u652F\u6301\u4F20\u5165\u56FE\u7247Base64\u7F16\u7801\u6216\u56FE\u7247URL\uFF08\u786E\u4FDD\u53EF\u8BBF\u95EE\uFF09"},{en:"Please note, if you use the Base64 method, make sure all image data parameters you pass are in Base64 encoding format. When submitting data, do not add any prefixes to the Base64-encoded string, such as data:image/png;base64,. The correct parameter format should be the Base64-encoded string itself. Please provide only the Base64-encoded string portion so that the system can correctly process and parse your data.",zh:"\u8BF7\u6CE8\u610F\uFF0C\u82E5\u60A8\u4F7F\u7528base64\u7684\u65B9\u5F0F\uFF0C\u8BF7\u786E\u4FDD\u60A8\u4F20\u9012\u7684\u6240\u6709\u56FE\u50CF\u6570\u636E\u53C2\u6570\u5747\u91C7\u7528Base64\u7F16\u7801\u683C\u5F0F\u3002\u5728\u63D0\u4EA4\u6570\u636E\u65F6\uFF0C\u8BF7\u4E0D\u8981\u5728Base64\u7F16\u7801\u5B57\u7B26\u4E32\u524D\u6DFB\u52A0\u4EFB\u4F55\u524D\u7F00\uFF0C\u4F8B\u5982data:image/png;base64,\u3002\u6B63\u786E\u7684\u53C2\u6570\u683C\u5F0F\u5E94\u8BE5\u76F4\u63A5\u662FBase64\u7F16\u7801\u540E\u7684\u5B57\u7B26\u4E32\u3002\u8BF7\u4EC5\u63D0\u4F9BBase64\u7F16\u7801\u7684\u5B57\u7B26\u4E32\u90E8\u5206\uFF0C\u4EE5\u4FBF\u7CFB\u7EDF\u80FD\u591F\u6B63\u786E\u5904\u7406\u548C\u89E3\u6790\u60A8\u7684\u6570\u636E\u3002"},{en:"Supported image formats: .jpg / .jpeg / .png. The image file size cannot exceed 10MB, and the width and height dimensions of the image shall not be less than 300px, and the aspect ratio of the image should be between 1:2.5 ~ 2.5:1.",zh:"\u56FE\u7247\u683C\u5F0F\u652F\u6301.jpg / .jpeg / .png\u3002\u56FE\u7247\u6587\u4EF6\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC710MB\uFF0C\u56FE\u7247\u5BBD\u9AD8\u5C3A\u5BF8\u4E0D\u5C0F\u4E8E300px\uFF0C\u56FE\u7247\u5BBD\u9AD8\u6BD4\u4ECB\u4E8E1:2.5 ~ 2.5:1\u4E4B\u95F4"}]}],responseExample:{zh:`{
  "code": 0, // \u9519\u8BEF\u7801\uFF1B\u5177\u4F53\u5B9A\u4E49\u89C1\u9519\u8BEF\u7801
  "message": "string", // \u9519\u8BEF\u4FE1\u606F
  "request_id": "string", // \u8BF7\u6C42ID\uFF0C\u7CFB\u7EDF\u751F\u6210\uFF0C\u7528\u4E8E\u8DDF\u8E2A\u8BF7\u6C42\u3001\u6392\u67E5\u95EE\u9898
  "data": {
    "task_result": {
      "images": [
        {
          "type": "object_seg", // \u4E3B\u4F53\u8BC6\u522B\u7ED3\u679C\u6807\u8BC6
          "is_contain": true, // \u662F\u5426\u8BC6\u522B\u5230\u4E3B\u4F53\uFF1B\u5E03\u5C14\u503C
          "url": "string" //\u8BC6\u522B\u540E\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        },
        {
          "type": "head_seg", // \u542B\u5934\u53D1\u7684\u4EBA\u7269\u9762\u90E8\u8BC6\u522B\u7ED3\u679C\u6807\u8BC6
          "is_contain": true, // \u662F\u5426\u8BC6\u522B\u5230\u4E3B\u4F53\uFF1B\u5E03\u5C14\u503C
          "url": "string" //\u8BC6\u522B\u540E\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        },
        {
          "type": "face_seg", // \u4E0D\u542B\u5934\u53D1\u7684\u4EBA\u7269\u9762\u90E8\u8BC6\u522B\u7ED3\u679C\u6807\u8BC6
          "is_contain": true, // \u662F\u5426\u8BC6\u522B\u5230\u4E3B\u4F53\uFF1B\u5E03\u5C14\u503C
          "url": "string" //\u8BC6\u522B\u540E\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        },
        {
          "type": "cloth_seg", // \u670D\u88C5\u8BC6\u522B\u7ED3\u679C\u6807\u8BC6
          "is_contain": true, // \u662F\u5426\u8BC6\u522B\u5230\u4E3B\u4F53\uFF1B\u5E03\u5C14\u503C
          "url": "string" //\u8BC6\u522B\u540E\u56FE\u7247\u7684URL\uFF0C\u4F8B\u5982https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        }
      ]
    },
    "final_unit_deduction": "string" // \u4EFB\u52A1\u6700\u7EC8\u6263\u51CF\u79EF\u5206\u6570\u503C
    "final_balance_deduction": { // \u989D\u5EA6\u6263\u51CF\u4FE1\u606F
      "quota": "string", // \u989D\u5EA6\u6263\u51CF\u6298\u6263\u4EF7
      "list_price": "string" // \u989D\u5EA6\u6263\u51CF\u520A\u4F8B\u4EF7
    },
  }
}`,en:`{
  "code": 0, // Error codes; Specific definitions can be found in Error codes
  "message": "string", // Error information
  "request_id": "string", // Request ID, generated by the system, is used to track requests and troubleshoot problems
  "data": {
    "final_unit_deduction": "string", //  The deduction units of task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
    "task_result": {
      "images": [
        {
          "type": "object_seg", // Identification of subject recognition results
          "is_contain": true, // Has the subject been identified; Boolean value
          "url": "string" //URL for generating videos\uFF0Csuch as https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        },
        {
          "type": "head_seg", // Identification of facial recognition results for individuals with hair included
          "is_contain": true, // Has the subject been identified; Boolean value
          "url": "string" //URL for generating videos\uFF0Csuch as https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        },
        {
          "type": "face_seg", // Identification of facial recognition results for individuals without hair included
          "is_contain": true, // Has the subject been identified; Boolean value
          "url": "string" //URL for generating videos\uFF0Csuch as https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        },
        {
          "type": "cloth_seg", // Identification of clothing recognition results
          "is_contain": true, // Has the subject been identified; Boolean value
          "url": "string" //URL for generating videos\uFF0Csuch as https://p1.a.kwimgs.com/bs2/upload-ylab-stunt/special-effect/output/HB1_PROD_ai_web_46554461/-2878350957757294165/output.png\uFF08\u8BF7\u6CE8\u610F\uFF0C\u4E3A\u4FDD\u969C\u4FE1\u606F\u5B89\u5168\uFF0C\u751F\u6210\u7684\u56FE\u7247/\u89C6\u9891\u4F1A\u572830\u5929\u540E\u88AB\u6E05\u7406\uFF0C\u8BF7\u53CA\u65F6\u8F6C\u5B58\uFF09
        }
      ]
    },
    "final_unit_deduction": "string" // The deduction units of task
    "final_balance_deduction": { // Balance deduction information
      "quota": "string", // Balance deduction discount price
      "list_price": "string" // Balance deduction list price
    },
  }
}`},codeExamples:[{language:"cURL",code:{zh:`curl --request POST \\
  --url https://api-beijing.klingai.com/v1/videos/image-recognize \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png"
  }'`,en:`curl --request POST \\
  --url https://api-singapore.klingai.com/v1/videos/image-recognize \\
  --header "Authorization: Bearer \${KLING_API_KEY}" \\
  --header 'Content-Type: application/json' \\
  --data '{
    "image": "https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/kling-qa-test/multi-1.png"
  }'`}}]}]};export{e as apiData};
