"""从已下载的官网定义构建调用台目录。此脚本不发出网络请求。"""
import copy
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit, parse_qsl

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / '3-文档/官方文档缓存/full-audit-2026-10-30'
WEB = ROOT / '5-应用/web-主调用台'
BASE = json.loads((EVIDENCE / 'schema-before.json').read_text())['schema']
# 本次仅刷新 Fire V2 创建/查询/列表；其他来源仍使用 2026-10-30 的核验缓存。
CAT = {'version': '2026-11-05', 'providers': {}, 'sections': {}, 'ambiguities': []}

def desc(value):
    if isinstance(value, dict): return value.get('zh') or value.get('en') or ''
    return str(value or '')

def detail(node):
    return '\n'.join(filter(None, [desc(node.get('description')), *[desc(n) for n in node.get('notes', [])]]))

def safe(value):
    return re.sub(r'[^a-zA-Z0-9_]+', '_', value).strip('_').lower()

def field(node, name=None, location='body', target=None, old=None):
    old = old or {}
    name = name or node['name']
    kind = node.get('type', 'string').lower().split(' ')[0]
    if kind.startswith('array') or kind.endswith('[]'): kind='array'
    description = detail(node)
    result = {'name': name, 'label': node['name'], 'required': bool(node.get('required')),
              'location': location, 'target': target or [node['name']], 'valueType': kind,
              'documentation': copy.deepcopy(node), 'hint': re.sub(r'\s+', ' ', description)[:150]}
    if kind in ['boolean', 'bool']: result['type'] = 'bool'
    elif kind in ['integer', 'int', 'long', 'number', 'float', 'double']:
        result['type'] = 'number'
        if kind in ['integer', 'int', 'long']: result['step'] = 1
    elif kind in ['object', 'array', 'object[]', 'string[]']:
        result['type'] = 'json'
        if kind in ['array', 'string[]'] and not node.get('children') and name in ['images', 'videos', 'sounds', 'task_ids', 'filter_task_ids', 'group_ids', 'statuses', 'reference_images']:
            result.update(type='list', separator='newline')
    else:
        result['type'] = 'textarea' if name in ['prompt', 'negative_prompt', 'meta_data', 'payload'] else 'text'
    for source, dest in [('minimum','min'),('maximum','max')]:
        if source in node: result[dest] = node[source]
    enum = node.get('enum') or []
    if enum and kind not in ['object', 'array', 'boolean', 'bool', 'object[]', 'string[]']:
        values = [str(v) for v in enum]
        range_match = re.fullmatch(r'(\d+)\s*[-~～]\s*(\d+)', values[0]) if len(values) == 1 else None
        if range_match and result['type'] == 'number':
            result.update(min=int(range_match[1]), max=int(range_match[2]))
        else:
            result.update(type='select', options=([] if result['required'] else ['']) + values)
            if result['required'] and values: result['default'] = values[0]
    if kind == 'string' and name == 'model' and not enum:
        models = list(dict.fromkeys(re.findall(r'(?<![A-Za-z0-9-])(?:qianfan-video-v4(?:-max)?|S2\.[05](?:-Fast|-Mini)?|K2\.[56](?:-Turbo)?|K3\.0|KO1|K3O|k3\.0-turbo|VQ[1-4](?:-Pro|-Turbo)?|V2\.0)(?![A-Za-z0-9-])', description)))
        if models: result.update(type='select', options=([] if result['required'] else [''])+models, default=models[0] if result['required'] else '')
        fixed_model=re.search(r'固定值[：:]\s*([A-Za-z][A-Za-z0-9.-]+)',description)
        if fixed_model:result.update(type='select',options=[fixed_model[1]] if result['required'] else ['',fixed_model[1]],default=fixed_model[1] if result['required'] else '')
    if kind == 'string' and name in ['resolution','ratio','aspect_ratio'] and not enum:
        pattern = r'(?<!\w)(?:480[pP]|540p|720p|768P|1080p|[24][kK]|360p)(?!\w)' if name == 'resolution' else r'(?<!\d)(?:16:9|9:16|4:3|3:4|1:1|21:9|adaptive)(?!\d)'
        options = list(dict.fromkeys(re.findall(pattern, description)))
        if options: result.update(type='select', options=([] if result['required'] else [''])+options, default=options[0] if result['required'] else '')
    # 文档未提供枚举时保留自由输入，避免沿用别的模型的候选值或默认值。
    if name == 'content':
        result['type'] = 'content'
        children = node.get('children', [])
        if children and children[0]['name'] == 'items': children = children[0].get('children', [])
        type_node = next((n for n in children if n['name'] == 'type'), {})
        type_text = detail(type_node) + ' ' + ' '.join(map(str,type_node.get('enum',[])))
        types = [t for t in ['text','image_url','video_url','audio_url','draft_task'] if t in type_text]
        result['contentTypes'] = types or ['text','image_url','video_url','audio_url']
        role_node = next((n for n in children if n['name'] == 'role'), {})
        role_text = detail(role_node) + ' ' + ' '.join(map(str,role_node.get('enum',[])))
        result['roles'] = {
            'image_url': [''] + [r for r in ['first_frame','last_frame','reference_image'] if r in role_text],
            'video_url': [r for r in ['reference_video','base_video'] if r in role_text],
            'audio_url': ['reference_audio'] if 'reference_audio' in role_text else [''],
        }
    return result

