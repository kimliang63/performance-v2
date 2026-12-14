# 考核审定适配前基线

- 基线时间：2026-12-10
- 基线目录：`prototype/perf/confirmed/backups/baseline-20261210-before-assess-reconcile/files/`
- 适用范围：方案、活动、考核进度看板相关原型页面
- 回滚方式：将 `files/` 中对应文件复制回 `prototype/perf/current/`，再按 `checksums.sha256` 校验
- 本基线不包含：工作区其他未提交改动，也不代表整个仓库的干净状态

## 页面快照

- `perf-scheme-wizard.html`
- `perf-scheme-detail.html`
- `perf-activity.html`
- `perf-activity-detail.html`
- `perf-activity-progress.html`
- `perf-report-progress.html`
- `perf-activity-new.html`
- `perf-activity-launch.html`

## 当前工作区状态

详见 `git-status-before.txt`。本次修改只围绕上述页面及 `prototype/perf/CHANGELOG.md` 展开，不覆盖其他用户改动。
