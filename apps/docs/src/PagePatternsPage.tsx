import styles from './PagePatternsPage.module.css';
import { pageArchetypes } from './page-rules';

const regions = [
  {
    number: '01',
    name: '侧边导航',
    rule: '桌面基准下默认宽 240px，四周内边距 8px；菜单宽 224px。Logo 区高 32px，与顶部导航垂直居中对齐；Logo 与菜单的垂直间距为 8px。',
  },
  {
    number: '02',
    name: '顶部导航',
    rule: '高度 48px，宽度随侧边栏以外的页面空间自适应；承载全局入口、通知与用户信息。',
  },
  {
    number: '03',
    name: '面包屑',
    rule: '默认高度 24px，放在页面内容的最上方，按从上级到当前页的顺序显示位置。',
  },
  {
    number: '04',
    name: '页面标题',
    rule: '默认高度 60px，放在面包屑下方并左对齐；必要时附一行简短说明。',
  },
  {
    number: '05',
    name: '主操作区',
    rule: '默认高度 60px，与页面标题同一行，靠右排列当前页面的主要操作；空间不足时移到标题下方。',
  },
  {
    number: '06',
    name: '内容展示',
    rule: '位于页面标题和主操作区下方，承载页面主体，模块使用一致的间距和对齐方式。',
  },
] as const;

export default function PagePatternsPage() {
  return (
    <div className={styles.page}>
      <section id="pattern-skeleton" className="section">
        <h2>通用页面骨架</h2>
        <p className="sectionLead">
          {
            '以 1440px 宽桌面页面为基准，内容区宽 1200px。页面内容区域包含面包屑、页面标题、主操作区与内容展示；示意图不按比例缩放。'
          }
        </p>
        <div className={styles.diagram} aria-label="通用页面骨架示意">
          <div
            className={`${styles.region} ${styles.sidebar}`}
            aria-label="侧边导航，宽 240px，内边距 8px"
          >
            <div className={styles.logoSlot}>
              Logo <small>高 32px</small>
            </div>
            <div className={styles.menuSlot}>
              <span>01</span>
              <strong>侧边导航菜单</strong>
              <small>宽 224px · 垂直间距 8px</small>
            </div>
          </div>
          <div className={`${styles.region} ${styles.topbar}`}>
            <span>02</span>
            <strong>顶部导航</strong>
            <small>高 48px · 宽度自适应</small>
          </div>
          <div className={styles.main}>
            <div className={styles.mainLabel}>
              页面内容区域 <small>上 16px · 左右及下 24px · 水平/垂直间距 16px</small>
            </div>
            <div className={`${styles.region} ${styles.breadcrumb}`}>
              <span>03</span>
              <strong>面包屑</strong>
              <small>高 24px</small>
            </div>
            <div className={styles.heading}>
              <div className={`${styles.region} ${styles.title}`}>
                <span>04</span>
                <strong>页面标题</strong>
                <small>高 60px</small>
              </div>
              <div className={`${styles.region} ${styles.actions}`}>
                <span>05</span>
                <strong>主操作区</strong>
              </div>
            </div>
            <div className={`${styles.region} ${styles.body}`}>
              <span>06</span>
              <strong>内容展示</strong>
              <small>页面主体模块</small>
            </div>
          </div>
        </div>
      </section>

      <section id="pattern-regions" className="section">
        <h2>区域规则</h2>
        <div className={styles.rules}>
          {regions.map((region) => (
            <article key={region.number}>
              <span>{region.number}</span>
              <div>
                <h3>{region.name}</h3>
                <p>{region.rule}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="pattern-types" className="section">
        <h2>页面类型</h2>
        <p className="sectionLead">
          {
            '五种页面类型共用同一套 01–06 骨架，差异只在 06 内容展示区内的区域顺序。顺序固定，只换内容不换位置；对应断言见 PG-LIST / PG-DETAIL / PG-FORM / PG-DASH。'
          }
        </p>
        <div className={styles.types}>
          {pageArchetypes.map((archetype, index) => (
            <article key={archetype.id}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>
                  {archetype.label}
                  <small>{archetype.labelEn}</small>
                </h3>
                <ol className={styles.sequence}>
                  {archetype.sequence.map((step) => (
                    <li key={step.name}>
                      <strong>{step.name}</strong>
                      {!step.required && <i>可选</i>}
                      <span>{step.rule}</span>
                    </li>
                  ))}
                </ol>
                <p className={styles.constraint}>约束：{archetype.constraint}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="pattern-workbench" className="section">
        <h2>工作台示例</h2>
        <p className="sectionLead">
          适用于需要同时查看待办、判断优先级并在当前页处理任务的场景。示例使用演示数据。{' '}
          <a
            className="docExampleLink"
            href="/?view=page-workbench"
            target="_blank"
            rel="noreferrer"
          >
            预览工作台 ↗
          </a>
        </p>
        <div className="guideline">
          <ul>
            <li>侧边导航标出当前工作台入口，顶部导航提供任务搜索、通知和账号入口。</li>
            <li>
              面包屑标出「首页 /
              工作台」。标题说明当前任务，右侧优先呈现「处理当前高优任务」，刷新作为次操作。
            </li>
            <li>
              内容区先显示关键指标，再展示可搜索和筛选的任务队列。日程与风险提醒在宽屏时并排显示，空间不足时移到队列下方。
            </li>
          </ul>
        </div>
      </section>

      <section id="pattern-workbench-checks" className="section">
        <h2>工作台验收</h2>
        <div className="guideline">
          <ol>
            <li>
              点击「处理当前高优任务」，确认页面定位到优先工作队列，优先级切换为「高风险」，列表只显示高风险任务。
            </li>
            <li>输入「润联」，打开任务详情并关闭，确认关键词和优先级仍然保留。</li>
            <li>
              再次打开详情并点击「标记完成」，确认任务退出队列，「今日待处理」减 1，「今日已完成」加
              1。
            </li>
            <li>点击「刷新」，确认示例任务、指标和筛选恢复初始状态。</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
