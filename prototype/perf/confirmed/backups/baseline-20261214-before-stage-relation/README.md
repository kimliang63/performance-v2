# 2026-12-14 考核关系按环节配置：修改前基线

保存时点：移除基本信息的统一考核关系选项之前。

包含 `perf-scheme-wizard.html`、`perf-scheme-detail.html` 和当时的 `CHANGELOG.md`。只涵盖本次修改涉及的方案页面；其他未提交工作没有被替换。

回滚本次页面修改：在 `prototype/perf/` 目录执行：

```sh
cp confirmed/backups/baseline-20261214-before-stage-relation/perf-scheme-wizard.html current/perf-scheme-wizard.html
cp confirmed/backups/baseline-20261214-before-stage-relation/perf-scheme-detail.html current/perf-scheme-detail.html
```

`CHANGELOG.md` 保留修改记录；如需恢复整份历史文件，可从本目录单独复制，但先检查其后的新增记录。
