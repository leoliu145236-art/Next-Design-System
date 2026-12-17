import { useState } from 'react';
import { ConfigProvider, Segmented, Tabs } from 'antd';
import { AppstoreOutlined, DashboardOutlined, FileTextOutlined } from '@ant-design/icons';
import type { TabsProps } from 'antd';
import shared from './DividerPage.module.css';
import styles from './TabsPage.module.css';

type TabKey = 'overview' | 'devices' | 'logs';
type TabMode = 'line' | 'card';

const tabContent: Record<TabKey, { title: string; description: string; detail: string }> = {
  overview: {
    title: '项目概览',
    description: '查看设备接入项目的总体情况。',
    detail: '当前项目：冷链设备接入 · 最近更新：今天',
  },
  devices: {
    title: '设备列表',
    description: '查看项目下的设备及连接状态。',
    detail: '当前有 24 台设备，其中 22 台在线。',
  },
  logs: {
    title: '操作记录',
    description: '查看近期的配置变更与操作。',
    detail: '最近一条记录：更新设备连接参数。',
  },
};

const tabLabels: Array<{ key: TabKey; label: string }> = [
  { key: 'overview', label: '概览' },
  { key: 'devices', label: '设备' },
  { key: 'logs', label: '操作记录' },
];

const code = `import { useState } from 'react';
import { Tabs } from 'antd';

const items = [
  { key: 'overview', label: '概览', children: <Overview /> },
  { key: 'devices', label: '设备', children: <DeviceList /> },
  { key: 'logs', label: '操作记录', children: <OperationLogs /> },
];

function ProjectTabs() {
  const [activeKey, setActiveKey] = useState('overview');
  return <Tabs items={items} activeKey={activeKey} onChange={setActiveKey} />;
}

// 禁用项：{ key: 'archived', label: '归档', disabled: true, children: ... }
// 可关闭标签：type="editable-card"，通过 onEdit 管理 items。`;

