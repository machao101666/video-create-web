// 渲染 schema 驱动的表单，收集参数并调用后端，回显请求/响应，并落盘 log。
let currentProvider = "qianfan";
let CONFIG = {};
let currentSource = NAVIGATION[0].id;
let currentSection = NAVIGATION[0].sections[0].id;
let currentFeature = "all";
const drafts = new Map();
const credentials = new Map();
const lastSections = new Map();
let requestGeneration = 0;
let logsGeneration = 0;
let logDetailGeneration = 0;
let responseFieldsViewer = null;
let verifiedCatalog = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function selectedSection() {
  return NAVIGATION.find(s => s.id === currentSource).sections.find(s => s.id === currentSection);
}

function sectionActions(section = selectedSection()) {
  const actions = SCHEMA[section.provider]?.actions || {};
  return Object.keys(actions).filter(key => {
    if (section.actions && !section.actions.includes(key)) return false;
    const model = actions[key].fields.find(f => f.name === "model" && f.options);
    return !section.models || !model || model.options.some(m => section.models.includes(m));
  });
}

function featureFor(action) {
  const documented = SCHEMA[currentProvider]?.actions[action]?.feature;
  if (documented) return documented;
  return NAVIGATION_FEATURES.find(f => f.actions?.includes(action))?.id || "other";
}

function draftKey() {
  return `${currentSource}/${currentSection}`;
}

function saveDraft() {
  const panel = document.getElementById("panels");
  if (!panel.querySelector(".provider-panel")) return;
  const values = [...panel.querySelectorAll("input, textarea, select")].filter(n => n.id)
    .map(n => [n.id, n.value]);
  const content = [...panel.querySelectorAll(".content-editor")].map(box => [box.id,
    [...box.querySelectorAll(".content-row")].map(row => ({
      type: row.dataset.ctype, value: row.querySelector(".c-value").value,
      role: row.querySelector(".c-role")?.value,
    }))]);
  const open = [...panel.querySelectorAll("details[open]")].map(n => n.dataset.action);
  drafts.set(draftKey(), { values, content, open });
  if (SCHEMA[currentProvider]) credentials.set(currentProvider, collectAuth(currentProvider));
}

function restoreDraft() {
  const draft = drafts.get(draftKey());
  for (const [id, value] of draft?.values || []) {
    const node = document.getElementById(id);
    if (node && !id.startsWith("auth_")) node.value = value;
  }
  for (const [id, rows] of draft?.content || []) {
    if (!document.getElementById(id)) continue;
    for (const row of rows) {
      addContentRow(id, row.type);
      const node = document.getElementById(id).lastElementChild;
      node.querySelector(".c-value").value = row.value;
      if (node.querySelector(".c-role")) node.querySelector(".c-role").value = row.role;
    }
    if (document.getElementById(`${id}_mode`)) syncContentMode(id);
  }
  document.querySelectorAll(".action-card").forEach(n => {
    n.open = draft?.open.includes(n.dataset.action) || false;
  });
}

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
    return `<div class="field-note">${escapeHtml(f.hint)}</div>`;
  }
  const id = fieldId(provider, action, f.name);
  const hint = f.hint ? `<span class="hint">${escapeHtml(f.hint)}</span>` : "";
  const req = f.required ? ' <b style="color:#dc2626">*</b>' : "";
  let control = "";
  if (f.type === "textarea") {
    control = `<textarea id="${id}" data-name="${f.name}" data-type="${f.type}">${escapeHtml(f.default)}</textarea>`;
  } else if (f.type === "number") {
    const bounds = ["min", "max", "step"].filter(k => f[k] !== undefined)
      .map(k => ` ${k}="${escapeHtml(f[k])}"`).join("");
    control = `<input id="${id}" data-name="${f.name}" data-type="number" type="number" value="${escapeHtml(f.default)}"${bounds}>`;
  } else if (f.type === "bool") {
    control = `<select id="${id}" data-name="${f.name}" data-type="bool">
      <option value="">不传（用默认）</option>
      <option value="true">true</option>
      <option value="false">false</option></select>`;
  } else if (f.type === "select") {
    const opts = f.options.map(o => `<option value="${escapeHtml(o)}" ${o === (f.default || "") ? "selected" : ""}>${o === "" ? "（不传）" : escapeHtml(o)}</option>`).join("");
    control = `<select id="${id}" data-name="${f.name}" data-type="select">${opts}</select>`;
  } else if (f.type === "list") {
    const placeholder = f.separator === "newline" ? "每行一个（URL 或完整 Base64），仅按换行分隔" : "逗号或换行分隔";
    control = `<textarea id="${id}" data-name="${f.name}" data-type="list" placeholder="${placeholder}"></textarea>`;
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
      dl = `<datalist id="${dlid}">${f.datalist.map(d => `<option value="${escapeHtml(d)}">`).join("")}</datalist>`;
    }
    control = `<input id="${id}" data-name="${f.name}" data-type="text" type="text" value="${escapeHtml(f.default)}"${listAttr}>${dl}`;
  }
  return `<div class="field"><label for="${id}">${escapeHtml(f.label)}${req}${hint}</label>${control}${renderFieldDocumentation(f)}</div>`;
}

