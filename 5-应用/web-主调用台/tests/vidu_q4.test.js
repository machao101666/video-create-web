// bun test：仅读取本地脚本和模拟 DOM，不发出任何网络请求。
import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

function loadPage(fields = {}) {
  const source = ["schema.js", "navigation.js", "app.js"].map(name =>
    readFileSync(fileURLToPath(new URL("../static/" + name, import.meta.url)), "utf8")
  ).join("\n");
  const document = { addEventListener() {}, getElementById: id => fields[id] };
  return runInNewContext(source + `\n({SCHEMA, NAVIGATION, sectionActions, featureFor,
    collectParams, getStatus, isTerminal, extractVideoUrl, CREATE_MAP})`, { document });
}

test("Q4 有独立模型 Tab、两个创建操作和共用查询；不影响旧模型", () => {
  const page = loadPage();
  const sections = page.NAVIGATION.find(n => n.id === "vidu").sections;
  expect(sections[0].id).toBe("viduq4-preview");
  expect(sections.filter(s => s.id === "viduq4-preview")).toHaveLength(1);
  expect(sections[0].docs).toEndWith("/vidu-q4-preview/image-to-video");
  expect(page.sectionActions(sections[0])).toEqual([
    "create_q4_img2video", "create_q4_reference2video", "query_task",
  ]);
  expect(page.sectionActions(sections.find(s => s.id === "viduq3-pro"))).toEqual([
    "create_text2video", "create_img2video", "create_start_end2video", "query_task",
  ]);
  expect(page.featureFor("create_q4_img2video")).toBe("video");
  expect(page.featureFor("create_q4_reference2video")).toBe("video");
});

test("两份表单字段与官网请求字段集合一致", () => {
  const { actions } = loadPage().SCHEMA.vidu;
  const image = actions.create_q4_img2video.fields;
  const reference = actions.create_q4_reference2video.fields;
  expect(image.map(f => f.name).sort()).toEqual([
    "model", "images", "prompt", "is_rec", "duration", "resolution", "audio", "seed",
    "payload", "watermark", "wm_position", "wm_url", "meta_data", "callback_url",
  ].sort());
  expect(reference.map(f => f.name).sort()).toEqual([
    "model", "prompt", "images", "sounds", "audio", "duration", "aspect_ratio", "resolution",
    "seed", "payload", "watermark", "wm_position", "wm_url", "meta_data", "callback_url",
  ].sort());
  expect(image.filter(f => f.required).map(f => f.name)).toEqual(["model", "images"]);
  expect(reference.filter(f => f.required).map(f => f.name)).toEqual(["model", "prompt", "images"]);
  expect(image.find(f => f.name === "resolution").options).toEqual(["", "540p", "720p", "1080p", "2K", "4K"]);
});

test("表单保留 Base64 和 URL 逗号、字符串元数据、整数和 false", () => {
  const values = {
    model: "viduq4-preview", images: "data:image/png;base64,QUJD\r\nhttps://example.invalid/a,b.png",
    sounds: "https://example.invalid/a,b.mp3", prompt: "reference", duration: "16",
    audio: "false", seed: "0", watermark: "false", wm_position: "4", meta_data: '{"Label":"q4"}',
  };
  const fields = Object.fromEntries(Object.entries(values).map(([key, value]) =>
    ["f_vidu_create_q4_reference2video_" + key, { value }]));
  const page = loadPage(fields);
  expect(page.collectParams("vidu", "create_q4_reference2video")).toEqual({
    ...values, images: ["data:image/png;base64,QUJD", "https://example.invalid/a,b.png"],
    sounds: ["https://example.invalid/a,b.mp3"], duration: 16, audio: false, seed: 0,
    watermark: false, wm_position: 4,
  });
});

test("Vidu 查询的 state 终态和 creations 视频地址可被轮询正确解析", () => {
  const page = loadPage();
  const success = { state: "success", creations: [{ url: "https://example.invalid/result.mp4" }] };
  expect(page.getStatus(success)).toBe("success");
  expect(page.extractVideoUrl(success)).toBe("https://example.invalid/result.mp4");
  expect(page.isTerminal(page.getStatus(success), success)).toBe(true);
  expect(page.isTerminal(page.getStatus({ state: "failed" }), {})).toBe(true);
  expect(page.isTerminal(page.getStatus({ state: "processing" }), {})).toBe(false);
  expect(page.CREATE_MAP.vidu.taskId({ task_id: "q4-task" })).toBe("q4-task");
  expect(page.CREATE_MAP.vidu.query).toBe("query_task");
});
