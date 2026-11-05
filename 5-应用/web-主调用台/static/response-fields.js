// 返回值只作为文本呈现。保留原值供复制，避免 URL、HTML 或大段内容被改写。
function responseBody(record) {
  if (!record || typeof record !== "object" || !Object.prototype.hasOwnProperty.call(record, "response")) return record;
  const response = record.response;
  return response && typeof response === "object" && Object.prototype.hasOwnProperty.call(response, "body")
    ? response.body : response;
}

function responseValueType(value) {
  return value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
}

function responseValueText(value) {
  return typeof value === "string" ? value : JSON.stringify(value, null, 2) ?? "undefined";
}

function responseFieldPath(parent, key, array) {
  if (array) return `${parent}[${key}]`;
  return /^[A-Za-z_$][\w$]*$/.test(key) ? `${parent}.${key}` : `${parent}[${JSON.stringify(key)}]`;
}

async function copyResponseText(text) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return; } catch (_) { /* 使用本地兼容方式 */ }
  }
  const previousFocus = document.activeElement;
  const input = document.createElement("textarea");
  input.value = text;
  input.readOnly = true;
  input.className = "clipboard-buffer";
  document.body.appendChild(input);
  try {
    input.select();
    if (!document.execCommand("copy")) throw new Error("复制失败");
  } finally {
    input.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

class ResponseFieldsViewer {
  constructor(root) {
    this.root = root;
    this.records = new Map();
    this.source = "latest";
    const role = name => root.querySelector(`[data-role="${name}"]`);
    this.controls = Object.fromEntries(["source", "expand", "collapse", "copy-all", "context", "status", "empty", "table-wrap", "rows"]
      .map(name => [name, role(name)]));
    this.controls.source.onchange = () => this.select(this.controls.source.value);
    this.controls.expand.onclick = () => this.expandAll(true);
    this.controls.collapse.onclick = () => this.expandAll(false);
    this.controls["copy-all"].onclick = () => {
      const record = this.records.get(this.source);
      if (record) this.copy(record.value, "$", this.controls["copy-all"]);
    };
    this.render();
  }

  set(source, record, label) {
    const previous = this.records.get(source);
    this.records.set(source, {
      value: responseBody(record), label,
      expanded: previous?.label === label ? previous.expanded : new Map(),
    });
    if (this.source === source) this.render();
  }

  clear(source, message = "尚无响应") {
    this.records.delete(source);
    this.select(source);
    this.controls.context.textContent = message;
  }

  select(source) {
    this.source = source;
    this.controls.source.value = source;
    this.render();
  }

  expandAll(open) {
    const record = this.records.get(this.source);
    if (!record) return;
    const visit = (value, path) => {
      if (value === null || typeof value !== "object") return;
      record.expanded.set(path, open);
      Object.entries(value).forEach(([key, child]) =>
        visit(child, responseFieldPath(path, key, Array.isArray(value))));
    };
    visit(record.value, "$");
    this.render();
  }

  async copy(value, path, button) {
    const record = this.records.get(this.source);
    const original = button.textContent;
    button.disabled = true;
    try {
      await copyResponseText(responseValueText(value));
      if (this.records.get(this.source) !== record) return;
      this.controls.status.textContent = `已复制 ${path}`;
      button.textContent = "已复制";
      button.classList.add("is-copied");
    } catch (_) {
      this.controls.status.textContent = "复制失败，请选中内容手动复制。";
    } finally {
      setTimeout(() => {
        button.textContent = original;
        button.classList.remove("is-copied");
        button.disabled = button === this.controls["copy-all"] && !this.records.has(this.source);
      }, 1400);
    }
  }

  render() {
    const record = this.records.get(this.source);
    this.controls.rows.replaceChildren();
    this.controls.status.textContent = "";
    this.controls["copy-all"].textContent = "复制完整响应";
    this.controls["copy-all"].classList.remove("is-copied");
    this.controls.context.textContent = record?.label || (this.source === "log" ? "尚未选择日志" : "尚无响应");
    this.controls.empty.hidden = !!record;
    this.controls["table-wrap"].hidden = !record;
    ["expand", "collapse", "copy-all"].forEach(key => { this.controls[key].disabled = !record; });
    if (!record) return;
    const fragment = document.createDocumentFragment();
    const add = (key, value, path, depth) => {
      const type = responseValueType(value);
      const branch = type === "object" || type === "array";
      const entries = branch ? Object.entries(value) : [];
      const expandable = entries.length > 0;
      const open = record.expanded.get(path) ?? depth < 3;
      const row = document.createElement("tr");
      row.dataset.path = path;
      const field = row.insertCell();
      field.className = "response-field-name";
      field.style.setProperty("--field-depth", Math.min(depth, 8));
      const name = document.createElement("div");
      name.className = "response-field-label";
      const toggle = document.createElement(expandable ? "button" : "span");
      toggle.className = "response-field-toggle";
      if (expandable) {
        toggle.type = "button";
        toggle.textContent = open ? "▾" : "▸";
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", `${open ? "收起" : "展开"} ${path}`);
        toggle.onclick = () => {
          record.expanded.set(path, !open);
          this.render();
          // 重绘后保留键盘焦点。
          [...this.controls.rows.children].find(r => r.dataset.path === path)?.querySelector("button")?.focus({ preventScroll: true });
        };
      }
      const keyLabel = document.createElement("code");
      keyLabel.textContent = key;
      name.append(toggle, keyLabel);
      const pathLabel = document.createElement("span");
      pathLabel.className = "response-field-path";
      pathLabel.textContent = path;
      field.append(name, pathLabel);
      const typeCell = row.insertCell();
      typeCell.className = "response-field-type";
      typeCell.textContent = type;
      const content = row.insertCell();
      const text = document.createElement("div");
      text.className = "response-field-value" + (branch ? " is-container" : "");
      text.textContent = branch
        ? type === "array" ? `[ ${entries.length} 项 ]` : `{ ${entries.length} 个字段 }`
        : value === "" ? '""（空字符串）' : responseValueText(value);
      content.appendChild(text);
      const copyCell = row.insertCell();
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "response-field-copy";
      copy.textContent = "复制";
      copy.setAttribute("aria-label", `复制 ${path} 的内容`);
      copy.onclick = () => this.copy(value, path, copy);
      copyCell.appendChild(copy);
      fragment.appendChild(row);
      if (expandable && open) entries.forEach(([childKey, child]) => {
        add(type === "array" ? `[${childKey}]` : childKey, child,
          responseFieldPath(path, childKey, type === "array"), depth + 1);
      });
    };
    add("$", record.value, "$", 0);
    this.controls.rows.appendChild(fragment);
  }
}