function renderFieldDocumentation(f) {
  if (!f.documentation) return "";
  const describe = (node, path) => {
    const description = node.description?.zh || node.description?.en || node.description || "";
    const notes = (node.notes || []).map(n => n.zh || n.en || n).join("\n");
    const constraints = [
      node.enum?.length ? `枚举：${JSON.stringify(node.enum)}` : "",
      node.default !== undefined ? `默认值：${JSON.stringify(node.default)}` : "",
      node.minimum !== undefined ? `最小值：${node.minimum}` : "",
      node.maximum !== undefined ? `最大值：${node.maximum}` : "",
      node.example !== undefined ? `示例：${JSON.stringify(node.example)}` : "",
    ].filter(Boolean).join("\n");
    return `${path} · ${node.type || ""}${node.required ? " · 必填（条件见说明）" : ""}\n${description}${notes ? "\n" + notes : ""}${constraints ? "\n" + constraints : ""}` +
      (node.children || []).map(child => "\n\n" + describe(child, `${path}.${child.name}`)).join("");
  };
  return `<details class="parameter-doc"><summary>字段说明${f.documentation.children?.length ? " / 子字段" : ""}</summary><pre>${escapeHtml(describe(f.documentation, f.documentation.name))}</pre></details>`;
}

// ---- content 节点编辑器 ----
function renderContentField(provider, action, f) {
  const boxId = `content_${provider}_${action}`;
  const req = f.required ? ' <b style="color:#dc2626">*</b>' : "";
  return `<div class="field">
    <label>${escapeHtml(f.label)}${req}<span class="hint">${escapeHtml(f.hint)}</span></label>
    <select id="${boxId}_mode" class="content-mode" aria-label="${action} 内容编辑方式" onchange="changeContentMode('${boxId}',this.value)"><option value="builder">逐项添加</option><option value="json">完整 JSON</option></select>
    <div class="content-editor" id="${boxId}" data-name="${f.name}" data-type="content" data-provider="${provider}" data-action="${action}"></div>
    <textarea id="${boxId}_json" class="content-raw" hidden placeholder="完整 content JSON，保留所有嵌套字段"></textarea>
    <div id="${boxId}_buttons" class="content-buttons">${(f.contentTypes || ["text","image_url","video_url","audio_url"]).map(type =>
      `<button type="button" class="btn-mini" onclick="addContentRow('${boxId}','${type}')">+ ${{text:"文本",image_url:"图片",video_url:"视频",audio_url:"音频",draft_task:"样片ID"}[type]}</button>`).join(" ")}</div>
    <span id="${boxId}_error" class="content-error" role="status"></span>
    ${renderFieldDocumentation(f)}
  </div>`;
}

const ROLE_MAP = {
  text: [],
  image_url: ["first_frame", "last_frame", "reference_image"],
  video_url: ["reference_video", "base_video"],
  audio_url: ["reference_audio"],
  draft_task: [],
};

