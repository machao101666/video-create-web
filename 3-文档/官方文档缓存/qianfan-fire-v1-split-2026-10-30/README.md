# 千帆 V1 Fire / Fire2 表单分离依据

核对日期：2026-10-30。通过真实浏览器加载官网、执行页面 JavaScript，并逐层展开请求参数子属性。目录内 TXT 为渲染后页面文本。未通过上游调用或探测推断任何字段。

| 操作 | Fire 文档 | Fire2 文档 | 页面处理 |
| --- | --- | --- | --- |
| 创建 | https://cloud.baidu.com/doc/qianfan-multimodal/s/amrysjm7y | https://cloud.baidu.com/doc/qianfan-multimodal/s/Umszsytbn | 独立表单及本地 action |
| 查询单个任务 | https://cloud.baidu.com/doc/qianfan-multimodal/s/Xmrysjm9f | https://cloud.baidu.com/doc/qianfan-multimodal/s/Imsztp5i9 | 共用：GET，query task_id |
| 查询列表 | https://cloud.baidu.com/doc/qianfan-multimodal/s/4mrxfogv2 | https://cloud.baidu.com/doc/qianfan-multimodal/s/rmszuyolo | 独立表单；Fire2 增加 filter.model、filter.service_tier |
| 删除或取消 | https://cloud.baidu.com/doc/qianfan-multimodal/s/Rmrxgdu60 | https://cloud.baidu.com/doc/qianfan-multimodal/s/Tmszv9pdk | 共用：DELETE，JSON body task_id |

创建地址均为 `POST /beta/video/generations/qianfan-video/fireseries`。地址相同不表示模型参数相同：

- Fire：S2.0 / S2.0-Fast / S2.0-Mini；duration 4–15；resolution 有 480p、720p、1080p、4k，后两项仅部分模型支持；tools 为对象，子字段 type 可取 web_search。
- Fire2：S2.5；duration 4–30 或 -1；resolution 480p、720p、1080p；额外有 execution_expires_after、omni_reference_task_type、output_format；tools 为对象，官网列出 type、web_search 两个可选字符串字段。
- Fire2 ratio 的文字说明允许 adaptive 或指定宽高比，完整枚举未列出，所以使用可输入文本并提示官方示例 adaptive / 16:9，没有照搬 Fire 枚举。
- 两份创建参数表均没有 seed、priority、callback_url、service_tier，新的创建表单不再发送这些字段。旧 create_task 客户端入口保留兼容原有脚本。
- Fire2 的 content 描述提到样片任务 ID，duration 描述提到 frames，但已展开的参数表没有给出相应字段的完整结构或定义；本次未猜测添加。

验证采用本地 HTTP mock，检查请求字段、数据类型、列表重复查询参数、日志归类及两个创建入口的自动轮询，不访问上游。
