# 贡献与 Git 约定

## 分支

- `main` 保存可用的项目基线。
- 较完整的改动从 `main` 创建短期分支，例如 `feat/tokens-color`、`fix/button-focus`、`docs/getting-started`。
- 合并前运行 `pnpm typecheck`、`pnpm lint` 和 `pnpm format:check`。

## 提交

提交标题使用 `类型: 简短说明`：

- `feat:` 新增功能或组件
- `fix:` 修复问题
- `docs:` 修改文档
- `chore:` 构建、依赖与仓库维护

提交时只包含与这次改动有关的文件。`node_modules`、构建产物、日志和本机环境文件不进入仓库。

## 发布

组件包计划内部发布；版本号、发布权限和发布流程在首次发布前确定。
