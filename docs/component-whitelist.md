# 页面组件白名单与代码片段

适用范围：Next Design System 的页面、业务示例和组件预览。生成页面前先读本文件，再核对所列源码。以下为 React/TSX 标准用法；组件样式由项目 token 与现有 Ant Design 示例提供，不将片段改写成自绘 HTML/CSS 控件。

## 来源与边界

- `packages/ui/src/index.ts` 当前未导出以下七类基础控件，故从 `antd` 导入。将来出现本地封装时，先核对导出和示例，再更新白名单。
- 颜色、字号、间距、圆角查 `packages/tokens/src/index.ts` 及对应定义；控件尺寸查 `packages/tokens/src/components.ts`。文档站由 `apps/docs/src/main.tsx` 注入 CSS 变量。沿用所在页面模式的 `ConfigProvider` 主题和语言环境，不把示例中的局部配置复制成全局规则。
- 片段固定组件选择、常用 API 与状态。业务文案、数据和回调按需求替换。需要新变体、外观覆盖或共享 token 变更，先按 `AGENTS.md` 的规范缺口规则确认。

| 组件 | 标准来源 | 对照示例 | 已有用法 |
| --- | --- | --- | --- |
| Button | `antd` | `apps/docs/src/GeneralComponentPage.tsx` | primary、默认、danger、disabled、loading；small/default/large |
| Input | `antd` | `apps/docs/src/InputPage.tsx` | Input、TextArea、Password、OTP；allowClear、状态、尺寸 |
| Tabs | `antd` | `apps/docs/src/TabsPage.tsx` | items、activeKey、onChange；line/card |
| Steps | `antd` | `apps/docs/src/StepsPage.tsx` | items、current、status；横向/纵向 |
| Modal | `antd` | `apps/docs/src/FeedbackPage.tsx` | open、onCancel、onOk、centered |
| Alert | `antd` | `apps/docs/src/FeedbackPage.tsx` | info/success/warning/error、showIcon、closable |
| Tag | `antd` | `apps/docs/src/DataDisplayPage.tsx` | 默认、success/warning/error、closable；业务状态映射核对原页面 |

## 可复制的 TSX 片段

片段假定页面已沿用相应模式的 token 与主题。图标先核对 `apps/docs/src/IconsPage.tsx` 和 `apps/docs/src/vendor/lucide/index.mjs` 的实际导出。

### Button

```tsx
import { Button } from 'antd';

<Button type="primary" loading={saving} onClick={handleSave}>保存</Button>
<Button onClick={handleCancel}>取消</Button>
<Button danger onClick={handleDelete}>删除</Button>
```

### Input

```tsx
import { Input } from 'antd';

<Input aria-label="设备名称" value={name} onChange={(event) => setName(event.target.value)}
  placeholder="请输入设备名称" allowClear maxLength={40} />
```

表单校验使用现有 `Form.Item` 规则；多行、密码、验证码分别用 `Input.TextArea`、`Input.Password`、`Input.OTP`。

### Tabs

```tsx
import { Tabs } from 'antd';

<Tabs items={[
  { key: 'overview', label: '概览', children: <Overview /> },
  { key: 'devices', label: '设备', children: <DeviceList /> },
]} activeKey={activeKey} onChange={setActiveKey} />
```

### Steps

```tsx
import { Steps } from 'antd';

<Steps current={current} items={[
  { title: '基本信息', description: '填写设备信息' },
  { title: '确认提交', description: '核对并提交' },
]} />
```

带表单校验和暂存的流程先对照项目分步表单模式。

### Modal

```tsx
import { Modal } from 'antd';

<Modal centered title="确认提交" open={open} onCancel={() => setOpen(false)}
  onOk={handleSubmit}>请核对当前配置。</Modal>
```

### Alert

```tsx
import { Alert } from 'antd';

<Alert type="warning" showIcon title="设备异常" closable />
```

### Tag

```tsx
import { Tag } from 'antd';

<Tag color="success">正常</Tag>
<Tag color="warning">待处理</Tag>
<Tag color="error">异常</Tag>
```

## 标准组件与业务组合区

基础交互控件及其状态必须使用白名单中的组件与文档示例。禁止手写按钮、输入框、标签页、步骤条、弹窗、提示条、标签的视觉变体；不得用业务 CSS 覆盖组件内部类名。布局容器、字段组合、信息卡片等业务组合区可以组装标准组件，并使用语义匹配的现有颜色、排版、间距和圆角 token。业务组合区不得自行创造基础控件的 hover、focus、disabled、error、loading 状态。没有对应变体时按 `AGENTS.md` 的规范缺口规则处理。
