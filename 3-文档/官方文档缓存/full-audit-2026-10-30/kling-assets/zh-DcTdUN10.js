const n=`# \u63A5\u53E3\u9274\u6743

<hr />

## \u8C03\u7528\u57DF\u540D

\`\`\`bash
https://api-beijing.klingai.com
\`\`\`

\`\`\`highlight-block
**\u6CE8\u610F**\uFF1A\u65B0\u7CFB\u7EDF\u8C03\u7528\u57DF\u540D\u5DF2\u7531 https://api.klingai.com \u53D8\u66F4\u4E3A **https://api-beijing.klingai.com**\u3002\u6B64\u57DF\u540D\u9002\u7528\u4E8E\u670D\u52A1\u5668\u5728\u4E2D\u56FD\u5730\u533A\u7684\u7528\u6237\u3002
\`\`\`

## \u63A5\u53E3\u9274\u6743

::::: tabs

:::: tab api-key | API key (\u9002\u7528\u4E8E\u6240\u6709\u6A21\u578B)

\u8C03\u7528\u53EF\u7075 AI \u6A21\u578B API \u987B\u4F7F\u7528 **API Key** \u9274\u6743\u3002\u8BE5\u5BC6\u94A5\u654F\u611F\u5EA6\u8F83\u9AD8\uFF0C\u6CC4\u9732\u4F1A\u5BFC\u81F4\u8C03\u7528\u989D\u5EA6\u88AB\u76D7\u7528\uFF0C\u56E0\u6B64\u5EFA\u8BAE\u5C06 **API Key** \u914D\u7F6E\u81F3\u73AF\u5883\u53D8\u91CF\u4E2D\u4F7F\u7528\uFF0C\u5177\u4F53\u914D\u7F6E\u65B9\u6CD5\u5982\u4E0B\u3002

- Step-1\uFF1A\u6253\u5F00\u53EF\u7075 AI \u63A7\u5236\u53F0\u5E76\u767B\u5F55
- Step-2\uFF1A\u70B9\u51FB\u300C**+ \u65B0\u5EFA API Key**\u300D\u6309\u94AE
- Step-3\uFF1A\u5728\u5F39\u7A97\u4E2D\u4E3A **API Key** \u547D\u540D\u5E76\u786E\u8BA4\uFF0C\u6B64\u65F6\u9875\u9762\u4F1A\u663E\u793A **API Key**
- Step-4\uFF1A\u590D\u5236\u83B7\u53D6 **API Key**\uFF1B**API Key** \u4EC5\u663E\u793A\u4E00\u6B21\uFF0C\u8BF7\u6CE8\u610F\u59A5\u5584\u4FDD\u7BA1
- Step-5\uFF1A\u5C06 **API Key** \u7EC4\u88C5\u6210 **Authorization**\uFF0C\u586B\u5199\u5230 **Request Header** \u91CC
    - \u7EC4\u88C5\u65B9\u5F0F\uFF1A**Authorization = "Bearer XXX"**\uFF0C\u5176\u4E2D XXX \u586B\u5199\u7B2C\u4E00\u6B65\u83B7\u53D6\u7684 **API Key**\uFF08\u6CE8\u610F Bearer \u8DDF XXX \u4E4B\u95F4\u6709\u7A7A\u683C\uFF09

::::

:::: tab ak-sk | Access Key / Secret Key\uFF08\u4EC5\u9002\u7528\u4E8E\u65E7\u7248\u8BBE\u8BA1\u6807\u51C6\u7684 API (?)\uFF09| \u5982\u4F55\u533A\u5206\u65B0\u65E7API\u8BBE\u8BA1\u6807\u51C6\uFF1F\u6A21\u578B\u7248\u672C\u4FE1\u606F\u4F4D\u4E8E\u8DEF\u5F84\u4E2D\u7684\u662F\u65B0\u7248\uFF0C\u4F5C\u4E3Amodel_name\u53C2\u6570\u503C\u8BBE\u7F6E\u7684\u662F\u65E7\u7248\u3002

- Step-1\uFF1A\u83B7\u53D6 **AccessKey** + **SecretKey**
- Step-2\uFF1A\u60A8\u6BCF\u6B21\u8BF7\u6C42API\u7684\u65F6\u5019\uFF0C\u9700\u8981\u6309\u7167\u56FA\u5B9A\u52A0\u5BC6\u65B9\u6CD5\u751F\u6210**API Token**
    - \u52A0\u5BC6\u65B9\u6CD5\uFF1A\u9075\u5FAAJWT\uFF08Json Web Token, RFC 7519\uFF09\u6807\u51C6
    - JWT\u7531\u4E09\u4E2A\u90E8\u5206\u7EC4\u6210\uFF1AHeader\u3001Payload\u3001Signature

::: code-group

\`\`\`python
import time
import jwt

ak = "" # \u586B\u5199access key
sk = "" # \u586B\u5199secret key

def encode_jwt_token(ak, sk):
    headers = {
        "alg": "HS256",
        "typ": "JWT"
    }
    payload = {
        "iss": ak,
        "exp": int(time.time()) + 1800, # \u6709\u6548\u65F6\u95F4\uFF0C\u6B64\u5904\u793A\u4F8B\u4EE3\u8868\u5F53\u524D\u65F6\u95F4+1800s(30min)
        "nbf": int(time.time()) - 5 # \u5F00\u59CB\u751F\u6548\u7684\u65F6\u95F4\uFF0C\u6B64\u5904\u793A\u4F8B\u4EE3\u8868\u5F53\u524D\u65F6\u95F4-5\u79D2
    }
    token = jwt.encode(payload, sk, headers=headers)
    return token

api_token = encode_jwt_token(ak, sk)
print(api_token) # \u6253\u5370\u751F\u6210\u7684API_TOKEN
\`\`\`

\`\`\`java
package test;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

public class JWTDemo {

    static String ak = ""; // \u586B\u5199access key
    static String sk = ""; // \u586B\u5199secret key

    public static void main(String[] args) {
        String token = sign(ak, sk);
        System.out.println(token); // \u6253\u5370\u751F\u6210\u7684API_TOKEN
    }
    static String sign(String ak,String sk) {
        try {
            Date expiredAt = new Date(System.currentTimeMillis() + 1800*1000); // \u6709\u6548\u65F6\u95F4\uFF0C\u6B64\u5904\u793A\u4F8B\u4EE3\u8868\u5F53\u524D\u65F6\u95F4+1800s(30min)
            Date notBefore = new Date(System.currentTimeMillis() - 5*1000); //\u5F00\u59CB\u751F\u6548\u7684\u65F6\u95F4\uFF0C\u6B64\u5904\u793A\u4F8B\u4EE3\u8868\u5F53\u524D\u65F6\u95F4-5\u79D2
            Algorithm algo = Algorithm.HMAC256(sk);
            Map<String, Object> header = new HashMap<String, Object>();
            header.put("alg", "HS256");
            return JWT.create()
                    .withIssuer(ak)
                    .withHeader(header)
                    .withExpiresAt(expiredAt)
                    .withNotBefore(notBefore)
                    .sign(algo);
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }
}
\`\`\`

:::

- Step-3\uFF1A\u7528\u7B2C\u4E8C\u6B65\u751F\u6210\u7684API Token\u7EC4\u88C5\u6210**Authorization**\uFF0C\u586B\u5199\u5230 **Request Header** \u91CC
    - \u7EC4\u88C5\u65B9\u5F0F\uFF1A**Authorization = "Bearer XXX"**\uFF0C \u5176\u4E2DXXX\u586B\u5199\u7B2C\u4E8C\u6B65\u751F\u6210\u7684API Token\uFF08\u6CE8\u610FBearer\u8DDFXXX\u4E4B\u95F4\u6709\u7A7A\u683C\uFF09

::::

:::::
`;export{n as default};
