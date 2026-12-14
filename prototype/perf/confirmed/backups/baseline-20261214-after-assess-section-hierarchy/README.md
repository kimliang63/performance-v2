# 2026-12-14 考核审定配置层级：修改后基线

本轮仅调整方案向导中考核审定的区块层级。修改前基线是相邻的 `baseline-20261214-after-selected-control-style/`。

在 `prototype/perf/` 目录回滚本轮改动：

```sh
cp confirmed/backups/baseline-20261214-after-selected-control-style/perf-scheme-wizard.html current/perf-scheme-wizard.html
```

恢复本轮改动：

```sh
cp confirmed/backups/baseline-20261214-after-assess-section-hierarchy/perf-scheme-wizard.html current/perf-scheme-wizard.html
```

本目录的 `CHANGELOG.md` 是保存时的完整记录。恢复整份变更记录前，请先检查后来新增的内容。
