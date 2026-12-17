import { useState } from 'react';
import { Breadcrumb, Segmented } from 'antd';
import {
  AppstoreOutlined,
  UnorderedListOutlined,
  DesktopOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import shared from './DividerPage.module.css';
import styles from './BreadcrumbPage.module.css';

type CrumbStyle = 'text' | 'icon' | 'menu';
type Section = 'list' | 'alerts' | 'inspection';
const sectionNames: Record<Section, [string, string]> = {
  list: ['设备列表', '冷链网关 A-01'],
  alerts: ['设备告警', '低温告警 A-01'],
  inspection: ['巡检记录', '巡检任务 A-01'],
};

const code = `import { Breadcrumb } from 'antd';
import { AppstoreOutlined } from '@ant-design/icons';

// 从二级页面开始，按真实上级路径展示
const items = [
  { title: <><AppstoreOutlined /> 设备管理</>, href: '/devices' },
  {
    title: '设备列表',
    href: '/devices/list',
    menu: { items: [
      { key: 'list', label: '设备列表' },
      { key: 'alerts', label: '设备告警' },
    ] },
  },
  { title: '冷链网关 A-01' }, // 当前页不设置 href
];

<header className="page-header">
  <Breadcrumb separator="/" items={items} />
  <h1>冷链网关 A-01</h1>
</header>

// 一级页面直接显示标题，不渲染 Breadcrumb。
// menu 的选择事件应接入实际业务路由。`;

export default function BreadcrumbPage() {
  const [depth, setDepth] = useState(2);
  const [style, setStyle] = useState<CrumbStyle>('text');
  const [section, setSection] = useState<Section>('list');
  const [message, setMessage] = useState('点击上级路径可返回对应层级');
  const path = ['设备管理', ...sectionNames[section], '编辑配置'];
  const icons = [AppstoreOutlined, UnorderedListOutlined, DesktopOutlined, SettingOutlined];
  const items = path.slice(0, depth).map((title, index) => {
    const Icon = icons[index]!;
    const crumbTitle =
      style === 'icon' || style === 'menu' ? (
        <span className={styles.iconTitle}>
          <Icon aria-hidden="true" />
          {title}
        </span>
      ) : (
        title
      );
    if (index === depth - 1) return { title: crumbTitle, key: String(index) };
    return {
      title: crumbTitle,
      key: String(index),
      href: `#breadcrumb-demo-${index}`,
      onClick: (event: React.MouseEvent) => {
        event.preventDefault();
        setDepth(index + 1);
        setMessage(`已返回：${title}`);
      },
      ...(style === 'menu' && index === 1
        ? {
            menu: {
              selectedKeys: [section],
              items: (Object.keys(sectionNames) as Section[]).map((key) => ({
                key,
                label: sectionNames[key][0],
              })),
              onClick: ({ key }: { key: string }) => {
                const next = key as Section;
                setSection(next);
                setMessage(`已切换同级页面：${sectionNames[next][0]}`);
              },
            },
            dropdownProps: { trigger: ['click'] as 'click'[] },
            onClick: (event: React.MouseEvent) => event.preventDefault(),
          }
        : {}),
    };
  });

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          帮助用户确认当前业务页在信息架构中的位置，并返回明确的上级页面。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>详情页</h3>
            <p>从设备列表进入详情时，显示“设备管理 / 设备列表 / 当前设备”。</p>
          </article>
          <article>
            <h3>编辑页</h3>
            <p>从详情进入编辑配置时，保留原来的上级路径，方便逐级返回。</p>
          </article>
          <article>
            <h3>多级工作区</h3>
            <p>项目、列表、记录之间具有稳定层级时，显示当前位置和返回入口。</p>
          </article>
        </div>
        <p className={shared.note}>
          一级菜单页直接显示页面标题；仅当上级路径明确时才显示面包屑，不按菜单层级自动生成。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          选择页面层级，观察面包屑与标题的关系；点击上级链接可返回对应页面。
        </p>
        <div className={styles.controls}>
          <div>
            页面层级{' '}
            <Segmented
              aria-label="页面层级"
              value={depth}
              onChange={(value) => {
                setDepth(Number(value));
                setMessage('点击上级路径可返回对应层级');
              }}
              options={[
                { label: '二级', value: 2 },
                { label: '三级', value: 3 },
                { label: '四级', value: 4 },
              ]}
            />
          </div>
          <div>
            层级样式{' '}
            <Segmented
              aria-label="层级样式"
              value={style}
              onChange={(value) => setStyle(value as CrumbStyle)}
              options={[
                { label: '纯文字', value: 'text' },
                { label: '图标＋文字', value: 'icon' },
                { label: '带下拉菜单', value: 'menu' },
              ]}
            />
          </div>
        </div>
        <div className={styles.preview}>
          <div className={styles.pageHeader}>
            {depth > 1 && <Breadcrumb className={styles.crumb!} separator="/" items={items} />}
            <h3>{path[depth - 1]}</h3>
          </div>
          <div className={styles.pageBody}>
            <strong>{path[depth - 1]}</strong>
            <p>当前业务页面的主要内容区域。上方路径只表达真实的页面层级。</p>
          </div>
          <output className={styles.feedback}>
            {depth === 1 ? '一级页面：不展示面包屑' : message}
          </output>
        </div>
        <p className={shared.note}>
          面包屑从二级页面开始展示。选择“带下拉菜单”并保持三级或四级页面，可在第二层切换设备列表、设备告警或巡检记录。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据路径深度和可用空间决定是否展示上级链接与同级菜单，保持当前页清晰可辨。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>一级页面</h3>
            <p>从主菜单直接进入的列表、看板等页面，只展示页面标题。</p>
          </article>
          <article>
            <h3>多级路径</h3>
            <p>上级节点可点击返回；末级仅展示当前页名称，不设置跳转链接。</p>
          </article>
          <article>
            <h3>图标＋文字</h3>
            <p>图标与层级名称并列，帮助识别入口；图标不替代文字。</p>
          </article>
          <article>
            <h3>同级切换</h3>
            <p>同级页面较多且确有切换需求时，可在中间层级配置 menu 下拉入口。</p>
          </article>
        </div>
        <p className={shared.note}>
          不要把“返回上页”当作面包屑：浏览历史中的上一页未必是当前页的上级。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          链接、当前项和分隔符沿用设计系统的文本语义色；层级之间保留统一的 8px 间隔。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-text-secondary</code>
            <span>可点击的上级路径</span>
            <code>linkColor / itemColor</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>当前页文字</span>
            <code>lastItemColor</code>
          </div>
          <div>
            <code>--color-primary</code>
            <span>上级链接悬停态</span>
            <code>linkHoverColor</code>
          </div>
          <div>
            <code>--color-text-tertiary</code>
            <span>分隔符颜色</span>
            <code>separatorColor</code>
          </div>
          <div>
            <code>--space-xs</code>
            <span>路径分隔符两侧及标题前间距 · 8px</span>
            <code>separatorMargin / gap</code>
          </div>
          <div>
            <code>--space-xxs</code>
            <span>图标与层级文字间距 · 4px</span>
            <code>icon gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          Ant Design 6 使用 items 配置路径；title 可组合图标与文字，menu 可为中间层级提供同级切换。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          真实路由可通过 <code>href</code> 或路由库的 <code>itemRender</code> 接入；分隔符统一使用{' '}
          <code>separator="/"</code>。
        </p>
      </section>
    </div>
  );
}
