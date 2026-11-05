# 内部 ku 文档 · Fire/Fire2 素材接口节选

来源：https://ku.baidu-int.com/d/S4bLGXUPtn07Td （章节「四、QF-Video → AssetGroup / Asset」）
已剔除 Bearer 凭据行。

---

## AssetGroup
### Create
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X POST 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets-group' \
--data '{
    "Name": "testGroup-02"
}'
```
```python
curl -X POST 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets-group' \
--data '{
    "Name": "988test"
}'
```
### Get
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X GET 'http://10.178.158.78:8861/beta/aigc/generations/qianfan-assets-group?id=6a9e306a3814738b02b322eb' \
```
```python
curl -X GET 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets-group?id=6a75c0cd4685f65aa0ca8694' \
```
### List
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X POST 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets-group/list' \
--data '{
    "Filter": {
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 10
}'


curl -X POST 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets-group/list' \
--data '{
    "Filter": {
        "GroupIds": ["6aa9039d3814738b02b3236a"],
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 10
}'
```
```python
curl -X POST 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets-group/list' \
--data '{
    "Filter": {
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 10
}'


curl -X POST 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets-group/list' \
--data '{
    "Filter": {
        "GroupIds": ["6a75c0cd4685f65aa0ca8694"],
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 10
}'
```
### Update
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X PUT 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets-group' \
--data '{
    "Id": "6a9a81703814738b02b32201",
    "Name": "0807-testGroup-1111111111",
    "Description": "test-update"
}'
```
```python
curl -X PUT 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets-group' \
--data '{
    "Id": "6a75c0cd4685f65aa0ca8694",
    "Name": "0807-qf-testGroup-1111111111",
    "Description": "test-update"
}'
```
### Delete
```python
curl -X DELETE 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets-group' \
--data '{
    "Id": "6aa9039d3814738b02b3236a"
}'
```
## Asset
### Create
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X POST 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets' \
--data '{  
  "GroupId": "6a9fe3663814738b02b3232e",
  "URL": "https://qatest-2video.bj.bcebos.com/jpg/%E4%BA%BA%E8%84%B82.jpg?authorization=bce-auth-v1%2Fc453e4d7694045cd92b5875e29ed2fbd%2F2026-09-08T09%3A25%3A00Z%2F-1%2Fhost%2F22d80c087b43f570db8f1266f871483d13365221ffc85fd3f6176adafdde8a97",
  "Name": "test-asset-0807-01",
  "AssetType": "Image"
}'
```
```python
curl -X POST 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets' \
--data '{  
  "GroupId": "6a9fac1836d05f09fb3751f4",
  "URL": "https://cdn.qt.chongqingsongzan.com/three_day/202609/10445727_1788744994240_190.jpg",
  "Name": "9c99c803e2baa414ec152576946088e5",
  "AssetType": "Image"
}'
```
### Get
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X GET 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets?id=6aa8e8893814738b02b32365' \
```
```python
curl -X GET 'https://qianfan.baidubce.com/beta/aigc/generations/qianfan-assets?id=6a8b9a360cfbb5be68cdbac5' \
```
### List
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X POST 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets/list' \
--data '{
    "Filter": {
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 2
}'


curl -X POST 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets/list' \
--data '{
    "Filter": {
        "GroupIds": ["6a9a81703814738b02b32201"],
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 10
}'
```
```python
curl -X POST 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets/list' \
--data '{
    "Filter": {
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 2
}'


curl -X POST 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets/list' \
--data '{
    "Filter": {
        "GroupIds": ["6a75c0cd4685f65aa0ca8694"],
        "GroupType": "AIGC"
    },
    "PageNumber": 1,
    "PageSize": 10
}'
```
### Update
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X PUT 'http://10.178.158.78:8861/beta/aigc/generations/qianfan-assets' \
--data '{
    "Id": "6a9e30a33814738b02b322ee",
    "Name": "6666666666666666666666666666"
}'
```
```python
curl -X PUT 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets' \
--data '{
    "Id": "6a75c334634633819d91992e",
    "Name": "6666666666666666666666666666"
}'
```
### Delete
Host：127.0.0.1

Sanbox：10.178.152.179

```python
curl -X DELETE 'http://127.0.0.1:8861/beta/aigc/generations/qianfan-assets' \
--data '{
    "Id": "6aa8e8893814738b02b32365"
}'
```
```python
curl -X DELETE 'http://10.79.15.177:8861/beta/aigc/generations/qianfan-assets' \
--data '{
    "Id": "6a75a8d0f8b564ddb3ed9056"
}'
```
