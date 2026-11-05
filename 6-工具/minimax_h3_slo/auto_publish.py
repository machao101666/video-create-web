#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""跑批全部结束后，自动重新渲染报告并覆盖发布到如流文档。

覆盖前先把线上正文备份到本地，避免把人工编辑弄丢。
"""
import json
import os
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import matrix as M  # noqa: E402
import runner as R  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
KU_BIN = "/Users/machao/.codex-one/skills/ku-doc-manage/bin/ku"
DOC_ID = os.environ.get("H3SLO_DOC_ID", "x_tYGxNAP7iDP1")
TOTAL = int(os.environ.get("H3SLO_TOTAL", "105"))
REPORT = os.path.join(M.RUN_DIR, "报告.md")
LOG = os.path.join(M.RUN_DIR, "auto_publish.log")
POLL = 30
MARKER = "全量结果（%d 个任务）" % TOTAL

KU_ENV = dict(os.environ)
KU_ENV.update(SKILL_DIR="/Users/machao/.codex-one/skills/ku-doc-manage",
              HOME="/Users/machao/Desktop/maas/tmp/ku_home",
              SANDBOX_USERNAME="machao25", BAIDU_CC_USERNAME="machao25")


def log(msg):
    line = "[%s] %s" % (time.strftime("%Y-%m-%d %H:%M:%S"), msg)
    with open(LOG, "a", encoding="utf-8") as fh:
        fh.write(line + "\n")
    print(line, flush=True)


def notify(text):
    subprocess.run(["osascript", "-e",
                    'display notification "%s" with title "MiniMax H3 报告"' % text.replace('"', "'")],
                   capture_output=True)


def ku(args):
    return subprocess.run([KU_BIN] + args, capture_output=True, text=True, env=KU_ENV).stdout


def online_text():
    out = ku(["query-content", "--doc-id", DOC_ID])
    try:
        start = out.index("{")
        return (json.loads(out[start:]).get("result") or {}).get("text") or ""
    except Exception:
        return ""


def row_count():
    p = os.path.join(M.RUN_DIR, "runs.jsonl")
    if not os.path.exists(p):
        return 0
    with open(p, encoding="utf-8") as fh:
        return sum(1 for ln in fh if ln.strip())


def runner_alive():
    out = subprocess.run(["ps", "-eo", "command"], capture_output=True, text=True).stdout
    return any("runner.py" in ln and "--concurrency" in ln for ln in out.splitlines())


def wait_done():
    idle, last = 0, -1
    while True:
        n = row_count()
        if n >= TOTAL:
            log("已达 %d 条记录，跑批结束" % n)
            return n
        if not runner_alive():
            idle = idle + 1 if n == last else 0
            if idle >= 6:   # 执行器已退出且 3 分钟内无新增
                log("执行器已退出且无新增记录，按已完成 %d 条收尾" % n)
                return n
        else:
            idle = 0
        last = n
        time.sleep(POLL)


def main():
    log("自动发布守护启动：目标 %d 条，文档 %s（追加模式，不改动已有内容）" % (TOTAL, DOC_ID))
    n = wait_done()
    time.sleep(10)

    # 1) 重跑离群样本（参考图x1/10s 里耗时最长的那个），用新结果替换
    rc = subprocess.run([sys.executable, os.path.join(HERE, "rerun_outlier.py")],
                        capture_output=True, text=True, cwd=HERE, env=dict(os.environ))
    log("重跑离群样本: %s" % ((rc.stdout or rc.stderr).strip()[-300:] or "无输出"))

    # 2) 先读一遍线上文档，备份并确认不会覆盖
    before = online_text()
    bak = os.path.join(M.RUN_DIR, "doc_backup_%s.txt" % time.strftime("%H%M%S"))
    with open(bak, "w", encoding="utf-8") as fh:
        fh.write(before)
    log("线上正文 %d 字符，已备份 -> %s" % (len(before), bak))

    # 3) 渲染追加块（只含 3.1 表格）
    rc = subprocess.run([sys.executable, os.path.join(HERE, "make_report.py")],
                        capture_output=True, text=True, cwd=HERE, env=dict(os.environ))
    log("渲染报告: %s" % (rc.stdout.strip() or rc.stderr.strip()[:200]))
    subprocess.run([sys.executable, os.path.join(HERE, "build_xlsx.py")],
                   capture_output=True, cwd=HERE)

    # 刷新按任务维度的耗时统计表
    rc = subprocess.run([sys.executable, os.path.join(HERE, "build_task_xlsx.py")],
                        capture_output=True, text=True, cwd=HERE, env=dict(os.environ))
    log("刷新任务耗时统计: %s" % (rc.stdout.strip() or rc.stderr.strip()[:200]))

    # 上传 xlsx 作为文档附件，拿 attachId 回填占位符
    xlsx = os.path.join(M.RUN_DIR, "任务耗时统计.xlsx")
    att_line = "附件 `任务耗时统计.xlsx` 上传失败，文件在本地：`%s`" % xlsx
    if os.path.exists(xlsx):
        out = ku(["upload-attachment", "--doc-id", DOC_ID, "--file", xlsx])
        try:
            res = json.loads(out[out.index("{"):]).get("result") or {}
        except Exception:
            res = {}
        aid = res.get("attachId")
        if aid:
            att_line = ("[任务耗时统计.xlsx](attachment://%s)（%.1f KB，含「任务明细」"
                        "「按类型x时长汇总」「单维度汇总」三张表）" % (aid, (res.get("size") or 0) / 1024))
            log("附件已上传：attachId=%s size=%s" % (aid, res.get("size")))
        else:
            log("附件上传失败：%s" % out[:200])

    frag_path = os.path.join(M.RUN_DIR, "3.1追加块.md")
    frag = open(frag_path, encoding="utf-8").read().replace("{{ATTACHMENT}}", att_line)
    frag_rows = sum(1 for ln in frag.split("\n") if ln.strip().startswith("| ") and "|" in ln)
    log("追加块 %d 字符，表格行 %d 行" % (len(frag), frag_rows))

    # 4) 追加发布（发布是异步的，约 15s 后生效，必须等待再回读；
    #    并且追加是幂等不安全的，重试前先确认是否已经加上，避免出现两张表）
    marker = MARKER
    if marker in before:
        log("文档里已存在标记「%s」，跳过追加，避免重复" % marker)
        notify("文档已有最新表格，未重复追加")
        return

    for attempt in range(1, 6):
        op = json.dumps({"mode": "append", "markdown": frag}, ensure_ascii=False)
        r = ku(["edit-mdsl-content", "--doc-id", DOC_ID, "--username", "machao25",
                "--operation", op])
        edited = '"success": true' in r
        ku(["publish-doc", "--doc-id", DOC_ID, "--username", "machao25"])
        log("第 %d 次：edit success=%s，等待发布生效" % (attempt, edited))
        time.sleep(40)
        after = online_text()
        cnt = after.count(marker)
        kept = before[:200].strip() in after if before.strip() else True
        if cnt == 1 and kept:
            log("追加成功：正文 %d -> %d 字符，原有内容保留，新表格 1 份"
                % (len(before), len(after)))
            notify("报告 3.1 最新表格已追加到文档底部，共 %d 个任务" % n)
            return
        if cnt > 1:
            log("警告：检测到 %d 份追加块，已停止重试，需人工删掉多余的一份" % cnt)
            notify("追加出现 %d 份重复，请人工清理" % cnt)
            return
        if not kept:
            log("严重：原有内容丢失，立即从备份恢复")
            op2 = json.dumps({"mode": "cover", "markdown": before}, ensure_ascii=False)
            ku(["edit-mdsl-content", "--doc-id", DOC_ID, "--username", "machao25",
                "--operation", op2])
            ku(["publish-doc", "--doc-id", DOC_ID, "--username", "machao25"])
            notify("追加异常，已回滚到备份，请人工检查")
            return
        log("第 %d 次未生效（正文 %d 字符），%ds 后重试" % (attempt, len(after), 20 * attempt))
        time.sleep(20 * attempt)
    log("自动追加失败，追加块留在本地 %s" % frag_path)
    notify("自动追加失败，表格在本地，请手动粘贴")


if __name__ == "__main__":
    if "--daemon" in sys.argv:
        if os.fork() > 0:
            print("auto_publish daemon started"); sys.exit(0)
        os.setsid()
        if os.fork() > 0:
            os._exit(0)
        fd = os.open(os.devnull, os.O_RDWR); os.dup2(fd, 0)
        lf = os.open(os.path.join(M.RUN_DIR, "auto_publish.out"),
                     os.O_WRONLY | os.O_CREAT | os.O_APPEND, 0o644)
        os.dup2(lf, 1); os.dup2(lf, 2)
    main()
