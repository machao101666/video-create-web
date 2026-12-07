"""官网核验目录的固定请求映射；复用现有客户端鉴权、发送及日志。"""
import copy
import json
from pathlib import Path
import re
from urllib.parse import quote

CATALOG_PATH = Path(__file__).with_name('verified_catalog.json')
_cache = None
_mtime = None

def load_catalog():
    global _cache, _mtime
    stamp = CATALOG_PATH.stat().st_mtime_ns
    if stamp != _mtime:
        _cache = json.loads(CATALOG_PATH.read_text(encoding='utf-8'))
        _mtime = stamp
    return _cache

def get_action(provider, action):
    return load_catalog()['providers'].get(provider, {}).get('actions', {}).get(action)

def _set_body(body, target, value):
    node = body
    for key in target[:-1]: node = node.setdefault(key, {})
    node[target[-1]] = value

def build_request(spec, payload):
    """只处理目录中已核验的字段；保留 false/0/数组与对象类型。"""
    fields = spec['fields']
    unknown = set(payload) - {f['name'] for f in fields}
    if unknown: raise ValueError('此接口没有这些参数：' + ', '.join(sorted(unknown)))
    for group in spec.get('exclusive', []):
        present = [k for k in group if payload.get(k) not in (None, '', [])]
        if len(present) != 1: raise ValueError('请且仅填写一项：' + ' / '.join(group))
    body = copy.deepcopy(spec.get('constants', {}))
    params = list(spec.get('fixedQuery', {}).items())
    path_values = {}
    has_body = bool(body)
    for field in fields:
        key = field['name']
        value = payload.get(key)
        if value is None or value == '':
            # 嵌套字段及文档中的条件必填由对应模型判定；直接必填字段在本地提示。
            description = str(field.get('documentation',{}).get('description',''))
            conditional = bool(re.search(r'二选一|互斥|当(?!前).{1,100}?时|\b(?:when|if)\b', description, re.S | re.I))
            if field.get('required') and len(field['target']) == 1 and not conditional:
                raise ValueError('缺少必填参数：' + key)
            continue
        if field.get('type')=='number' or (field.get('type')=='select' and field.get('valueType') in ['integer','int','long','number','float','double']):
            if type(value) not in (int,float) or (field.get('valueType') in ['integer','int','long'] and int(value)!=value):
                raise ValueError('参数数字类型不符合文档：' + key)
        if field.get('type') == 'select' and str(value) not in [str(v) for v in field.get('options',[])]:
            raise ValueError('参数取值不在该接口文档枚举内：' + key)
        targets = [{'location':field['location'],'target':field['target']}, *field.get('sendAlso',[])]
        for target in targets:
            location, keys = target['location'], target['target']
            if location == 'body':
                _set_body(body, keys, value);has_body=True
            elif location == 'path':
                if keys[0] in path_values and path_values[keys[0]] != value:
                    raise ValueError('路径参数只能指定一个值：' + keys[0])
                path_values[keys[0]] = value
            elif location == 'query':
                encoding = field.get('encoding')
                if encoding == 'repeat' and isinstance(value,list): params.extend((keys[0],v) for v in value)
                elif encoding == 'csv' and isinstance(value,list):params.append((keys[0],','.join(map(str,value))))
                elif encoding == 'json':params.append((keys[0],json.dumps(value,ensure_ascii=False,separators=(',',':'))))
                else:params.append((keys[0],value))
    def replace(match):
        name = match.group(1)
        if name not in path_values: raise ValueError('缺少路径参数：' + name)
        return quote(str(path_values[name]), safe='')
    path = re.sub(r'\{([^}]+)\}', replace, spec['path'])
    if not path.startswith('/') or path.startswith('//'): raise ValueError('目录中的接口路径不合法')
    return {'method':spec['method'],'path':path,'params':params or None,'body':body if has_body else None}

def call(provider, action, payload, auth):
    spec = get_action(provider, action)
    if not spec: raise ValueError('接口不在已核验目录中')
    wire = build_request(spec,payload)
    # app.py 已将本仓库客户端目录加入 sys.path。
    from qianfan_client import QianfanFireClient
    from qianfan_k_client import QianfanKClient
    from qianfan_v_client import QianfanVClient
    from qianfanv3_client import QianfanV3Client
    from qianfan_k40_client import QianfanK40Client
    from qianfanv4max_client import QianfanV4MaxClient
    from seedance_client import SeedanceClient
    from kling_client import KlingClient
    from vidu_client import ViduClient
    from minimax_client import MiniMaxClient
    from miaoxiang_client import MiaoxiangClient
    factories = {'qianfan':QianfanFireClient,'qianfan_k':QianfanKClient,'qianfan_v':QianfanVClient,
                 'qianfanv3':QianfanV3Client,'qianfan_v4_old':QianfanV4MaxClient,'qianfan_v4_new':QianfanV4MaxClient,
                 'qianfan_k40':QianfanK40Client,
                 'seedance':SeedanceClient,'kling':KlingClient,'vidu':ViduClient,'minimax':MiniMaxClient,
                 'miaoxiang':MiaoxiangClient}
    kwargs = {'api_key':auth.get('api_key'), 'base_url':auth.get('base_url') or None}
    if provider == 'miaoxiang':
        kwargs = {'ak': auth.get('ak'), 'sk': auth.get('sk'),
                  'base_url': auth.get('base_url') or None}
    if provider=='qianfanv3':kwargs['link_version']='v2'
    if provider.startswith('qianfan_v4_'):kwargs['protocol']='v1' if provider.endswith('_old') else 'v2'
    client=factories[provider](**kwargs)
    address=wire['path'] if provider in ['qianfan_v4_old','qianfan_v4_new','minimax'] else client.base_url+wire['path']
    if provider == 'miaoxiang':
        return client._do(action, wire['method'], address, body=wire['body'])
    return client._do(action,wire['method'],address,params=wire['params'],body=wire['body'])