def endpoint(method, path, title, docs, fields, **extra):
    if path.startswith('https://'): path=urlsplit(path).path
    return {'method': method, 'path': path, 'title': title, 'docs': docs, 'fields': fields, 'feature': 'video', **extra}

def add(provider, action, spec):
    names=[]
    for item in spec['fields']:
        if item['name'] in names: raise ValueError(f'重复页面字段: {provider}/{action}/{item["name"]}')
        names.append(item['name'])
    actions = CAT['providers'].setdefault(provider, {'actions': {}})['actions']
    if action in actions: raise ValueError(f'重复接口: {provider}/{action}')
    actions[action] = spec
    return action

def poll(query='query_task', parameter='task_id', **extra):
    return {'action': query, 'parameter': parameter, **extra}

def qianfan():
    mappings = json.loads((EVIDENCE/'qianfan-action-doc-map.json').read_text())
    mappings['qianfan_v']['create_reference2video'] = 'fmv4z33fl'
    mappings['qianfan_v']['create_subject_reference2video'] = 'Vmv4z33e7'
    mappings['qianfan_k'].update({'create_advanced_element':'0mmt4i89h','query_advanced_element':'Immt4i8ar',
        'list_advanced_elements':'Rmmt4i8bz','list_preset_elements':'vmmt4i8d5','delete_advanced_element':'vmnsp5clo'})
    fixed_k = {
        'create_text2video': {'type':'text2video'}, 'create_img2video': {'type':'img2video'},
        'create_omni': {'type':'omni-video'}, 'create_motion_control': {'type':'motion-control'},
        'create_face_identify': {'type':'lip-sync','model':'K-Identify-Face'},
        'create_lipsync': {'type':'advanced-lipsync','model':'K-Advanced-Lip-Sync'},
        'create_element': {'type':'omni-video','model':'Custom-Elements'},
        'create_voice': {'type':'custom-voices','model':'Custom-Voices'},
        'create_k30_text2video': {'type':'text2video','model':'k3.0-turbo'},
        'create_k30_img2video': {'type':'img2video','model':'k3.0-turbo'},
    }
    alias = {'Name':'name','Description':'description','GroupType':'group_type','GroupId':'group_id','GroupIds':'group_ids',
             'AssetType':'asset_type','URL':'url','PageNumber':'page_number','PageSize':'page_size','SortBy':'sort_by',
             'SortOrder':'sort_order','ProjectName':'project_name','Statuses':'statuses','BytedToken':'byted_token',
             'pageNum':'page_num','pageSize':'page_size','taskID':'task_id'}
    for provider, actions in mappings.items():
        for action, doc_id in actions.items():
            document = json.loads((EVIDENCE/'qianfan'/(doc_id+'.json')).read_text())
            match = re.search(r'\b(POST|GET|PUT|DELETE)\s+(https?://\S+)', document['endpoint'])
            if not match: raise ValueError('文档缺少明确请求地址: '+doc_id)
            method, url = match.groups(); parsed = urlsplit(url)
            old = BASE[provider]['actions'].get(action, {})
            title = old.get('title') or Path(document.get('path','')).stem or document['title']
            if 'advanced_element' in action or action == 'list_preset_elements':
                title = {'create_advanced_element':'创建主体（新）','query_advanced_element':'查询单个主体（新）',
                    'list_advanced_elements':'查询主体列表（新）','list_preset_elements':'查询预置主体（新）',
                    'delete_advanced_element':'删除主体（新）'}[action]
            if action == 'create_reference2video' and provider == 'qianfan_v': title = '参考生视频 · 非主体调用'
            if action == 'create_subject_reference2video': title = '参考生视频 · 主体调用'
            fields = []
            fixed = dict(fixed_k.get(action, {})) if provider == 'qianfan_k' else {}
            if provider == 'qianfan_v' and action.startswith('create_'):
                fixed['type'] = {'create_text2video':'text2video','create_img2video':'img2video',
                                 'create_reference2video':'reference2video','create_subject_reference2video':'reference2video',
                                 'create_start_end2video':'start-end2video'}[action]
            def append(node, location, parent=()):
                name = node['name']
                if not parent and location == 'body' and name in fixed: return
                if name in ['model_parameters','Filter'] and node.get('children'):
                    if node.get('required') and location=='body':fixed.setdefault(name,{})
                    for child in node['children']: append(child, location, (*parent,name))
                    return
                local = alias.get(name, name)
                if name in ['Id','id']: local = 'group_id' if 'group' in action else 'asset_id'
                if name.startswith('filter.'):
                    suffix = name.split('.',1)[1]
                    local = ('filter_'+suffix) if provider == 'qianfan' else ('task_ids' if suffix == 'task_ids' else suffix)
                item = field(node, local, location, list(parent)+( [name] if location=='body' else [name]))
                if name == 'filter.task_ids': item.update(type='list', separator='newline', encoding='repeat')
                fields.append(item)
            for group, nodes in document['parameters'].items():
                location = {'Body 参数':'body','Query 参数':'query','URL 参数':'path','Headers 参数':'header'}.get(group)
                if location == 'header': continue
                for node in nodes: append(node,location)
            query_keys = {f['target'][0] for f in fields if f['location']=='query'}
            fixed_query = {k:v for k,v in parse_qsl(parsed.query) if '{' not in v and k not in query_keys}
            spec = endpoint(method,parsed.path,title,document['url'],fields, constants=fixed,
                            fixedQuery=fixed_query, evidence='qianfan/'+doc_id+'.json')
            if 'asset' in action: spec['feature']='assets'
            if 'visual_validate' in action: spec['feature']='verification'
            if provider == 'qianfan_k':
                if 'element' in action: spec['feature']='element'
                elif 'voice' in action: spec['feature']='voice'
                elif 'face_identify' in action: spec['feature']='other'
            if action.startswith('create_') and spec['feature']=='video':
                spec['poll'] = poll(model=fixed.get('model')) if provider in ['qianfan_k','qianfan_v'] else poll()
            if action=='create_advanced_element': spec['poll']=poll('query_advanced_element')
            if provider=='qianfan_k' and action=='create_element': spec['poll']=poll(model='Custom-Elements')
            if provider=='qianfan_k' and action=='create_voice': spec['poll']=poll('query_voice_task',model='Custom-Voice')
            if provider=='qianfan' and action=='create_fire2_task':
                ratio=next(f for f in fields if f['name']=='ratio')
                ratio.update(type='text',datalist=['adaptive']);ratio.pop('options',None)
                CAT['ambiguities'].append({'docs':document['url'],'fields':['ratio','content'],
                    'issue':'ratio 正文允许指定宽高比，但没有列出完整枚举，保留自由输入；概述提到样片任务 ID，子字段表未定义其结构，不照搬火山 draft_task，只保留完整 JSON 输入。'})
            if provider == 'qianfan_v4_new' and action == 'create_task':
                next(f for f in fields if f['name']=='resolution').update(type='select',options=['','480P','768P'],default='')
            if provider == 'qianfanv3' and action == 'create_task':
                CAT['ambiguities'].append({'docs':document['url'],'fields':['content','tools'],
                    'issue':'参数表标为 object，文字说明与请求示例使用数组。content 保留数组编辑并支持原始 JSON；tools 可按官网示例输入 JSON。'})
                next(f for f in fields if f['name']=='tools')['hint']='官网表格写 object，文字说明为 tools[].type；保留 JSON 原值，请参照官方示例。'
            if provider=='qianfanv3' and action in ['list_asset_groups','list_assets']:
                conflicted = ['page_number','page_size'] if action=='list_asset_groups' else ['page_size','group_ids']
                for f in fields:
                    if f['name'] in conflicted:
                        f.update(type='json',hint=f['hint']+'；官网类型表与 JSON 示例不一致，支持按原文输入 JSON 原值。')
                CAT['ambiguities'].append({'docs':document['url'],'fields':conflicted,
                    'issue':'字段表写 string，官方请求示例使用整数/数组。页面改为 JSON 输入，保留用户选择的类型；未用上游请求裁定。'})
            if provider=='qianfan_k' and action in ['query_voice_task','list_voice_tasks']:
                CAT['ambiguities'].append({'docs':document['url'],'fields':['model'],
                    'issue':'创建音色文档写 Custom-Voices，查询/列表文档固定值写 Custom-Voice；各操作按对应文档保留，不擅自统一。'})
            add(provider,action,spec)

