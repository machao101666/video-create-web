"""离线检查目录与已缓存的官网定义，并生成逐操作/逐文档覆盖清单；零网络请求。"""
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT=Path(__file__).resolve().parents[1]
E=ROOT/'3-文档/官方文档缓存/full-audit-2026-10-30'
C=json.loads((ROOT/'5-应用/web-主调用台/verified_catalog.json').read_text())
B=json.loads((E/'schema-before.json').read_text())['schema']
V=json.loads((E/'vidu-contracts.json').read_text())
M=json.loads((E/'minimax/v2-video-generation.json').read_text())

def read(p):return json.loads((E/p).read_text())
def expected_fields(nodes,location,parent=(),flatten=()):
    out={}
    for node in nodes:
        target=(*parent,node['name'])
        if node['name'] in flatten and node.get('children'):
            out.update(expected_fields(node['children'],location,target,flatten))
        else:out.setdefault((location,target),node)
    return out

def source_fields(s):
    evidence=s['evidence']
    if evidence.startswith('qianfan/'):
        d=read(evidence);m=re.search(r'\b(GET|POST|PUT|DELETE)\s+(https?://\S+)',d['endpoint'])
        assert (s['method'],s['path'])==(m[1],urlsplit(m[2]).path)
        fields={}
        for area,nodes in d['parameters'].items():
            loc={'Body 参数':'body','Query 参数':'query','URL 参数':'path','Headers 参数':'header'}[area]
            if loc!='header':fields.update(expected_fields(nodes,loc,flatten=('model_parameters','Filter')))
        for key,value in s.get('constants',{}).items():
            if (key,) in [t for loc,t in fields if loc=='body']:
                source=fields.pop(('body',(key,)))
                assert str(value) in source['description'],(s['docs'],key,value)
        return fields
    if evidence.startswith('kling/'):
        d=read(evidence)
        operations=[o for o in d['endpoints'] if (o['method'],urlsplit(o['path']).path)==(s['method'],s['path'])]
        assert len(operations)==1,(s['docs'],operations)
        fields={}
        for area,loc in [('requestBody','body'),('queryParams','query'),('pathParams','path')]:
            fields.update(expected_fields(operations[0].get(area,[]),loc,flatten=('settings','options','watermark_info')))
        return fields
    if evidence.startswith('vidu/'):
        d=next(p for p in V if p['url']==s['docs'])
        operations=[o for o in d['endpoints'] if (o['method'],urlsplit(o['path']).path)==(s['method'],s['path'])]
        model=next((f for f in s['fields'] if f['name']=='model'),None)
        if model:operations=[o for o in operations if model['documentation'] in o['parameters'].get('body-params',[])]
        assert len(operations)==1,(s['docs'],len(operations))
        fields={}
        for area,loc in [('body-params','body'),('query-params','query'),('path-params','path')]:
            fields.update(expected_fields(operations[0]['parameters'].get(area,[]),loc))
        return fields
    if evidence.startswith('minimax/'):
        op=M['paths'][s['path']][s['method'].lower()]
        def resolve(node):
            if '$ref' not in node:return node
            value=M
            for p in node['$ref'][2:].split('/'):value=value[p]
            return value
        fields={}
        for p in op.get('parameters',[]):
            if p['in']!='header':fields[p['in'],(p['name'],)]={}
        req=op.get('requestBody',{}).get('content',{}).get('application/json',{}).get('schema',{})
        req=resolve(req)
        for variant in req.get('oneOf',[req]):
            for name in resolve(variant).get('properties',{}):fields['body',(name,)]={}
        return fields
    if evidence.startswith('seedance/'):
        text=(E/evidence).read_text()
        url=re.search(r'`(GET|POST|DELETE) (https://[^`]+)`',text)
        assert url and s['method']==url[1]
        assert '/api/v3'+s['path']==urlsplit(url[2]).path
        names=({
            'model','content','omni_reference_task_type','resolution','ratio','duration','frames','generate_audio',
            'watermark','output_format','seed','camera_fixed','return_last_frame','draft','service_tier','callback_url',
            'execution_expires_after','priority','safety_identifier','tools'} if s['method']=='POST' else
            {'page_num','page_size','filter.model','filter.service_tier','filter.status','filter.task_ids'} if s['path'].endswith('/tasks') else {'id'})
        return {('body' if s['method']=='POST' else 'query' if s['path'].endswith('/tasks') else 'path',(n,)):{} for n in names}
    raise ValueError(evidence)

