# V1.1.0 千帆 Fire V2 文档更新核验

更新日期：2026-11-05。本次在线重读千帆 V2 Fire 的创建、查询、列表三份官网文档，刷新 HTML、文本及结构化参数缓存。其余来源沿用 2026-10-30 的缓存，未重新宣称全量在线复核。整个更新未调用上游生成、查询或列表业务接口。

## 三份官网文档

| 文档 | 请求定义 | 本次变化 |
|---|---|---|
| [创建视频生成任务](https://cloud.baidu.com/doc/qianfan-multimodal/s/xmvhvbxmw) | `POST /v2/mm/fire/generations/tasks`；14 个 Body 字段 | 删除 `frames`；删除 `duration` 中与帧数二选一的说明；补充图片、视频、音频输入规格 |
| [查询视频生成任务](https://cloud.baidu.com/doc/qianfan-multimodal/s/mmvhwfh9d) | `GET /v2/mm/fire/generations/tasks/{taskID}`；仅路径参数 `taskID` | 返回参数表删除 `frames`；请求定义不变 |
| [查询视频生成任务列表](https://cloud.baidu.com/doc/qianfan-multimodal/s/Vmvhyw5xc) | `GET /v2/mm/fire/generations/tasks`；Query 为 `page_num`、`page_size`、`filter.status`、`filter.task_ids`、`filter.model` | 返回参数表的 `items[].frames` 删除；请求定义不变 |

官网查询的响应参数表已不含 `frames`，但同页 JSON 示例仍有 `"frames": 120`，这是文档内部尚未同步的差异。页面不把它作为请求参数，也不把实际响应中的未知字段过滤掉；有或没有 `frames` 都可正常回显和逐项复制。`framespersecond` 仍是官网定义的返回字段。

## 实现与兼容

- 主调用台静态定义及 `verified_catalog.json` 已同步，`duration` 继续控制视频时长。
- 创建、查询、列表均经目录校验拒绝未知的 `frames` 请求参数，不会发送到上游。旧页面须刷新以加载新表单；旧 DOM 中残留的输入不会被新版字段收集逻辑发送。
- 独立客户端在 `link_version="v2"` 时拒绝 `frames`，也阻止通过 `extra` 绕过；历史 V3 签名和旧 V3 页面保持兼容。历史 V3 文档不作为当前 V2 字段依据。
- 其他厂商的 `frames` 定义不在本次修改范围内。

## 本次验证

- Python unittest：29 项通过，包含遍历全部 193 个目录入口的路由子用例。
- Bun：26 项通过、506 次断言，包含实际目录渲染、旧字段不再发送、响应字段树的帧数展示及单字段复制。
- 测试使用模拟 HTTP，Session 层禁止上游网络；没有通过真实业务调用猜测参数。
- 离线官网字段比对：193 个表单、1,185 个顶层字段、120 种请求形态全部通过；登记的官方资料仍为 276 份。
- 本地服务已重启；首页、`/api/catalog` 和 `/static/schema.js` 均返回 200，运行中的目录及静态文件与磁盘一致。
- 2026-10-30 的 `validation.json` 和完整官网核验报告保留为历史验证记录；本文件记录 V1.1 的增量结果，未重复宣称旧的完整浏览器验收。

复现命令（在仓库根目录执行前两条，在 `5-应用/web-主调用台` 执行后两条）：

```bash
python3 6-工具/build_verified_catalog.py
python3 6-工具/audit_verified_catalog.py
python3 -W ignore -m unittest discover -s tests -p 'test_*.py' -v
bun test tests
```

## 缓存证据

下列 SHA-256 对应本目录的 `qianfan/*.html`；对应 JSON、文本和 `qianfan-index.json` 已同步。

| 文档 ID | HTML SHA-256 |
|---|---|
| `xmvhvbxmw` | `aa139c8611bea36a50620cb87240b8362690ddb2dd5fd442c7390b0e0f46db6e` |
| `mmvhwfh9d` | `c8416fdf23c89fb1b91a21f89a3b43675212f1f39e45b4edab49e57160f96114` |
| `Vmvhyw5xc` | `841900d98fa141cb7324ff2a532dd6d21977beecda6db7ea3efcb1f00463eef3` |

当前目录版本为 `2026-11-05`，`verified_catalog.json` SHA-256 为 `f645393432e294bd11708ec62397ffe0a1c17819e6b1d57d236a127d7d98bf49`。
