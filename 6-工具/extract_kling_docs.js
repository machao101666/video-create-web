// 解析官网静态文档模块。VM 中无网络、进程或文件 API；只求值文档数据及其纯函数。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { resolve } from 'node:path';
const root = resolve(import.meta.dir, '../3-文档/官方文档缓存/full-audit-2026-10-30');
const rows = JSON.parse(readFileSync(root + '/kling-api-modules.json', 'utf8'));
const dependencies = ['kling-4-params-Crel4J22.js', 'query-task-endpoints-BaBh8lnN.js'];
function wrap(file) {
  if (!/^[\w-]+\.js$/.test(file)) throw new Error('Invalid static document filename');
  let source = readFileSync(root + '/kling-assets/' + file, 'utf8');
  source = source.replace(/import\{([^}]+)\}from"\.\/([^"]+)";/g, (_, names, name) => {
    if (!dependencies.includes(name)) throw new Error('Unexpected dependency: ' + name);
    const bindings = names.split(',').map(n => n.trim().replace(/\s+as\s+/, ':')).join(',');
    return `const {${bindings}} = __deps[${JSON.stringify(name)}];`;
  });
  source = source.replace(/export\{([^}]+)\};?\s*$/, (_, names) => {
    const exports = names.split(',').map(n => {
      const [local, alias] = n.trim().split(/\s+as\s+/);
      return `${alias || local}:${local}`;
    }).join(',');
    return `return {${exports}};`;
  });
  return `(()=>{${source}})()`;
}
const prelude = 'const __deps = {};\n' + dependencies.map(file => `__deps[${JSON.stringify(file)}]=${wrap(file)};`).join('\n');
mkdirSync(root + '/kling', { recursive: true });
const summary = [];
for (const row of rows) {
  const json = runInNewContext(`${prelude}\nJSON.stringify(${wrap(row.file)}.apiData)`, {}, { timeout: 1000 });
  const data = JSON.parse(json);
  const filename = row.route.replaceAll('/', '__') + '.json';
  writeFileSync(root + '/kling/' + filename, JSON.stringify({ url: 'https://klingai.com/document-api/' + row.route, ...data }, null, 2));
  summary.push({ route: row.route, file: filename, endpoints: data.endpoints.map(e => ({ id: e.id, method: e.method, path: e.path })) });
}
writeFileSync(root + '/kling-index.json', JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ pages: summary.length, endpoints: summary.reduce((n, r) => n + r.endpoints.length, 0), videoPages: summary.filter(r => r.route.startsWith('api/video/')).length }));

// 官网额外提供的 Markdown 文档模块（鉴权、回调、错误码等），同样只解析静态数据。
const navigation = readFileSync(root + '/kling-assets/DocumentNavigation-CriApzUj.js', 'utf8');
const markdown = [];
for (const m of navigation.matchAll(/"(\/src\/docs\/[^" ]+\/zh.md)":.{0,200}?import\("\.\/([^" ]+)"\)\),\[\],import.meta.url\).then\(_=>_.default\)/g)) {
  if (!m[1].includes('get-started')) continue;
  const value = runInNewContext(wrap(m[2]), {}, { timeout: 1000 }).default;
  if (typeof value !== 'string') throw new Error('Markdown module is not a string');
  const route=m[1].replace('/src/docs/','').replace('/zh.md','');
  const file=route.replaceAll('/','__')+'.md';
  writeFileSync(root+'/kling/'+file,value);
  markdown.push({url:'https://klingai.com/document-api/'+route,file,asset:m[2],chars:value.length});
}
writeFileSync(root+'/kling-markdown-index.json',JSON.stringify(markdown,null,2));
