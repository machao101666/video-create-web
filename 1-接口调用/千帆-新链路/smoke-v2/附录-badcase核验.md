## 附录 A：老链路 badcase 在新链路（V2）的复现核验

> 数据来源：老链路客户反馈 badcase 清单（70 条）。本附录对其中**可用 API 复现**的项在新链路 V2（`/v2/mm/fire/*`）逐条实测；效果/性能/基建/需求类不在 API 复现范围，单独归类。核验时间 2026-10-21。

### A.1 全部问题分类总览

- **已修复 / 不存在（7 项）**：列表查询入参不生效；组合列表 GroupIds 被迫必填；GetAsset/ListAssets 返回空字段与空列表；尾帧 url 透传原厂；`mov` 不生效仍传 mp4；超时阈值低于下限被静默覆盖；过小参考图未同步报错。
- **新链路仍存在（4 项）**：未知参数静默接受并照常计费；超长提示词(>2500)无同步校验；列表接口 model 字段泄露原厂模型名；报错文案泄露底层模型标识 `seedance-2.0`。
- **行为一致（策略性，非缺陷）**：含真人图片被拒绝，须走真人认证。
- **不在本轮 API 复现范围（交效果/性能专项或供应商，或属运营需求）**：
  - 模型效果：人声底噪；编码 H.264-8bit vs 原厂 H.265-10bit；1080p 像素偏低；超分模式。
  - 性能：SD 系列生成耗时相比原厂偏长。
  - 稳定性/基建：偶发 500；限流；扩素材并发；账号开白/模型无权限/鉴权；素材"假 Active"/资产延迟（本轮素材均 31–37s 正常转 Active，未复现）；素材 7 天自动删除。
  - 需求/运营：admin 下载、调用量监控看板、c2pa 标识、报错信息返回客户端、真人线下合同免认证、可灵/Vidu 参数对齐与可灵 4.0 接入。

### A.2 API 复现核验明细表

|老链路 badcase|老链路现象|新链路 V2 结论|证据|
|-|-|-|-|
|列表查询入参均不生效|filter 不生效|已修复|`filter.status`/`filter.task_ids` 实测生效，task_ids 过滤 total=1 命中|
|组合列表 GroupIds 必填(ACG-5485)|不传 GroupIds 报错|不存在|不传 Filter、仅传 GroupType 均 200 Total=4|
|getAsset 返回空字段|素材详情字段空|不存在|GetAsset 9 字段全部非空|
|素材列表返回空(ACG-5486)|ListAssets 空|不存在|ListAssets Total=1、Items 非空|
|尾帧 url 透传原厂|last_frame_url 指向火山|不存在|尾帧域名 `qianfan-mm-router.bj.bcebos.com`|
|mov 不生效仍传 mp4|output_format=mov 无效|已修复|ffprobe `major_brand=qt `|
|超时阈值低于下限(ACG-5367)|exec=1 被静默接受+覆盖|已修复|exec=1 直接 400「must be between 3600 and 259200」|
|参考图长宽希望同步报错(ACG-5469)|过小图异步才失败|已满足|540×258 图同步 400「height ≥300px」|
|未知参数静默忽略并计费|未知字段被忽略仍计费|仍存在|`foobar_unknown` 被静默接受、任务照常入队|
|sd2.5 text 2500 限制|超长无同步校验|仍存在|2600 字提示词 create 200 被接受|
|列表返回原厂模型名 / 模型信息透传|model 为原厂名|仍部分存在|items[].model 出现 `seedance-asset`、`qianfan-video-v4-max`|
|报错泄露 seedance-2.0|—|仍存在|非法 resolution/duration 报错含 `seedance-2.0`|
|sd2 取消接口 401|取消 401 invalid_model|鉴权正常|我方 key 取消不报 401；401 为客户模型 ACL（另行定位）|
|真人/带真人素材被拒|图含真人被拒绝|行为一致|含真人图 `InputImageSensitiveContentDetected.PrivacyInformation`|

> 以上为核验结论，新链路仍存在的问题的详细描述与复现路径见下方「附录 B」。

SENTINEL_A_END