export default function TabsPage() {
  const [activeKey, setActiveKey] = useState<TabKey>('overview');
  const [mode, setMode] = useState<TabMode>('line');
  const [openTabs, setOpenTabs] = useState(['项目 A', '项目 B', '项目 C']);
  const [openKey, setOpenKey] = useState('项目 A');
  const content = tabContent[activeKey];
  const items: TabsProps['items'] = tabLabels.map(({ key, label }) => ({
    key,
    label,
    children: (
      <div className={styles.panel} aria-live="polite">
        <span className={styles.eyebrow}>当前标签 · {label}</span>
        <h3>{tabContent[key].title}</h3>
        <p>{tabContent[key].description}</p>
        <small>{tabContent[key].detail}</small>
      </div>
    ),
  }));
  const iconItems: TabsProps['items'] = [
    {
      key: 'overview',
      label: (
        <span className={styles.iconLabel}>
          <DashboardOutlined />
          概览
        </span>
      ),
      children: '项目概览内容',
    },
    {
      key: 'devices',
      label: (
        <span className={styles.iconLabel}>
          <AppstoreOutlined />
          设备
        </span>
      ),
      children: '设备列表内容',
    },
    {
      key: 'logs',
      label: (
        <span className={styles.iconLabel}>
          <FileTextOutlined />
          记录
        </span>
      ),
      children: '操作记录内容',
    },
  ];

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          标签页用于在同一层级的内容分组之间切换，保留当前页面的上下文。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>同级内容分组</h3>
            <p>项目详情中的概览、设备与操作记录属于同一对象，可在页内切换。</p>
          </article>
          <article>
            <h3>工作区切换</h3>
            <p>需要同时处理多个项目或任务时，用可关闭标签保留各自的工作区。</p>
          </article>
          <article>
            <h3>局部信息切换</h3>
            <p>卡片内的不同视图可用简短标签切换；标签的数量和标题应易于扫读。</p>
          </article>
        </div>
        <p className={shared.note}>
          层级不同的页面使用导航；步骤有先后顺序时使用步骤条。标签页用于同级内容。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          点击标签切换下方内容；切换线框或卡片外观时，当前内容保持不变。
        </p>
        <div className={styles.controls}>
          <span>展示形式</span>
          <Segmented
            aria-label="标签页展示形式"
            value={mode}
            onChange={(value) => setMode(value as TabMode)}
            options={[
              { label: '线框', value: 'line' },
              { label: '卡片', value: 'card' },
            ]}
          />
        </div>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.preview}>
            <Tabs
              className={styles.tabs ?? ''}
              type={mode}
              items={items}
              activeKey={activeKey}
              onChange={(key) => setActiveKey(key as TabKey)}
            />
            <output className={styles.feedback}>当前显示：{content.title}</output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          内容随选中标签更新；请使用稳定的 key 标识标签，不依赖标题文字作为状态值。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          选中态以主题色文字和指示线表达；不同容器可选择线框或卡片，暂不可用的内容使用禁用态。
        </p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.variants}>
            <article>
              <h3>线框 · 默认</h3>
              <p>适合页面内的同级内容，选中项有主题色指示线。</p>
              <Tabs
                className={styles.tabs ?? ''}
                defaultActiveKey="devices"
                items={[
                  { key: 'overview', label: '概览', children: '项目概览内容' },
                  { key: 'devices', label: '设备', children: '设备列表内容' },
                  { key: 'logs', label: '操作记录', children: '操作记录内容' },
                ]}
              />
            </article>
            <article>
              <h3>卡片式</h3>
              <p>适合容器内有明确分区边界的内容。</p>
              <Tabs
                className={styles.tabs ?? ''}
                type="card"
                defaultActiveKey="devices"
                items={[
                  { key: 'overview', label: '概览', children: '项目概览内容' },
                  { key: 'devices', label: '设备', children: '设备列表内容' },
                  { key: 'logs', label: '操作记录', children: '操作记录内容' },
                ]}
              />
            </article>
            <article>
              <h3>线框 · 图标 + 文字</h3>
              <p>图标辅助识别高频分组，线框标签不设置左右内边距。</p>
              <Tabs className={styles.tabs ?? ''} defaultActiveKey="overview" items={iconItems} />
            </article>
            <article>
              <h3>卡片 · 图标 + 文字</h3>
              <p>保留卡片边界与左右内边距，图标和文字保持同一水平线。</p>
              <Tabs
                className={styles.tabs ?? ''}
                type="card"
                defaultActiveKey="overview"
                items={iconItems}
              />
            </article>
            <article>
              <h3>禁用标签</h3>
              <p>内容暂不可访问时保留位置并说明原因，禁用项不响应点击。</p>
              <Tabs
                className={styles.tabs ?? ''}
                items={[
                  { key: 'active', label: '运行中', children: '展示运行中的设备' },
                  {
                    key: 'archived',
                    label: '归档（未开放）',
                    disabled: true,
                    children: '归档内容',
                  },
                ]}
              />
            </article>
            <article>
              <h3>可关闭工作区</h3>
              <p>关闭标签会移除对应工作区；至少保留一个标签。</p>
              <Tabs
                className={styles.tabs ?? ''}
                type="editable-card"
                hideAdd
                activeKey={openKey}
                onChange={setOpenKey}
                onEdit={(targetKey, action) => {
                  if (action !== 'remove' || openTabs.length === 1) return;
                  const next = openTabs.filter((tab) => tab !== targetKey);
                  setOpenTabs(next);
                  if (openKey === targetKey) setOpenKey(next[0] ?? '');
                }}
                items={openTabs.map((tab) => ({
                  key: tab,
                  label: tab,
                  children: `${tab} 的工作区内容`,
                }))}
              />
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">标签文字、指示线和容器边界沿用设计系统的语义 Token。</p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>选中标签、线框指示线</span>
            <code>colorPrimary / inkBarColor</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>默认标签文字与内容标题</span>
            <code>itemColor</code>
          </div>
          <div>
            <code>--color-text-disabled</code>
            <span>禁用标签文字</span>
            <code>itemDisabledColor</code>
          </div>
          <div>
            <code>--color-border-secondary</code>
            <span>导航分隔线与卡片边界</span>
            <code>colorBorderSecondary</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>内容面板与卡片背景</span>
            <code>cardBg</code>
          </div>
          <div>
            <code>--space</code>
            <span>标签与内容间距 · 16px</span>
            <code>layout gap</code>
          </div>
          <div>
            <code>--space-sm</code>
            <span>仅卡片式标签左右内边距 · 12px</span>
            <code>card tab padding inline</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 items 定义同级标签，activeKey 与 onChange 控制当前内容；禁用与关闭由业务状态控制。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          仅展示少量同级分组；标签很多时可利用 Ant Design 的溢出导航，避免压缩标题。
        </p>
      </section>
    </div>
  );
}
