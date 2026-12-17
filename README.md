# Next Design System

Next Design System 是一个基于 pnpm workspace 的设计系统 Monorepo。

## 项目预览

**文档站**：集中展示设计规范、设计基础和组件用法。

![设计系统文档站](./docs/images/docs-overview.png)

**设计系统结构**：设计基础、组件实现和文档示例之间的关系。

![设计系统结构图](./docs/images/architecture.png)

**园区工作台**：在业务页面中展示数据概览与图表。

![园区工作台](./docs/images/workbench.png)

**告警处置**：展示告警统计、状态和列表操作。

![告警处置页面](./docs/images/alert-workbench.png)

## 工作区结构

- `apps/docs`：设计系统文档与组件预览应用
- `packages/tokens`：设计令牌
- `packages/ui`：自有 React 组件库
- `packages/antd-adapter`：Ant Design 适配层

## 技术方向

- React 19、Vite、TypeScript
- CSS Variables + CSS Modules
- Light Mode，Slate 中性色与科技蓝
- Ant Design 6 作为初期适配参考

## 命令

- `pnpm install`：安装工作区依赖
- `pnpm workspace:list`：列出工作区项目
- `pnpm typecheck`：对全部工作区执行严格类型检查
- `pnpm lint`：检查 JavaScript、TypeScript 与 React 代码
- `pnpm format:check`：检查仓库格式；`pnpm format` 自动格式化

## 代码规范

- 统一使用 UTF-8、LF 换行、两个空格缩进，文件末尾保留换行。
- TypeScript 启用 strict 模式；新代码避免 `any`，导入类型使用 `import type`。
- React 组件使用 PascalCase，Hook 使用 `use` 前缀；文件与目录使用小写短横线命名。
- 组件样式使用 CSS Modules，跨组件的设计变量使用 CSS Variables。
- 公共接口先在对应 `packages/*` 包中定义；文档应用负责展示与验证。

## Git 协作

分支、提交信息和合并前检查见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