function addContentRow(boxId, type) {
  const box = document.getElementById(boxId);
  const field = SCHEMA[box.dataset.provider]?.actions[box.dataset.action]?.fields.find(f => f.type === "content");
  const roles = field?.roles?.[type] || ROLE_MAP[type];
  const roleSel = roles.length
    ? `<select class="c-role">${roles.map(r => `<option value="${escapeHtml(r)}">${r ? escapeHtml(r) : "（不传 role）"}</option>`).join("")}</select>`
    : `<span style="font-size:12px;color:#86909c">无 role</span>`;
  const ph = field?.placeholders?.[type] || (type === "text" ? "提示词文本" : type === "draft_task" ? "样片任务 ID" : "素材 URL / 文档支持的素材 ID");
  const row = el(`<div class="content-row" data-ctype="${type}">
    <span style="font-size:12px;padding-top:8px">${type}</span>
    ${roleSel}
    <textarea class="c-value" placeholder="${escapeHtml(ph)}"></textarea>
    <button type="button" class="btn-mini btn-del" title="删除">✕</button>
  </div>`);
  row.querySelector(".btn-del").onclick = () => row.remove();
  box.appendChild(row);
}

function collectContent(boxId) {
  if (document.getElementById(`${boxId}_mode`)?.value === "json") {
    const raw = document.getElementById(`${boxId}_json`).value.trim();
    if (!raw) return [];
    try { return JSON.parse(raw); } catch (_) { throw new Error("content 不是有效 JSON"); }
  }
  return collectContentRows(boxId);
}

function collectContentRows(boxId) {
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
    } else if (type === "draft_task") {
      nodes.push({ type, draft_task: { id: value } });
    } else {
      const node = { type: type };
      if (role) node.role = role;
      node[type] = { url: value };
      nodes.push(node);
    }
  });
  return nodes;
}

function syncContentMode(boxId) {
  const json = document.getElementById(`${boxId}_mode`).value === "json";
  document.getElementById(boxId).hidden = json;
  document.getElementById(`${boxId}_buttons`).hidden = json;
  document.getElementById(`${boxId}_json`).hidden = !json;
}

function changeContentMode(boxId, mode) {
  const input = document.getElementById(`${boxId}_json`);
  const error = document.getElementById(`${boxId}_error`);
  error.textContent = "";
  if (mode === "json") input.value = JSON.stringify(collectContentRows(boxId), null, 2);
  else if (input.value.trim()) {
    try {
      const rows = JSON.parse(input.value);
      const box = document.getElementById(boxId);
      const field = SCHEMA[box.dataset.provider].actions[box.dataset.action].fields.find(f => f.type === "content");
      const allowed = field.contentTypes || Object.keys(ROLE_MAP);
      if (!Array.isArray(rows) || rows.some(row => !row || !allowed.includes(row.type) ||
        Object.keys(row).some(k => !["type","role",row.type].includes(k)) ||
        (row.role && !(field.roles?.[row.type] || ROLE_MAP[row.type] || []).includes(row.role)) ||
        (row.type === "text" ? typeof row.text !== "string" || row.role !== undefined :
          !row[row.type] || typeof row[row.type][row.type === "draft_task" ? "id" : "url"] !== "string" ||
          Object.keys(row[row.type]).some(k => k !== (row.type === "draft_task" ? "id" : "url"))))) {
        throw new Error("包含扩展字段，请继续使用完整 JSON 编辑，以保留原内容。");
      }
      box.replaceChildren();
      for (const row of rows) {
        addContentRow(boxId, row.type);
        const node = box.lastElementChild;
        node.querySelector(".c-value").value = row.type === "text" ? row.text : row[row.type]?.[row.type === "draft_task" ? "id" : "url"] || "";
        if (node.querySelector(".c-role")) node.querySelector(".c-role").value = row.role || "";
      }
    } catch (e) {
      document.getElementById(`${boxId}_mode`).value = "json";
      error.textContent = e.message;
    }
  }
  syncContentMode(boxId);
}

