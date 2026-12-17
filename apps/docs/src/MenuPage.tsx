import { useState } from 'react';
import { ConfigProvider, Menu } from 'antd';
import type { MenuProps } from 'antd';
import {
  AppstoreOutlined,
  DashboardOutlined,
  SettingOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import shared from './DividerPage.module.css';
import styles from './MenuPage.module.css';

const items: NonNullable<MenuProps['items']> = [
  { key: 'overview', icon: <DashboardOutlined />, label: '工作台' },
  {
    key: 'devices',
    icon: <AppstoreOutlined />,
    label: '设备管理',
    children: [
      { key: 'device-list', label: '设备列表' },
      { key: 'gateway-list', label: '网关设备' },
      { key: 'device-archive', label: '设备档案', disabled: true },
    ],
  },
  { key: 'reports', icon: <BarChartOutlined />, label: '数据报表' },
  { key: 'settings', icon: <SettingOutlined />, label: '系统设置', disabled: true },
];

const code = `import { useState } from 'react';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';

const items: MenuProps['items'] = [
  { key: 'overview', label: '工作台' },
  { key: 'devices', label: '设备管理', children: [
    { key: 'device-list', label: '设备列表' },
    { key: 'gateway-list', label: '网关设备' },
    { key: 'device-archive', label: '设备档案', disabled: true },
  ] },
  { key: 'reports', label: '数据报表' },
  { key: 'settings', label: '系统设置', disabled: true },
];

function NavigationMenu({ direction }: { direction: 'inline' | 'horizontal' }) {
  const [selectedKey, setSelectedKey] = useState('overview');
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  return (
    <nav aria-label={direction === 'inline' ? '侧边导航' : '顶部导航'}>
      <Menu
        mode={direction}
        items={items}
        selectedKeys={[selectedKey]}
        {...(direction === 'inline' ? { openKeys, onOpenChange: setOpenKeys } : {})}
        onSelect={({ key }) => setSelectedKey(key)}
      />
    </nav>
  );
}

// 纵向用 inline 展开子项；横向用 horizontal 弹出子菜单。
// 实际项目中由当前路由决定 selectedKeys，点击子项时切换页面。`;

export default function MenuPage() {
  const [verticalKey, setVerticalKey] = useState('device-list');
  const [verticalOpenKeys, setVerticalOpenKeys] = useState<string[]>(['devices']);
  const [horizontalKey, setHorizontalKey] = useState('overview');
  const selectedLabel = (key: string) =>
    ({
      overview: '工作台',
      'device-list': '设备管理 / 设备列表',
      'gateway-list': '设备管理 / 网关设备',
      reports: '数据报表',
    })[key as 'overview' | 'device-list' | 'gateway-list' | 'reports'];

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          导航菜单承载应用中的页面入口；先根据页面层级和可用宽度选择方向。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>纵向菜单</h3>
            <p>适合管理后台侧边栏，页面入口较多时逐项排列，便于扫描和保留扩展空间。</p>
          </article>
          <article>
            <h3>横向菜单</h3>
            <p>适合页面顶部的少量一级入口，靠左排列，同级功能可在一行内快速切换。</p>
          </article>
        </div>
        <p className={shared.note}>
          设备管理包含二级入口。纵向菜单在原位展开，横向菜单从父项弹出子菜单；当前页面始终只有一个选中项。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          在纵向菜单中展开或收起“设备管理”；在横向菜单中悬停或点击它，再选择二级入口。禁用项无法选中。
        </p>
        <ConfigProvider
          theme={{
            components: {
              Menu: {
                itemBg: 'var(--color-bg-container)',
                popupBg: 'var(--color-bg-container)',
                subMenuItemBg: 'var(--color-bg-container)',
                itemHeight: 40,
                itemColor: 'var(--nav-item-text)',
                itemHoverColor: 'var(--nav-item-text-hover)',
                itemHoverBg: 'var(--nav-item-bg-hover)',
                itemSelectedColor: 'var(--color-primary)',
                itemSelectedBg: 'var(--color-primary-bg)',
                horizontalItemSelectedColor: 'var(--color-primary)',
                horizontalItemHoverColor: 'var(--nav-item-text-hover)',
              },
            },
          }}
        >
          <div className={styles.examples}>
            <div className={styles.example}>
              <div className={styles.exampleHeading}>
                <h3>纵向导航</h3>
                <span>侧边栏 · Vertical</span>
              </div>
              <div className={styles.verticalStage}>
                <nav aria-label="纵向菜单示例" className={styles.verticalNav}>
                  <Menu
                    mode="inline"
                    items={items}
                    openKeys={verticalOpenKeys}
                    onOpenChange={setVerticalOpenKeys}
                    selectedKeys={[verticalKey]}
                    onSelect={({ key }) => setVerticalKey(key)}
                  />
                </nav>
                <div className={styles.mockContent}>
                  <span>当前页面</span>
                  <strong>{selectedLabel(verticalKey)}</strong>
                  <p>父项控制展开，子项代表页面</p>
                </div>
              </div>
            </div>
            <div className={styles.example}>
              <div className={styles.exampleHeading}>
                <h3>横向导航</h3>
                <span>顶部栏 · Horizontal</span>
              </div>
              <div className={styles.horizontalStage}>
                <nav aria-label="横向菜单示例" className={styles.horizontalNav}>
                  <Menu
                    mode="horizontal"
                    items={items}
                    selectedKeys={[horizontalKey]}
                    onSelect={({ key }) => setHorizontalKey(key)}
                  />
                </nav>
                <div className={styles.mockContent}>
                  <span>当前页面</span>
                  <strong>{selectedLabel(horizontalKey)}</strong>
                  <p>悬停“设备管理”查看二级入口</p>
                </div>
              </div>
            </div>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          示例只在本页更新选中状态；接入产品时应由当前路由驱动选中项，并由点击事件进入目标页面。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          二级菜单随导航方向改变呈现形式；父项负责展开，子项负责选中目标页面。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>纵向 · 行内展开</h3>
            <p>
              点击父项展开或收起二级项；选中子项时使用主题蓝文字和浅蓝背景，父项保持主题色提示。
            </p>
          </article>
          <article>
            <h3>横向 · 浮层展开</h3>
            <p>悬停或点击父项显示二级菜单；选择子项后关闭浮层，顶部父项以主题蓝标识当前模块。</p>
          </article>
          <article>
            <h3>默认、悬停与选中</h3>
            <p>默认项使用中性文字，悬停提供轻背景反馈；当前页面的选中项使用主题蓝。</p>
          </article>
          <article>
            <h3>禁用</h3>
            <p>“设备档案”是禁用的二级项，“系统设置”是禁用的一级项；两者均不能点击或成为当前项。</p>
          </article>
        </div>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          示例优先使用 Next Design System 的语义变量；菜单状态通过 Ant Design Menu 组件 Token 映射。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-bg-container</code>
            <span>菜单表面</span>
            <code>itemBg</code>
          </div>
          <div>
            <code>--nav-item-text</code>
            <span>默认文字</span>
            <code>itemColor</code>
          </div>
          <div>
            <code>--nav-item-text-hover</code>
            <span>悬停文字</span>
            <code>itemHoverColor</code>
          </div>
          <div>
            <code>--nav-item-bg-hover</code>
            <span>悬停背景</span>
            <code>itemHoverBg</code>
          </div>
          <div>
            <code>--color-primary-bg</code>
            <span>纵向选中背景</span>
            <code>itemSelectedBg</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>横向二级浮层背景</span>
            <code>popupBg / subMenuItemBg</code>
          </div>
          <div>
            <code>--color-primary</code>
            <span>一级与二级选中文字</span>
            <code>itemSelectedColor / horizontalItemSelectedColor</code>
          </div>
          <div>
            <code>--menu-item-height</code>
            <span>单项高度 · 40px</span>
            <code>itemHeight</code>
          </div>
          <div>
            <code>--nav-item-icon-size</code>
            <span>一级菜单图标 · 16 × 16px</span>
            <code>icon size</code>
          </div>
          <div>
            <code>--nav-item-radius</code>
            <span>纵向菜单项圆角</span>
            <code>itemBorderRadius</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          用 children 配置二级项。纵向使用 inline 模式和 openKeys；横向使用 horizontal
          模式。selectedKeys 对应实际页面。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          纵向展开状态由 <code>openKeys</code> 与 <code>onOpenChange</code>{' '}
          控制；横向子菜单由组件处理浮层。禁用项通过 <code>disabled</code> 声明。
        </p>
      </section>
    </div>
  );
}
