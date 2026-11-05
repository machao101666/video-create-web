"""只抓取官网文档页面与文档资源；不调用任何模型/素材业务接口。"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urldefrag

from lxml import html
import requests

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / '3-文档/官方文档缓存/full-audit-2026-10-30'

def text(node):
    return '\n'.join(part.strip() for part in node.itertext() if part.strip())

def cls(node, name):
    return node.xpath('./*[contains(concat(" ", normalize-space(@class), " "), " ' + name + ' ")]')

def param(node):
    title = cls(node, 'api-param-list-item-title')
    names = cls(title[0], 'api-param-list-item-name') if title else []
    types = cls(title[0], 'api-param-list-item-type') if title else []
    desc = cls(node, 'api-param-desc')
    required = cls(node, 'api-param-list-item-required')
    children = node.xpath('./details/div[contains(@class,"api-param-list")]/div[contains(@class,"api-param-list-item")]')
    return {'name': text(names[0]) if names else '', 'type': text(types[0]) if types else '',
            'required': bool(required and 'data-required' in required[0].attrib),
            'description': text(desc[0]) if desc else '', 'children': [param(n) for n in children]}

def read_doc(url, site, key):
    parsed = urlsplit(url)
    allowed = ((site == 'qianfan' and parsed.netloc == 'cloud.baidu.com' and parsed.path.startswith('/doc/qianfan-multimodal/'))
               or (site == 'vidu' and parsed.netloc == 'platform.vidu.cn' and parsed.path.startswith('/docs/')))
    if not allowed:
        raise ValueError('只能读取白名单内的文档 URL: ' + url)
    folder = OUT / site
    folder.mkdir(exist_ok=True)
    try:
        response = requests.get(url, timeout=25)
        response.raise_for_status()
        response.encoding = 'utf-8'
        raw = response.text
        (folder / (key + '.html')).write_text(raw)
        doc = html.fromstring(raw)
        title = doc.xpath('//h1') or doc.xpath('//title')
        record = {'id': key, 'url': url, 'title': text(title[0]) if title else '',
                  'status': response.status_code, 'sha256': hashlib.sha256(response.content).hexdigest()}
        links = list(dict.fromkeys(urldefrag(urljoin(url, href))[0] for href in doc.xpath('//a[@href]/@href')))
        if site == 'qianfan':
            body = doc.xpath('//*[@id="doc-body"]') or doc.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," post__body ")]')
            record['endpoint'] = text(doc.xpath('//*[@id="debug-url"]')[0]) if doc.xpath('//*[@id="debug-url"]') else ''
            record['parameters'] = {}
            for card in doc.xpath('//*[@id="request-params"]//div[contains(concat(" ",normalize-space(@class)," ")," param-card ")]'):
                labels = card.xpath('./div[contains(@class,"param-card-header")]/div[contains(@class,"param-card-title")]')
                nodes = card.xpath('./div[contains(@class,"param-card-content")]/div[contains(@class,"api-param-list")]/div[contains(@class,"api-param-list-item")]')
                if labels and nodes:
                    record['parameters'][text(labels[0])] = [param(n) for n in nodes]
            content = text(body[0]) if body else ''
        else:
            for node in doc.xpath('//script|//style|//nav|//footer|//header|//svg'):
                node.drop_tree()
            content = text(doc)
        if len(content) < 100:
            record['error'] = '正文缺失或过短'
        record['chars'] = len(content)
        (folder / (key + '.txt')).write_text(url + '\n\n' + content)
        (folder / (key + '.json')).write_text(json.dumps(record, ensure_ascii=False, indent=2))
        return record, links
    except Exception as exc:
        return {'id': key, 'url': url, 'error': str(exc)}, []

def qianfan():
    doc = html.fromstring((OUT / 'qianfan-seed.html').read_text())
    entries = {n.get('data-key'): {'id': n.get('data-key'), 'url': urljoin('https://cloud.baidu.com', n.get('href')),
                                 'path': n.get('data-filepath')} for n in doc.xpath('//a[@data-filepath and @href]')}
    with ThreadPoolExecutor(max_workers=4) as pool:
        records = list(pool.map(lambda n: {**read_doc(n['url'], 'qianfan', n['id'])[0], 'path': n['path']}, entries.values()))
    (OUT / 'qianfan-index.json').write_text(json.dumps(records, ensure_ascii=False, indent=2))
    print(json.dumps({'site': 'qianfan', 'pages': len(records), 'errors': [r for r in records if r.get('error')]}, ensure_ascii=False))

def vidu():
    start = 'https://platform.vidu.cn/docs/api-reference/video-models/vidu-q4-preview/image-to-video'
    queue, seen, records = [start], set(), []
    while queue:
        batch = [u for u in queue[:4] if u not in seen]
        queue = queue[4:]
        seen.update(batch)
        if not batch:
            continue
        with ThreadPoolExecutor(max_workers=4) as pool:
            results = list(pool.map(lambda u: read_doc(u, 'vidu', urlsplit(u).path.removeprefix('/docs/').replace('/', '__')), batch))
        for record, links in results:
            records.append(record)
            for url in links:
                p = urlsplit(url)
                if (p.netloc == 'platform.vidu.cn' and
                    (p.path.startswith('/docs/api-reference/') or p.path in ['/docs/overview/model-map', '/docs/overview/function-list', '/docs/overview/introduction']) and
                    url not in seen and url not in queue):
                    queue.append(url)
        if len(seen) > 180:
            raise RuntimeError('文档队列超过预期，需要检查目录范围')
    (OUT / 'vidu-index.json').write_text(json.dumps(records, ensure_ascii=False, indent=2))
    print(json.dumps({'site': 'vidu', 'pages': len(records), 'errors': [r for r in records if r.get('error')]}, ensure_ascii=False))

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('site', choices=['qianfan', 'vidu'])
    globals()[parser.parse_args().site]()