// ---- 收集某个 action 的所有参数 ----
function collectParams(provider, action) {
  const spec = SCHEMA[provider].actions[action];
  const payload = {};
  spec.fields.forEach(f => {
    if (f.type === "content") {
      const arr = collectContent(`content_${provider}_${action}`);
      if (Array.isArray(arr) ? arr.length : arr != null) payload[f.name] = arr;
      return;
    }
    const node = document.getElementById(fieldId(provider, action, f.name));
    if (!node) return;
    let v = node.value;
    if (v === "" || v === null) return;
    if (f.type === "number" || (f.type === "select" && ["integer","int","long","number","float","double"].includes(f.valueType))) {
      const n = Number(v);
      if (!Number.isFinite(n)) throw new Error(`${f.label} 必须是数字`);
      if (["integer","int","long"].includes(f.valueType) && !Number.isInteger(n)) throw new Error(`${f.label} 必须是整数`);
      payload[f.name] = n;
    } else if (f.type === "bool") {
      payload[f.name] = (v === "true");
    } else if (f.type === "list") {
      const items = v.split(f.separator === "newline" ? /\r?\n/ : /[\n,]/).map(s => s.trim()).filter(Boolean);
      if (items.length) payload[f.name] = items;
    } else if (f.type === "json") {
      try { payload[f.name] = JSON.parse(v); } catch (e) { throw new Error(`${f.label} 不是有效 JSON`); }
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
  let payload;
  try { payload = collectParams(provider, action); }
  catch (e) {
    document.getElementById("respOut").textContent = "参数错误: " + e.message;
    responseFieldsViewer?.clear("latest", "参数错误: " + e.message);
    return;
  }
  const auth = collectAuth(provider);
  payload._auth = auth;
  const navigation = { source: currentSource, section: currentSection };
  payload._navigation = navigation;
  const generation = requestGeneration;
  btn.disabled = true;
  btn.textContent = "调用中…";
  const out = document.getElementById("respOut");
  out.textContent = "请求发送中…\n" + JSON.stringify(payload, null, 2);
  responseFieldsViewer?.clear("latest", "请求发送中…");
  try {
    const data = await callApi(provider, action, payload);
    if (generation !== requestGeneration) return;
    renderResponse(provider, action, data);
    loadLogs();
    maybeStartPolling(provider, action, data, auth, navigation, generation, payload);
  } catch (e) {
    if (generation === requestGeneration) {
      out.textContent = "调用失败: " + e.message;
      responseFieldsViewer?.clear("latest", "调用失败: " + e.message);
    }
  } finally {
    btn.disabled = false;
    btn.textContent = "调用";
  }
}

// 视频 URL 仅用于判断任务终态，不渲染媒体预览。
function extractVideoUrl(body) {
  if (!body || typeof body !== "object") return null;
  const creation = Array.isArray(body.creations) && body.creations.find(c => c?.url || c?.watermarked_url);
  if (creation) return creation.url || creation.watermarked_url;
  if (body.content && body.content.video_url) return body.content.video_url;
  if (body.content && body.content.url) return body.content.url;
  if (body.task && body.task.content && body.task.content.url) return body.task.content.url;
  if (body.result && body.result.content && body.result.content.video_url) return body.result.content.video_url;
  if (body.result && body.result.content && body.result.content.url) return body.result.content.url;
  if (body.data && body.data.content && body.data.content.video_url) return body.data.content.video_url;
  if (body.data && body.data.content && body.data.content.url) return body.data.content.url;
  if (body.data && body.data.task && body.data.task.content && body.data.task.content.url) return body.data.task.content.url;
  return null;
}

function renderResponse(provider, action, data) {
  const out = document.getElementById("respOut");
  const respPart = data.response || {};
  const ok = respPart.ok;
  const badge = ok === true ? '<span class="ok-badge">OK</span>'
    : (ok === false ? '<span class="fail-badge">FAILED</span>' : "");
  const ts = new Date().toLocaleTimeString();
  out.innerHTML = `[${ts}] [${escapeHtml(provider)} · ${escapeHtml(action)}] ${badge}\n`;
  out.appendChild(document.createTextNode(JSON.stringify(data, null, 2)));
  responseFieldsViewer?.set("latest", data, `${provider} · ${action}`);
}

// ---- 创建后自动轮询 ----
// 每个 provider 的创建接口 -> 对应查询接口 + task_id 提取方式
const CREATE_MAP = {
  qianfan: { create: ["create_fire_task", "create_fire2_task"], query: "query_task",
    taskId: b => (b.data && b.data.task_id) || b.id },
  qianfanv3: { create: "create_task", query: "query_task",
    taskId: b => b.id || (b.data && b.data.task_id) },
  qianfan_k: { create: "create_", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.id },
  qianfan_v: { create: "create_", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.id },
  vidu: { create: "create_", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.data && b.data.id },
  seedance: { create: "create_task", query: "query_task",
    taskId: b => b.id },
  qianfan_k40: { create: ["create_text_to_video", "create_image_to_video", "create_omni_video"], query: "query_tasks",
    taskId: b => b.task_id || b.id || b.data?.task_id || b.data?.id || b.data?.[0]?.id },
  qianfan_v4_old: { create: "create_task", query: "query_task",
    taskId: b => (b.data && b.data.task_id) || b.task_id || b.id },
  qianfan_v4_new: { create: "create_task", query: "query_task",
    taskId: b => b.task_id || (b.data && b.data.task_id) || b.id },
  minimax: { create: "create_task", query: "query_task",
    taskId: b => b.task_id || (b.task && b.task.id) || b.id },
  miaoxiang: { create: "create_video_task", query: "query_video_task",
    taskId: b => b.data?.task_id || b.task_id || b.id },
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
  requestGeneration += 1;
  if (pollTimer) { clearTimeout(pollTimer); pollTimer = null; }
  document.getElementById("stopPoll").disabled = true;
  if (reason) setPollStatus(reason);
}

function getStatus(body) {
  if (!body || typeof body !== "object") return "";
  const direct = body.status || body.state || body.task_status || (body.task && body.task.status) ||
    (body.data && (body.data.task_status || body.data.status)) ||
    (body.result && (body.result.status || body.result.task_status)) || "";
  if (direct) return direct;
  const items = Array.isArray(body) ? body : body.tasks || body.items || body.data?.tasks || body.data?.items || (Array.isArray(body.data) ? body.data : []);
  return items.length ? getStatus(items[0]) : "";
}

function isTerminal(status, body) {
  if (extractVideoUrl(body)) return true;
  return /succeed|success|fail|cancel|expire/i.test(status || "");
}

function maybeStartPolling(provider, action, data, auth, navigation, generation, createdPayload) {
  if (!document.getElementById("autoPoll").checked) return;
  const declared = SCHEMA[provider]?.actions[action]?.poll;
  const map = declared ? { create: action, query: declared.action,
    taskId: b => b.task_id || b.id || b.data?.task_id || b.data?.id || b.task?.id }
    : verifiedCatalog?.providers[provider] ? null : CREATE_MAP[provider];
  const isCreate = map && (Array.isArray(map.create) ? map.create.includes(action)
    : map.create.endsWith("_") ? action.startsWith(map.create) : action === map.create);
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
    if (generation !== requestGeneration) return;
    if (Date.now() >= pollDeadline) {
      stopPolling("已达最长轮询时间");
      return;
    }
    attempt += 1;
    setPollStatus(`轮询中（第 ${attempt} 次）task_id=${taskId} …`);
    let data2;
    try {
      const query = { [declared?.parameter || "task_id"]: taskId, _auth: auth, _navigation: navigation };
      const queryModel = declared?.model || createdPayload?.model;
      if (SCHEMA[provider].actions[map.query]?.fields.some(f => f.name === "model") && queryModel) {
        query.model = queryModel;
      }
      data2 = await callApi(provider, map.query, query);
      if (generation !== requestGeneration) return;
    } catch (e) {
      if (generation !== requestGeneration) return;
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

// provider -> config.json 中取默认凭证的段名（不同 provider 可共用同一套 key）
const CONFIG_ALIAS = { qianfanv3: "qianfan", qianfan_k40: "qianfan", qianfan_k: "qianfan", qianfan_v: "qianfan",
  qianfan_v4_old: "qianfan", qianfan_v4_new: "qianfan" };

// ---- 渲染 provider 面板 ----
function renderProvider(provider) {
  const spec = SCHEMA[provider];
  if (!spec) return '<div class="empty-state">当前系列尚未配置，等待补充接口定义。</div>';
  const cfgKey = CONFIG_ALIAS[provider] || provider;
  const authFields = spec.auth.map(a => {
    const id = `auth_${provider}_${a.name}`;
    const hint = a.hint ? `<span class="hint">${escapeHtml(a.hint)}</span>` : "";
    const cfg = (CONFIG[cfgKey] || {});
    const cached = credentials.get(provider);
    const val = cached ? (cached[a.name] ?? "") : (cfg[a.name] ?? a.default ?? "");
    return `<div class="field"><label for="${id}">${escapeHtml(a.label)}${hint}</label>
      <input id="${id}" type="text" autocomplete="off" value="${escapeHtml(val)}"></div>`;
  }).join("");
  const authBox = `<div class="auth-box"><h3>鉴权 / 配置（${spec.label}）</h3>
    <div class="grid2">${authFields}</div>
    <div class="hint" style="margin-top:6px">草稿与凭证仅在当前页面内存中保留，刷新页面后清除；凭证随调用发送至后端。</div></div>`;

  const section = selectedSection();
  const cards = sectionActions().map(action => {
    const a = spec.actions[action];
    const docsLink = a.docs && /^https?:\/\//i.test(a.docs)
      ? `<div class="section-docs"><a href="${escapeHtml(a.docs)}" target="_blank" rel="noopener noreferrer">查看此接口官方文档</a></div>` : "";
    const fieldsHtml = a.fields.length
      ? a.fields.map(f => {
        if (f.name === "model" && f.options && section.models) {
          const options = f.options.filter(m => section.models.includes(m));
          f = { ...f, options, default: options.includes(f.default) ? f.default : options[0] };
        }
        return renderField(provider, action, f);
      }).join("")
      : '<div class="hint">该接口无需参数。</div>';
    return `<details class="action-card" data-action="${action}" data-feature="${featureFor(action)}">
      <summary><span><span class="method ${a.method}">${a.method}</span>${escapeHtml(a.title)}</span>
        <code style="font-size:11px;color:#86909c">${escapeHtml(a.path)}</code></summary>
      <div class="card-body">${docsLink}${a.hint ? `<div class="field-note">${escapeHtml(a.hint)}</div>` : ""}${fieldsHtml}
        <button class="run-btn" data-provider="${provider}" data-action="${action}">调用</button>
      </div></details>`;
  }).join("");

  return `<div class="provider-panel" data-provider="${provider}">${authBox}${cards}</div>`;
}

function switchProvider(source, sectionId) {
  saveDraft();
  stopPolling("导航已切换，轮询已停止");
  currentSource = source;
  const sourceSpec = NAVIGATION.find(s => s.id === source);
  currentSection = sectionId || lastSections.get(source) || sourceSpec.sections[0].id;
  lastSections.set(source, currentSection);
  currentProvider = selectedSection().provider;
  currentFeature = "all";
  document.querySelectorAll("#providerTabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.source === source);
  });
  const tabs = document.getElementById("sectionTabs");
  tabs.replaceChildren();
  sourceSpec.sections.forEach(section => {
    const button = document.createElement("button");
    button.textContent = section.label;
    button.classList.toggle("active", section.id === currentSection);
    button.onclick = () => switchProvider(source, section.id);
    tabs.appendChild(button);
  });
  const docs = document.getElementById("sectionDocs");
  const section = selectedSection();
  docs.textContent = `${section.label} · 官方文档：`;
  if (section.docs && /^https?:\/\//i.test(section.docs)) {
    const link = document.createElement("a");
    link.href = section.docs;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "查看文档";
    docs.appendChild(link);
  } else docs.appendChild(document.createTextNode("待配置"));
  document.getElementById("panels").innerHTML = renderProvider(currentProvider);
  restoreDraft();
  const features = document.getElementById("featureTabs");
  features.replaceChildren();
  const available = sectionActions();
  NAVIGATION_FEATURES.filter(f => f.id === "all" || available.some(a => featureFor(a) === f.id)).forEach(f => {
    const button = document.createElement("button");
    button.textContent = f.label;
    button.dataset.feature = f.id;
    button.classList.toggle("active", f.id === "all");
    button.onclick = () => {
      currentFeature = f.id;
      features.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === button));
      document.querySelectorAll(".action-card").forEach(card => {
        card.hidden = currentFeature !== "all" && card.dataset.feature !== currentFeature;
      });
      stopPolling("功能已切换，轮询已停止");
    };
    features.appendChild(button);
  });
  bindRunButtons();
}

function bindRunButtons() {
  document.querySelectorAll(".run-btn").forEach(btn => {
    btn.onclick = () => runAction(btn.dataset.provider, btn.dataset.action, btn);
  });
}

// ---- 日志列表 ----
async function loadLogs() {
  const generation = ++logsGeneration;
  try {
    const params = new URLSearchParams({
      source: document.getElementById("logSource").value,
      section: document.getElementById("logSection").value,
    });
    const resp = await fetch(`/api/logs?${params}`);
    const data = await resp.json();
    if (generation !== logsGeneration) return;
    const ul = document.getElementById("logList");
    ul.innerHTML = "";
    (data.files || []).forEach(name => {
      const li = document.createElement("li");
      li.textContent = name;
      li.onclick = () => showLog(name);
      ul.appendChild(li);
    });
  } catch (e) { /* ignore */ }
}

async function showLog(name) {
  const generation = ++logDetailGeneration;
  const enc = name.split("/").map(encodeURIComponent).join("/");
  const detail = document.getElementById("logDetail");
  detail.textContent = "日志读取中…";
  responseFieldsViewer?.clear("log", "日志读取中…");
  try {
    const resp = await fetch("/api/logs/" + enc);
    const data = await resp.json();
    if (generation !== logDetailGeneration) return;
    detail.textContent = JSON.stringify(data, null, 2);
    responseFieldsViewer?.set("log", data, name);
  } catch (e) {
    if (generation !== logDetailGeneration) return;
    detail.textContent = "日志读取失败: " + e.message;
    responseFieldsViewer?.set("log", { error: detail.textContent }, name);
  }
}

function populateLogSections(sourceValue, selectedValue = "") {
  const sectionFilter = document.getElementById("logSection");
  if (!sectionFilter) return;
  const sections = NAVIGATION
    .filter(source => !sourceValue || source.id === sourceValue)
    .flatMap(source => source.sections.map(section => ({
      source: source.id,
      sourceLabel: source.label,
      id: section.id,
      label: section.label,
    })));
  sectionFilter.replaceChildren(new Option("全部系列", ""));
  sections.forEach(section => {
    const option = new Option(
      sourceValue ? section.label : `${section.sourceLabel} / ${section.label}`,
      section.id,
    );
    option.dataset.source = section.source;
    sectionFilter.add(option);
  });
  const hasSelected = sections.some(section => section.id === selectedValue);
  sectionFilter.value = hasSelected ? selectedValue : "";
}

// ---- 初始化 ----
async function init() {
  responseFieldsViewer = new ResponseFieldsViewer(document.getElementById("responseFields"));
  try {
    const response = await fetch("/api/catalog");
    if (!response.ok) throw new Error("读取官网核验目录失败");
    verifiedCatalog = await response.json();
    for (const [provider, spec] of Object.entries(verifiedCatalog.providers)) SCHEMA[provider].actions = spec.actions;
    for (const source of NAVIGATION) {
      if (verifiedCatalog.sections[source.id]) source.sections = verifiedCatalog.sections[source.id];
    }
  } catch (e) {
    document.getElementById("panels").textContent = "接口目录加载失败，请刷新页面：" + e.message;
    return;
  }
  try {
    const resp = await fetch("/api/config");
    CONFIG = await resp.json();
  } catch (e) { CONFIG = {}; }
  const tabs = document.getElementById("providerTabs");
  NAVIGATION.forEach(source => {
    const b = document.createElement("button");
    b.textContent = source.label;
    b.dataset.source = source.id;
    b.onclick = () => switchProvider(source.id);
    tabs.appendChild(b);
  });
  const sourceFilter = document.getElementById("logSource");
  const sectionFilter = document.getElementById("logSection");
  sourceFilter.add(new Option("全部来源", ""));
  NAVIGATION.forEach(source => {
    sourceFilter.add(new Option(source.label, source.id));
  });
  populateLogSections("");
  sourceFilter.onchange = () => {
    populateLogSections(sourceFilter.value, sectionFilter.value);
    loadLogs();
  };
  sectionFilter.onchange = loadLogs;
  switchProvider(NAVIGATION[0].id);
  loadLogs();
  document.getElementById("clearResp").onclick = () => {
    document.getElementById("respOut").textContent = "已清空。";
    responseFieldsViewer?.clear("latest", "已清空。");
  };
  document.getElementById("refreshLogs").onclick = loadLogs;
  document.getElementById("stopPoll").onclick = () => stopPolling("已手动停止轮询");
}

document.addEventListener("DOMContentLoaded", init);
