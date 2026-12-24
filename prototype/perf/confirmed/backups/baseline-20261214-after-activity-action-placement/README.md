# 2026-12-14 活动详情操作入口调整：修改后基线

本目录保存流程干预、环节管理和导出入口调整后的活动详情页。修改前基线是相邻的 `baseline-20261214-after-activity-calendar-trim/`。

在 `prototype/perf/` 目录回滚本轮页面改动：

```sh
cp confirmed/backups/baseline-20261214-after-activity-calendar-trim/perf-activity-detail.html current/perf-activity-detail.html
```

恢复本轮页面改动：

```sh
cp confirmed/backups/baseline-20261214-after-activity-action-placement/perf-activity-detail.html current/perf-activity-detail.html
```

`CHANGELOG.md` 是保存基线时的完整记录。恢复整份变更记录前，请先检查之后新增的内容。
