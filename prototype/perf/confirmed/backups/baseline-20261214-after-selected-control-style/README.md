# 2026-12-14 方案向导选中态统一：修改后基线

本次仅修改方案向导的选中态样式。修改前基线是相邻的 `baseline-20261214-after-assess-wizard-trim/`，其中的方案向导与本轮修改开始时完全一致。

在 `prototype/perf/` 目录回滚本次样式：

```sh
cp confirmed/backups/baseline-20261214-after-assess-wizard-trim/perf-scheme-wizard.html current/perf-scheme-wizard.html
```

恢复本轮样式：

```sh
cp confirmed/backups/baseline-20261214-after-selected-control-style/perf-scheme-wizard.html current/perf-scheme-wizard.html
```

本目录的 `CHANGELOG.md` 是保存时的完整记录。恢复整份变更记录前，先检查后来新增的内容。
