"""实际 Flask 调用链回归。请求全部 mock，Session 层禁止真实 HTTP。"""
import importlib.util
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import Mock, patch
from urllib.parse import parse_qsl, urlencode, urlsplit

WEB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WEB))
spec = importlib.util.spec_from_file_location('maas_catalog_tests', WEB / 'app.py')
web = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = web
spec.loader.exec_module(web)
import verified_api


class VerifiedCatalogTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        clients = [web.qianfan_client, web.qianfan_k_client, web.qianfan_v_client,
                   web.qianfanv3_client, web.qianfan_k40_client, web.qianfanv4max_client, web.seedance_client,
                   web.kling_client, web.vidu_client, web.minimax_client]
        clients.append(web.miaoxiang_client)
        patches = [patch.object(c, '_LOG_DIR', self.temp.name) for c in clients]
        patches += [patch.object(web, 'LOG_DIR', self.temp.name), patch.dict(web.CONFIG, {}, clear=True),
                    patch('requests.sessions.Session.request', side_effect=AssertionError('禁止访问上游'))]
        for item in patches:
            item.start(); self.addCleanup(item.stop)
        fake = Mock(status_code=200)
        fake.json.return_value = {'task_id': 'offline-task', 'status': 'queued'}
        item = patch('requests.request', return_value=fake)
        self.http = item.start(); self.addCleanup(item.stop)
        self.client = web.app.test_client()
        self.catalog = verified_api.load_catalog()

    def post(self, provider, action, payload, section=None):
        source, default = web.PROVIDER_NAVIGATION[provider]
        auth = {'api_key': 'offline-placeholder'}
        if provider == 'miaoxiang':
            auth = {'ak': 'offline-ak', 'sk': 'offline-sk',
                    'base_url': 'http://offline.invalid'}
        response = self.client.post('/api/' + provider + '/' + action, json={
            **payload, '_auth': auth,
            '_navigation': {'source': source, 'section': section or default},
        })
        self.assertEqual(response.status_code, 200, response.get_json())
        self.assertTrue(response.get_json()['response']['ok'])
        return response.get_json()

    def body(self):
        value = self.http.call_args.kwargs.get('data')
        return json.loads(value) if value is not None else None

    def query(self):
        return parse_qsl(urlencode(self.http.call_args.kwargs.get('params') or [], doseq=True))

    def test_k_models_nested_fields_and_correct_element_type(self):
        self.post('qianfan_k', 'create_img2video', {'model':'K3.0','image':'data:image/png;base64,a,b',
            'prompt':'镜头','multi_prompt':[{'index':1,'prompt':'镜头','duration':'3'}], 'multi_shot':False})
        body=self.body()
        self.assertEqual(body['type'],'img2video')
        self.assertEqual(body['model_parameters']['multi_prompt'][0]['index'],1)
        self.assertIs(body['model_parameters']['multi_shot'],False)
        self.assertNotIn('aspect_ratio',body['model_parameters'])
        self.post('qianfan_k','create_element',{'element_name':'主体','element_description':'角色',
            'element_frontal_image':'https://example.invalid/a.png','element_refer_list':[]})
        self.assertEqual(self.body()['type'],'omni-video')
        self.assertEqual(self.body()['model'],'Custom-Elements')

    def test_v_subject_and_non_subject_are_distinct(self):
        subjects=[{'name':'cat','images':['data:image/png;base64,a,b']}]
        self.post('qianfan_v','create_subject_reference2video',{'model':'VQ2','subjects':subjects,'prompt':'跑步'})
        self.assertEqual(self.body()['model_parameters']['subjects'],subjects)
        self.post('qianfan_v','create_reference2video',{'model':'VQ4','images':['a'],'sounds':['s'],'prompt':'跑步'})
        self.assertNotIn('subjects',self.body()['model_parameters'])
        self.assertEqual(self.body()['model_parameters']['sounds'],['s'])

    def test_qianfan_fixed_queries_never_include_document_placeholders(self):
        for p,a,values,expected in [
            ('qianfan_k','query_voice_task',{'task_id':'a','model':'Custom-Voice'},[('task_id','a'),('model','Custom-Voice')]),
            ('qianfan_k','list_voice_tasks',{'model':'Custom-Voice','page_num':1},[('model','Custom-Voice'),('pageNum','1')]),
            ('qianfan_v4_old','query_task',{'task_id':'a'},[('task_id','a')]),
            ('qianfan_v4_old','delete_task',{'task_id':'a'},[('task_id','a')]),
        ]:
            self.post(p,a,values);self.assertCountEqual(self.query(),expected)

    def test_fire_assets_and_v2_type_ambiguities_preserve_input(self):
        self.post('qianfan','list_assets',{'group_type':'AIGC','page_number':1,'page_size':20,
            'sort_by':'CreatedAt','sort_order':'Desc','group_ids':['g']})
        self.assertEqual(self.body(),{'Filter':{'GroupType':'AIGC','GroupIds':['g']},
            'PageNumber':1,'PageSize':20,'SortBy':'CreatedAt','SortOrder':'Desc'})
        self.post('qianfanv3','list_assets',{'group_ids':['g'],'page_size':20})
        self.assertEqual(self.body(),{'Filter':{'GroupIds':['g']},'PageSize':20})
        self.assertEqual(self.query(),[('Action','ListAssets')])
        self.post('qianfanv3','update_asset',{'asset_id':'a','name':'n'})
        self.assertNotIn('ProjectName',self.body())

    def test_fire_v2_create_uses_duration_without_frames(self):
        fields = self.catalog['providers']['qianfanv3']['actions']['create_task']['fields']
        self.assertNotIn('frames', [f['name'] for f in fields])
        duration = next(f for f in fields if f['name'] == 'duration')
        self.assertNotIn('frames', duration['documentation']['description'])
        self.post('qianfanv3', 'create_task', {
            'model': 'S2.0-Fast', 'content': [{'type': 'text', 'text': 'offline'}],
            'duration': 5, 'generate_audio': False, 'priority': 0,
        })
        self.assertEqual(self.http.call_args.args[:2], (
            'POST', 'https://qianfan.baidubce.com/v2/mm/fire/generations/tasks'))
        self.assertEqual(self.body()['duration'], 5)
        self.assertIs(self.body()['generate_audio'], False)
        self.assertEqual(self.body()['priority'], 0)
        self.assertNotIn('frames', self.body())

    def test_fire_v2_three_actions_reject_frames_before_transport(self):
        for action, payload in [
            ('create_task', {'model': 'S2.0', 'content': [{'type': 'text', 'text': 'offline'}]}),
            ('query_task', {'task_id': 'offline-task'}),
            ('list_tasks', {'page_num': 1}),
        ]:
            with self.subTest(action=action):
                response = self.client.post('/api/qianfanv3/' + action, json={**payload, 'frames': 120})
                self.assertEqual(response.status_code, 400)
                self.assertIn('frames', response.get_json()['error'])
        self.http.assert_not_called()

    def test_fire_v2_query_list_contract_and_unfiltered_responses(self):
        actions = self.catalog['providers']['qianfanv3']['actions']
        self.assertEqual([(f['location'], f['target']) for f in actions['query_task']['fields']],
                         [('path', ['taskID'])])
        self.assertCountEqual([(f['location'], f['target'][0]) for f in actions['list_tasks']['fields']],
            [('query', key) for key in ['page_num', 'page_size', 'filter.status', 'filter.task_ids', 'filter.model']])
        # 官网查询示例仍带 frames；有无此字段的真实响应均应原样保留。
        for body in [{'id': 'offline-task', 'status': 'succeeded', 'duration': 5, 'frames': 120},
                     {'id': 'offline-task', 'status': 'succeeded', 'duration': 5}]:
            self.http.return_value.json.return_value = body
            record = self.post('qianfanv3', 'query_task', {'task_id': 'a/b ?'})
            self.assertEqual(record['response']['body'], body)
            self.assertEqual(self.http.call_args.args[:2], (
                'GET', 'https://qianfan.baidubce.com/v2/mm/fire/generations/tasks/a%2Fb%20%3F'))
            self.assertIsNone(self.body())
            self.assertEqual(self.query(), [])
        body = {'items': [{'id': 'offline-task', 'status': 'succeeded', 'duration': 5}], 'total': 1}
        self.http.return_value.json.return_value = body
        record = self.post('qianfanv3', 'list_tasks', {'page_num': 2, 'page_size': 10,
            'status': 'succeeded', 'task_ids': ['a', 'b'], 'model': 'S2.0'})
        self.assertEqual(record['response']['body'], body)
        self.assertEqual(self.http.call_args.args[:2], (
            'GET', 'https://qianfan.baidubce.com/v2/mm/fire/generations/tasks'))
        self.assertIsNone(self.body())
        self.assertCountEqual(self.query(), [('page_num', '2'), ('page_size', '10'),
            ('filter.status', 'succeeded'), ('filter.task_ids', 'a'), ('filter.task_ids', 'b'), ('filter.model', 'S2.0')])

    def test_fire_v2_client_blocks_frames_including_extra(self):
        client = web.qianfanv3_client.QianfanV3Client(api_key='offline-placeholder', link_version='v2')
        payload = {'model': 'S2.0', 'content': [{'type': 'text', 'text': 'offline'}]}
        for options in [{'frames': 120}, {'frames': 0}, {'extra': {'frames': 120}}, {'extra': {'frames': None}}]:
            with self.subTest(options=options), self.assertRaisesRegex(ValueError, 'frames'):
                client.create_task(**payload, **options)
        self.http.assert_not_called()
        client.create_task(**payload, duration=5, generate_audio=False)
        self.assertEqual(self.body(), {**payload, 'duration': 5, 'generate_audio': False})

    def test_historical_v3_client_keeps_its_separate_contract(self):
        client = web.qianfanv3_client.QianfanV3Client(api_key='offline-placeholder', link_version='v3')
        client.create_task(model='S2.0', content=[{'type': 'text', 'text': 'offline'}], frames=120)
        self.assertEqual(self.body()['frames'], 120)
        self.assertTrue(self.http.call_args.args[1].endswith('/api/v3/contents/generations/tasks'))

    def test_v4_v1_get_body_and_v2_paths(self):
        self.post('qianfan_v4_old','list_tasks',{'page_num':2,'status':'succeeded','task_ids':['a','b']})
        self.assertEqual(self.http.call_args.args[0],'GET')
        self.assertEqual(self.query(),[('page_num','2')])
        self.assertEqual(self.body(),{'status':'succeeded','task_ids':['a','b']})
        self.post('qianfan_v4_new','delete_task',{'task_id':'a/b ?'})
        self.assertTrue(self.http.call_args.args[1].endswith('/tasks/a%2Fb%20%3F/cancel'))
        self.assertIsNone(self.body())

    def test_minimax_extra_and_regeneration_oneof(self):
        self.post('minimax','create_task',{'model':'MiniMax-H3','resolution':'768P','duration':4,
            'content':[{'type':'text','text':'海边'}],'extra':{'aigc_watermark':False}})
        self.assertEqual(self.body()['extra'],{'aigc_watermark':False})
        self.assertNotIn('aigc_watermark',self.body())
        base={'model':'MiniMax-H3','resolution':'2K'}
        self.post('minimax','create_regeneration',{**base,'source_task_id':'a'})
        self.post('minimax','create_regeneration',{**base,'content':[{'type':'video_url','role':'base_video','video_url':{'url':'a'}}]})
        self.http.reset_mock()
        for values in [base,{**base,'source_task_id':'a','content':[{}]}]:
            r=self.client.post('/api/minimax/create_regeneration',json=values)
            self.assertEqual(r.status_code,400)
        self.http.assert_not_called()

    def test_seedance_new_fields_draft_and_repeated_query(self):
        self.post('seedance','create_task',{'model':'ep-offline','content':[{'type':'draft_task','draft_task':{'id':'d'}}],
            'execution_expires_after':3600,'priority':0,'draft':False,'tools':[{'type':'web_search'}],'output_format':'mov'})
        self.assertEqual(self.body()['content'][0]['draft_task'],{'id':'d'})
        self.assertIs(self.body()['draft'],False)
        self.assertEqual(self.http.call_args.args[1],'https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks')
        self.post('seedance','list_tasks',{'filter_task_ids':['a','b'],'status':'expired'})
        self.assertCountEqual(self.query(),[('filter.task_ids','a'),('filter.task_ids','b'),('filter.status','expired')])

    def action_at(self,provider,path,method):
        return next(a for a,s in self.catalog['providers'][provider]['actions'].items() if s['path']==path and s['method']==method)

    def test_kling_modern_paths_nested_options_and_exclusive_query(self):
        action=self.action_at('kling','/omni-video/kling-o1','POST')
        self.post('kling',action,{'contents':[{'type':'prompt','text':'海面'}], 'settings_duration':5,
            'options_watermark_info':{'enabled':False}})
        self.assertEqual(self.body()['settings']['duration'],5)
        self.assertEqual(self.body()['options']['watermark_info']['enabled'],False)
        self.assertEqual(self.http.call_args.kwargs['headers']['Authorization'],'Bearer offline-placeholder')
        query=self.catalog['providers']['kling']['actions'][action]['poll']['action']
        self.post('kling',query,{'task_ids':['a','b']})
        self.assertEqual(self.query(),[('task_ids','a,b')])
        self.http.reset_mock()
        r=self.client.post('/api/kling/'+query,json={'task_ids':['a'],'external_task_ids':['b']})
        self.assertEqual(r.status_code,400);self.http.assert_not_called()

    def test_kling_path_alternative_and_multi_element_poll(self):
        a=self.action_at('kling','/v1/videos/avatar/image2video/{id}','GET')
        self.post('kling',a,{'external_task_id':'external/id'})
        self.assertTrue(self.http.call_args.args[1].endswith('/external%2Fid'))
        actions=self.catalog['providers']['kling']['actions']
        init=self.action_at('kling','/v1/videos/multi-elements/init-selection','POST')
        create=self.action_at('kling','/v1/videos/multi-elements','POST')
        self.assertNotIn('poll',actions[init]);self.assertIn('poll',actions[create])

    def test_vidu_model_specific_types_subjects_cancel_and_list(self):
        actions=self.catalog['providers']['vidu']['actions']
        q3=actions['create_viduq3_reference_to_video_subject']
        subject=next(f for f in q3['fields'] if f['name']=='subjects')
        self.assertEqual(subject['valueType'],'array')
        self.assertNotIn('server_id',[f['name'] for f in q3['fields']])
        self.post('vidu','cancel_task',{'task_id':'a/b'})
        self.assertTrue(self.http.call_args.args[1].endswith('/tasks/a%2Fb/cancel'))
        self.assertEqual(self.body(),{'id':'a/b'})
        self.post('vidu','list_tasks',{'task_ids':['a','b'],'pager.page':2})
        self.assertCountEqual(self.query(),[('task_ids','["a","b"]'),('pager.page','2')])
        self.assertEqual(next(f for f in actions['create_viduq2_pro_image_to_video']['fields'] if f['name']=='images')['valueType'],'string')
        self.assertEqual(next(f for f in actions['create_q4_img2video']['fields'] if f['name']=='images')['valueType'],'array')

    def test_all_catalog_actions_dispatch_log_and_preserve_every_input(self):
        # 遍历实际页面使用的全部入口，检查无 TypeError、字段无遗漏、URL 占位符均替换。
        count=0
        for provider,p in self.catalog['providers'].items():
            for action,s in p['actions'].items():
                with self.subTest(provider=provider,action=action):
                    values={}
                    for f in s['fields']:
                        if f['type']=='select':
                            v=next(v for v in f['options'] if v!='')
                            if f['valueType'] in ['integer','int','long','number','float','double']:v=int(v)
                        elif f['type']=='bool':v=False
                        elif f['type']=='number':v=1
                        elif f['type'] in ['list','content']:v=['offline'] if f['type']=='list' else [{'type':'text','text':'offline'}]
                        elif f['type']=='json':v=[] if f['valueType']=='array' else {'offline':False}
                        else:v='offline'
                        values[f['name']]=v
                    for group in s.get('exclusive',[]):
                        for k in group[1:]:values.pop(k,None)
                    record=self.post(provider,action,values)
                    self.assertNotIn('{',self.http.call_args.args[1])
                    self.assertNotIn('}',self.http.call_args.args[1])
                    self.assertEqual(self.http.call_args.args[0],s['method'])
                    body=self.body();query=dict(self.http.call_args.kwargs.get('params') or [])
                    for f in s['fields']:
                        if f['name'] not in values:continue
                        if f['location']=='body':
                            sent=body
                            for key in f['target']:sent=sent[key]
                            self.assertEqual(sent,values[f['name']])
                        elif f['location']=='query':self.assertIn(f['target'][0],query)
                    self.assertIn('navigation',record)
                    self.assertTrue(Path(record['response']['_log_file']).is_file())
                    count+=1
        self.assertEqual(count,212)

    def test_unknown_field_rejected_before_transport(self):
        r=self.client.post('/api/qianfan_k/create_img2video',json={'model':'K3.0','image':'a','prompt':'b','aspect_ratio':'16:9'})
        self.assertEqual(r.status_code,400);self.http.assert_not_called()


if __name__=='__main__':unittest.main()