def openapi_resolve(node, document):
    if '$ref' in node:
        target=document
        for part in node['$ref'].removeprefix('#/').split('/'): target=target[part]
        return openapi_resolve(target,document)
    return node

def openapi_fields(node, document):
    node=openapi_resolve(node,document)
    if 'oneOf' in node:
        alternatives=[openapi_resolve(n,document) for n in node['oneOf']]
        properties={k:v for n in alternatives for k,v in n.get('properties',{}).items()}
        required=set.intersection(*(set(n.get('required',[])) for n in alternatives))
    else: properties=node.get('properties',{});required=set(node.get('required',[]))
    fields=[]
    for name,value in properties.items():
        value=copy.deepcopy(openapi_resolve(value,document))
        if value.get('type')=='array': value['children']=openapi_fields(value.get('items',{}),document)
        elif value.get('type')=='object': value['children']=openapi_fields(value,document)
        value.update(name=name,required=name in required)
        fields.append(value)
    return fields

def minimax():
    document=json.loads((EVIDENCE/'minimax/v2-video-generation.json').read_text())
    ids={'videoGenerationV2Create':('create_task','video-generation-v2-create'),
         'videoGenerationV2Query':('query_task','video-generation-v2-query'),
         'videoGenerationV2List':('list_tasks','video-generation-v2-list'),
         'videoGenerationV2Delete':('delete_task','video-generation-v2-delete'),
         'h3ContextIRV2Create':('create_h3_context_ir','video-generation-v2-h3-context-ir'),
         'videoRegenerationV2Create':('create_regeneration','video-generation-v2-regeneration')}
    for path,operations in document['paths'].items():
        for method,op in operations.items():
            if op.get('operationId') not in ids: continue
            action,doc_id=ids[op['operationId']];fields=[]
            for parameter in op.get('parameters',[]):
                if parameter['in']=='header':continue
                node={**parameter.get('schema',{}),**{k:parameter[k] for k in ['name','description','required'] if k in parameter}}
                local={'filter.status':'status','filter.task_ids':'task_ids','filter.model':'model','filter.task_type':'task_type'}.get(node['name'],node['name'])
                item=field(node,local,parameter['in'])
                if node['name']=='filter.task_ids':item.update(type='list',separator='newline',encoding='repeat')
                fields.append(item)
            request_schema=op.get('requestBody',{}).get('content',{}).get('application/json',{}).get('schema')
            if request_schema:
                fields.extend(field(n) for n in openapi_fields(request_schema,document))
            spec=endpoint(method.upper(),path,BASE['minimax']['actions'][action]['title'],
                'https://platform.minimax.io/docs/api-reference/'+doc_id,fields,evidence='minimax/v2-video-generation.json')
            if action.startswith('create_'):spec['poll']=poll()
            if action=='create_regeneration':
                spec['hint']='source_task_id 与 content 二选一；对应官网的两种请求结构。'
                spec['exclusive']=[['source_task_id','content']]
            add('minimax',action,spec)
    actions=CAT['providers']['minimax']['actions']
    models=next(f['options'] for f in actions['create_task']['fields'] if f['name']=='model')
    CAT['sections']['minimax']=[{'id':m,'label':m,'provider':'minimax','models':[m],
        'docs':actions['create_task']['docs'],'actions':[a for a,s in actions.items() if
            not next((f.get('options') for f in s['fields'] if f['name']=='model'),None) or
            m in next(f['options'] for f in s['fields'] if f['name']=='model')]} for m in models]

