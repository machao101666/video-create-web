# 千帆 Fire / K4.0 V2 调用客户端

本目录也包含千帆 K4.0 V2（Qianfan-Video-K-V3）客户端：
`qianfan_k40_client.py`。K4.0 的五类能力（文生、图生、全能参考生视频、主体管理、音色管理）
由主调用台按 `/v2/mm/k/.../k-4-0` 路径调用，复用 `QIANFAN_API_KEY`。

---

## 千帆 Fire V3 调用台（独立）

**Fire V3** = 千帆 Fire 系列的新一代（模型 `S2.0 / S2.0-Fast / S2.0-Mini / S2.5`）。

⚠️ 本目录**独立于** `qianfan/`（旧 Fire/Fire2 与 K/V 系列）与根目录 `web/`（旧调用台），
互不影响：独立 client、独立 Flask 应用（端口 **5001**）、日志写 `qianfanv3_<action>/` 子目录。

## 目录

```
qianfanv3/
├── qianfanv3_client.py                 # 客户端（16 个接口）
├── test_qianfanv3.py                   # 16 接口串行冒烟（建组→建素材→建任务→查→删，自动清理）
├── docs/FireV3官网文档/                 # 规范来源（19 篇，按 视频生成/素材/报错 分类）
└── web/                                # 独立调用台
    ├── app.py                          # Flask（127.0.0.1:5001）
    ├── templates/index.html
    └── static/{schema.js, app.js, style.css}
```

## 接口清单（16 个）

统一端点：`https://qianfan.baidubce.com/api/v3/contents/generations/tasks`

**视频生成（REST）**
| # | 方法 | 路径 | 说明 |
|---|---|---|---|
| 1 | POST | `/` | 创建视频生成任务 |
| 2 | GET | `/{id}` | 查询视频生成任务 |
| 3 | GET | `/` | 查询视频生成任务列表（`page_num/page_size/filter.status/filter.task_ids/filter.model`） |
| 4 | DELETE | `/{id}` | 取消(queued)/删除(已结束) 任务 |

**素材 / 真人认证（Action 式：`?Action=xxx&Version=2024-01-01`）**
| # | Action | 说明 |
|---|---|---|
| 5-9 | `CreateAssetGroup` / `GetAssetGroup` / `ListAssetGroups` / `UpdateAssetGroup` / `DeleteAssetGroup` | 素材组（只能建 `AIGC` 虚拟组） |
| 10-14 | `CreateAsset` / `GetAsset` / `ListAssets` / `UpdateAsset` / `DeleteAsset` | 素材（`GroupId` 必填，可为虚拟组或已认证真人组） |
| 15 | `CreateVisualValidateSession` | 建立真人认证会话 → `Result{GroupId, H5Link}` |
| 16 | `GetVisualValidateResult` | 查询真人认证结果 → `Result{GroupId, Status}`；HTTP 恒 **200**，Status=`running`/`completed` |

关键规则：**不支持直接上传含真人人脸的参考图/视频**，真人肖像须经真人认证后用 `asset://<素材ID>` 引用。

**两套错误结构**
- 素材/真人系列 → `ResponseMetadata.Error{Code,Message,Data}`（HTTP 200 也可能带错）
- 视频生成系列 → 顶层 `error{code,message,param,type}`

## 启动

```bash
pip install flask requests
python qianfanv3/web/app.py
# 浏览器打开 http://127.0.0.1:5001
```

页面里 **Base URL 可改**，若正式端点与文档不同，直接改这一栏即可（不用改代码）。

命令行冒烟（端点开通后直接跑，会自动串起 16 个接口并清理测试数据）：

```bash
/usr/bin/python3 "1-接口调用/千帆-新链路/test_qianfanv3.py"
# 换端点 / 换 key：
QIANFANV3_BASE_URL=https://xxx QIANFANV3_API_KEY=yyy /usr/bin/python3 "1-接口调用/千帆-新链路/test_qianfanv3.py"
# 切链路路径布局：QIANFANV3_LINK=v2（桌面文档路径，视频生成线上已通）/ v3（如流文档路径，默认）
QIANFANV3_LINK=v2 /usr/bin/python3 "1-接口调用/千帆-新链路/test_qianfanv3.py"
```

## 两套路径布局与文档版本

客户端用 `link_version` 切换（`QianfanV3Client(..., link_version="v2"|"v3")`）：

- **v3（如流《Fire-V3官网文档》）**：视频与 Action 式素材共用
  `/api/v3/contents/generations/tasks`，Action 式带 `Version=2024-01-01`。
- **v2（桌面《Fire-V2官网文档》）**：视频走 `/v2/mm/fire/generations/tasks`，
  素材走 `/v2/mm/fire/assets?Action=xxx`（注意是 `/v2/mm/fire/assets`，不带 Version）。

V2 以公开官网最新定义为准，V3 保留历史兼容，不能再假定两者只有路径差异。2026-11-05 的 [V2 创建文档](https://cloud.baidu.com/doc/qianfan-multimodal/s/xmvhvbxmw) 已移除 `frames` 请求参数，使用 `duration` 指定时长。客户端在 `link_version="v2"` 时拒绝通过 `frames` 或 `extra` 传入该参数；历史 V3 签名及独立旧页面保持兼容。

当前主调用台使用 V2 官网核验目录；本目录 `docs/FireV3官网文档/` 和独立 V3 页面为历史资料，不作为 V2 参数依据。

## ⚠️ 端点现状（2026-10-20 实测）

- **v2 视频生成 + 素材/真人认证 16 接口线上全部已通**：
  - 视频 `/v2/mm/fire/generations/tasks`：创建/查询/列表/删除均走到业务层。
  - 素材/真人 `/v2/mm/fire/assets?Action=xxx`：建组/查组/列表/改组/删组、建素材/查素材/列表/改素材/删素材、
    建真人会话/查真人结果 全部 200，返回信封 `{ResponseMetadata, Result}` 与文档逐字一致。
- **v3 全部路径仍 404（未上线）**：`/api/v3/contents/generations/tasks`（16 接口）→ 网关级 `ResourceNotFound`。

逐接口实跑比对脚本：`validate_v2_assets.py`（素材/真人 12 个）。
已知文档缺口：`GetAsset` / `ListAssets` 实际多返回一个未在文档登记的 `Moderation` 字段；
`CreateAsset` 若 URL 服务端取不到会返回 `500 InternalError`（非结构问题，换可直连的直链即可）。

→ 现在 v2 链路素材与视频都能直接调通；**对接请用 `/v2/mm/fire/*` 路径。**
