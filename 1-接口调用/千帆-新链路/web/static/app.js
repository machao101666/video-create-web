// 渲染 schema 驱动的表单，收集参数并调用后端，回显请求/响应，并落盘 log。
let currentProvider = "qianfanv3";
let CONFIG = {};

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstChild;
}

function fieldId(provider, action, name) {
  return `f_${provider}_${action}_${name}`;
}

// ---- 渲染单个字段 ----
function renderField(provider, action, f) {
  if (f.type === "note") {
    return `<div class="field-note">${f.hint || ""}</div>`;
  }
  const id = fieldId(provider, action, f.name);
  const hint = f.hint ? `<span class="hint">${f.hint}</span>` : "";
  const req = f.required ? ' <b style="color:#dc2626">*</b>' : "";
  let control = "";
  if (f.type === "textarea") {
    control = `<textarea id="${id}" data-name="${f.name}" data-type="${f.type}">${f.default || ""}</textarea>`;
  } else if (f.type === "number") {
    control = `<input id="${id}" data-name="${f.name}" data-type="number" type="number" value="${f.default ?? ""}">`;
  } else if (f.type === "bool") {
    control = `<select id="${id}" data-name="${f.name}" data-type="bool">
      <option value="">不传（用默认）</option>
      <option value="true">true</option>
      <option value="false">false</option></select>`;
  } else if (f.type === "select") {
    const opts = f.options.map(o => `<option value="${o}" ${o === (f.default || "") ? "selected" : ""}>${o === "" ? "（不传）" : o}</option>`).join("");
    control = `<select id="${id}" data-name="${f.name}" data-type="select">${opts}</select>`;
  } else if (f.type === "list") {
    control = `<textarea id="${id}" data-name="${f.name}" data-type="list" placeholder="逗号或换行分隔"></textarea>`;
  } else if (f.type === "json") {
    control = `<textarea id="${id}" data-name="${f.name}" data-type="json" placeholder='JSON，如 {"key": "value"} 或 [ ... ]'></textarea>`;
  } else if (f.type === "content") {
    return renderContentField(provider, action, f);
  } else { // text
    let dl = "";
    let listAttr = "";
    if (f.datalist) {
      const dlid = id + "_dl";
      listAttr = ` list="${dlid}"`;
      dl = `<datalist id="${dlid}">${f.datalist.map(d => `<option value="${d}">`).join("")}</datalist>`;
    }
    control = `<input id="${id}" data-name="${f.name}" data-type="text" type="text" value="${f.default || ""}"${listAttr}>${dl}`;
  }
  return `<div class="field"><label for="${id}">${f.label}${req}${hint}</label>${control}</div>`;
}

// ---- content 节点编辑器 ----
function renderContentField(provider, action, f) {
  const boxId = `content_${provider}_${action}`;
  const req = f.required ? ' <b style="color:#dc2626">*</b>' : "";
  return `<div class="field">
    <label>${f.label}${req}<span class="hint">${f.hint || ""}</span></label>
    <div class="content-editor" id="${boxId}" data-name="${f.name}" data-type="content"></div>
    <button type="button" class="btn-mini" onclick="addContentRow('${boxId}','text')">+ 文本</button>
    <button type="button" class="btn-mini" onclick="addContentRow('${boxId}','image_url')">+ 图片</button>
    <button type="button" class="btn-mini" onclick="addContentRow('${boxId}','video_url')">+ 视频</button>
    <button type="button" class="btn-mini" onclick="addContentRow('${boxId}','audio_url')">+ 音频</button>
  </div>`;
}

const ROLE_MAP = {
  text: [],
  image_url: ["first_frame", "last_frame", "reference_image"],
  video_url: ["reference_video"],
  audio_url: ["reference_audio"],
};