def seedance():
    folder=EVIDENCE/'seedance'
    raw=(folder/'create-video-generation-task-api.md').read_text().split('## 响应参数')[0]
    blocks=list(re.finditer(r'^\*\*([a-z_]+)(?:<sup>.*?</sup>)?\*\*\s+`([^`]+)`([^\n]*)',raw,re.M))
    top_names=['model','content','omni_reference_task_type','resolution','ratio','duration','frames','generate_audio',
               'watermark','output_format','seed','camera_fixed','return_last_frame','draft','service_tier','callback_url',
               'execution_expires_after','priority','safety_identifier','tools']
    blocks=[m for m in blocks if m[1] in top_names]
    fields=[]
    for i,m in enumerate(blocks):
        name,kind,tail=m.groups()
        end=blocks[i+1].start() if i+1<len(blocks) else len(raw)
        node={'name':name,'type':kind,'required':'必选' in tail,'description':raw[m.end():end].strip()}
        if name=='content':
            node['description']=raw[m.end():raw.index('**omni_reference_task_type')]
            node['children']=[{'name':'type','type':'string','description':'text image_url video_url audio_url draft_task'},
                              {'name':'role','type':'string','description':'first_frame last_frame reference_image reference_video reference_audio'}]
        item=field(node)
        if name=='model':
            model_doc=(folder/'model-list.md').read_text()
            models=list(dict.fromkeys(re.findall(r'doubao-seedance-[a-z0-9-]+',model_doc)))
            item.update(type='text',datalist=models, hint='支持官网 Model ID 或自定义推理接入点 Endpoint ID。')
        fields.append(item)
    assert {f['name'] for f in fields}==set(top_names), set(top_names)-{f['name'] for f in fields}
    add('seedance','create_task',endpoint('POST','/contents/generations/tasks','创建视频生成任务',
        'https://ark.volcengine.com/region:cn-beijing/docs/create-video-generation-task-api',fields,poll=poll(),evidence='seedance/create-video-generation-task-api.md'))
    for action,method,slug in [('query_task','GET','get-video-generation-task-api'),('delete_task','DELETE','cancel-or-delete-video-generation-tasks-api')]:
        add('seedance',action,endpoint(method,'/contents/generations/tasks/{id}',BASE['seedance']['actions'][action]['title'],
            'https://ark.volcengine.com/region:cn-beijing/docs/'+slug,[field({'name':'id','type':'string','required':True},'task_id','path')],evidence='seedance/'+slug+'.md'))
    fields=[]
    text=(folder/'list-video-generation-tasks-api.md').read_text().split('## 响应参数')[0]
    blocks=list(re.finditer(r'^\*\*([a-z_]+)\*\*\s+`([^`]+)`([^\n]*)',text,re.M))
    for i,m in enumerate(blocks):
        name,kind,tail=m.groups()
        if name=='filter':continue
        description=text[m.end():blocks[i+1].start() if i+1<len(blocks) else len(text)].strip()
        target='filter.'+name if name in ['model','status','service_tier','task_ids'] else name
        item=field({'name':target,'type':kind,'description':description},'filter_task_ids' if name=='task_ids' else name,'query')
        if name=='task_ids':item.update(type='list',separator='newline',encoding='repeat')
        fields.append(item)
    add('seedance','list_tasks',endpoint('GET','/contents/generations/tasks','查询任务列表',
        'https://ark.volcengine.com/region:cn-beijing/docs/list-video-generation-tasks-api',fields,evidence='seedance/list-video-generation-tasks-api.md'))

