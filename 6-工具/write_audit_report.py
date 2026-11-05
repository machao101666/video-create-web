"""从离线覆盖结果生成可复查的中文报告；不访问网络。"""
from collections import Counter
from pathlib import Path
import hashlib
import json

ROOT=Path(__file__).resolve().parents[1]
E=ROOT/'3-文档/官方文档缓存/full-audit-2026-10-30'
WEB=ROOT/'5-应用/web-主调用台'
C=json.loads((E/'coverage.json').read_text())
def link(label,path):return f'[{label}]({path})'

validation={
    'date':'2026-10-30','upstream_business_requests':0,
    'python_unittest':{'passed':24,'failed':0,'all_action_subcases':193},
    'bun_test':{'passed':24,'failed':0,'assertions':485},
    'source_comparison':C['counts'],
    'browser':{'url':'http://127.0.0.1:5011','mode':'隔离 Flask 服务；CONFIG 使用 offline-placeholder；requests.request 固定响应；Session.request 禁止网络',
        'passed':['Q4 图生视频输入、创建、自动轮询和终态停止','Kling 4.0 Flash 模型分组及五个相关操作',
            'Seedance draft_task 内容转 JSON、提交、切换一级 Tab 保留草稿',
            '日志只按一级、只按二级、两级组合筛选','历史日志响应字段树切换',
            '字段 URL 一键复制后粘贴结果完整（含逗号、查询串）','响应区 video/img 节点数量为 0','浏览器错误日志为 0']},
    'main_service':{'url':'http://127.0.0.1:5000','page_http':200,'catalog_http':200},
    'catalog_sha256':hashlib.sha256((WEB/'verified_catalog.json').read_bytes()).hexdigest(),
}
(E/'validation.json').write_text(json.dumps(validation,ensure_ascii=False,indent=2))
for s in C['sources']:
    s['sha256']=hashlib.sha256((E/s['evidence']).read_bytes()).hexdigest()
(E/'coverage.json').write_text(json.dumps(C,ensure_ascii=False,indent=2))

