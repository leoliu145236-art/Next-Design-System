import React, { useEffect, useState } from 'react';
import styles from './DesignSystemBoard.module.css';
import componentStyles from './ComponentExamples.module.css';
import { BasePalette } from './BasePalette';
import { SemanticColors } from './SemanticColors';
import { FoundationTokens } from './FoundationTokens';
import { typography } from '../../../packages/tokens/src/typography';
import { componentCssVariables } from '../../../packages/tokens/src/components';

const chapters = [
  { id: 'overview', number: '00', title: '概览' },
  { id: 'color', number: '01', title: '颜色' },
  { id: 'typography', number: '02', title: '排版' },
  { id: 'foundations', number: '03', title: '基础元素' },
  { id: 'usage', number: '04', title: '组件使用' },
  { id: 'components', number: '05', title: '组件' },
] as const;

const typeRows = typography.scale;

function Chapter({
  id,
  number,
  title,
  subtitle,
  children,
}: {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.chapter} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.chapterLabel}>
        <span>DS — {number}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className={styles.chapterBody}>{children}</div>
    </section>
  );
}

function RuleList({ items }: { items: Array<{ label: string; text: string }> }) {
  return (
    <ul className={styles.ruleList}>
      {items.map(({ label, text }) => (
        <li key={label}>
          <strong>{label}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function StatusBadge({
  tone,
  children,
}: {
  tone: 'blue' | 'green' | 'amber' | 'red';
  children: string;
}) {
  return (
    <span className={`${componentStyles.statusBadge} ${componentStyles[`badge${tone}`]}`}>
      <i />
      {children}
    </span>
  );
}

function StateMatrix() {
  const [feedback, setFeedback] = useState('');
  const rows = [
    {
      name: '主按钮',
      note: '主要任务操作',
      render: (state: string) => (
        <button
          className={`${componentStyles.demoButton} ${componentStyles.primaryButton} ${state === 'hover' ? componentStyles.hoverPrimary : ''}`}
          disabled={state === 'disabled'}
          onClick={() => setFeedback('演示：主要操作已执行。')}
        >
          主要按钮
        </button>
      ),
    },
    {
      name: '次按钮',
      note: '可替代的次级操作',
      render: (state: string) => (
        <button
          className={`${componentStyles.demoButton} ${componentStyles.secondaryButton} ${state === 'hover' ? componentStyles.hoverSecondary : ''}`}
          disabled={state === 'disabled'}
          onClick={() => setFeedback('演示：次要操作已执行。')}
        >
          次要按钮
        </button>
      ),
    },
    {
      name: '文本字段',
      note: '自由文本录入',
      render: (state: string) => (
        <input
          className={`${componentStyles.demoInput} ${state === 'hover' ? componentStyles.hoverInput : ''}`}
          aria-label={`${state} 文本字段示例`}
          placeholder="请输入内容"
          disabled={state === 'disabled'}
        />
      ),
    },
    {
      name: '状态徽章',
      note: '短标签表达状态',
      render: (state: string) => (
        <span
          className={state === 'disabled' ? componentStyles.disabledPreview : ''}
          aria-disabled={state === 'disabled'}
        >
          <StatusBadge tone="blue">运行中</StatusBadge>
        </span>
      ),
    },
    {
      name: '导航项',
      note: '页面与模块导航',
      render: (state: string) => (
        <button
          type="button"
          disabled={state === 'disabled'}
          onClick={() => setFeedback('演示：已选择工作台导航。')}
          className={`${componentStyles.demoNav} ${state === 'hover' ? componentStyles.hoverNav : ''}`}
        >
          <svg
            className={componentStyles.navGlyph}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m2 7 6-5 6 5v7H2Z" />
          </svg>
          工作台
        </button>
      ),
    },
  ];
  return (
    <div className={styles.componentList}>
      {rows.map((row) => (
        <article className={styles.componentRow} key={row.name}>
          <div className={styles.componentLabel}>
            <strong>{row.name}</strong>
            <small>{row.note}</small>
          </div>
          <div className={styles.states}>
            {['default', 'hover', 'disabled'].map((state) => (
              <div className={styles.stateExample} key={state}>
                <span>
                  {state === 'default'
                    ? '默认 · Default'
                    : state === 'hover'
                      ? '悬停 · Hover'
                      : '禁用 · Disabled'}
                </span>
                <div>{row.render(state)}</div>
              </div>
            ))}
          </div>
        </article>
      ))}
      <output className={styles.matrixFeedback} aria-live="polite">
        {feedback}
      </output>
    </div>
  );
}

export function DesignSystemBoard() {
  const [taskState, setTaskState] = useState<'idle' | 'loading' | 'success'>('idle');
  useEffect(() => {
    if (taskState !== 'loading') return;
    const timer = window.setTimeout(() => setTaskState('success'), 800);
    return () => window.clearTimeout(timer);
  }, [taskState]);
  const [active, setActive] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -68% 0px' },
    );
    chapters.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className={styles.board}>
      <header className={styles.topbar}>
        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? '关闭目录' : '打开目录'}
          aria-expanded={menuOpen}
          aria-controls="board-navigation"
        >
          目录
        </button>
        <a href="#overview" className="brand" aria-label="Next Design System 首页">
          <span className="brandMark" aria-hidden="true">
            <span />
          </span>
          <strong>Next Design System</strong>
        </a>
        <a className={styles.docsLink} href="?view=docs#position">
          详细文档 ↗
        </a>
      </header>
      {menuOpen && (
        <button className={styles.scrim} aria-label="关闭目录" onClick={() => setMenuOpen(false)} />
      )}
      <aside
        className={styles.sidebar + (menuOpen ? ' ' + styles.sidebarOpen : '')}
        id="board-navigation"
      >
        <div className={styles.sidebarHeading}>设计系统规范板</div>
        <nav aria-label="规范板章节">
          {chapters.map(({ id, number, title }) => (
            <a
              key={id}
              href={'#' + id}
              className={active === id ? styles.selected : ''}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => {
                setActive(id);
                setMenuOpen(false);
              }}
            >
              <span>DS — {number}</span>
              <strong>{title}</strong>
            </a>
          ))}
        </nav>
        <div className={styles.sidebarBottom}>
          <a href="?view=docs#position">查看详细文档 ↗</a>
          <p>
            Next Design System
            <br />
            v0.1 · 浅色模式
          </p>
        </div>
      </aside>
      <main className={styles.canvas}>
        <div className={styles.boardIntro}>
          <div>
            <span className={styles.boardKind}>NEXT DESIGN SYSTEM / FOUNDATIONS & COMPONENTS</span>
            <h1>设计系统规范板</h1>
            <p>
              面向企业自动化 Web 应用的设计语言、基础规范与核心组件。浅色模式 · Slate 中性色 ·
              科技蓝。
            </p>
          </div>
          <div className={styles.boardMeta}>
            <span>
              版本 <strong>0.1 / 工作稿</strong>
            </span>
            <span>
              平台 <strong>Web · React</strong>
            </span>
            <span>
              更新 <strong>2026.11</strong>
            </span>
          </div>
        </div>
        <Chapter id="overview" number="00" title="概览" subtitle="定位 · 原则 · 通用规则">
          <div className={styles.twoCol}>
            <div>
              <h3>设计原则</h3>
              <p className={styles.sectionDescription}>
                指导产品、设计与开发保持一致的体验与质量。
              </p>
              <RuleList
                items={[
                  { label: '一致性', text: '视觉、交互与用语统一，降低认知成本。' },
                  { label: '简洁性', text: '聚焦核心任务，减少不必要的视觉与交互干扰。' },
                  { label: '层级清晰', text: '通过排版、颜色与空间建立明确的信息层次。' },
                  { label: '可预期', text: '行为符合用户直觉，状态变化及时、明确。' },
                  { label: '可组合', text: '以基础元素与组件为积木，支撑高效复用与扩展。' },
                  { label: '可访问', text: '保证充分的对比度、可键盘操作与语义化结构。' },
                ]}
              />
            </div>
            <div>
              <h3>通用规范</h3>
              <p className={styles.sectionDescription}>
                适用于设备管理、运行监控、流程配置和数据工作台。
              </p>
              <RuleList
                items={[
                  {
                    label: '单位与布局',
                    text: '以 4px 为基础步长，优先复用间距 Token；工作台按任务密度布局。',
                  },
                  {
                    label: '命名与实现',
                    text: '采用语义化 CSS Variables 与 CSS Modules，组件基于 React 构建。',
                  },
                  { label: '状态定义', text: '覆盖默认、悬停、焦点、按下、禁用、加载与错误状态。' },
                  { label: '可访问性', text: '交互元素可键盘操作，文本对比度至少 4.5:1。' },
                  { label: '浏览器支持', text: '以当前主流桌面浏览器为基线，响应式适配窄屏。' },
                  { label: '例外处理', text: '业务差异先复用现有模式，再通过评审扩展规范。' },
                ]}
              />
            </div>
          </div>
        </Chapter>
        <Chapter id="color" number="01" title="颜色" subtitle="色阶 · 语义 · 使用规则">
          <div>
            <h3>
              基础调色板 <span className={styles.muted}>Figma / Base Palette</span>
            </h3>
            <p className={styles.sectionDescription}>
              基础色阶用于构建层次、强调与状态。产品界面应优先使用下方语义角色，避免直接引用色阶。
            </p>
            <BasePalette />
            <div className={styles.subsection}>
              <h3>
                语义角色 <span className={styles.muted}>在产品中表达含义，而非具体色值</span>
              </h3>
              <SemanticColors />
            </div>
          </div>
        </Chapter>
        <Chapter id="typography" number="02" title="排版" subtitle="字号 · 字重 · 行高 · 写作规则">
          <div className={styles.typeLayout}>
            <div>
              <h3>字体规范</h3>
              <p className={styles.sectionDescription}>
                系统字体栈：-apple-system、BlinkMacSystemFont、Segoe UI、PingFang SC、Microsoft
                YaHei、sans-serif。
              </p>
              <div className={styles.typeList}>
                {typeRows.map((row) => (
                  <article className={styles.typeRow} key={row.token}>
                    <div className={styles.typeIdentity}>
                      <strong>{row.name}</strong>
                      <code>{row.token}</code>
                      <span>
                        {row.size} / {row.lineHeight}px · 字重 {row.weight}
                      </span>
                    </div>
                    <div className={styles.typeExample}>
                      <div
                        className={styles.typeSpecimen}
                        style={{
                          fontSize: `var(${row.token})`,
                          lineHeight: `var(${row.token.replace('--font-size-', '--line-height-')})`,
                          fontWeight:
                            row.weight === 400
                              ? 'var(--font-weight)'
                              : 'var(--font-weight-secondary)',
                          fontFamily: typography.families.default,
                        }}
                      >
                        {row.sample}
                      </div>
                      <small>{row.use}</small>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className={styles.writing}>
              <h3>字体角色</h3>
              <div className={styles.fontRoles}>
                {Object.entries(typography.families).map(([role, family]) => (
                  <div key={role}>
                    <strong>
                      {
                        (
                          {
                            default: '默认界面',
                            chinese: '中文',
                            english: '英文',
                            number: '数字 / 金额',
                            code: '代码 / ID',
                            emoji: 'Emoji',
                          } as Record<string, string>
                        )[role]
                      }
                    </strong>
                    <code style={{ fontFamily: family }}>{family}</code>
                  </div>
                ))}
              </div>
              <h3>排版与写作规则</h3>
              <RuleList
                items={[
                  {
                    label: '层级使用',
                    text: '遵循 H1 → H2 → H3 → H4 → H5 → Body 的语义层级，同一页面仅使用一个主标题。',
                  },
                  { label: '行长控制', text: '正文建议每行 28–40 个中文字符，避免过宽文本区域。' },
                  {
                    label: '字重使用',
                    text: '常规正文、标签、表单及列表文字使用 400；标题、按钮、选中 Tab 和表头使用 500；页面重点信息使用 600。',
                  },
                  {
                    label: '数字格式',
                    text: '金额与指标使用 Helvetica Neue / Arial；代码、ID、API 路径使用 Consolas / Courier New；统一单位与精度。',
                  },
                  {
                    label: '文案表达',
                    text: '使用直接、具体的动词，明确对象与结果；错误信息提供恢复动作。',
                  },
                  {
                    label: '信息密度',
                    text: '用字号、颜色与间距区分层级，不依赖颜色单独表达含义。',
                  },
                ]}
              />
            </div>
          </div>
        </Chapter>
        <Chapter id="foundations" number="03" title="基础元素" subtitle="间距 · 圆角 · 阴影">
          <FoundationTokens />
        </Chapter>
        <Chapter id="usage" number="04" title="组件使用" subtitle="组件结构 · 交互行为">
          <div className={styles.usageGrid}>
            <div>
              <h3>
                组件结构示例：按钮 <span className={styles.muted}>Button anatomy</span>
              </h3>
              <div className={styles.anatomy} aria-label="按钮结构：容器、图标、文字和间距">
                <span className={styles.anatomyTop}>容器 / 承载布局与交互状态</span>
                <div className={styles.anatomyCenter}>
                  <span>图标（可选）</span>
                  <button
                    className={`${componentStyles.demoButton} ${componentStyles.primaryButton} ${styles.anatomyButton}`}
                    type="button"
                    disabled={taskState === 'loading'}
                    aria-busy={taskState === 'loading'}
                    onClick={() => setTaskState('loading')}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      {taskState === 'loading' ? (
                        <circle
                          cx="8"
                          cy="8"
                          r="5"
                          strokeDasharray="22 10"
                          className={styles.loadingIcon}
                        />
                      ) : taskState === 'success' ? (
                        <path d="m3 8 3 3 7-7" />
                      ) : (
                        <path d="M8 2v12M2 8h12" />
                      )}
                    </svg>
                    {taskState === 'loading'
                      ? '创建中…'
                      : taskState === 'success'
                        ? '再次创建'
                        : '创建任务'}
                  </button>
                  <span>文字（必需）</span>
                </div>
                <output className={styles.buttonFeedback} aria-live="polite">
                  {taskState === 'loading'
                    ? '正在创建演示任务，请稍候…'
                    : taskState === 'success'
                      ? '演示任务创建成功。可再次点击体验。'
                      : '点击按钮体验任务创建流程。'}
                </output>
                <span className={styles.anatomyBottom}>
                  高度 32px · 左右内边距 12px · 图文间距 8px · 图标 16×16px · 文字 14px
                </span>
                <div className={styles.buttonTokenNotes}>
                  <code>高度：--button-height → --control-height</code>
                  <code>左右内边距：--button-padding-inline → --space-sm</code>
                  <code>图文间距：--button-icon-gap → --space-xs</code>
                  <code>图标：--button-icon-size → --icon-size</code>
                  <code>文字：--button-font-size → --font-size-sm</code>
                </div>
              </div>
            </div>
            <div>
              <h3>交互与使用规范</h3>
              <RuleList
                items={[
                  { label: '状态定义', text: '默认、悬停、焦点、按下、禁用和加载均需有清晰反馈。' },
                  {
                    label: '行为反馈',
                    text: '提交后显示进行中与完成结果；失败时说明原因和下一步。',
                  },
                  { label: '可用性', text: '同一任务区域只保留一个主按钮；危险操作须明确影响。' },
                  {
                    label: '内容规范',
                    text: '按钮使用动词加对象，例如“创建设备”，避免含糊的“确定”。',
                  },
                  {
                    label: '禁用规则',
                    text: '禁用时不可点击，并解释不可用原因；避免将禁用作为唯一错误提示。',
                  },
                ]}
              />
            </div>
          </div>
        </Chapter>
        <Chapter id="components" number="05" title="组件" subtitle="常用组件 · 状态与示例">
          <div>
            <div className={styles.componentHead}>
              <div>
                <h3>核心组件状态一览</h3>
                <p className={styles.sectionDescription}>
                  所有示例引用统一组件
                  Token，展示默认、悬停与禁用状态；可用按钮、输入框和导航项支持键盘焦点及交互。状态徽章用于静态反馈。
                </p>
              </div>
              <span className={styles.implementation}>React 19 · CSS Modules</span>
            </div>
            <StateMatrix />
            <details className={styles.componentTokenList}>
              <summary>组件 Token 定义与引用关系</summary>
              {Object.entries(componentCssVariables).map(([token, value]) => (
                <div className={styles.componentTokenRow} key={token}>
                  <code>{token}</code>
                  <code>{value}</code>
                </div>
              ))}
            </details>
            <div className={styles.badgeLegend}>
              <strong>语义状态</strong>
              <StatusBadge tone="green">已完成</StatusBadge>
              <StatusBadge tone="amber">待处理</StatusBadge>
              <StatusBadge tone="red">异常</StatusBadge>
              <span>状态文字与颜色同时出现，便于快速识别和辅助技术读取。</span>
            </div>
          </div>
        </Chapter>
        <footer className={styles.footer}>
          <span>Next Design System · 设计系统规范板 / v0.1</span>
          <span>开发交付参考 · 持续迭代</span>
        </footer>
      </main>
    </div>
  );
}
