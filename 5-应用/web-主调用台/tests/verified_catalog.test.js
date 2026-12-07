// 读取与 /api/catalog 相同的实际目录；全部为离线 DOM/HTTP 模拟。
import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const catalog = JSON.parse(readFileSync(new URL("../verified_catalog.json", import.meta.url), "utf8"));
function page(fields = {}, extra = {}) {
  const scripts = ["schema.js", "navigation.js", "app.js"].map(n => readFileSync(new URL("../static/" + n, import.meta.url), "utf8")).join("\n");
  return runInNewContext(scripts + `
    verifiedCatalog = JSON.parse(catalogJSON);
    for (const [p,s] of Object.entries(verifiedCatalog.providers)) SCHEMA[p].actions=s.actions;
    for (const n of NAVIGATION) if (verifiedCatalog.sections[n.id]) n.sections=verifiedCatalog.sections[n.id];
    ({SCHEMA,NAVIGATION,sectionActions,collectParams,renderProvider,renderFieldDocumentation,maybeStartPolling,getStatus,isTerminal,
      select(source, section) {currentSource=source;currentSection=section;currentProvider=selectedSection().provider;},
      changeContentMode,collectContent,syncContentMode})`, {
    catalogJSON: JSON.stringify(catalog), URLSearchParams,
    document: { addEventListener() {}, getElementById: id => fields[id], createTextNode: text => ({ text }) }, ...extra,
  });
}

test("目录全部入口可从两级导航到达，保留既定分组并包含百度蒸汽机", () => {
  const p = page();
  expect(p.NAVIGATION).toHaveLength(8);
  expect(p.NAVIGATION[0].sections.map(s => s.id)).toEqual(["qianfan_k","qianfan_v","qianfan","qianfan_v4_old"]);
  expect(p.NAVIGATION[1].sections.map(s => s.id)).toEqual(["qianfanv3", "qianfan_k40", "qianfan_v4_new"]);
  for (const [provider, spec] of Object.entries(p.SCHEMA)) {
    const visible = new Set(p.NAVIGATION.flatMap(n => n.sections.filter(s => s.provider === provider).flatMap(s => p.sectionActions(s))));
    expect([...visible].sort()).toEqual(Object.keys(spec.actions).sort());
  }
  const kling = p.NAVIGATION.find(n=>n.id === "kling");
  for (const id of ["kling-4.0", "kling-4.0-flash", "kling-3.0-omni", "kling-o1"]) expect(kling.sections.some(s=>s.id===id)).toBe(true);
  expect(p.NAVIGATION.find(n=>n.id === "vidu").sections[0].id).toBe("viduq4-preview");
  const miaoxiang = p.NAVIGATION.find(n=>n.id === "miaoxiang");
  expect(miaoxiang.sections.map(s => s.id)).toEqual(["miaoxiang"]);
  expect(miaoxiang.sections[0].provider).toBe("miaoxiang");
  expect(Object.keys(p.SCHEMA.miaoxiang.actions)).toEqual([
    "create_video_task", "query_video_task", "create_text_to_image", "create_image_to_image",
  ]);
});

test("真实目录渲染每个二级页面，字段说明包含子字段、默认值、枚举且输出转义", () => {
  const p = page();
  for (const n of p.NAVIGATION) for (const s of n.sections) {
    p.select(n.id,s.id);
    const html=p.renderProvider(s.provider);
    expect(html).toContain('type="text"');
    expect(html).not.toContain('type="password"');
    for (const a of p.sectionActions(s)) expect(html).toContain(`data-action="${a}"`);
  }
  const html = p.renderFieldDocumentation({documentation:{name:'x',type:'object',children:[{name:'y',enum:['a'],default:false,description:'<script>bad</script>'}]}});
  expect(html).toContain('x.y');expect(html).toContain('默认值：false');expect(html).toContain('&lt;script&gt;');
});

test("Kling 数字枚举保持整数，嵌套布尔保持 false", () => {
  const action=Object.keys(catalog.providers.kling.actions).find(a=>catalog.providers.kling.actions[a].path==='/omni-video/kling-4.0');
  const p=page({[`f_kling_${action}_settings_duration`]:{value:'30'},[`f_kling_${action}_options_watermark_info_enabled`]:{value:'false'}});
  expect(p.collectParams('kling',action)).toEqual({settings_duration:30,options_watermark_info_enabled:false});
});

test("Q4 数组保留 URL/Base64 的逗号，metadata 保持字符串", () => {
  const action='create_q4_reference2video';
  const p=page({[`f_vidu_${action}_images`]:{value:'data:image/png;base64,AAA\nhttps://example.invalid/a,b.png'},
    [`f_vidu_${action}_meta_data`]:{value:'{"Label":"x"}'},[`f_vidu_${action}_seed`]:{value:'0'}});
  expect(p.collectParams('vidu',action)).toEqual({images:['data:image/png;base64,AAA','https://example.invalid/a,b.png'],meta_data:'{"Label":"x"}',seed:0});
});

