// 纯本地回归：响应解包、复制原值、文本安全和轮询终态，不访问上游。
import { test, expect } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = name => readFileSync(new URL("../static/" + name, import.meta.url), "utf8");
function helpers(globals = {}) {
  return runInNewContext(read("response-fields.js") + `\n({ responseBody,
    responseValueType, responseValueText, responseFieldPath, copyResponseText })`, globals);
}

test("解包响应时保留 null、false、0、空字符串和顶层原值", () => {
  const { responseBody } = helpers();
  for (const value of [null, false, 0, "", "plain text", [], {}]) {
    expect(responseBody({ response: { body: value, ok: true } })).toBe(value);
    expect(responseBody({ response: value })).toBe(value);
    expect(responseBody(value)).toBe(value);
  }
  const error = { error: "请求失败" };
  expect(responseBody(error)).toBe(error);
});

test("字段文本复制保留完整 URL、换行和字符串；对象数组复制为完整 JSON", () => {
  const { responseValueText } = helpers();
  for (const value of ["", "https://example.invalid/result.mp4?token=a%2Bb&x=1", "首行\n第二行", "<img src=x>"]) {
    expect(responseValueText(value)).toBe(value);
  }
  for (const value of [null, false, 0, {}, [], { data: [false, null, "", "中文"] }]) {
    expect(JSON.parse(responseValueText(value))).toEqual(value);
  }
});

test("数组路径及带点、引号、中文的字段名可以无歧义辨认", () => {
  const { responseFieldPath, responseValueType } = helpers();
  expect(responseFieldPath("$", "creations", false)).toBe("$.creations");
  expect(responseFieldPath("$.creations", "0", true)).toBe("$.creations[0]");
  for (const key of ["a.b", 'a"b', "字段", "", "0"]) {
    expect(responseFieldPath("$", key, false)).toBe(`$[${JSON.stringify(key)}]`);
  }
  expect([null, [], {}, "", false, 0].map(responseValueType)).toEqual([
    "null", "array", "object", "string", "boolean", "number",
  ]);
});

test("剪贴板写入使用未经改写的完整字符串", async () => {
  let copied;
  const { copyResponseText } = helpers({ navigator: { clipboard: { writeText: async text => { copied = text; } } } });
  await copyResponseText("原文\nhttps://example.invalid/a?b=1&c=2");
  expect(copied).toBe("原文\nhttps://example.invalid/a?b=1&c=2");
});

test("剪贴板权限不可用时使用兼容复制并清理临时节点、恢复焦点", async () => {
  let selected = false, removed = false, focused = false;
  const input = { select() { selected = true; }, remove() { removed = true; } };
  const document = {
    activeElement: { focus() { focused = true; } },
    createElement: () => input,
    body: { appendChild() {} },
    execCommand: command => command === "copy" && selected,
  };
  const { copyResponseText } = helpers({ document,
    navigator: { clipboard: { writeText: async () => { throw new Error("denied"); } } },
  });
  await copyResponseText("false");
  expect(input.value).toBe("false");
  expect(removed && focused).toBe(true);
});

test("最终视频响应只回显文本且仍然能结束轮询", () => {
  const appended = [];
  const out = { appendChild: value => appended.push(value) };
  const document = {
    addEventListener() {}, getElementById: () => out,
    createTextNode: text => ({ text }),
    createElement() { throw new Error("响应回显不应创建媒体节点"); },
  };
  const page = runInNewContext(["schema.js", "navigation.js", "app.js"].map(read).join("\n") +
    "\n({ renderResponse, isTerminal, getStatus })", { document });
  const body = { state: "success", creations: [{ url: "https://example.invalid/result.mp4" }],
    html: '<img src="https://example.invalid/preview.png">' };
  const record = { response: { ok: true, body } };
  page.renderResponse("vidu", "query_task", record);
  expect(appended).toEqual([{ text: JSON.stringify(record, null, 2) }]);
  expect(out.innerHTML).not.toContain("<video");
  expect(out.innerHTML).not.toContain("<img");
  expect(page.isTerminal(page.getStatus(body), body)).toBe(true);
});
