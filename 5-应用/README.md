# 5-应用

可运行的本地 Web 调用台。

- `web-主调用台/` — 统一调用台（端口 5000），覆盖千帆 Fire/K/V、原厂（seedance/kling/vidu）、中转（transfer/daxin）。
  - 启动：`python "5-应用/web-主调用台/app.py"` → http://127.0.0.1:5000
- `face-auth-demo/` — 真人认证 H5 前端 demo（静态页）。

另：Fire V3 的独立调用台在 `1-接口调用/千帆-新链路/web/`（端口 5001），因与 V3 client 强耦合，未迁到此处。

两个 Flask 应用通过向上查找 `config.json` 定位根目录读取凭证，并把调用留痕写入 `2-排查与日志/运行日志/`。