test("JSON 扩展字段或未声明 role 不会在切回逐项模式时丢失", () => {
  const id='content_qianfan_v4_new_create_task';
  for (const raw of ['[{"type":"image_url","role":"reference_image","image_url":{"url":"a"}}]',
    '[{"type":"image_url","image_url":{"url":"a","extra":1}}]', '[null]']) {
    const fields={[id]:{dataset:{provider:'qianfan_v4_new',action:'create_task'}},
      [`${id}_mode`]:{value:'builder'},[`${id}_json`]:{value:raw},[`${id}_buttons`]:{},[`${id}_error`]:{}};
    page(fields).changeContentMode(id,'builder');
    expect(fields[`${id}_mode`].value).toBe('json');expect(fields[`${id}_json`].value).toBe(raw);
    expect(fields[`${id}_error`].textContent.length).toBeGreaterThan(0);
  }
});

test("V4 新链路编辑器仅提供文档支持的内容类型；Seedance 有 draft_task", () => {
  const p=page();
  expect(p.SCHEMA.qianfan_v4_new.actions.create_task.fields.find(f=>f.name==='content').contentTypes).toEqual(['text','image_url']);
  expect(p.SCHEMA.seedance.actions.create_task.fields.find(f=>f.name==='content').contentTypes).toContain('draft_task');
  expect(p.SCHEMA.minimax.actions.create_regeneration.fields.find(f=>f.name==='content').roles.video_url).toContain('base_video');
});

test("百度蒸汽机四个接口字段与页面渲染文档一致", () => {
  const p = page();
  const actions = p.SCHEMA.miaoxiang.actions;
  expect(actions.create_video_task.fields.map(f => f.name)).toEqual([
    "model_name", "prompt", "image_url", "image_last_url", "image_ref_url",
    "audio_ref_url", "video_ratio", "duration", "need_watermark", "recv_addr", "request_id",
  ]);
  expect(actions.query_video_task.fields.map(f => f.name)).toEqual(["task_id", "request_id"]);
  expect(actions.create_text_to_image.fields.map(f => f.name)).toEqual([
    "prompt", "image_ratio", "image_quality", "need_watermark", "not_need_url", "request_id",
  ]);
  expect(actions.create_image_to_image.fields.map(f => f.name)).toEqual([
    "prompt", "image_arr", "image_arr_url", "image_ratio", "need_watermark", "not_need_url", "request_id",
  ]);
  expect(actions.create_video_task.poll.action).toBe("query_video_task");
});

test("新动作 ID 的 Kling 自动轮询使用 /tasks 并识别数组终态", async () => {
  const action=Object.keys(catalog.providers.kling.actions).find(a=>catalog.providers.kling.actions[a].path==='/image-to-video/kling-4.0-flash');
  const query=catalog.providers.kling.actions[action].poll.action;
  const scheduled=[],sent=[];
  const fields={autoPoll:{checked:true},pollInterval:{value:'1'},pollMax:{value:'10'},pollStatus:{},stopPoll:{},respOut:{appendChild(){}},logSource:{value:''},logSection:{value:''},logList:{}};
  const p=page(fields,{setTimeout:f=>{scheduled.push(f);return 1;},clearTimeout(){},fetch:async(url,opt)=>{
    if(url.startsWith('/api/logs'))return{json:async()=>({files:[]})};
    sent.push({url,body:JSON.parse(opt.body)});
    return{json:async()=>({response:{ok:true,body:{data:[{task_status:'succeed',task_id:'offline'}]}}})};
  }});
  p.maybeStartPolling('kling',action,{response:{ok:true,body:{data:{task_id:'offline'}}}},{},{source:'kling',section:'kling-4.0-flash'},0,{});
  await scheduled[0]();
  expect(sent[0].url).toBe('/api/kling/'+query);expect(sent[0].body.task_ids).toBe('offline');
  expect(fields.stopPoll.disabled).toBe(true);expect(scheduled).toHaveLength(1);
  expect(p.getStatus({items:[{status:'expired'}]})).toBe('expired');
});

test("坏 JSON 在本地报错，不被降级成字符串发送", () => {
  const p=page({f_minimax_create_task_extra:{value:'{broken'},content_minimax_create_task:{querySelectorAll:()=>[]}});
  expect(()=>p.collectParams('minimax','create_task')).toThrow('不是有效 JSON');
});

test("Fire V2 表单与静态定义移除 frames，旧 DOM 字段不会随 duration 发送", () => {
  const fallback = runInNewContext(readFileSync(new URL('../static/schema.js', import.meta.url), 'utf8') + '\nSCHEMA');
  const p = page({f_qianfanv3_create_task_duration: {value: '5'},
    f_qianfanv3_create_task_frames: {value: '120'}, content_qianfanv3_create_task: {querySelectorAll: () => []}});
  for (const schema of [fallback, p.SCHEMA]) {
    for (const action of ['create_task', 'query_task', 'list_tasks']) {
      expect(schema.qianfanv3.actions[action].fields.map(f => f.name)).not.toContain('frames');
    }
    expect(schema.qianfanv3.actions.create_task.fields.find(f => f.name === 'duration').hint).not.toContain('frames');
    expect(schema.seedance.actions.create_task.fields.map(f => f.name)).toContain('frames');
  }
  p.select('qianfan_new', 'qianfanv3');
  const html = p.renderProvider('qianfanv3');
  expect(html).toContain('f_qianfanv3_create_task_duration');
  expect(html).not.toContain('f_qianfanv3_create_task_frames');
  expect(html).toContain('单张图片小于 30 MB');
  expect(p.collectParams('qianfanv3', 'create_task')).toEqual({duration: 5});
});