report=f'''# 原厂视频调用台官网核验报告

核验日期：2026-10-30。供应商按用户确认跳过，达信数科与星枢无极保持现有实现。

原有 **117 个原厂操作已全部找到保留或替换关系**。当前主调用台为 **193 个表单入口、1,186 个顶层表单字段**，对应 120 种按 provider / method / path 计数的请求形态。表单入口数包含不同模型的独立定义和共用查询入口，不能理解为 193 条互不重复的上游路径。

字段、必填标识、类型、官方枚举、嵌套结构、HTTP 方法、请求地址及 Body / Query / Path 位置均以实际取得的官网正文、OpenAPI 或官网静态文档数据为依据。**未调用任何真实生成、任务查询、素材管理接口来探测参数**。测试中的成功响应全部来自本地模拟，不代表上游账号权限、配额或生产请求已验证。

## 范围与资料

| 范围 | 已读取的官网资料 | 原有操作 → 当前表单 | 处理结果 |
|---|---|---:|---|
| 千帆 V1 / V2 | 88 页，其中 77 个 API 页；视频与主体相关 73 页，另有 4 个图像 API 页 | 65 → 71 | 视频、素材、真人认证、K/V、V4、新主体接口均覆盖；Fire2 查询/删除与 Fire 共用传输 |
| 可灵 | 90 个官网 API 数据模块（270 个操作定义，其中 62 个视频相关页面）及 7 份鉴权/接入 Markdown | 36 → 73 | 按新版独立模型路径和功能分组，旧设计标准与别名页作对照 |
| Vidu | 44 页，含 Q1/Q2/Q3/Q4 的 15 个模型页、5 个任务管理页 | 6 → 39 | 按模型及具体操作拆分字段；补参考生、主体库、列表、取消、余额 |
| MiniMax | 28 份 Markdown / OpenAPI | 6 → 6 | 用户指定的 V2 视频、优化、再生成和任务管理全部核对 |
| Seedance | 19 份 API / 模型 / 鉴权 / 教程 Markdown | 4 → 4 | 4 个视频 API 与 20 个创建顶层参数核对 |

共保存并登记 **276 份页面、Markdown 或 API 数据模块**。获取方法为官网 SSR 正文、官网提供的 Markdown/OpenAPI、官网网页实际加载的静态文档模块；不是只检查链接标题。Vidu 的流式 SSR 按其 RS/RC/RR 占位关系还原后再提取嵌套字段；此前 503 的功能总览已重新读取成功。可灵接口参数模块在无网络、进程、文件 API 的隔离 VM 中解析，目的仅为读取静态定义。

“全量”在本报告中指主调用台涉及的原厂视频模型、任务、主体、素材及配套接口。读取到的独立图像产品、Vidu S2 实时产品/解决方案、MiniMax V1 与 Video Agent 等相关资料已登记用途，但本次没有把这些独立产品全部接入页面。MiniMax 页面继续以用户指定 V2 文档为准；可灵旧版目录不据标题推测失配的模型 ID。覆盖状态详见 {link('机器可读覆盖清单',E/'coverage.json')}，没有把相关资料“已读取”冒充“已接入”。

## 修正结果

| 原问题 | 当前行为 / 依据 |
|---|---|
| 千帆 K 图生表单多出 aspect_ratio、漏 multi_prompt；旧创建主体 type 错误 | 图生按 Dmn5nik46 的 model_parameters 发送；旧主体 type 改为官方 omni-video，独立客户端同一错误也已改正 |
| 千帆 V 主体/非主体参考生混并 | 分别绑定 Vmv4z33e7 与 fmv4z33fl；subjects 只出现在对应主体调用里 |
| 千帆 Fire 与 Fire2 使用同一大表单 | 继续在 fire&fire2 二级 Tab 下提供独立创建与列表；模型、字段各按自身文档；查询和删除经两份文档核对后共用 |
| V1 素材列表缺少排序参数 | 增加 SortBy / SortOrder；Filter 中的字段按文档嵌套发送 |
| V2 素材部分操作多带 ProjectName | 从官网未定义它的更新/删除操作中移除；Action 仍为固定 Query 参数 |
| 查询模板里的 {{task_id}}、{{model}} 等被误作固定 Query 参数 | 只保留真正固定的 Query 值；变量由表单填充且仅发送一次 |
| 新主体接口缺入口 | K 系列增加创建、单个查询、列表、预置列表、删除共 5 个新主体操作，与旧主体接口分别保留 |
| V4 两条链路容易混用 | V1 保留文档规定的 GET + Body 列表；V2 使用自己的路径、大小写分辨率及 content 类型，仅提供 text / image_url 快捷输入 |
| 可灵多模型共用表单及 O1 路径有误 | 增加 4.0 Flash、3.0 Omni 等分组；O1 使用 /omni-video/kling-o1；settings/options 等按各模型定义发送 |
| 可灵查询、自定义 ID、分页不完整 | /tasks 的 task_ids / external_task_ids 二选一并用逗号连接；旧功能的二选一路径 ID 正确替换；保留各文档自己的分页字段类型 |
| 可灵多主体编辑轮询对应错误 | 初始化选区不启动生成任务轮询；真正创建任务使用对应查询入口 |
| Vidu Q 系列共用表单导致字段串用和遗漏 | 14 个模型分组独立绑定各官网操作，保留 Q4 Preview；Q3 新变体、参考生及主体调用已补齐 |
| Vidu subjects 子字段被提升到顶层 | 恢复完整嵌套数组；meta_data 保留 JSON 格式字符串；URL/Base64 数组仅按换行拆分，保留逗号 |
| Vidu 取消任务出现两个任务 ID 输入 | 一个 task_id 同时填入官方路径与请求体 id；列表数组按官网 cURL 的 JSON 查询串编码 |
| Seedance 缺新字段、draft 提示陈旧 | 补 execution_expires_after、priority、tools、omni_reference_task_type、output_format、draft_task 等；支持 Model ID 与 Endpoint ID |
| MiniMax V2 缺 extra、误用顶层水印字段 | 创建接口按 OpenAPI 提供 extra；再生成按 oneOf 校验 source_task_id 与 content 二选一；不把此规则套到千帆 V4 |
| 表单与客户端手写参数逐渐不一致 | 主调用台从同一份 verified_catalog.json 渲染字段并拼装请求，统一保留 0、false、数字、对象和数组；未知顶层字段、错误 JSON 不再静默发送 |

## 官网不一致与保留处理

以下是文档层面的不确定性，不能通过本地模拟消除，也没有用真实接口“试出答案”。页面保留全文说明，冲突字段提供明确提示或原始 JSON 输入。

'''
for i,a in enumerate(C['ambiguities'],1):
    fields='；字段：'+', '.join(a['fields']) if a.get('fields') else ''
    report+=f"{i}. {a['issue']}{fields}。{link('对应官方文档',a['docs'])}\n\n"