function addContentRow(boxId, type) {
  const box = document.getElementById(boxId);
  const roles = ROLE_MAP[type];
  const roleSel = roles.length
    ? `<select class="c-role">${roles.map(r => `<option value="${r}">${r}</option>`).join("")}</select>`
    : `<span style="font-size:12px;color:#86909c">无 role</span>`;
  const ph = type === "text" ? "提示词文本" : "URL（公网地址或 asset://asset-xxx）";
  const row = el(`<div class="content-row" data-ctype="${type}">
    <span style="font-size:12px;padding-top:8px">${type}</span>
    ${roleSel}
    <textarea class="c-value" placeholder="${ph}"></textarea>
    <button type="button" class="btn-mini btn-del" title="删除">✕</button>
  </div>`);
  row.querySelector(".btn-del").onclick = () => row.remove();
  box.appendChild(row);
}

function collectContent(boxId) {
  const box = document.getElementById(boxId);
  const nodes = [];
  box.querySelectorAll(".content-row").forEach(row => {
    const type = row.dataset.ctype;
    const value = row.querySelector(".c-value").value.trim();
    if (!value) return;
    const roleEl = row.querySelector(".c-role");
    const role = roleEl ? roleEl.value : null;
    if (type === "text") {
      nodes.push({ type: "text", text: value });
    } else {
      const node = { type: type };
      if (role) node.role = role;
      node[type] = { url: value };
      nodes.push(node);
    }
  });
  return nodes;
}

// ---- 收集某个 action 的所有参数 ----
function collectParams(provider, action) {
  const spec = SCHEMA[provider].actions[action];
  const payload = {};
  spec.fields.forEach(f => {
    if (f.type === "content") {
      const arr = collectContent(`content_${provider}_${action}`);
      if (arr.length) payload[f.name] = arr;
      return;
    }
    const node = document.getElementById(fieldId(provider, action, f.name));
    if (!node) return;
    let v = node.value;
    if (v === "" || v === null) return;
    if (f.type === "number") {
      const n = Number(v);
      payload[f.name] = Number.isInteger(n) ? n : (isNaN(n) ? v : n);
    } else if (f.type === "bool") {
      payload[f.name] = (v === "true");
    } else if (f.type === "list") {
      const items = v.split(/[\n,]/).map(s => s.trim()).filter(Boolean);
      if (items.length) payload[f.name] = items;
    } else if (f.type === "json") {
      try { payload[f.name] = JSON.parse(v); } catch (e) { payload[f.name] = v; }
    } else {
      payload[f.name] = v;
    }
  });
  return payload;
}

function collectAuth(provider) {
  const auth = {};
  SCHEMA[provider].auth.forEach(a => {
    const node = document.getElementById(`auth_${provider}_${a.name}`);
    if (node && node.value !== "") auth[a.name] = node.value;
  });
  return auth;
}