def kling():
    pages=json.loads((EVIDENCE/'kling-index.json').read_text())
    sections={}; signatures={}
    # 旧版、目录别名均已读取，页面使用官网现行独立模型路径及功能文档，避免重复入口。
    versions=['4-0','4-0-flash','3-0-omni','3-0-turbo','2-6','2-5-turbo','o1']
    functions={'api/video/avatar':'数字人','api/video/avatar/text-to-speech':'语音合成',
               'api/video/audio-generation/text-to-audio':'音频生成','api/video/audio-generation/video-to-audio':'音频生成',
               'api/video/lip-sync':'对口型','api/video/lip-sync/face-detection':'对口型',
               'api/video/image-recognition':'图像识别','api/video/multi-elements':'多主体编辑',
               'api/video/reference-to-video':'多图参考','api/video/extend-video':'视频延长'}
    for page in pages:
        route=page['route'];parts=route.split('/')
        if '/legacy' in route or not route.startswith('api/video/'):continue
        if not (len(parts)>3 and parts[2] in versions) and route not in functions:continue
        document=json.loads((EVIDENCE/'kling'/page['file']).read_text())
        first=document['endpoints'][0]
        if route.endswith('/elements'): group,label='kling_elements','主体管理'
        elif route.endswith('/voice-customization'):group,label='kling_voices','音色管理'
        elif route in functions:group,label='kling_'+safe(functions[route] or route),functions[route]
        else:
            group=first['path'].rsplit('/',1)[-1];label=group
        # 中文 safe() 结果为空，功能组用固定英文路径标识。
        if route in functions:
            group={'数字人':'kling_avatar','语音合成':'kling_tts','音频生成':'kling_audio','对口型':'kling_lipsync',
                   '图像识别':'kling_recognition','多主体编辑':'kling_multi_elements','多图参考':'kling_reference','视频延长':'kling_extend'}[label]
        section=sections.setdefault(group,{'id':group,'label':label,'provider':'kling','docs':document['url'],'actions':[]})
        page_actions=[]
        for operation in document['endpoints']:
            fields=[]
            def append(node,location,parent=()):
                if location=='body' and node['name'] in ['settings','options','watermark_info'] and node.get('children'):
                    for child in node['children']: append(child,location,(*parent,node['name']))
                    return
                name='_'.join((*parent,node['name'])) if parent else node['name']
                target=list(parent)+[node['name']]
                if location=='path' and '{id}' in operation['path']:target=['id']
                item=field(node,name,location,target)
                if location=='query' and node['name'] in ['task_ids','external_task_ids']:item.update(type='list',separator='newline',encoding='csv')
                fields.append(item)
            for area,location in [('requestBody','body'),('queryParams','query'),('pathParams','path')]:
                for node in operation.get(area,[]):append(node,location)
            fingerprint=json.dumps([operation['method'],operation['path'],fields],sort_keys=True,ensure_ascii=False)
            key=(group,fingerprint)
            action=signatures.get(key)
            if not action:
                action=safe(group+'_'+operation['id'])
                title=desc(document['title'])+' · '+desc(operation['title'])
                spec=endpoint(operation['method'],operation['path'],title,document['url'],fields,evidence='kling/'+page['file'])
                if label=='主体管理':spec['feature']='element'
                elif label=='音色管理':spec['feature']='voice'
                elif label in ['音频生成','语音合成']:spec['feature']='audio'
                elif label=='数字人':spec['feature']='avatar'
                if len([f for f in fields if f['location']=='path' and f['target']==['id']])>1:
                    spec['exclusive']=[['task_id','external_task_id']]
                if operation['method']=='GET' and operation['path']=='/tasks':spec['exclusive']=[['task_ids','external_task_ids']]
                add('kling',action,spec);signatures[key]=action
            if action not in section['actions']:section['actions'].append(action)
            page_actions.append(action)
        query=next((a for a in page_actions if CAT['providers']['kling']['actions'][a]['method']=='GET' and
                    (CAT['providers']['kling']['actions'][a]['path']=='/tasks' or '{id}' in CAT['providers']['kling']['actions'][a]['path'])),None)
        if query:
            for operation, action in zip(document['endpoints'],page_actions):
                spec=CAT['providers']['kling']['actions'][action]
                if spec['method']=='POST' and operation['id'].startswith('create-'):
                    spec['poll']=poll(query,'task_ids' if CAT['providers']['kling']['actions'][query]['path']=='/tasks' else 'task_id')
    rank=['kling-4.0','kling-4.0-flash','kling-3.0','kling-3.0-omni','kling-3.0-turbo','kling-2.6','kling-2.5-turbo','kling-o1']
    CAT['sections']['kling']=sorted(sections.values(),key=lambda s:rank.index(s['id']) if s['id'] in rank else 100)
    CAT['ambiguities'].append({'docs':'https://klingai.com/document-api/api/video/1-0/text-to-video',
        'issue':'部分旧版目录页标题为 1.0/2.1，正文 model_name 枚举却为 v2-5-turbo/v2-6/v3；已读取存档，不据目录标题猜测旧模型 ID。现行模型使用其新版独立路径。'})
    CAT['ambiguities'].append({'docs':'https://klingai.com/document-api/api/video/3-0-turbo/image-to-video',
        'fields':['task_ids','external_task_ids'],
        'issue':'3.0 Turbo 查询字段的说明误称路径参数，官网结构将其列为 queryParams，官方 cURL 也使用 /tasks?external_task_ids=...；按结构与示例放在 Query，不拼入路径。'})

