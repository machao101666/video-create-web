> ## Documentation Index
> Fetch the complete documentation index at: https://platform.vidu.cn/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# 创建与管理主体库

<a id="create-subject-1"></a>

## 创建主体

```
POST https://api.vidu.cn/ent/v2/subjects
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将<YOUR_API_KEY>替换为提供给您的apikey；示例值: `Token <YOUR_API_KEY>` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `name` | `string` | 必填 | 主体名称（建议唯一） |
| `images` | `array` | 选填 | 主体图片，至少上传 1 张主体图片 注1：支持传入图片 Base64 编码或图片URL（确保可访问）； 注2：最多支持输入 3 张图； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片比例需要小于 1:4 或者 4:1 ； 注5：base64 decode之后的字节长度需要小于20M，且编码必须包含适当的内容类型字符串，例如： `data:image/png;base64,{base64_encode}` |
| `videos` | `array` | 选填 | 视频参考支持上传 1 个主体视频 注1：仅参考生 viduq2-pro 模型支持使用视频主体 注2：最多支持上传 1个5秒 的视频 注3：视频支持 mp4、avi、mov格式 注4：视频像素不能小于 128*128，且比例需要小于1:4或者4:1 注5：base64 decode之后的字节长度需要小于20M，且编码必须包含适当的内容类型字符串，例如： `data:video/mp4;base64,{base64_encode}` |
| `voice_id` | `string` | 选填 | 主体音色Id，该信息仅在创建音视频直出任务时使用 注1：不传音色id 生成音视频直出任务时，系统会自动推荐音色 注2：`q2-pro` 及 `q3` 、`q4`相关模型不支持使用音色id |

### 请求示例

```shell
curl -X POST 'https://api.vidu.cn/ent/v2/subjects' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Token vda_xxx' \
  -d '{
         "name": "橘猫-测试主体-01",
         "images": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUg..."]
  }'
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 本次生成的主体id（server_id） |
| `name` | `string` | 选填 | 本次生成自定义的主体名称 |
| `images` | `array` | 选填 | 本次生成主体的图像参数 |
| `videos` | `array` | 选填 | 本次生成主体的视频参数 |
| `voice_id` | `string` | 选填 | 本次生成主体绑定的音色id |
| `style` | `string` | 选填 | 主体风格 |
| `description` | `string` | 选填 | 主体信息描述 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |

```json
{
  "id": "1008580988239962112",
  "name": "橘猫-测试主体-01",
  "images": [
    "https://prod-ss-vidu.s3.oss-cn-beijing.aliyuncs.com/infer_12/tasks/26/1016/07/1008580988239962112/input/prompt-01.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=86400&..."
  ],
  "videos": [],
  "voice_id": "",
  "style": "2D动画",
  "description": "一个极简风格的猫脸，由简单的几何形状构成。猫的头部是圆形的橙色，顶部有两只尖锐的橙色三角形耳朵。它有两只黑色的圆形眼睛和一个小小的粉色三角形鼻子。整个图像背景是纯色的浅米色，猫脸位于画面中央，呈现出一种简洁而可爱的卡通形象。",
  "credits": 5,
  "created_at": "2026-10-16T07:32:46.655727Z",
  "creator_id": "879200184704188416",
  "user_id": "837114778554998784",
  "type": "image",
  "ownership": "private",
  "status": "enabled"
}
```

<a id="get-subject-1"></a>

## 查询任务

```
GET https://api.vidu.cn/ent/v2/subjects
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将<YOUR_API_KEY>替换为提供给您的apikey；示例值: `Token <YOUR_API_KEY>` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `ownership` | `string` | 选填 | 主体归属，枚举值为： system：官方主体 private：个人主体（默认值）；默认值: `private`；枚举值: `system` / `private` |
| `subject_ids` | `array` | 选填 | 指定主体id查询，可以查询多个 |
| `count` | `integer` | 选填 | 查询数量，默认20条，最多100条；默认值: `20` |
| `next_page_token` | `string` | 选填 | 第一次next_page_token可以不传为空，如果有多页，则会返回next_page_token，下一页用 next_page_token 来请求 |

### 请求示例

```shell
curl -G 'https://api.vidu.cn/ent/v2/subjects' \
  -H 'Authorization: Token vda_xxx' \
  --data-urlencode 'count=3'
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `subjects` | `object` | 选填 |  |
| ↳ `id` | `string` | 选填 | 主体id（server_id） |
| ↳ `name` | `string` | 选填 | 主体名称 |
| ↳ `images` | `array` | 选填 | 主体的图像信息 |
| ↳ `videos` | `array` | 选填 | 主体的视频信息 |
| ↳ `voice_id` | `string` | 选填 | 主体绑定的音色id |
| ↳ `style` | `string` | 选填 | 主体的风格信息（官方主体不展示该字段） |
| ↳ `description` | `string` | 选填 | 主体的详细描述信息（官方主体不展示该信息） |
| `next_page_token` | `string` | 选填 | 下一页 |
| `count` | `integer` | 选填 | 默认20条，最大100条；默认值: `20` |