actions=[]
for provider,p in C['providers'].items():
    for action,s in p['actions'].items():
        expected=source_fields(s)
        seen=set()
        for f in s['fields']:
            key=f['location'],tuple(f['target'])
            if provider=='kling' and f['location']=='path':key=('path',(f['documentation']['name'],))
            if key not in expected:
                assert f['location']=='path' and '{'+f['target'][0]+'}' in s['path'],(provider,action,key)
            else:
                if expected[key]:assert f['documentation']==expected[key],(provider,action,key)
                seen.add(key)
            for target in f.get('sendAlso',[]):
                also=target['location'],tuple(target['target'])
                if also in expected:seen.add(also)
        assert seen==set(expected),(provider,action,'missing',set(expected)-seen)
        assert all('{' not in v for v in s.get('fixedQuery',{}).values())
        if s.get('poll'):assert s['poll']['action'] in p['actions']
        actions.append({'provider':provider,'action':action,'method':s['method'],'path':s['path'],
            'docs':s['docs'],'evidence':s['evidence'],'form_fields':len(s['fields']),
            'source_fields':len(expected),'status':'source_match'})

baseline=[]
for provider,p in B.items():
    if provider in ['daxin','transfer']:continue
    for action,s in p['actions'].items():
        current=C['providers'][provider]['actions']
        if action in current:matches=[action]
        else:
            old=s['path'].split('?')[0]
            pattern=re.sub(r'\\\{[^}]+\\\}',r'[^/]+',re.escape(old))
            matches=[a for a,n in current.items() if s['method']==n['method'] and re.fullmatch(pattern,n['path'])]
        assert matches,(provider,action,'unaccounted baseline')
        oldfields={f['name'] for f in s['fields'] if 'name' in f}
        newfields={f['name'] for a in matches for f in current[a]['fields']}
        baseline.append({'provider':provider,'baseline_action':action,'current_actions':matches,
            'added_or_renamed_fields':sorted(newfields-oldfields),'removed_or_renamed_fields':sorted(oldfields-newfields),
            'docs':sorted({current[a]['docs'] for a in matches}),'status':'retained' if action in current else 'replaced_by_documented_actions'})

sources=[]
for site in ['qianfan','vidu']:
    for r in read(site+'-index.json'):
        assert not r.get('error'),(site,r['url'],r.get('error'))
        refs=[a['provider']+'/'+a['action'] for a in actions if a['docs']==r['url']]
        category='active_contract' if refs else 'context_or_related_product'
        if site=='qianfan' and r['id'] in ['Imsztp5i9','Tmszv9pdk']:category='same_transport_as_fire_shared_query_delete'
        sources.append({'site':site,'url':r['url'],'evidence':site+'/'+r['id']+'.html','status':'read','use':category,'actions':refs})
for r in read('kling-index.json'):
    url='https://klingai.com/document-api/'+r['route']
    refs=[a['provider']+'/'+a['action'] for a in actions if a['docs']==url]
    if refs:kind='active_contract'
    elif r['route'].startswith('api/video/'):kind='legacy_or_alias_compared_to_current_routes'
    else:kind='related_product_outside_video_console'
    sources.append({'site':'kling','url':url,'evidence':'kling/'+r['file'],'status':'read','use':kind,'actions':refs})
for r in read('extra-index.json'):
    if r['site']=='kling-assets':continue
    url=r['url'].removesuffix('.md')
    refs=[a['provider']+'/'+a['action'] for a in actions if a['docs'].split('/docs/')[-1]==url.split('/docs/')[-1]]
    sources.append({'site':r['site'],'url':r['url'],'evidence':r['site']+'/'+r['file'],'status':'read',
        'use':'active_contract_or_openapi' if refs or r['file']=='v2-video-generation.json' else 'context_or_legacy_reference','actions':refs})
for r in read('kling-markdown-index.json'):
    sources.append({'site':'kling','url':r['url'],'evidence':'kling/'+r['file'],'status':'read','use':'authentication_and_integration_reference','actions':[]})

for source in sources:
    source['sha256'] = hashlib.sha256((E/source['evidence']).read_bytes()).hexdigest()

result={'date':C['version'],'scope':'现有视频调用台及相关模型/主体/素材/任务管理；供应商跳过',
    'baseline_actions':baseline,'current_actions':actions,'sources':sources,'ambiguities':C['ambiguities'],
    'counts':{'baseline_official_actions':len(baseline),'current_official_forms':len(actions),
        'transport_shapes':len({(a['provider'],a['method'],a['path']) for a in actions}),
        'source_documents':len(sources),'current_form_fields':sum(a['form_fields'] for a in actions)}}
(E/'coverage.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print(json.dumps(result['counts'],ensure_ascii=False))
