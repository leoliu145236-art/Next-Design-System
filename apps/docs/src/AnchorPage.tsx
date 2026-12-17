/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- the scrollable demo region needs keyboard focus */
import { useCallback, useRef, useState } from 'react';
import { Anchor, ConfigProvider, Segmented } from 'antd';
import shared from './DividerPage.module.css';
import styles from './AnchorPage.module.css';

const items = [
  { key: 'overview', href: '#anchor-demo-overview', title: '设备概况' },
  { key: 'metrics', href: '#anchor-demo-metrics', title: '运行指标' },
  { key: 'history', href: '#anchor-demo-history', title: '历史记录' },
];

const code = `import { useRef } from 'react';
import { Anchor } from 'antd';

const scrollRef = useRef<HTMLDivElement>(null);
const items = [
  { key: 'overview', href: '#device-overview', title: '设备概况' },
  { key: 'metrics', href: '#device-metrics', title: '运行指标' },
  { key: 'history', href: '#device-history', title: '历史记录' },
];

<div className="anchor-layout">
  <Anchor
    affix={false}
    items={items}
    getContainer={() => scrollRef.current ?? document.documentElement}
    onClick={(event) => event.preventDefault()}
  />
  <div ref={scrollRef} className="scrollable-content">
    <section id="device-overview">设备概况</section>
    <section id="device-metrics">运行指标</section>
    <section id="device-history">历史记录</section>
  </div>
</div>`;

export default function AnchorPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const getContainer = useCallback(() => scrollRef.current ?? document.documentElement, []);
  const [direction, setDirection] = useState<'vertical' | 'horizontal'>('vertical');
  const [active, setActive] = useState('设备概况');

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          长页面或局部滚动区域中，帮助用户快速定位章节并识别当前阅读位置。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>长文档目录</h3>
            <p>将较长的说明分成章节，点击目录直接跳至对应内容。</p>
          </article>
          <article>
            <h3>设置页导航</h3>
            <p>在同一页中定位基础信息、权限、通知等配置区块。</p>
          </article>
          <article>
            <h3>局部滚动区域</h3>
            <p>工作台右侧的内容区独立滚动时，锚点只控制该区域。</p>
          </article>
        </div>
        <p className={shared.note}>锚点用于同一页面内的定位；跨页面或跨模块切换仍使用导航菜单。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          点击章节名称，观察内容区滚动和高亮变化；也可直接滚动右侧内容。
        </p>
        <div className={styles.controls}>
          <div>
            导航方向{' '}
            <Segmented
              aria-label="导航方向"
              value={direction}
              onChange={(value) => setDirection(value as typeof direction)}
              options={[
                { label: '垂直', value: 'vertical' },
                { label: '水平', value: 'horizontal' },
              ]}
            />
          </div>
          <output className={styles.readout}>
            当前章节：<strong>{active}</strong>
          </output>
        </div>
        <ConfigProvider
          theme={{
            token: { colorPrimary: 'var(--color-primary)', colorText: 'var(--color-text)' },
            components: { Anchor: { linkPaddingBlock: 4, linkPaddingInlineStart: 16 } },
          }}
        >
          <div
            className={`${styles.preview} ${direction === 'horizontal' ? styles.horizontal : ''}`}
          >
            <nav className={styles.anchorNav} aria-label="示例章节导航">
              <Anchor
                affix={false}
                direction={direction}
                items={items}
                getContainer={getContainer}
                onClick={(event) => event.preventDefault()}
                onChange={(href) =>
                  setActive(items.find((item) => item.href === href)?.title ?? '设备概况')
                }
                showInkInFixed
              />
            </nav>
            <section
              ref={scrollRef}
              className={styles.scrollArea}
              tabIndex={0}
              aria-label="示例内容滚动区域"
            >
              <section id="anchor-demo-overview" className={styles.demoSection}>
                <h3>设备概况</h3>
                <p>查看设备名称、所在位置和当前状态。选择章节后，内容会滚动到该段开头。</p>
                <div className={styles.sample}>冷链网关 A-01 · 在线</div>
              </section>
              <section id="anchor-demo-metrics" className={styles.demoSection}>
                <h3>运行指标</h3>
                <p>查看温度、能耗和最近一次上报时间，快速掌握设备运行情况。</p>
                <div className={styles.sample}>当前温度 −18 ℃ · 今日能耗 12.8 kWh</div>
              </section>
              <section id="anchor-demo-history" className={styles.demoSection}>
                <h3>历史记录</h3>
                <p>汇总告警和维护记录，支持在较长内容中保持定位。</p>
                <div className={styles.sample}>最近维护 · 2026-11-28</div>
              </section>
            </section>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          示例点击只滚动内部内容区，保持文档页面的地址不变；实际页面可根据路由规则决定是否写入 URL。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          锚点的状态随滚动位置变化；目录可根据页面宽度和层级选择垂直或水平展示。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>垂直目录</h3>
            <p>适合较多章节；可用子项表达层级，并突出当前章节。</p>
          </article>
          <article>
            <h3>水平目录</h3>
            <p>适合少量同级章节；不使用嵌套子项，避免层级丢失。</p>
          </article>
          <article>
            <h3>固定与局部滚动</h3>
            <p>长页面可固定目录；嵌入面板时关闭 affix，并指定滚动容器。</p>
          </article>
        </div>
        <p className={shared.note}>
          当前项由滚动位置决定；目标章节应具有唯一 id，并确保标题不会被固定页头遮挡。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          目录的文字、选中态和间距复用设计系统变量；链接内边距映射到 Ant Design Anchor Token。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>当前章节指示色</span>
            <code>colorPrimary</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>导航文字</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--space-xxs</code>
            <span>链接上下内边距 · 4px</span>
            <code>linkPaddingBlock</code>
          </div>
          <div>
            <code>--space</code>
            <span>链接起始内边距 · 16px</span>
            <code>linkPaddingInlineStart</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>目录与内容区的间距 · 24px</span>
            <code>layout gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 items 配置章节链接；href 与内容 id 一一对应，局部滚动时通过 getContainer 指向内容区。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          上例的 <code>onClick</code> 阻止示例链接改写文档路由，Anchor
          仍会定位目标。独立页面可按需要保留 URL 历史；固定页头可设置 <code>targetOffset</code>。
        </p>
      </section>
    </div>
  );
}
