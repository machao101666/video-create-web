"""从 Vidu 官网 SSR 文档块提取字段；包含服务端流式输出的完整隐藏正文。"""
import json
import re
from pathlib import Path
from lxml import html

ROOT = Path(__file__).resolve().parents[1] / '3-文档/官方文档缓存/full-audit-2026-10-30'

def text(node):
    return '\n'.join(x.strip() for x in node.itertext() if x.strip())

def is_row(node):
    return node.tag in ['div','details'] and 'border-t' in (node.get('class') or '').split() and bool(node.xpath('./div/code|./summary//div/code'))

def field(node):
    header = node.xpath('./div[code]|./summary//div[code]')[0]
    spans = header.xpath('./span')
    result = {'name': text(header.xpath('./code')[0]), 'type': text(spans[0]) if spans else '',
              'required': bool(header.xpath('./span[@aria-label="必填"]'))}
    desc = node.xpath('./div[contains(concat(" ",normalize-space(@class)," ")," mt-1 ")]|./summary//div[contains(concat(" ",normalize-space(@class)," ")," mt-1 ")]')
    result['description'] = text(desc[0]) if desc else ''
    for meta in node.xpath('./div[span and code]'):
        key = text(meta.xpath('./span')[0])
        values = [text(c) for c in meta.xpath('./code')]
        if '枚举' in key: result['enum'] = values
        if '默认' in key: result['default'] = values[0] if values else None
        if '示例' in key: result['example'] = values[0] if values else None
    nested = [n for n in node.iterdescendants() if is_row(n)]
    result['children'] = [field(n) for n in nested if next((p for p in n.iterancestors() if is_row(p)), None) is node]
    return result

records = []
for page in json.loads((ROOT / 'vidu-index.json').read_text()):
    path = ROOT / 'vidu' / (page['id'] + '.html')
    if not path.exists(): continue
    raw = path.read_text()
    doc = html.fromstring(raw)
    # React 流式 SSR 将正文放在 S:*，并用 RS/RC/RR 命令替换 P:*/B:* 占位符。
    # 只移动已取得的 DOM 数据，不执行网站脚本。
    for operation, first, second in re.findall(r'\$(RS|RC|RR)\("([^"]+)","([^"]+)"', raw):
        source_id, target_id = (first, second) if operation == 'RS' else (second, first)
        source = doc.xpath('//*[@id=$id]', id=source_id)
        target = doc.xpath('//*[@id=$id]', id=target_id)
        if source and target:
            for child in list(source[0]): target[0].addprevious(child)
            source[0].drop_tree()
            target[0].drop_tree()
    endpoints = []
    for section in doc.xpath('//section[@id]'):
        method = section.xpath('.//*[@data-method]')
        paths = section.xpath('.//code[@title]')
        if not method or not paths: continue
        entry = {'id': section.get('id'), 'method': method[0].get('data-method'), 'path': paths[0].get('title'), 'parameters': {}}
        for kind in ['headers','body-params','query-params','path-params']:
            headings = doc.xpath('//*[@id=$id]', id=section.get('id') + '-api-' + kind)
            if not headings: continue
            container = headings[0].getnext()
            if container is None: continue
            rows = [n for n in container.iter() if is_row(n)]
            top = [n for n in rows if not any(is_row(p) for p in n.iterancestors())]
            entry['parameters'][kind] = [field(n) for n in top]
        endpoints.append(entry)
    if not endpoints:
        methods = [n for n in doc.xpath('//*[@data-method]') if n.getparent().xpath('./code[@title]')]
        if methods:
            method = methods[0]
            entry = {'id':'default','method':method.get('data-method'),
                     'path':method.getparent().xpath('./code[@title]')[0].get('title'),'parameters':{}}
            for kind in ['headers','body-params','query-params','path-params']:
                headings=doc.xpath('//*[@id=$id]',id='api-'+kind)
                if not headings or headings[0].getnext() is None:continue
                rows=[n for n in headings[0].getnext().iter() if is_row(n)]
                entry['parameters'][kind]=[field(n) for n in rows if not any(is_row(p) for p in n.iterancestors())]
            endpoints.append(entry)
    records.append({'id': page['id'], 'url': page['url'], 'endpoints': endpoints})
(ROOT / 'vidu-contracts.json').write_text(json.dumps(records, ensure_ascii=False, indent=2))
for page in records:
    if 'video-models' in page['id'] or 'task-management' in page['id']:
        print(page['id'], [(e['id'], len(e['parameters'].get('body-params', []))) for e in page['endpoints']])
