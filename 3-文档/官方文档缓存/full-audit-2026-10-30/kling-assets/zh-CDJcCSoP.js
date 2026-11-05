const n=`# Kling Skills

\u66F4\u65B0\u65E5\u671F\uFF1A2026\u5E7410\u670828\u65E5

<hr />

::: info-box

KlingAI API \u5B98\u65B9 skill\uFF0C\u5F00\u53D1\u8005\u53EF\u4EE5\u5728\u7B2C\u4E09\u65B9Agent\u4E2D\u4F7F\u7528Kling AI Skill\u8FDB\u884C\u89C6\u9891\u751F\u6210\u3001\u56FE\u7247\u751F\u6210\u548C\u4E3B\u4F53\u7BA1\u7406\u7B49\uFF0C\u652F\u6301Openclaw\u3001Claude Code\u3001Cursor\u3001Codex\u3001Copilot\u3001Opencode\u7B49\u5DE5\u5177\u3002\u6839\u636E\u7528\u6237\u610F\u56FE\u81EA\u52A8\u9009\u62E9\u5B50\u547D\u4EE4 video / image / element\uFF0C\u667A\u80FD\u8DEF\u7531\u5230\u5BF9\u5E94 API \u7AEF\u70B9\u3002
:::

<hr />

<SkillCard icon="K" color="#2261f5" title="Kling AI Skill" clawHubButton="true" clawHubUrl="https://clawhub.ai/klingai-dev/klingai" buyButton="true" buyUrl="https://klingai.com/dev/pricing?scrollTo=video-package" buyText="\u8D2D\u4E70\u8D44\u6E90\u5305">
    <ul style="font-size: 12px !important;">
        <li style="font-size: 12px !important;">\u89C6\u9891\u751F\u6210\u652F\u6301\u6A21\u578B\uFF1Akling-3.0 / kling-3.0-turbo / kling-3.0-omni / kling-2.6 / kling-2.5-turbo / kling-o1</li>
        <li style="font-size: 12px !important;">\u56FE\u7247\u751F\u6210\u652F\u6301\u6A21\u578B\uFF1Akling-v3 / kling-v3-omni / kling-v2-1 / kling-image-o1</li>
        <li style="font-size: 12px !important;">\u4E3B\u4F53/\u89D2\u8272\u7BA1\u7406 -- \u521B\u5EFA\u53EF\u590D\u7528\u7684\u89D2\u8272\u3001\u8DE8\u89C6\u9891\u4FDD\u6301\u4EBA\u7269\u4E00\u81F4\u6027</li>
    </ul>
</SkillCard>

<hr />

## \u4F7F\u7528\u6307\u5357

<div style="width: 60%; min-width: 600px;">
<video src="https://p2-kling.klingai.com/kcdn/cdn-kcdn112452/api-doc/videos/kling_skill_zh.721d69809dd5ba6b.mp4" controls width="100%"></video>
</div>

## Skill \u63A5\u5165\u8BF4\u660E

<hr />

### \u4E0B\u8F7D\u5730\u5740

[https://clawhub.ai/klingai-dev/klingai](https://clawhub.ai/klingai-dev/klingai)

### \u73AF\u5883\u8981\u6C42\uFF1A

\\*Node.js 18+\uFF0C\u65E0\u5176\u4ED6\u4F9D\u8D56\u3002

### \u8BA4\u8BC1\u65B9\u5F0F\uFF1A

- \u5B89\u88C5skill\u65F6\u5C06\u63D0\u4F9Burl\u94FE\u63A5\uFF0C\u4F7F\u7528\u53EF\u7075\u8D26\u53F7\u5B8C\u6210\u4E00\u952E\u7ED1\u5B9A\uFF08\u63A8\u8350\uFF09
- \u624B\u52A8\u83B7\u53D6 api-key \u540E\u901A\u8FC7\u6307\u4EE4\u7ED1\u5B9A\uFF1A
  \`node kling.mjs account --import-credentials --api_key "<API_KEY>"\`

### \u533A\u57DF\uFF1A

\u672A\u8BBE\u7F6E KLING_API_BASE \u65F6\uFF0C\u811A\u672C\u81EA\u52A8\u63A2\u6D4B\u4E2D\u56FD/\u5168\u7403\u7AEF\u70B9\u5E76\u7F13\u5B58\u3002\u53EF\u901A\u8FC7\u8BBE\u7F6E KLING_API_BASE \u5F3A\u5236\u6307\u5B9A\u533A\u57DF\u3002

## \u6CE8\u610F\u4E8B\u9879

- \u6BCF\u6B21\u63D0\u4EA4\u5747\u4F1A\u4EA7\u751F\u8D39\u7528\uFF0C\u610F\u56FE\u4E0D\u660E\u786E\u65F6\u8BF7\u5148\u786E\u8BA4\u518D\u63D0\u4EA4
- \u89C6\u9891\u751F\u6210\u901A\u5E38\u9700\u8981 1\u20135 \u5206\u949F\uFF0C\u56FE\u7247\u7EA6 20\u201360 \u79D2\uFF0C\u4E3B\u4F53\u521B\u5EFA\u7EA6 30 \u79D2\u20132 \u5206\u949F
- \u751F\u6210\u8D44\u6E90\u4FDD\u7559 30 \u5929\uFF0C\u8BF7\u53CA\u65F6\u4E0B\u8F7D\u4FDD\u5B58
- \u652F\u6301\u4E2D\u82F1\u6587\u53CC\u8BED\u4EA4\u4E92\uFF0C\u81EA\u52A8\u68C0\u6D4B\u7528\u6237\u8BED\u8A00
`;export{n as default};
