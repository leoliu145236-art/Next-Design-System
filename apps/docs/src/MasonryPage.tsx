import { useState } from 'react';
import { Button, Masonry, Segmented } from 'antd';
import shared from './DividerPage.module.css';
import styles from './MasonryPage.module.css';

const baseItems = [
  { key: '01', title: '设备运行', detail: '监测运行状态与关键指标。', height: 112 },
  {
    key: '02',
    title: '能耗趋势',
    detail: '查看分时能耗、历史比较和异常波动，帮助识别高耗能时段。',
    height: 178,
  },
  { key: '03', title: '告警信息', detail: '待处理告警 3 条。', height: 126 },
  {
    key: '04',
    title: '巡检记录',
    detail: '汇总近期巡检结果、处理人员、问题备注及下一次计划。',
    height: 198,
  },
  { key: '05', title: '冷链配送', detail: '在途车辆 12 台。', height: 118 },
  { key: '06', title: '设备概况', detail: '按区域查看设备分布与在线率。', height: 156 },
];

function renderMasonryItem(item: { data: (typeof baseItems)[number] }) {
  return (
    <article className={styles.item} style={{ minHeight: item.data.height }}>
      <span className={styles.index}>{item.data.key}</span>
      <h3>{item.data.title}</h3>
      <p>{item.data.detail}</p>
    </article>
  );
}

const code = `import { Masonry } from 'antd';

const items = [
  { key: 'device', data: { title: '设备运行', detail: '在线设备 42 台' } },
  { key: 'energy', data: { title: '能耗趋势', detail: '最近 7 天' } },
];

<Masonry
  columns={{ xs: 1, md: 2, lg: 3 }}
  gutter={[16, 16]}
  items={items}
  itemRender={(item) => (
    <article className="masonry-card">
      <h3>{item.data.title}</h3>
      <p>{item.data.detail}</p>
    </article>
  )}
/>`;

export default function MasonryPage() {
  const [columns, setColumns] = useState(3);
  const [gutter, setGutter] = useState(16);
  const [count, setCount] = useState(6);
  const items = Array.from({ length: count }, (_, index) => baseItems[index % baseItems.length]!);
  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">瀑布流在多列中排布高度不同的内容，适合以浏览为主的卡片集合。</p>
        <div className={shared.cards}>
          <article>
            <h3>图片与素材库</h3>
            <p>图片比例各异时保留原始比例，减少固定高度造成的空白。</p>
          </article>
          <article>
            <h3>信息卡片</h3>
            <p>卡片说明长短不一时，按列紧凑组织内容。</p>
          </article>
          <article>
            <h3>响应式展示</h3>
            <p>随视口宽度调整列数，保持卡片宽度与阅读舒适度。</p>
          </article>
        </div>
        <p className={shared.note}>需要严格按行比较数据或保持列对齐时，使用栅格或表格。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          切换列数与间距，添加或移除卡片，观察不同高度的内容如何重新排布。
        </p>
        <div className={styles.controls}>
          <div>
            列数{' '}
            <Segmented
              aria-label="列数"
              value={columns}
              onChange={(value) => setColumns(Number(value))}
              options={[
                { label: '2 列', value: 2 },
                { label: '3 列', value: 3 },
                { label: '4 列', value: 4 },
              ]}
            />
          </div>
          <div>
            间距{' '}
            <Segmented
              aria-label="间距"
              value={gutter}
              onChange={(value) => setGutter(Number(value))}
              options={[
                { label: '8px', value: 8 },
                { label: '16px', value: 16 },
                { label: '24px', value: 24 },
              ]}
            />
          </div>
          <div className={styles.buttons}>
            <Button
              onClick={() => setCount((value) => Math.min(value + 1, 10))}
              disabled={count === 10}
            >
              添加卡片
            </Button>
            <Button
              onClick={() => setCount((value) => Math.max(value - 1, 2))}
              disabled={count === 2}
            >
              移除卡片
            </Button>
          </div>
        </div>
        <div className={styles.stage}>
          <Masonry
            columns={columns}
            gutter={[gutter, gutter]}
            items={items.map((item, index) => ({ key: `${item.key}-${index}`, data: item }))}
            itemRender={renderMasonryItem}
          />
        </div>
        <p className={shared.note}>
          这里的列数用于演示；实际页面可用响应式 columns 让窄屏自动减少列数。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          瀑布流本身是布局容器，主要变化来自列数、间距、内容高度及响应式断点。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>固定列数</h3>
            <p>已知容器宽度时使用 2–4 列，卡片高度随内容变化。</p>
          </article>
          <article>
            <h3>响应式列数</h3>
            <p>使用 xs、md、lg 等断点配置不同列数，窄屏优先单列。</p>
          </article>
          <article>
            <h3>动态内容</h3>
            <p>增删卡片后重新排布；图片或异步内容改变高度时可启用 fresh。</p>
          </article>
        </div>
        <p className={shared.note}>
          卡片自身的悬停、选中和加载状态由卡片组件定义，布局容器不承担这些状态。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          列间距与行间距复用统一的 Spacing 等级；卡片表面使用项目语义色。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--space-xs</code>
            <span>紧凑卡片间距 · 8px</span>
            <code>gutter={[8, 8]}</code>
          </div>
          <div>
            <code>--space</code>
            <span>标准卡片间距 · 16px</span>
            <code>gutter={[16, 16]}</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>宽松卡片间距 · 24px</span>
            <code>gutter={[24, 24]}</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>卡片表面背景</span>
            <code>background</code>
          </div>
          <div>
            <code>--color-border-secondary</code>
            <span>卡片边界</span>
            <code>border</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Ant Design 6 的 Masonry，通过 items 与 itemRender 分离数据和展示。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          为每项提供稳定的 key；响应式列数使用 columns 对象。图片尺寸会在加载后变化时，可使用{' '}
          <code>fresh</code> 持续监测高度。
        </p>
      </section>
    </div>
  );
}