def vidu():
    pages=json.loads((EVIDENCE/'vidu-contracts.json').read_text());sections={}
    function_titles={'text-to-video':'文生视频','image-to-video':'图生视频','start-end-to-video':'首尾帧生视频',
                     'reference-to-video':'参考生视频','reference-to-video-subject':'参考生视频 · 主体调用'}
    for page in pages:
        if 'video-models' not in page['id']:continue
        for operation in page['endpoints']:
            if operation['method']!='POST':continue
            nodes=operation['parameters'].get('body-params',[])
            model_node=next((n for n in nodes if n['name']=='model'),None)
            if not model_node:continue
            models=model_node.get('enum') or list(dict.fromkeys(m.rstrip('-') for m in re.findall(r'vidu(?:q[1-4]|2\.0)[a-z0-9-]*',detail(model_node))))
            if not models:raise ValueError('官网模型值缺失: '+page['url'])
            function=page['url'].rsplit('/',1)[-1]
            for model in models:
                action=safe('create_'+model+'_'+function)
                if model=='viduq4-preview':action='create_q4_img2video' if function=='image-to-video' else 'create_q4_reference2video'
                unique_nodes={}
                for n in nodes:
                    if n['name'] in unique_nodes:
                        CAT['ambiguities'].append({'docs':page['url'],'fields':[n['name']],
                            'issue':'官网同名参数重复展示；类型相同，页面合并为一个输入项。'})
                        assert unique_nodes[n['name']]['type']==n['type']
                    else:unique_nodes[n['name']]=n
                fields=[field(n) for n in unique_nodes.values()]
                next(f for f in fields if f['name']=='model').update(type='select',options=[model],default=model,required=True)
                spec=endpoint('POST',operation['path'],function_titles[function],page['url'],fields,
                              evidence='vidu/'+page['id']+'.html',poll=poll())
                add('vidu',action,spec)
                section=sections.setdefault(model,{'id':model,'label':model,'provider':'vidu','docs':page['url'],'actions':[]})
                section['actions'].append(action)
    management={'task-detail':('query_task','查询任务详情'),'task-list':('list_tasks','查询任务列表'),
                'cancel-task':('cancel_task','取消任务'),'account-balance':('account_balance','查询账户余额')}
    common=[];subject=[]
    for page in pages:
        if 'task-management' not in page['id']:continue
        slug=page['url'].rsplit('/',1)[-1]
        for operation in page['endpoints']:
            if slug in management:action,title=management[slug]
            elif slug=='subjects':action='subject_'+safe(operation['id']);title='主体库 · '+operation['id']
            else:continue
            fields=[]
            for area,location in [('body-params','body'),('query-params','query'),('path-params','path')]:
                for node in operation['parameters'].get(area,[]):
                    name='task_id' if slug in ['task-detail','cancel-task'] and node['name']=='id' else node['name']
                    item=field(node,name,location)
                    if location=='query' and node['type'].startswith('array'):item.update(type='json',encoding='json')
                    existing=next((f for f in fields if f['name']==name),None)
                    if existing:existing.setdefault('sendAlso',[]).append({'location':location,'target':item['target']})
                    else:fields.append(item)
            spec=endpoint(operation['method'],operation['path'],title,page['url'],fields,evidence='vidu/'+page['id']+'.html')
            for placeholder in re.findall(r'\{([^}]+)\}',spec['path']):
                if not any(f['location']=='path' and f['target']==[placeholder] for f in fields):
                    same=next((f for f in fields if f['target']==[placeholder]),None)
                    if same:same.setdefault('sendAlso',[]).append({'location':'path','target':[placeholder]})
                    else:fields.append(field({'name':placeholder,'type':'string','required':True},location='path'))
            if slug=='subjects':spec['feature']='element'
            if spec['method']=='GET' and any(f['location']=='body' for f in fields):
                spec['hint']='官网字段列在 Body Params，GET 示例省略请求体。这里保留文档字段位置；该处官网未提供完整带筛选参数的请求示例。'
                CAT['ambiguities'].append({'docs':page['url'],'issue':spec['hint']})
            add('vidu',action,spec)
            (subject if slug=='subjects' else common).append(action)
    assert 'query_task' in common, '缺少查询任务官网定义'
    for section in sections.values():section['actions']+=['query_task']
    rank=['viduq4-preview','viduq3-pro','viduq3-pro-fast','viduq3-turbo','viduq3','viduq3-drama','viduq3-mix','viduq3-ad',
          'viduq2','viduq2-pro','viduq2-pro-fast','viduq2-turbo','viduq1','viduq1-classic']
    CAT['sections']['vidu']=sorted(sections.values(),key=lambda s:rank.index(s['id']) if s['id'] in rank else 100)
    if subject:CAT['sections']['vidu'].append({'id':'vidu_subjects','label':'主体库','provider':'vidu','actions':subject,'docs':'https://platform.vidu.cn/docs/api-reference/task-management/subjects'})
    CAT['sections']['vidu'].append({'id':'vidu_unknown','label':'通用任务','provider':'vidu','actions':common,'docs':'https://platform.vidu.cn/docs/api-reference/task-management/task-detail'})
    CAT['ambiguities'].append({'docs':'https://platform.vidu.cn/docs/api-reference/video-models/vidu-q2/image-to-video',
        'fields':['images','videos'],
        'issue':'部分 Q1/Q2 页把媒体输入列为 string，自动 cURL 也写字符串（图片示例截成 data:image/png）；Q3/Q4 对应页明确写 array。保留每页自身的字段类型与原文，不根据字段复数或其他模型推断数组；旧页格式需原厂确认。'})

if __name__=='__main__':
    qianfan(); minimax(); seedance(); kling(); vidu()
    (WEB/'verified_catalog.json').write_text(json.dumps(CAT,ensure_ascii=False,indent=2))
    print(json.dumps({p:len(v['actions']) for p,v in CAT['providers'].items()},ensure_ascii=False))
