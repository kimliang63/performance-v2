# 2026-12-14 活动详情状态精简：修改前基线

本目录保存移除“考核审定流程状态”独立看板前的活动详情页。

在 `prototype/perf/` 目录回滚本轮页面改动：

```sh
cp confirmed/backups/baseline-20261214-before-activity-flow-summary/perf-activity-detail.html current/perf-activity-detail.html
```

修改后版本保存在相邻的 `baseline-20261214-after-activity-flow-summary/` 目录。`CHANGELOG.md` 是保存基线时的完整记录，恢复前应检查之后新增的内容。
