import { useState } from 'react';
import { Button, Layout, Segmented } from 'antd';
import shared from './DividerPage.module.css';
import styles from './LayoutPage.module.css';

const { Header, Sider, Content, Footer } = Layout;
type Mode = 'side' | 'top' | 'mixed';

const code = `import { Layout } from 'antd';
const { Header, Sider, Content, Footer } = Layout;

// 侧边导航：业务页面内容由 Content 承载
<Layout className="app-shell">
  <Sider
    theme="light"
    width={240}
    collapsedWidth={64}
    collapsible
    collapsed={collapsed}
    trigger={null}
  >导航菜单</Sider>
  <Layout>
    <Header>品牌与全局操作</Header>
    <Content>业务页面内容</Content>
    <Footer>辅助信息</Footer>
  </Layout>
</Layout>`;

export default function LayoutPage() {
  const [mode, setMode] = useState<Mode>('side');
  const [collapsed, setCollapsed] = useState(false);
  const hasSider = mode !== 'top';
  const hasTopNav = mode !== 'side';
  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          选择与信息架构匹配的应用框架，稳定承载导航、业务内容和辅助信息。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>侧边导航</h3>
            <p>模块多、层级较深的管理平台；侧栏保留稳定入口。</p>
          </article>
          <article>
            <h3>顶部导航</h3>
            <p>一级入口少、内容区需要较多横向空间的产品。</p>
          </article>
          <article>
            <h3>混合导航</h3>
            <p>系统级入口位于顶部，当前模块的次级入口放在侧边。</p>
          </article>
        </div>
        <p className={shared.note}>存量项目先复用已有应用框架，避免在业务页面重复生成导航。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          切换三种框架；在含侧栏的布局中收起或展开导航，观察内容区随之变化。
        </p>
        <div className={styles.controls}>
          <div>
            布局类型{' '}
            <Segmented
              aria-label="布局类型"
              value={mode}
              onChange={(value) => {
                setMode(value as Mode);
                setCollapsed(false);
              }}
              options={[
                { label: '侧边导航', value: 'side' },
                { label: '顶部导航', value: 'top' },
                { label: '混合导航', value: 'mixed' },
              ]}
            />
          </div>
          {hasSider && (
            <Button onClick={() => setCollapsed((value) => !value)} aria-expanded={!collapsed}>
              {collapsed ? '展开侧栏' : '收起侧栏'}
            </Button>
          )}
        </div>
        <div className={styles.stage}>
          <Layout className={styles.shell}>
            {hasTopNav && (
              <Header className={styles.header}>
                <span>产品标识</span>
                <nav aria-label="示例一级导航">工作台　设备　设置</nav>
              </Header>
            )}
            <Layout className={styles.body}>
              {hasSider && (
                <Sider
                  className={styles.sider}
                  theme="light"
                  width={240}
                  collapsedWidth={64}
                  collapsible
                  collapsed={collapsed}
                  trigger={null}
                >
                  <div className={styles.navTitle}>
                    {collapsed ? 'N' : mode === 'side' ? '产品导航' : '设备管理'}
                  </div>
                  <div className={styles.navItem}>{collapsed ? '▦' : '设备列表'}</div>
                  <div className={styles.navItem}>{collapsed ? '◇' : '运行监控'}</div>
                </Sider>
              )}
              <Layout className={styles.contentShell}>
                {mode === 'side' && <Header className={styles.header}>品牌与全局操作</Header>}
                <Content className={styles.content}>
                  <strong>设备列表</strong>
                  <p>业务页面标题与内容由当前页面提供。</p>
                  <div className={styles.placeholder}>业务内容区</div>
                </Content>
                <Footer className={styles.footer}>辅助信息</Footer>
              </Layout>
            </Layout>
          </Layout>
        </div>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">布局是结构容器，状态主要体现为侧栏展开、收起及窄屏适配。</p>
        <div className={shared.cards}>
          <article>
            <h3>展开侧栏 · 240px</h3>
            <p>菜单名称完整可见，适合模块较多的日常工作。</p>
          </article>
          <article>
            <h3>收起侧栏 · 64px</h3>
            <p>保留可识别的图标入口，内容区同步获得更多宽度。</p>
          </article>
          <article>
            <h3>窄屏适配</h3>
            <p>空间不足时收起或改用抽屉导航，避免内容被持续压缩。</p>
          </article>
        </div>
        <p className={shared.note}>
          同一页面只使用一种导航框架；顶部与侧边同时存在时应属于同一个混合布局。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">应用壳层采用浅色主题，导航宽度与内容留白按项目布局规范控制。</p>
        <div className={shared.tokens}>
          <div>
            <code>240px / 64px</code>
            <span>侧栏展开与收起宽度</span>
            <code>Sider width / collapsedWidth</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>主内容区内边距 · 24px</span>
            <code>Content padding</code>
          </div>
          <div>
            <code>--space</code>
            <span>标题与首个区块、同级模块间距 · 16px</span>
            <code>gap</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>浅色导航及内容容器背景</span>
            <code>lightSiderBg</code>
          </div>
          <div>
            <code>--color-bg-canvas</code>
            <span>页面画布背景</span>
            <code>bodyBg</code>
          </div>
        </div>
        <p className={shared.note}>
          上述宽度来自项目布局规范；页面中的结构示例使用同一套语义色与间距等级。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          用 Layout 的 Header、Sider、Content、Footer 组成应用壳层；页面内容只渲染一次主标题。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          Sider 常用属性：<code>width</code>、<code>collapsedWidth</code>、<code>collapsed</code>、
          <code>collapsible</code>、<code>breakpoint</code>。自定义收起按钮时设置{' '}
          <code>trigger={'{null}'}</code>，并让主内容区随侧栏宽度变化。
        </p>
      </section>
    </div>
  );
}