```json
{
  "subjects": [
    {
      "id": "1008580988239962112",
      "name": "橘猫-测试主体-01",
      "images": ["https://prod-ss-vidu.s3..."],
      "videos": [],
      "voice_id": "",
      "style": "2D动画",
      "description": "一个极简风格的猫脸...",
      "created_at": "2026-10-16T07:32:46.655727Z",
      "creator_id": "879200184704188416",
      "user_id": "837114778554998784",
      "type": "image",
      "ownership": "private",
      "status": "enabled"
    }
  ],
  "next_page_token": "eyJpZCI6OTE3Mjg1NjQwNzA0MzY0NTQ0LCJwcmlvcml0eSI6MTc3MDM2OTQ...",
  "total": 11
}
```

<a id="update-subject-3"></a>

## 编辑主体

```
PUT https://api.vidu.cn/ent/v2/subjects/{id}
```

### 请求头

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `Authorization` | `string` | 必填 | 将<YOUR_API_KEY>替换为提供给您的apikey；示例值: `Token <YOUR_API_KEY>` |

### Body 参数

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | vidu生成的主体id（server_id） |
| `name` | `string` | 必填 | 主体名称（建议唯一） |
| `images` | `array` | 选填 | 主体图片，**直接覆盖原主体图片** 注1：支持传入图片 Base64 编码或图片URL（确保可访问）； 注2：最多支持输入 3 张图； 注3：图片支持 png、jpeg、jpg、webp格式； 注4：图片比例需要小于 1:4 或者 4:1 ； 注5：base64 decode之后的字节长度需要小于20M，且编码必须包含适当的内容类型字符串，例如： `data:image/png;base64,{base64_encode}` |
| `videos` | `array` | 选填 | 视频参考支持上传 1 个主体视频 注1：仅参考生 viduq2-pro 模型支持使用视频主体 注2：最多支持上传 1个5秒 的视频 注3：视频支持 mp4、avi、mov格式 注4：视频像素不能小于 128*128，且比例需要小于1:4或者4:1 注5：base64 decode之后的字节长度需要小于20M，且编码必须包含适当的内容类型字符串，例如： `data:video/mp4;base64,{base64_encode}` |
| `style` | `string` | 选填 | 新的主体风格描述，100字符 |
| `description` | `string` | 选填 | 新的主体的详细描述信息，2000字符 |
| `voice_id` | `string` | 选填 | 主体音色Id，该信息仅在创建音视频直出任务时使用 注1：不传音色id 生成音视频直出任务时，系统会自动推荐音色 注2：`q2-pro` 及 `q3` 、`q4`相关模型不支持使用音色id |

### 请求示例

```shell
curl -X POST 'https://api.vidu.cn/ent/v2/subjects' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Token vda_xxx' \
  -d '{
         "name": "橘猫-测试主体-01",
         "images": ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUg..."]
  }'
```

### 返回结果

#### 200 OK

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | 选填 | 本次修改的主体id（server_id） |
| `name` | `string` | 选填 | 本次生成自定义的主体名称 |
| `images` | `array` | 选填 | 本次生成主体的图像参数 |
| `videos` | `array` | 选填 | 本次生成主体的视频参数 |
| `voice_id` | `string` | 选填 | 本次生成主体绑定的音色id |
| `style` | `string` | 选填 | 主体风格 |
| `description` | `string` | 选填 | 主体信息描述 |
| `credits` | `integer` | 选填 | 本次调用使用的积分数 |

```json
{
  "id": "1008580988239962112",
  "name": "橘猫-测试主体-01",
  "images": [
    "https://prod-ss-vidu.s3.oss-cn-beijing.aliyuncs.com/infer_12/tasks/26/1016/07/1008580988239962112/input/prompt-01.jpeg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=86400&..."
  ],
  "videos": [],
  "voice_id": "",
  "style": "2D动画",
  "description": "一个极简风格的猫脸，由简单的几何形状构成。猫的头部是圆形的橙色，顶部有两只尖锐的橙色三角形耳朵。它有两只黑色的圆形眼睛和一个小小的粉色三角形鼻子。整个图像背景是纯色的浅米色，猫脸位于画面中央，呈现出一种简洁而可爱的卡通形象。",
  "credits": 5,
  "created_at": "2026-10-16T07:32:46.655727Z",
  "creator_id": "879200184704188416",
  "user_id": "837114778554998784",
  "type": "image",
  "ownership": "private",
  "status": "enabled"
}
```
