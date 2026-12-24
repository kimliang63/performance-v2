# 考核审定连续流程适配后基线

- 基线时间：2026-12-10
- 基线目录：`prototype/perf/confirmed/backups/baseline-20261210-after-assess-reconcile/files/`
- 对应修改前基线：`prototype/perf/confirmed/backups/baseline-20261210-before-assess-reconcile/`
- 适用范围：绩效方案、绩效活动、考核进度看板及其详情和发起入口
- 表单、工作台、移动端、流程引擎、消息中心及后端数据逻辑不在本基线范围内

## 页面快照

- `perf-scheme-wizard.html`
- `perf-scheme-detail.html`
- `perf-activity.html`
- `perf-activity-detail.html`
- `perf-activity-progress.html`
- `perf-report-progress.html`
- `perf-activity-new.html`
- `perf-activity-launch.html`

同时保存本次变更结束时的 `CHANGELOG.md`、`checksums.sha256` 和 `git-status-after.txt`。

## 回滚

回滚到本次修改前：

1. 将 `../baseline-20261210-before-assess-reconcile/files/` 中的 8 个页面复制回 `prototype/perf/current/`。
2. 在仓库根目录按 `../baseline-20261210-before-assess-reconcile/checksums.sha256` 校验。

撤回本基线并恢复修改后状态：

1. 将本目录 `files/` 中的 8 个页面复制回 `prototype/perf/current/`。
2. 在仓库根目录按 `checksums.sha256` 校验。

本次工作开始前已存在的其他未提交改动记录在基线目录的 `git-status-after.txt` 中，不属于本次页面快照；回滚本次页面时不要整体回退工作区。

## 本基线关键口径

- 新活动使用“考核审定”连续流程；历史活动继续显示旧“绩效考核 / 结果审定”双环节。
- 新活动发起后锁定考核组名单、方案版本和完整评分/审定路径，不支持补加人员或手动开启个人流程。
- 考核审定导入只保存待核对数据，节点提交前不计入真实到达。
- 考核进度默认展示 2026 年 6 月新活动，历史双环节可在看板设置中开启。
