// 按 2026-10-30 渲染的 V1 官方文档检查表单分离；全部使用本地模拟。
import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

function page(fields = {}, extra = {}) {
  const source = ["schema.js", "navigation.js", "app.js"].map(name =>
    readFileSync(new URL("../static/" + name, import.meta.url), "utf8")).join("\n");
  return runInNewContext(source + `\ncurrentSource = "qianfan_old"; currentSection = "qianfan";
    ({ SCHEMA, NAVIGATION, sectionActions, featureFor, collectParams, renderProvider, maybeStartPolling })`, {
    document: { addEventListener() {}, getElementById: id => fields[id], createTextNode: text => ({ text }) },
    URLSearchParams, ...extra,
  });
}

test("同一个 fire&fire2 二级 Tab 中有两个独立创建入口、两份列表及共用任务管理", () => {
  const app = page();
  expect(app.NAVIGATION[0].sections).toHaveLength(4);
  expect(app.sectionActions()).toContain("create_fire_task");
  expect(app.sectionActions()).toContain("create_fire2_task");
  expect(app.sectionActions()).toContain("list_fire2_tasks");
  expect(app.sectionActions()).not.toContain("create_task");
  for (const action of ["create_fire_task", "create_fire2_task", "list_tasks", "list_fire2_tasks", "query_task", "delete_task"]) {
    expect(app.featureFor(action)).toBe("video");
  }
  const html = app.renderProvider("qianfan");
  expect(html).toContain("Fire · 创建视频生成任务");
  expect(html).toContain("Fire2 · 创建视频生成任务");
  expect(html).toContain("/s/amrysjm7y");
  expect(html).toContain("/s/Umszsytbn");
});

test("Fire 和 Fire2 的模型、字段集合和参数约束独立匹配各自文档", () => {
  const actions = page().SCHEMA.qianfan.actions;
  const fire = actions.create_fire_task.fields;
  const fire2 = actions.create_fire2_task.fields;
  expect(fire.map(f => f.name).sort()).toEqual([
    "model", "content", "return_last_frame", "generate_audio", "tools", "resolution", "ratio", "duration", "watermark",
  ].sort());
  expect(fire2.map(f => f.name).sort()).toEqual([
    "model", "content", "return_last_frame", "execution_expires_after", "resolution", "ratio", "duration",
    "watermark", "generate_audio", "omni_reference_task_type", "output_format", "tools",
  ].sort());
  expect(fire.find(f => f.name === "model").options).toEqual(["S2.0", "S2.0-Fast", "S2.0-Mini"]);
  expect(fire2.find(f => f.name === "model").options).toEqual(["S2.5"]);
  expect(fire.find(f => f.name === "duration").max).toBe(15);
  expect(fire2.find(f => f.name === "duration").max).toBe(30);
  expect(fire.find(f => f.name === "resolution").options).toContain("4k");
  expect(fire2.find(f => f.name === "resolution").options).not.toContain("4k");
  expect(fire2.find(f => f.name === "content").roles.video_url).toEqual(["reference_video"]);
  expect(actions.list_fire2_tasks.fields.map(f => f.name)).toContain("filter_model");
  expect(actions.list_fire2_tasks.fields.map(f => f.name)).toContain("filter_service_tier");
});

test("Fire2 收集编辑参数时保留 -1、false 和 tools 对象，不混入 Fire 字段", () => {
  const action = "create_fire2_task";
  const values = { model: "S2.5", duration: "-1", ratio: "adaptive", generate_audio: "false",
    return_last_frame: "false", output_format: "mov", omni_reference_task_type: "edit",
    tools: '{"type":"web_search"}', execution_expires_after: "3600" };
  const fields = Object.fromEntries(Object.entries(values).map(([key, value]) =>
    [`f_qianfan_${action}_${key}`, { value }]));
  fields[`content_qianfan_${action}`] = { querySelectorAll: () => [] };
  expect(page(fields).collectParams("qianfan", action)).toEqual({
    ...values, duration: -1, generate_audio: false, return_last_frame: false,
    tools: { type: "web_search" }, execution_expires_after: 3600,
  });
});

for (const action of ["create_fire_task", "create_fire2_task"]) {
  test(`${action} 创建成功后仍能自动查询并在任务完成后停止`, async () => {
    const scheduled = [], sent = [];
    const fields = {
      autoPoll: { checked: true }, pollInterval: { value: "1" }, pollMax: { value: "10" },
      pollStatus: {}, stopPoll: {}, respOut: { appendChild() {} },
      logSource: { value: "" }, logSection: { value: "" }, logList: {},
    };
    const app = page(fields, {
      setTimeout: callback => { scheduled.push(callback); return scheduled.length; }, clearTimeout() {},
      fetch: async (url, options) => {
        if (url.startsWith("/api/logs")) return { json: async () => ({ files: [] }) };
        sent.push({ url, body: JSON.parse(options.body) });
        return { json: async () => ({ response: { ok: true, body: { data: { task_status: "succeeded" } } } }) };
      },
    });
    app.maybeStartPolling("qianfan", action, { response: { ok: true, body: { data: { task_id: "offline-task" } } } },
      {}, { source: "qianfan_old", section: "qianfan" }, 0, { model: action === "create_fire_task" ? "S2.0" : "S2.5" });
    expect(scheduled).toHaveLength(1);
    await scheduled[0]();
    expect(sent).toEqual([{ url: "/api/qianfan/query_task", body: {
      task_id: "offline-task", _auth: {}, _navigation: { source: "qianfan_old", section: "qianfan" },
    } }]);
    expect(scheduled).toHaveLength(1);
    expect(fields.stopPoll.disabled).toBe(true);
  });
}

test("共用素材创建不会被误判为视频创建而开启轮询", () => {
  const app = page({ autoPoll: { checked: true } }, { setTimeout() { throw new Error("不应轮询素材"); } });
  app.maybeStartPolling("qianfan", "create_asset", { response: { ok: true, body: { id: "asset-1" } } });
});