// ---- 调用后端 ----
async function callApi(provider, action, payload) {
  const resp = await fetch(`/api/${provider}/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return resp.json();
}

async function runAction(provider, action, btn) {
  stopPolling();  // 新的手动调用，先停掉旧轮询
  const payload = collectParams(provider, action);
  const auth = collectAuth(provider);
  payload._auth = auth;
  btn.disabled = true;
  btn.textContent = "调用中…";
  const out = document.getElementById("respOut");
  out.textContent = "请求发送中…\n" + JSON.stringify(payload, null, 2);
  try {
    const data = await callApi(provider, action, payload);
    renderResponse(provider, action, data);
    loadLogs();
    maybeStartPolling(provider, action, data, auth);
  } catch (e) {
    out.textContent = "调用失败: " + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = "调用";
  }
}

// 取视频 URL，兼容三家不同响应结构
function extractVideoUrl(body) {
  if (!body || typeof body !== "object") return null;
  if (body.content && body.content.video_url) return body.content.video_url;
  if (body.result && body.result.content && body.result.content.video_url) return body.result.content.video_url;
  if (body.data && body.data.content && body.data.content.video_url) return body.data.content.video_url;
  return null;
}

function renderResponse(provider, action, data) {
  const out = document.getElementById("respOut");
  const respPart = data.response || {};
  const ok = respPart.ok;
  const badge = ok === true ? '<span class="ok-badge">OK</span>'
    : (ok === false ? '<span class="fail-badge">FAILED</span>' : "");
  const ts = new Date().toLocaleTimeString();
  out.innerHTML = `[${ts}] [${provider} · ${action}] ${badge}\n`;
  out.appendChild(document.createTextNode(JSON.stringify(data, null, 2)));
  const videoUrl = extractVideoUrl(respPart.body || {});
  if (videoUrl) {
    const wrap = el(`<div class="video-preview"><div style="color:#c9d1d9;font-size:12px">video_url 预览：</div><video controls src="${videoUrl}"></video></div>`);
    out.appendChild(wrap);
  }
}

// ---- 创建后自动轮询 ----
// 每个 provider 的创建接口 -> 对应查询接口 + task_id 提取方式
const CREATE_MAP = {
  qianfan: { create: "create_task", query: "query_task",
    taskId: b => (b.data && b.data.task_id) || b.id },
  qianfan_k: { create: "create_", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.id },
  qianfan_v: { create: "create_", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.id },
  vidu: { create: "create_", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.data && b.data.id },
  seedance: { create: "create_task", query: "query_task",
    taskId: b => b.id },
  transfer: { create: "create_video_task", query: "query_video_task",
    taskId: b => b.id },
};

let pollTimer = null;
let pollDeadline = 0;

function setPollStatus(msg, cls) {
  const el2 = document.getElementById("pollStatus");
  el2.textContent = msg;
  el2.className = "poll-status" + (cls ? " " + cls : "");
  document.getElementById("stopPoll").disabled = !pollTimer;
}

function stopPolling(reason) {
  if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; }
  document.getElementById("stopPoll").disabled = true;
  if (reason) setPollStatus(reason);
}

function getStatus(body) {
  if (!body || typeof body !== "object") return "";
  return body.status || (body.data && (body.data.task_status || body.data.status)) ||
    (body.result && body.result.status) || "";
}

function isTerminal(status, body) {
  if (extractVideoUrl(body)) return true;
  return /succeed|success|fail|cancel|expire/i.test(status || "");
}

function maybeStartPolling(provider, action, data, auth) {
  if (!document.getElementById("autoPoll").checked) return;
  const map = CREATE_MAP[provider];
  const isCreate = map && (map.create.endsWith("_") ? action.startsWith(map.create) : action === map.create);
  if (!map || !isCreate) return;
  const respPart = data.response || {};
  if (respPart.ok !== true) return;
  const taskId = map.taskId(respPart.body || {});
  if (!taskId) { setPollStatus("未能从创建响应中解析 task_id，取消轮询", "fail"); return; }
  const interval = Math.max(1, Number(document.getElementById("pollInterval").value) || 5) * 1000;
  const maxMs = Math.max(10, Number(document.getElementById("pollMax").value) || 600) * 1000;
  pollDeadline = Date.now() + maxMs;
  let attempt = 0;

  async function tick() {
    attempt += 1;
    setPollStatus(`轮询中（第 ${attempt} 次）task_id=${taskId} …`);
    let data2;
    try {
      data2 = await callApi(provider, map.query, { task_id: taskId, _auth: auth });
    } catch (e) {
      setPollStatus("轮询请求失败：" + e.message, "fail");
      pollTimer = setTimeout(tick, interval);
      return;
    }
    renderResponse(provider, map.query, data2);
    loadLogs();
    const body = (data2.response || {}).body || {};
    const status = getStatus(body);
    if (isTerminal(status, body)) {
      pollTimer = null;
      const done = extractVideoUrl(body);
      setPollStatus(`任务结束：status=${status || "(已产出视频)"}，共轮询 ${attempt} 次`,
        /fail|cancel|expire/i.test(status) ? "fail" : "done");
      document.getElementById("stopPoll").disabled = true;
      return;
    }
    if (Date.now() >= pollDeadline) {
      pollTimer = null;
      setPollStatus(`已达最长轮询时间，停止（最后状态：${status || "未知"}，共 ${attempt} 次）`, "fail");
      document.getElementById("stopPoll").disabled = true;
      return;
    }
    pollTimer = setTimeout(tick, interval);
  }
  setPollStatus(`创建成功，task_id=${taskId}，${interval / 1000}s 后开始轮询…`);
  document.getElementById("stopPoll").disabled = false;
  pollTimer = setTimeout(tick, interval);
}

// ---- 渲染 provider 面板 ----
function renderProvider(provider) {
  const spec = SCHEMA[provider];
  const authFields = spec.auth.map(a => {
    const id = `auth_${provider}_${a.name}`;
    const hint = a.hint ? `<span class="hint">${a.hint}</span>` : "";
    const cfg = (CONFIG[provider] || {});
    const val = (cfg[a.name] !== undefined && cfg[a.name] !== null) ? cfg[a.name] : (a.default || "");
    // 调用台按需求显性展示凭证，方便核对当前链路和账号配置。
    const type = "text";
    return `<div class="field"><label for="${id}">${a.label}${hint}</label>
      <input id="${id}" type="${type}" value="${val}"></div>`;
  }).join("");
  const authBox = `<div class="auth-box"><h3>鉴权 / 配置（${spec.label}）</h3>
    <div class="grid2">${authFields}</div>
    <div class="hint" style="margin-top:6px">凭证只随请求发送，不会存储到服务器。</div></div>`;

  const cards = Object.keys(spec.actions).map(action => {
    const a = spec.actions[action];
    const fieldsHtml = a.fields.length
      ? a.fields.map(f => renderField(provider, action, f)).join("")
      : '<div class="hint">该接口无需参数。</div>';
    return `<details class="action-card">
      <summary><span><span class="method ${a.method}">${a.method}</span>${a.title}</span>
        <code style="font-size:11px;color:#86909c">${a.path}</code></summary>
      <div class="card-body">${fieldsHtml}
        <button class="run-btn" data-provider="${provider}" data-action="${action}">调用</button>
      </div></details>`;
  }).join("");

  return `<div class="provider-panel" data-provider="${provider}">${authBox}${cards}</div>`;
}

function switchProvider(provider) {
  currentProvider = provider;
  document.querySelectorAll("#providerTabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.provider === provider);
  });
  document.getElementById("panels").innerHTML = renderProvider(provider);
  bindRunButtons();
}

function bindRunButtons() {
  document.querySelectorAll(".run-btn").forEach(btn => {
    btn.onclick = () => runAction(btn.dataset.provider, btn.dataset.action, btn);
  });
}

// ---- 日志列表 ----
async function loadLogs() {
  try {
    const resp = await fetch("/api/logs");
    const data = await resp.json();
    const ul = document.getElementById("logList");
    ul.innerHTML = "";
    (data.files || []).forEach(name => {
      const li = el(`<li>${name}</li>`);
      li.onclick = () => showLog(name);
      ul.appendChild(li);
    });
  } catch (e) { /* ignore */ }
}

async function showLog(name) {
  const enc = name.split("/").map(encodeURIComponent).join("/");
  const resp = await fetch("/api/logs/" + enc);
  const data = await resp.json();
  document.getElementById("logDetail").textContent = JSON.stringify(data, null, 2);
}

// ---- 初始化 ----
async function init() {
  try {
    const resp = await fetch("/api/config");
    CONFIG = await resp.json();
  } catch (e) { CONFIG = {}; }
  const tabs = document.getElementById("providerTabs");
  Object.keys(SCHEMA).forEach((p, i) => {
    const b = el(`<button data-provider="${p}">${SCHEMA[p].label}</button>`);
    b.onclick = () => switchProvider(p);
    tabs.appendChild(b);
  });
  switchProvider("qianfanv3");
  loadLogs();
  document.getElementById("clearResp").onclick = () => {
    document.getElementById("respOut").textContent = "已清空。";
  };
  document.getElementById("refreshLogs").onclick = loadLogs;
  document.getElementById("stopPoll").onclick = () => stopPolling("已手动停止轮询");
}

document.addEventListener("DOMContentLoaded", init);