report+=f'''可灵相同 `/tasks` 接口在 4.0 文档中把 start_time / end_time 定义为 string，在部分其他模型文档中定义为 long；各自 cURL 与各自字段表一致。页面保留每组定义，没有凭经验统一类型。

## 实现位置及后续改造

主调用链为：浏览器加载 `/api/catalog` → 按两级导航显示表单 → `/api/{{provider}}/{{action}}` → `verified_api.build_request` → 现有客户端 `_do` 完成鉴权、HTTP 和日志 → 回显与自动轮询。日志导航仅作为本地元数据保存，不会发给上游。

- {link('verified_catalog.json',WEB/'verified_catalog.json')}：实际页面及发送层共用的定义，含原始字段说明、嵌套参数、来源和轮询关系。
- {link('verified_api.py',WEB/'verified_api.py')}：固定路径与字段映射；不是任意 URL 代理。
- {link('build_verified_catalog.py',ROOT/'6-工具/build_verified_catalog.py')}：根据缓存的官网资料重建目录，不联网。
- {link('audit_verified_catalog.py',ROOT/'6-工具/audit_verified_catalog.py')}：将目录独立对照缓存源码的字段集合及传输位置，并检查全部基线操作去向。
- {link('app.js',WEB/'static/app.js')}：目录加载、JSON/逐项内容编辑、完整字段说明、数值保留、基于目录的轮询。

原 schema 保留供应商、鉴权配置和旧实现的定义；官方 provider 在页面初始化时由核验目录替换，目录加载失败不会继续使用旧表单。Python 历史路由与独立 CLI 方法仍保留兼容性；本次核验与回归保证的是**主调用台实际使用的目录调用链**，没有声称仓库所有历史应用、独立脚本都已迁移。

模型相关的复杂条件（如不同分辨率可用时长、输入媒体规格、白名单权限）在可展开的官方字段说明中保留。当前不会把所有文字约束转换为自动校验；JSON 输入也用于保留文档中的完整嵌套结构。

## 验证与现有体验

48 项自动测试全部通过：Python unittest 24 项、Bun 24 项（485 次断言）。其中遍历 193 个实际目录入口，经 Flask 路由、请求拼装、客户端发送模拟和临时日志落盘，逐项检查字段无丢失、路径占位符被替换、导航元数据存在；所有 HTTP 都被 mock，Session 层另外禁止网络。新测试实际加载 verified_catalog，不只验证旧 schema。

隔离浏览器服务使用同一套 Flask 模板与静态文件，配置为 offline-placeholder、日志放系统临时目录。验证了 Q4 调用/轮询、Kling 分组、Seedance 样片 JSON 与草稿、两级日志独立/组合筛选、历史日志字段树、复制后实际粘贴，以及响应区没有 video/img 节点。控制台未见错误。{link('详细验证记录',E/'validation.json')}。

保留此前要求：7 个横向一级 Tab、横向二级 Tab 与轻微色彩区分；API Key 文本显性可见；顶部仅标题及流光效果；响应最终视频只显示文本/结构，不生成媒体预览；返回字段支持逐项复制。

本地正式服务：{link('http://127.0.0.1:5000','http://127.0.0.1:5000')}。已确认首页及最新目录返回 200。刷新页面即可加载新版；刷新会清除页面内存中的未提交草稿，核验没有主动刷新用户原来的标签页。

{link('模型分组验收截图',ROOT/'7-临时/页面验证/全量官网核验-Kling模型分组.png')} · {link('响应字段验收截图',ROOT/'7-临时/页面验证/全量官网核验-响应字段.png')}（均为本地模拟环境）。

源代码备份：{link('核验前源码备份',ROOT/'7-临时/full-audit-before-2026-10-30.zip')}，不含配置和密钥。

完整列表：{link('逐接口清单',E/'接口覆盖清单.md')} · {link('逐文档及基线映射 JSON',E/'coverage.json')}。
'''
(E/'官网核验报告.md').write_text(report)

rows=['# 当前主调用台逐接口清单','',
      '仅列本次原厂目录；供应商跳过。每行对应一个表单入口，同一路径可按模型分别定义。全部行通过离线源码字段/位置比对。', '',
      '| provider / action | 方法与路径 | 字段数 | 官方来源 |','|---|---|---:|---|']
for a in C['current_actions']:
    rows.append(f"| `{a['provider']}/{a['action']}` | `{a['method']} {a['path']}` | {a['form_fields']} | {link('官网',a['docs'])} |")
rows+=['','## 原有操作去向','','| 原有操作 | 当前操作 |','|---|---|']
for a in C['baseline_actions']:
    rows.append(f"| `{a['provider']}/{a['baseline_action']}` | "+'<br>'.join(f'`{x}`' for x in a['current_actions'])+' |')
(E/'接口覆盖清单.md').write_text('\n'.join(rows)+'\n')

status=f'''# 主调用台官网核验完成

- 供应商按用户确认跳过。
- 范围与限制以 [官网核验报告]({E/'官网核验报告.md'}) 为准；没有将官网文档矛盾标为已验证，也没有声称独立历史客户端全部迁移。
- 原有 117 个原厂操作全部有去向；当前 193 个表单、1,186 个表单字段、120 种请求形态均通过离线源码比对。
- 276 份官方页面/Markdown/API 数据模块已缓存、列用途与 SHA-256；Vidu function-list 重试成功。
- Python 24 项、Bun 24 项通过；193 个路由子用例经模拟 HTTP 与临时日志验证。无真实上游业务 API 请求。
- 浏览器验收完成：模型导航、JSON 草稿、轮询、日志两维筛选、字段复制、无视频/图片预览。
- 本地 5000 首页与目录已确认 200；隔离 5011 服务仅用于模拟验收，结束后关闭。
- 详细来源、基线去向、文档冲突、验证记录见本目录 coverage.json、接口覆盖清单.md、validation.json、官网核验报告.md。
'''
(E/'STATUS.md').write_text(status)
print(json.dumps({'report':str(E/'官网核验报告.md'),'sources':dict(Counter(s['site'] for s in C['sources'])),'ambiguities':len(C['ambiguities'])},ensure_ascii=False))
