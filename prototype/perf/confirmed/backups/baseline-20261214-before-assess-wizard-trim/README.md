# 2026-12-14 考核审定向导精简：修改前基线

包含方案向导、方案详情和变更记录在本轮五处批注修改前的快照。此前的按环节配置和 2026-12-10 适配基线均未覆盖。

回滚页面时，在 `prototype/perf/` 目录执行：

```sh
cp confirmed/backups/baseline-20261214-before-assess-wizard-trim/perf-scheme-wizard.html current/perf-scheme-wizard.html
cp confirmed/backups/baseline-20261214-before-assess-wizard-trim/perf-scheme-detail.html current/perf-scheme-detail.html
```

`CHANGELOG.md` 仅供核对历史状态；如要恢复整份文件，先检查快照之后新增的记录。
