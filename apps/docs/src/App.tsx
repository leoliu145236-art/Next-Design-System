import React, { useEffect, useMemo, useRef, useState, useCallback, lazy, Suspense } from 'react';
import {
  groups,
  pageById,
  pages,
  dataDisplayPages,
  dataInputPages,
  feedbackPages,
  navigationPages,
  layoutPages,
  compositeComponentsPage,
  compositeCategoryPages,
  scenarioPages,
  metricPages,
  decorationPages,
} from './content';
import type { Page } from './content';
import { TypographyPage } from './TypographyPage';
import { BasePalette } from './BasePalette';
import { SemanticColors } from './SemanticColors';
import { FoundationTokens } from './FoundationTokens';
import { IconsPage } from './IconsPage';
import { ChevronRight } from './vendor/lucide/index.mjs';
const componentNavGroups = [
  { id: 'general', label: '通用组件', pages: ['actions', 'float-button'] },
  { id: 'layout', label: '布局', pages: layoutPages.map((page) => page.id) },
  { id: 'navigation', label: '导航', pages: navigationPages.map((page) => page.id) },
  { id: 'data-input', label: '数据录入', pages: dataInputPages.map((page) => page.id) },
  { id: 'data-display', label: '数据展示', pages: dataDisplayPages.map((page) => page.id) },
  { id: 'feedback', label: '反馈', pages: feedbackPages.map((page) => page.id) },
  {
    id: 'composite-scenarios',
    parentId: 'composite-scenarios',
    label: '场景组件',
    pages: scenarioPages.map((page) => page.id),
  },
  {
    id: 'composite-scenario-metrics',
    parentId: 'composite-scenario-metrics',
    label: '指标/强调',
    pages: metricPages.map((page) => page.id),
  },
  {
    id: 'composite-decoration',
    parentId: 'composite-decoration',
    label: '装饰',
    pages: decorationPages.map((page) => page.id),
  },
];
function groupContainsPage(group: (typeof componentNavGroups)[number], id: string): boolean {
  if (group.parentId === id || group.pages.includes(id)) return true;
  return group.pages.some((pageId) => {
    const child = componentNavGroups.find((candidate) => candidate.parentId === pageId);
    return child ? groupContainsPage(child, id) : false;
  });
}
const plannedComponentPages = [
  ...dataDisplayPages,
  ...dataInputPages,
  ...feedbackPages,
  ...navigationPages,
  ...layoutPages,
  compositeComponentsPage,
  ...compositeCategoryPages,
  ...scenarioPages,
  ...metricPages,
  ...decorationPages,
];
const renamedPageIds = new Map([
  ['composite-ai-scenarios', 'composite-scenarios'],
  ['composite-aurora-background', 'composite-web-background'],
  ['composite-grid-background', 'composite-web-background'],
]);
const GeneralComponentPage = lazy(() => import('./GeneralComponentPage'));
const PagePatternsPage = lazy(() => import('./PagePatternsPage'));
const WebBackgroundPage = lazy(() => import('./WebBackgroundPage'));
const ShimmeringTextPage = lazy(() => import('./ShimmeringTextPage'));
const TextRevealPage = lazy(() => import('./TextRevealPage'));
const ActionCardPage = lazy(() => import('./ActionCardPage'));
const InlineStatPage = lazy(() => import('./InlineStatPage'));
const DividerPage = lazy(() => import('./DividerPage'));
const FlexPage = lazy(() => import('./FlexPage'));
const GridPage = lazy(() => import('./GridPage'));
const LayoutPage = lazy(() => import('./LayoutPage'));
const MasonryPage = lazy(() => import('./MasonryPage'));
const SpacePage = lazy(() => import('./SpacePage'));
const SplitterPage = lazy(() => import('./SplitterPage'));
const AnchorPage = lazy(() => import('./AnchorPage'));
const BreadcrumbPage = lazy(() => import('./BreadcrumbPage'));
const DropdownPage = lazy(() => import('./DropdownPage'));
const MenuPage = lazy(() => import('./MenuPage'));
const PaginationPage = lazy(() => import('./PaginationPage'));
const StepsPage = lazy(() => import('./StepsPage'));
const TabsPage = lazy(() => import('./TabsPage'));
const CheckboxPage = lazy(() => import('./CheckboxPage'));
const RadioPage = lazy(() => import('./RadioPage'));
const SwitchPage = lazy(() => import('./SwitchPage'));
const InputPage = lazy(() => import('./InputPage'));
const AutoCompletePage = lazy(() => import('./AutoCompletePage'));
const CascaderPage = lazy(() => import('./CascaderPage'));
const InputNumberPage = lazy(() => import('./InputNumberPage'));
const ColorPickerPage = lazy(() => import('./ColorPickerPage'));
const SelectPage = lazy(() => import('./SelectPage'));
const DatePickerPage = lazy(() => import('./DatePickerPage'));
const MentionsPage = lazy(() => import('./MentionsPage'));
const RatePage = lazy(() => import('./RatePage'));
const SliderPage = lazy(() => import('./SliderPage'));
const TimePickerPage = lazy(() => import('./TimePickerPage'));
const FormPage = lazy(() => import('./FormPage'));
const TransferPage = lazy(() => import('./TransferPage'));
const TreeSelectPage = lazy(() => import('./TreeSelectPage'));
const UploadPage = lazy(() => import('./UploadPage'));
const AvatarPage = lazy(() => import('./AvatarPage'));
const TreePage = lazy(() => import('./TreePage'));
const FeedbackPage = lazy(() => import('./FeedbackPage'));
const DataDisplayPage = lazy(() => import('./DataDisplayPage'));
const generalSections: Array<[string, string]> = [
  ['use-cases', '使用场景'],
  ['interactive', '交互示例'],
  ['variants', '状态与变体'],
  ['tokens', 'Token'],
  ['development', '开发用法'],
];

type IconName = 'search' | 'arrow' | 'menu' | 'close' | 'copy' | 'check' | 'external';

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.3 4.3" />
      </>
    ),
    arrow: (
      <>
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    close: (
      <>
        <path d="M5 5 19 19M19 5 5 19" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="11" height="11" rx="2" />
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    external: (
      <>
        <path d="M13 5h6v6M19 5l-9 9" />
        <path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const roles = [
  {
    icon: '♙',
    name: '产品设计师',
    detail:
      '使用统一的设计规范、组件与模式，高效完成符合企业规范的产品设计，保障体验一致性与可实现性。',
  },
  {
    icon: '⌘',
    name: '前端工程师',
    detail:
      '基于可复用、可组合的组件与工程规范，快速、稳定地实现高质量界面，降低开发成本，提升交付效率。',
  },
  {
    icon: '▣',
    name: '业务产品经理',
    detail:
      '了解设计系统的能力边界与最佳实践，合理规划产品方案，在标准化的基础上高效满足业务需求。',
  },
  {
    icon: '♧',
    name: '质量与交付团队',
    detail:
      '基于统一的交付规范与验收标准，保障产品在功能、体验与一致性方面的交付质量，降低上线风险。',
  },
];

const scenarios = [
  {
    icon: '▤',
    name: '监控管理',
    detail: '呈现设备、流程或业务运行状态，支持告警、趋势与详情查看。',
  },
  { icon: '▥', name: '设备管理', detail: '对设备进行接入、分组、配置、状态查看与运维操作。' },
  { icon: '⌁', name: '流程管理', detail: '设计、配置与执行业务流程，支持流程编排、审批与监控。' },
  { icon: '▦', name: '数据表格', detail: '以表格形式高效展示、查询、筛选与管理业务数据。' },
];

function PositionPage() {
  return (
    <>
      <section id="mission" className="mission callout">
        <div className="calloutIcon">◎</div>
        <div>
          <h2>使命</h2>
          <p>
            Next Design System 是面向 AI
            协作开发的设计系统与业务前端工作台。它为企业自动化产品提供统一的设计语言、可复用的组件和开发规范，帮助团队在同一工程中完成设计、开发与验收，提升交付效率与质量。
          </p>
        </div>
      </section>
      <section id="audience" className="section">
        <h2>目标用户</h2>
        <p className="sectionLead">
          面向企业自动化产品的多角色团队，覆盖设计、研发、产品到质量与交付的完整协作链路。
        </p>
        <div className="roleCards">
          {roles.map((role) => (
            <article className="roleCard" key={role.name}>
              <div className="roleName">
                <span className="roleIcon" aria-hidden="true">
                  {role.icon}
                </span>
                <h3>{role.name}</h3>
              </div>
              <p>{role.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="twoColumns">
        <section id="scope" className="section compact">
          <h2>适用边界</h2>
          <div className="outlineBox">
            <p>聚焦企业自动化产品的通用界面与交互场景，明确适用范围，避免滥用。</p>
            <ul>
              <li>
                适用于企业内部或面向企业客户的自动化类 Web
                系统（如设备管理、流程自动化、运维监控等）。
              </li>
              <li>覆盖通用的界面框架、基础组件、业务组件与常用模式。</li>
              <li>
                不包含高度定制的品牌营销页面、面向消费者的应用或移动端原生设计（如需，可在此基础上扩展）。
              </li>
            </ul>
          </div>
        </section>
        <section id="principles" className="section compact">
          <h2>设计原则</h2>
          <div className="outlineBox">
            <p>指导设计与实现的核心准则，保障产品在体验、效率与可持续性上的平衡。</p>
            <ul>
              <li>
                <strong>一致性：</strong>统一的视觉语言、交互行为与使用规范，降低认知成本。
              </li>
              <li>
                <strong>高效性：</strong>面向业务效率，减少操作步骤，提升任务完成效率。
              </li>
              <li>
                <strong>稳定性：</strong>组件健壮、体验可靠，满足企业级系统的长期运行要求。
              </li>
              <li>
                <strong>可扩展：</strong>结构清晰、灵活组合，支持业务持续演进与规模化复用。
              </li>
            </ul>
          </div>
        </section>
      </div>
      <section id="scenarios" className="section">
        <h2>应用场景</h2>
        <p className="sectionLead">
          覆盖企业自动化产品的典型业务场景，提供可复用的界面与交互能力，帮助团队快速构建稳定、一致的业务系统。
        </p>
        <div className="scenarioGrid">
          {scenarios.map((item) => (
            <article className="scenario" key={item.name}>
              <div className="scenarioTop">
                <span>{item.icon}</span>
                <strong>{item.name}</strong>
                <Icon name="arrow" size={16} />
              </div>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function FoundationPage({ id }: { id: string }) {
  if (id === 'color')
    return (
      <>
        <section id="base-palette" className="section">
          <h2>基础调色板</h2>
          <BasePalette />
        </section>
        <section id="palette" className="section">
          <h2>语义色彩</h2>
          <SemanticColors />
        </section>
        <section id="semantic" className="section">
          <h2>使用规则</h2>
          <div className="guideline">
            <h3>颜色先表达语义，再表达品牌</h3>
            <p>
              主蓝用于单一首要操作、链接和活动状态。成功、警告、错误使用独立语义色，并同时提供图标或文字，避免仅靠颜色传达信息。背景层次依次为画布、表面、悬浮层。
            </p>
          </div>
        </section>
        <section id="contrast" className="section">
          <h2>对比度</h2>
          <div className="guideline">
            <p>
              正文与背景至少达到 4.5:1；大号文字和必要图形至少达到
              3:1。禁用态仍需保证状态可辨，焦点环清晰可见。
            </p>
          </div>
        </section>
      </>
    );
  if (id === 'icons') return <IconsPage />;
  if (id === 'type') return <TypographyPage />;
  if (id === 'spacing') return <FoundationTokens />;
  return <GenericPage id={id} />;
}

const details: Record<
  string,
  { sections: { title: string; body: React.ReactNode; items: string[] }[] }
> = {
  'delivery-workflow': {
    sections: [
      {
        title: '01 组件与设计系统',
        body: '先确定页面可以复用的设计 Token、组件和页面模式，让设计、开发与 AI 使用同一套规范。',
        items: [
          '当前项目已提供颜色、排版、间距、圆角等 Token，以及 Ant Design 组件示例。',
          '跨项目复用时，自有 React 组件包和 Ant Design 适配包还需要完善公共接口。',
        ],
      },
      {
        title: '02 AI 项目生成',
        body: '以需求讨论、PRD 或现有工程为起点，明确页面、关键交互、数据来源和验收条件。',
        items: [
          '在 Codex 中依据项目规则和设计规范生成页面结构、组件用法及关键状态。',
          '把首版实现直接写入 React 工程，启动本地预览。当前由 Codex 在对话中执行生成。',
        ],
      },
      {
        title: '03 可视化设计编辑',
        body: '在运行页面上圈选或标注具体区域，说明希望调整的布局、样式或交互。',
        items: [
          'Codex 根据浏览器标注或截图定位源码，把变更写回对应的 React 组件或样式文件。',
          '重新预览目标区域，并核对相关状态和页面宽度下的效果。',
        ],
      },
      {
        title: '04 真实 React 工程',
        body: '页面、路由、组件和交互保留在 React、TypeScript 与 Vite 工程中，供开发接手和迭代。',
        items: [
          '文档的「页面模式」提供通用页面骨架，说明六个主要区域的结构与位置。',
          '交付时说明本地启动方式、数据来源和待接入的接口。',
        ],
      },
      {
        title: '05 项目质量检查',
        body: '结合工程检查与浏览器验收，确认交付能否运行，并记录检查结果和待处理项。',
        items: [
          '执行 pnpm typecheck、pnpm lint 和 pnpm --filter @next-design-system/docs build。',
          '按验收条件检查关键交互、异常与空状态、多端布局、内容，以及键盘操作和焦点。',
        ],
      },
    ],
  },
  philosophy: {
    sections: [
      {
        title: '核心原则',
        body: '每个选择都应服务于清晰的任务路径与一致的产品体验。',
        items: [
          '清晰：优先呈现当前任务最重要的信息与操作。',
          '一致：同一语义在不同产品中采用相同的表达。',
          '高效：支持高频操作、批量处理与可预测的反馈。',
          '可信：状态、权限与错误信息准确、及时、可追溯。',
        ],
      },
      {
        title: '设计决策顺序',
        body: '先定义任务和信息层级，再选择模式与组件，最后确定视觉细节。',
        items: ['识别用户、场景与任务。', '复用已有模式和组件。', '验证可访问性与异常状态。'],
      },
    ],
  },
  architecture: {
    sections: [
      {
        title: '四层能力',
        body: '从基础语义到可复用业务界面，逐层建立稳定契约。',
        items: [
          'Design Tokens：颜色、文字、尺寸、间距与动效的语义值。',
          '基础组件：输入、展示、反馈与导航等通用能力。',
          '业务模式：监控、设备、流程、数据管理的组合规范。',
          '文档与治理：示例、可访问性、验收和版本管理。',
        ],
      },
      {
        title: '工程结构',
        body: 'pnpm Monorepo 内以 packages/tokens、packages/antd-adapter、packages/ui 和 apps/docs 分工。',
        items: [
          'React 19 + Vite + TypeScript。',
          'CSS Variables + CSS Modules；Light Mode。',
          'Ant Design 6 作为早期参考和适配来源，逐步沉淀自有组件。',
        ],
      },
    ],
  },
  roadmap: {
    sections: [
      {
        title: '阶段规划',
        body: '以可验证的交付物逐步扩大覆盖范围。',
        items: [
          '阶段 1：定义 Token、文档结构和基础规范。',
          '阶段 2：建立 Ant Design 适配层与核心组件预览。',
          '阶段 3：沉淀自有 UI 组件和高频业务模式。',
          '阶段 4：引入自动化验收、迁移指南与版本治理。',
        ],
      },
      {
        title: '发布约束',
        body: '仓库 private；文档部署在 Vercel；组件包面向内部发布。',
        items: [
          '每次发布记录变更、兼容性和迁移路径。',
          '组件需包含状态、键盘行为、示例和测试说明。',
        ],
      },
    ],
  },
  motion: {
    sections: [
      {
        title: '动效原则',
        body: '动效用于确认状态变化和解释元素关系，不妨碍高频工作。',
        items: [
          '即时反馈建议 120–180ms，浮层进入建议 180–240ms。',
          '避免对表格和监控数据使用持续装饰动画。',
          '尊重 prefers-reduced-motion，保留必要的状态反馈。',
        ],
      },
    ],
  },
  actions: {
    sections: [
      {
        title: '按钮与操作',
        body: '主操作、次操作和危险操作应有稳定的视觉优先级。',
        items: [
          '一个任务区域通常只设置一个主按钮。',
          '加载时防止重复提交，并在完成后反馈结果。',
          '危险操作明确对象和影响，必要时二次确认。',
        ],
      },
      {
        title: '组件状态',
        body: '每个组件均需覆盖默认、悬停、焦点、按下、禁用和加载状态。',
        items: ['说明尺寸、语义变体与适用场景。', '提供键盘行为和可访问名称。'],
      },
    ],
  },
  display: {
    sections: [
      {
        title: '数据展示',
        body: '按用户任务组织列、密度与详情入口，确保数据可扫描。',
        items: [
          '表格支持排序、筛选、分页、空态和加载态。',
          '数字采用一致单位、精度与时间格式。',
          '趋势与状态需附文本说明，避免只依赖颜色。',
        ],
      },
    ],
  },
  input: {
    sections: [
      {
        title: '数据录入',
        body: '把约束、帮助信息和错误提示放在用户做决定的位置。',
        items: [
          '标签始终可见；必填与可选说明一致。',
          '按字段提供即时校验，提交时汇总错误并聚焦首个问题。',
          '日期、单位和范围应在录入前明确。',
        ],
      },
    ],
  },
  feedback: {
    sections: [
      {
        title: '反馈策略',
        body: '让用户知道发生了什么、下一步能做什么。',
        items: [
          '成功反馈简洁，错误反馈给出原因和恢复方式。',
          '长任务显示进度或可追踪的后台状态。',
          '空状态区分初始无数据、筛选无结果和加载失败。',
        ],
      },
    ],
  },
  navigation: {
    sections: [
      {
        title: '导航结构',
        body: '导航反映业务对象与任务，不以组件分类替代产品信息架构。',
        items: [
          '全局导航保持稳定；面包屑表明当前位置。',
          '标签页切换同级视图，避免承载跨业务域导航。',
          '返回与取消行为应可预测。',
        ],
      },
    ],
  },
  layout: {
    sections: [
      {
        title: '应用框架',
        body: '在固定导航与弹性内容区之间保持可用的工作空间。',
        items: [
          '页面标题、说明与操作区位置一致。',
          '在窄屏下折叠侧栏，表格保留横向滚动或提供重点列视图。',
          '抽屉与弹窗根据任务复杂度选择，避免多层嵌套。',
        ],
      },
    ],
  },
  'page-patterns': {
    sections: [
      {
        title: '常见页面',
        body: '页面模式是组合规则，帮助团队在不同产品中保持任务路径一致。',
        items: [
          '列表页：筛选、批量操作、结果与分页。',
          '详情页：对象标识、状态、关键属性与操作记录。',
          '工作台：待办、异常、趋势与快捷入口。',
          '配置页：分组、校验、保存和离开提醒。',
        ],
      },
    ],
  },
  'business-patterns': {
    sections: [
      {
        title: '企业自动化场景',
        body: '复用稳定的业务结构，同时允许领域差异。',
        items: [
          '监控：状态总览 → 异常定位 → 详情处理。',
          '设备：接入 → 分组 → 配置 → 运维与记录。',
          '数据：查询 → 对比 → 导出 → 审计。',
        ],
      },
      {
        title: '监控与告警处置 · 场景',
        body: (
          <>
            值班人员在园区概览发现本周设备故障告警增加，需要定位异常设备、判断影响范围，并跟踪处置结果。{' '}
            <a
              className="docExampleLink"
              href="/?view=workbench&panel=alerts"
              target="_blank"
              rel="noreferrer"
            >
              打开告警处置示例 ↗
            </a>
          </>
        ),
        items: [
          '从园区概览的「告警数」进入示例，可在告警列表和详情中体验处置流程。示例使用演示数据。',
          '值班人员确认告警并开始处理。处理人员记录措施与结果，确认处理完成后关闭告警。',
        ],
      },
      {
        title: '路径',
        body: '园区概览 → 告警列表 → 告警详情 → 确认并处理 → 记录结果并关闭。',
        items: [
          '从「告警数」进入告警列表时，沿用概览的统计时间范围。已有园区条件时一并带入。',
          '在列表中按级别、设备或状态缩小范围，打开详情查看告警时间、影响设备、负责人和处理记录。',
          '在详情确认告警并记录处理结果。需要其他人员协作时，可关联工单并跟踪进展。',
        ],
      },
      {
        title: '规则',
        body: '告警状态按「待确认 → 处理中 → 已关闭」流转。确认成功后进入处理中，填写处理结果并提交成功后关闭。',
        items: [
          '每次状态变更记录操作人、操作时间和变更结果，便于交接与追溯。',
          '提交失败时保持原状态，保留已填写的内容，提示失败原因并允许重试。',
          '列表与详情展示一致的告警状态。返回列表时保留原筛选条件。',
        ],
      },
      {
        title: '验收',
        body: '用一条待确认的设备故障告警走完流程，再验证提交失败时的恢复行为。',
        items: [
          '在园区概览选择「本周」并打开告警列表，列表回显相同日期范围，已有的园区条件也一并保留。',
          '确认告警后，状态显示为「处理中」。处理结果留空时应提示填写，填完并提交成功后才显示「已关闭」。',
          '返回列表核对筛选条件和告警状态，再次打开详情可查到处理人、处理时间与处理结果。',
          '模拟关闭提交失败，确认告警仍为「处理中」，表单内容保留，重试成功后状态才更新。',
        ],
      },
    ],
  },
  workflow: {
    sections: [
      {
        title: '模式索引',
        body: '每种流程都应说明适用场景、参与角色、节点操作、异常恢复和验收条件。',
        items: [
          '创建与编辑涵盖字段校验、保存反馈和离开时的未保存提醒。',
          '提交与审批涵盖当前节点、处理人、可用操作、退回原因和处理历史。',
          '批量操作涵盖范围确认、成功与失败明细，以及失败项重试。',
        ],
      },
      {
        title: '告警转工单',
        body: (
          <>
            值班人员确认告警后，如果需要其他人员排查或维修，可从告警详情创建关联工单。{' '}
            <a
              className="docExampleLink"
              href="/?view=workbench&panel=alerts"
              target="_blank"
              rel="noreferrer"
            >
              体验告警转工单 ↗
            </a>
          </>
        ),
        items: [
          '进入告警列表，打开一条「处理中」的告警，点击「创建工单」。',
          '创建表单带入来源告警编号、关联设备和所在位置。值班人员填写任务说明并指定负责人。',
          '提交成功后返回告警详情，展示关联工单编号与「待接单」状态。点击编号可查看负责人、任务说明和创建时间。',
        ],
      },
      {
        title: '流程规则',
        body: '告警和关联工单分别展示各自的状态。创建工单成功后，告警仍处于「处理中」。',
        items: [
          '「处理中」的告警可以发起工单。示例中每条告警最多关联一张工单，创建后通过工单编号进入详情。',
          '任务说明和负责人均为必填。提交失败时保留表单内容并允许重试。',
        ],
      },
      {
        title: '验收',
        body: '用一条「处理中」的告警走完创建、失败重试和查看工单的流程。',
        items: [
          '打开创建表单时，核对来源告警、设备和位置。空表单提交时，应分别提示填写任务说明和选择负责人。',
          '填写后勾选「模拟本次工单提交失败」并提交，确认两项输入保留且可以再次提交。',
          '重试成功后，告警详情应显示工单编号和「待接单」状态。工单详情中的来源、任务说明和负责人应与提交时一致。',
        ],
      },
    ],
  },
  interaction: {
    sections: [
      {
        title: '模式索引',
        body: '相同操作使用一致的入口、状态反馈和恢复方式。每个模式说明用户操作、界面响应及验收条件。',
        items: [
          '搜索与筛选明确结果何时更新，以及条件如何回显、清除和组合。',
          '列表与详情明确进入和返回路径，以及需要保留的筛选条件与页码。',
          '编辑与提交明确保存和取消操作、必填校验、未保存提醒，以及提交中的防重复操作。',
          '反馈与恢复提供成功确认和失败提示。提交失败时保留输入，并提供重试入口。',
        ],
      },
      {
        title: '告警列表的筛选与返回',
        body: (
          <>
            值班人员在告警列表中缩小查找范围，查看单条告警后继续浏览原列表。{' '}
            <a
              className="docExampleLink"
              href="/?view=workbench&panel=alerts"
              target="_blank"
              rel="noreferrer"
            >
              体验筛选与返回 ↗
            </a>
          </>
        ),
        items: [
          '日期、级别、状态和关键词可以叠加。关键词可匹配告警名称、设备或告警编号。',
          '更改条件后立即更新列表和结果条数，并回到第 1 页。清除某个条件时，保留其余条件。',
          '没有匹配结果时，显示「没有匹配的告警，请调整筛选条件。」并保留当前条件，便于逐项调整。',
          '打开详情抽屉后，列表保留当前条件和页码。关闭抽屉即可继续浏览。',
        ],
      },
      {
        title: '验收',
        body: '用有多页结果的告警列表验证筛选、翻页、返回和空结果提示。',
        items: [
          '选择「全年」并翻到第 2 页。打开一条告警，关闭详情后核对日期范围和当前页码。',
          '在第 2 页输入「AL-」。确认结果仍有多页，当前页回到第 1 页。',
          '将关键词改为不存在的编号，确认显示空结果提示且保留输入。清除关键词后，列表按原日期、级别和状态重新显示结果。',
        ],
      },
    ],
  },
  usage: {
    sections: [
      {
        title: '选用顺序',
        body: (
          <>
            先查本系统的{' '}
            <a className="docExampleLink" href="#color">
              语义色与 Token
            </a>
            、
            <a className="docExampleLink" href="#actions">
              组件示例
            </a>
            和
            <a className="docExampleLink" href="#page-patterns">
              页面模式
            </a>
            ，再组合业务界面。Ant Design 的{' '}
            <a
              className="docExampleLink"
              href="https://ant.design/docs/react/customize-theme/"
              target="_blank"
              rel="noreferrer"
            >
              主题 Token 文档 ↗
            </a>
            可用于理解上游组件的定制能力；本项目的具体取值以本地规范为准。
          </>
        ),
        items: [
          '先确定元素语义，再引用对应 CSS 变量；不要因数值相同而混用背景、文字或状态 Token。',
          '先核对 packages/ui/src/index.ts 的导出。已有封装组件直接复用；示例使用 Ant Design 的，沿用示例中的组件和变体。',
          '页面结构、间距和信息层级先查对应模式；仅在具体页面处理业务差异。',
        ],
      },
      {
        title: '提出扩展',
        body: '现有 Token、组件或模式无法覆盖需求时，先记录缺口和影响范围，再决定扩展位置。',
        items: [
          '描述使用场景、目标用户、现有方案为什么不适用，并附当前页面或组件示例链接。',
          '列出要增加的状态、尺寸与交互；说明是否影响其他页面及已有用法。',
          '设计稿、代码名称和文档名称保持一致；共享 Token 或组件默认值的调整先单独确认。',
        ],
      },
      {
        title: '验收示例',
        body: (
          <>
            以
            <a className="docExampleLink" href="#page-patterns">
              页面模式
            </a>
            和
            <a
              className="docExampleLink"
              href="/?view=workbench&panel=alerts"
              target="_blank"
              rel="noreferrer"
            >
              告警工作台 ↗
            </a>
            为例，从规范定位到页面核对。
          </>
        ),
        items: [
          '核对列表的背景、文字、间距分别引用对应语义 Token。',
          '核对表格操作、筛选和分页沿用项目已有组件及页面规则。',
          '记录确有差异的页面级值，并确认未改变其他页面的默认样式。',
        ],
      },
    ],
  },
  accessibility: {
    sections: [
      {
        title: '键盘与焦点',
        body: '可操作控件应能通过键盘到达和触发，焦点位置应始终可见。',
        items: [
          '从页面入口按 Tab 遍历操作，核对顺序与阅读顺序一致；按 Enter 或 Space 触发相应控件。',
          '弹窗和抽屉打开后，焦点进入内容；关闭后回到触发控件。',
          '禁用状态不可误触发；不要仅靠悬停揭示完成任务必需的操作。',
        ],
      },
      {
        title: '名称与反馈',
        body: '控件名称、错误原因和操作结果应能由辅助技术理解。',
        items: [
          '图标按钮提供可访问名称；装饰性图标不重复朗读。',
          '表单字段有可读标签；校验错误与对应字段关联，并说明修正方法。',
          '加载、成功、失败和空结果使用文字表达，不只依赖颜色或图形。',
        ],
      },
      {
        title: '视觉与动效',
        body: (
          <>
            使用
            <a className="docExampleLink" href="#color">
              本地语义色
            </a>
            检查实际页面的文字、边界和焦点状态。可参考 Ant Design 的
            <a
              className="docExampleLink"
              href="https://ant.design/docs/spec/contrast/"
              target="_blank"
              rel="noreferrer"
            >
              对比度规范 ↗
            </a>
            。
          </>
        ),
        items: [
          '正文文字与背景的对比度至少 4.5:1；必要的图形和控件边界至少 3:1。',
          '放大文字或缩小视口后，仍可阅读内容和完成主要操作。',
          '系统开启减少动态效果时，状态变化仍可通过静态内容理解。',
        ],
      },
      {
        title: '验收示例',
        body: (
          <>
            打开
            <a
              className="docExampleLink"
              href="/?view=workbench&panel=alerts"
              target="_blank"
              rel="noreferrer"
            >
              告警工作台 ↗
            </a>
            ，依次完成筛选、查看详情和返回列表。
          </>
        ),
        items: [
          '只用键盘完成筛选、翻页、打开与关闭详情，确认焦点不丢失。',
          '用屏幕阅读器核对筛选字段、图标操作、结果条数及空结果提示。',
          '检查默认、悬停、焦点、错误和禁用状态的可辨识度。',
        ],
      },
    ],
  },
  quality: {
    sections: [
      {
        title: '组件验收',
        body: '按实际使用场景检查组件的行为、状态和文档；验收记录应指向可复现的示例。',
        items: [
          '核对默认、悬停、焦点、禁用、加载和错误状态，以及项目实际使用的尺寸与变体。',
          '验证键盘操作、可访问名称、错误反馈和内容溢出；有弹层时检查开关与焦点返回。',
          '文档写清使用场景、交互示例、状态与变体、Token 和开发用法。',
        ],
      },
      {
        title: '页面与构建',
        body: (
          <>
            以
            <a className="docExampleLink" href="#page-patterns">
              页面规则
            </a>
            为依据检查布局，并在真实页面中验证相关交互。Ant Design 的
            <a
              className="docExampleLink"
              href="https://ant.design/docs/react/migration-v6/"
              target="_blank"
              rel="noreferrer"
            >
              迁移检查清单 ↗
            </a>
            提供依赖升级时的额外检查项。
          </>
        ),
        items: [
          '检查目标视口中的布局、横向滚动、分页位置和空、加载、错误状态。',
          '运行项目构建；改动组件行为时，验证相关页面和交互路径。',
          '关键界面与已确认设计比对；记录实际检查的视口、状态和未覆盖项。',
        ],
      },
      {
        title: '发布记录',
        body: '交付说明应让使用方知道改了什么、怎样验证，以及是否需要调整现有代码。',
        items: [
          '列出受影响的 Token、组件、页面和文档入口。',
          '附构建与交互核对结果，并写明已知限制。',
          '涉及公开 API、默认行为或依赖变化时，附兼容性说明和迁移步骤。',
        ],
      },
    ],
  },
  change: {
    sections: [
      {
        title: '变更分类',
        body: (
          <>
            按使用方是否需要改代码、设计稿或验收预期判断影响。Ant Design 的
            <a
              className="docExampleLink"
              href="https://ant.design/changelog/"
              target="_blank"
              rel="noreferrer"
            >
              更新日志 ↗
            </a>
            按版本记录功能、修复与弃用，可作为记录格式参考。
          </>
        ),
        items: [
          '修复：说明被修正的行为与受影响场景，并核对原有用法。',
          '新增：列出新增的 Token、组件属性或模式，以及默认行为。',
          '不兼容：列出旧用法、影响范围、替代写法和逐步迁移方法。',
        ],
      },
      {
        title: '弃用与迁移',
        body: (
          <>
            上游升级可对照 Ant Design 的
            <a
              className="docExampleLink"
              href="https://ant.design/docs/react/migration-v6/"
              target="_blank"
              rel="noreferrer"
            >
              v5 至 v6 迁移说明 ↗
            </a>
            ；本系统的迁移说明仍需以本地实际 API 和页面为准。
          </>
        ),
        items: [
          '弃用项在文档中标明替代方案，并写明保留到哪个版本；移除前给使用方迁移时间。',
          '改变 Token 含义、组件默认值或页面共享行为时，逐一列出受影响的使用位置。',
          '迁移步骤给出旧写法与新写法，并通过代表性页面验证视觉和交互。',
        ],
      },
      {
        title: '升级验收',
        body: '升级后核对版本、构建结果和典型业务路径，并把结论写入变更记录。',
        items: [
          '确认 Token、组件与文档使用同一版定义。',
          '运行构建，检查弃用警告；核对被改动组件的默认、交互和边界状态。',
          '在实际页面复核受影响路径，并记录尚未迁移的使用位置。',
        ],
      },
    ],
  },
};

function GenericPage({ id }: { id: string }) {
  const sections = details[id]?.sections ?? [];
  return (
    <>
      {sections.map((section, index) => (
        <section className="section" id={`section-${index}`} key={section.title}>
          <h2>{section.title}</h2>
          <p className="sectionLead">{section.body}</p>
          <div className="guideline">
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}

function ComponentPreview({ id }: { id: string }) {
  if (id !== 'feedback') return null;
  return (
    <section className="section" id="preview">
      <div className="sectionHeading">
        <h2>交互预览</h2>
        <span>示例状态</span>
      </div>
      <div className="previewBox">
        {
          <>
            <span className="demoNotice">✓ 操作成功，数据已更新</span>
            <span className="demoWarning">! 请检查设备连接状态</span>
          </>
        }
      </div>
    </section>
  );
}

function getSections(id: string): Array<[string, string]> {
  if (id === 'composite-inline-stat')
    return [
      ['interactive', '组件示例'],
      ['development', '开发用法'],
    ];
  if (id === 'composite-action-card')
    return [
      ['interactive', '交互示例'],
      ['guidance', '使用建议'],
      ['development', '开发用法'],
    ];
  if (id === 'composite-text-reveal')
    return [
      ['interactive', '动画示例'],
      ['development', '开发用法'],
    ];
  if (id === 'composite-shimmering-text')
    return [
      ['interactive', '交互示例'],
      ['guidance', '使用建议'],
      ['development', '开发用法'],
    ];
  if (id === 'composite-web-background')
    return [
      ['interactive', '背景示例'],
      ['development', '开发用法'],
    ];
  if (id === 'page-patterns')
    return [
      ['pattern-skeleton', '通用页面骨架'],
      ['pattern-regions', '区域规则'],
      ['pattern-types', '页面类型'],
      ['pattern-workbench', '工作台示例'],
      ['pattern-workbench-checks', '工作台验收'],
    ];
  if (
    id === 'divider' ||
    id === 'flex' ||
    id === 'grid' ||
    id === 'layout' ||
    id === 'masonry' ||
    id === 'space' ||
    id === 'splitter' ||
    id === 'anchor' ||
    id === 'breadcrumb' ||
    id === 'dropdown' ||
    id === 'menu' ||
    id === 'pagination' ||
    id === 'steps' ||
    id === 'tabs' ||
    id === 'checkbox' ||
    id === 'radio' ||
    id === 'switch' ||
    id === 'input' ||
    id === 'auto-complete' ||
    id === 'cascader' ||
    id === 'input-number' ||
    id === 'color-picker' ||
    id === 'select' ||
    id === 'date-picker' ||
    id === 'mentions' ||
    id === 'rate' ||
    id === 'slider' ||
    id === 'time-picker' ||
    id === 'form' ||
    id === 'transfer' ||
    id === 'tree-select' ||
    id === 'upload' ||
    dataDisplayPages.some((entry) => entry.id === id) ||
    feedbackPages.some((entry) => entry.id === id)
  )
    return [
      ['use-cases', '使用场景'],
      ['interactive', '交互示例'],
      ['variants', '状态与变体'],
      ['tokens', 'Token'],
      ['development', '开发用法'],
    ];
  if (plannedComponentPages.some((entry) => entry.id === id))
    return [['component-plan', '文档规划']];
  if (id === 'actions' || id === 'float-button') return generalSections;
  if (id === 'icons')
    return [
      ['icon-spec', '图标规范'],
      ['icon-library', '常用界面图标'],
      ['icon-shapes', '形状图标'],
      ['icon-layout', '布局图标'],
      ['icon-files', '文件图标'],
      ['icon-arrows', '箭头图标'],
      ['icon-rules', '使用规则'],
    ];
  if (id === 'position')
    return [
      ['mission', '使命'],
      ['audience', '目标用户'],
      ['scope', '适用边界'],
      ['principles', '设计原则'],
      ['scenarios', '应用场景'],
    ];
  if (id === 'color')
    return [
      ['base-palette', '基础调色板'],
      ['palette', '语义色彩'],
      ['semantic', '使用规则'],
      ['contrast', '对比度'],
    ];
  if (id === 'type')
    return [
      ['hierarchy', '文字层级'],
      ['families', '字体角色'],
      ['weights', '字重与用途'],
      ['rules', '排版与写作规则'],
    ];
  if (id === 'spacing')
    return [
      ['scale', '间距'],
      ['geometry', '圆角'],
      ['shadows', '阴影'],
    ];
  const base: Array<[string, string]> = (details[id]?.sections ?? []).map((s, i) => [
    `section-${i}`,
    s.title,
  ]);
  if (['actions', 'input', 'feedback'].includes(id)) base.push(['preview', '交互预览']);
  return base;
}

function SearchDialog({
  onClose,
  navigate,
}: {
  onClose: () => void;
  navigate: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  const results = useMemo(
    () =>
      pages
        .filter((page) =>
          `${page.label}${page.group}${page.summary}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
        )
        .slice(0, 10),
    [query],
  );
  return (
    <div className="dialogBackdrop">
      <button className="dialogDismiss" aria-label="关闭搜索" onClick={onClose} />
      <dialog open className="searchDialog" aria-modal="true" aria-label="搜索文档">
        <div className="dialogInput">
          <Icon name="search" />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && results[0]) {
                navigate(results[0].id);
                onClose();
              }
            }}
            placeholder="搜索文档、组件、模式…"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="dialogResults">
          {results.length ? (
            results.map((page) => (
              <button
                key={page.id}
                onClick={() => {
                  navigate(page.id);
                  onClose();
                }}
              >
                <span>
                  <strong>{page.label}</strong>
                  <small>
                    {page.group} · {page.summary}
                  </small>
                </span>
                <Icon name="arrow" size={16} />
              </button>
            ))
          ) : (
            <p>没有找到相关内容。试试“色彩”“表格”或“可访问性”。</p>
          )}
        </div>
        <div className="dialogFooter">按 Enter 打开首项 · Esc 关闭</div>
      </dialog>
    </div>
  );
}

export function App() {
  const initialHash = window.location.hash.slice(1);
  const initialId = renamedPageIds.get(initialHash) ?? initialHash;
  const [active, setActive] = useState(pageById[initialId] ? initialId : 'position');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      componentNavGroups.map((group) => [
        group.id,
        groupContainsPage(group, initialId) ||
          (group.id === 'data-display' && initialId === 'display'),
      ]),
    ),
  );
  const revealGroup = useCallback((id: string) => {
    const ancestors = componentNavGroups.filter((group) => groupContainsPage(group, id));
    if (ancestors.length)
      setExpandedGroups((current) => ({
        ...current,
        ...Object.fromEntries(ancestors.map((group) => [group.id, true])),
      }));
  }, []);
  function renderNavItem(id: string, depth = 0) {
    const item = pageById[id];
    return item ? (
      <button
        key={id}
        type="button"
        className={`navItem ${depth ? 'navChild' : ''} ${depth > 1 ? 'navGrandchild' : ''} ${active === id ? 'active' : ''}`}
        onClick={() => navigate(id)}
        aria-current={active === id ? 'page' : undefined}
      >
        {item.navLabel ?? item.label}
      </button>
    ) : null;
  }
  function renderNavEntry(id: string, depth = 0): React.ReactNode {
    const subgroup = componentNavGroups.find(
      (item) => item.parentId === id || (depth === 0 && !item.parentId && item.pages[0] === id),
    );
    if (subgroup)
      return (
        <div className="navSubgroup" key={subgroup.id}>
          <button
            type="button"
            className={`navSubgroupToggle ${depth ? 'navNestedToggle' : ''}`}
            aria-expanded={!!expandedGroups[subgroup.id]}
            aria-controls={`nav-${subgroup.id}`}
            onClick={() =>
              setExpandedGroups((current) => ({
                ...current,
                [subgroup.id]: !current[subgroup.id],
              }))
            }
          >
            <span>{subgroup.label}</span>
            <ChevronRight
              width={16}
              height={16}
              strokeWidth={2}
              aria-hidden="true"
              className={expandedGroups[subgroup.id] ? 'navChevron isExpanded' : 'navChevron'}
            />
          </button>
          <div
            id={`nav-${subgroup.id}`}
            className="navChildren"
            hidden={!expandedGroups[subgroup.id]}
          >
            {subgroup.pages.map((pageId) => renderNavEntry(pageId, depth + 1))}
          </div>
        </div>
      );
    if (depth === 0 && componentNavGroups.some((item) => item.pages.includes(id))) return null;
    return renderNavItem(id, depth);
  }
  const page: Page = pageById[active] ?? pages[0]!;
  const parentIds: string[] = [];
  let ancestorId = active;
  let parentId = componentNavGroups.find((group) => group.pages.includes(ancestorId))?.parentId;
  while (parentId) {
    parentIds.unshift(parentId);
    ancestorId = parentId;
    parentId = componentNavGroups.find((group) => group.pages.includes(ancestorId))?.parentId;
  }
  const sections = getSections(active);

  function navigate(id: string) {
    if (!pageById[id]) return;
    setActive(id);
    revealGroup(id);
    window.history.replaceState(null, '', `#${id}`);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.slice(1);
      const id = renamedPageIds.get(hash) ?? hash;
      if (pageById[id]) {
        setActive(id);
        revealGroup(id);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [revealGroup]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileNav(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }
  return (
    <div className="appShell">
      <header className="topbar">
        <button
          className="mobileToggle iconButton"
          aria-label="打开导航"
          aria-expanded={mobileNav}
          aria-controls="docs-navigation"
          onClick={() => setMobileNav(true)}
        >
          <Icon name="menu" />
        </button>
        <button
          className="brand"
          onClick={() => navigate('position')}
          aria-label="Next Design System 首页"
        >
          <span className="brandMark">
            <span />
          </span>
          <strong>Next Design System</strong>
        </button>
        <span className="brandDivider" />
        <span className="brandDescription">企业级自动化产品设计系统</span>
        <button className="searchTrigger" onClick={() => setSearchOpen(true)}>
          <Icon name="search" size={17} />
          <span>搜索文档、组件、模式</span>
          <kbd>⌘ K</kbd>
        </button>
        <span className="topbarSpacer" />
        <span className="version">文档预览 · v0.1</span>
        <a
          className="githubLink"
          href="https://github.com/leoliu145236-art/Next-Design-System"
          target="_blank"
          rel="noreferrer"
          aria-label="在 GitHub 中查看项目"
        >
          <Icon name="external" size={17} />
        </a>
      </header>
      {mobileNav && (
        <button className="mobileScrim" aria-label="关闭导航" onClick={() => setMobileNav(false)} />
      )}
      <nav
        id="docs-navigation"
        className={`sidebar ${mobileNav ? 'isOpen' : ''}`}
        aria-label="文档导航"
      >
        <div className="mobileNavHeader">
          <strong>文档目录</strong>
          <button className="iconButton" aria-label="关闭导航" onClick={() => setMobileNav(false)}>
            <Icon name="close" />
          </button>
        </div>
        {groups.map((group) => (
          <div className="navGroup" key={group.label}>
            <div className="navGroupLabel">
              <span className="navGroupIcon">{group.icon}</span>
              {group.label}
            </div>
            {group.pages.map((id) => renderNavEntry(id))}
          </div>
        ))}
        <div className="sidebarFooter">
          Next Design System
          <br />
          为更好的企业产品而设计
        </div>
      </nav>
      <main className="content" id="main">
        <div className="breadcrumb">
          {page.group}
          <span>›</span>
          {parentIds.map((id) => (
            <React.Fragment key={id}>
              {pageById[id]?.label}
              <span>›</span>
            </React.Fragment>
          ))}
          {page.navLabel ?? page.label}
        </div>
        <div className="pageHeader">
          <div>
            <h1>{page.label}</h1>
            <p>
              {active === 'position'
                ? '明确 Next Design System 的定位、使命、目标用户、适用边界与设计原则，帮助团队在企业自动化场景中高效、一致地构建高质量的产品体验。'
                : page.summary}
            </p>
          </div>
          <button className="shareButton" onClick={copyLink} aria-label="复制当前页面链接">
            <Icon name={copied ? 'check' : 'copy'} size={16} />
            <span>{copied ? '已复制' : '复制链接'}</span>
          </button>
        </div>
        {active === 'page-patterns' ? (
          <Suspense fallback={<output>正在加载工作台页面示例…</output>}>
            <PagePatternsPage />
          </Suspense>
        ) : active === 'composite-inline-stat' ? (
          <Suspense fallback={<output>正在加载组件示例…</output>}>
            <InlineStatPage />
          </Suspense>
        ) : active === 'composite-action-card' ? (
          <Suspense fallback={<output>正在加载组件示例…</output>}>
            <ActionCardPage />
          </Suspense>
        ) : active === 'composite-text-reveal' ? (
          <Suspense fallback={<output>正在加载组件示例…</output>}>
            <TextRevealPage />
          </Suspense>
        ) : active === 'composite-shimmering-text' ? (
          <Suspense fallback={<output>正在加载组件示例…</output>}>
            <ShimmeringTextPage />
          </Suspense>
        ) : active === 'composite-web-background' ? (
          <Suspense fallback={<output>正在加载组件示例…</output>}>
            <WebBackgroundPage />
          </Suspense>
        ) : active === 'position' ? (
          <PositionPage />
        ) : active === 'actions' || active === 'float-button' ? (
          <Suspense fallback={<output>正在加载组件示例…</output>}>
            <GeneralComponentPage key={active} kind={active === 'actions' ? 'button' : 'float'} />
          </Suspense>
        ) : active === 'divider' ? (
          <Suspense fallback={<output>正在加载分割线示例…</output>}>
            <DividerPage />
          </Suspense>
        ) : active === 'flex' ? (
          <Suspense fallback={<output>正在加载弹性布局示例…</output>}>
            <FlexPage />
          </Suspense>
        ) : active === 'grid' ? (
          <Suspense fallback={<output>正在加载栅格示例…</output>}>
            <GridPage />
          </Suspense>
        ) : active === 'layout' ? (
          <Suspense fallback={<output>正在加载布局示例…</output>}>
            <LayoutPage />
          </Suspense>
        ) : active === 'masonry' ? (
          <Suspense fallback={<output>正在加载瀑布流示例…</output>}>
            <MasonryPage />
          </Suspense>
        ) : active === 'space' ? (
          <Suspense fallback={<output>正在加载间距示例…</output>}>
            <SpacePage />
          </Suspense>
        ) : active === 'splitter' ? (
          <Suspense fallback={<output>正在加载分隔面板示例…</output>}>
            <SplitterPage />
          </Suspense>
        ) : active === 'anchor' ? (
          <Suspense fallback={<output>正在加载锚点示例…</output>}>
            <AnchorPage />
          </Suspense>
        ) : active === 'breadcrumb' ? (
          <Suspense fallback={<output>正在加载面包屑示例…</output>}>
            <BreadcrumbPage />
          </Suspense>
        ) : active === 'dropdown' ? (
          <Suspense fallback={<output>正在加载下拉菜单示例…</output>}>
            <DropdownPage />
          </Suspense>
        ) : active === 'menu' ? (
          <Suspense fallback={<output>正在加载导航菜单示例…</output>}>
            <MenuPage />
          </Suspense>
        ) : active === 'pagination' ? (
          <Suspense fallback={<output>正在加载分页示例…</output>}>
            <PaginationPage />
          </Suspense>
        ) : active === 'steps' ? (
          <Suspense fallback={<output>正在加载步骤条示例…</output>}>
            <StepsPage />
          </Suspense>
        ) : active === 'tabs' ? (
          <Suspense fallback={<output>正在加载标签页示例…</output>}>
            <TabsPage />
          </Suspense>
        ) : active === 'checkbox' ? (
          <Suspense fallback={<output>正在加载多选框示例…</output>}>
            <CheckboxPage />
          </Suspense>
        ) : active === 'radio' ? (
          <Suspense fallback={<output>正在加载单选框示例…</output>}>
            <RadioPage />
          </Suspense>
        ) : active === 'switch' ? (
          <Suspense fallback={<output>正在加载开关示例…</output>}>
            <SwitchPage />
          </Suspense>
        ) : active === 'input' ? (
          <Suspense fallback={<output>正在加载输入框示例…</output>}>
            <InputPage />
          </Suspense>
        ) : active === 'auto-complete' ? (
          <Suspense fallback={<output>正在加载自动完成示例…</output>}>
            <AutoCompletePage />
          </Suspense>
        ) : active === 'cascader' ? (
          <Suspense fallback={<output>正在加载级联选择示例…</output>}>
            <CascaderPage />
          </Suspense>
        ) : active === 'input-number' ? (
          <Suspense fallback={<output>正在加载数字输入框示例…</output>}>
            <InputNumberPage />
          </Suspense>
        ) : active === 'color-picker' ? (
          <Suspense fallback={<output>正在加载颜色选择器示例…</output>}>
            <ColorPickerPage />
          </Suspense>
        ) : active === 'select' ? (
          <Suspense fallback={<output>正在加载选择器示例…</output>}>
            <SelectPage />
          </Suspense>
        ) : active === 'date-picker' ? (
          <Suspense fallback={<output>正在加载日期选择器示例…</output>}>
            <DatePickerPage />
          </Suspense>
        ) : active === 'mentions' ? (
          <Suspense fallback={<output>正在加载提及示例…</output>}>
            <MentionsPage />
          </Suspense>
        ) : active === 'rate' ? (
          <Suspense fallback={<output>正在加载评分示例…</output>}>
            <RatePage />
          </Suspense>
        ) : active === 'slider' ? (
          <Suspense fallback={<output>正在加载滑动输入条示例…</output>}>
            <SliderPage />
          </Suspense>
        ) : active === 'time-picker' ? (
          <Suspense fallback={<output>正在加载时间选择器示例…</output>}>
            <TimePickerPage />
          </Suspense>
        ) : active === 'form' ? (
          <Suspense fallback={<output>正在加载表单示例…</output>}>
            <FormPage />
          </Suspense>
        ) : active === 'transfer' ? (
          <Suspense fallback={<output>正在加载穿梭框示例…</output>}>
            <TransferPage />
          </Suspense>
        ) : active === 'tree-select' ? (
          <Suspense fallback={<output>正在加载树选择示例…</output>}>
            <TreeSelectPage />
          </Suspense>
        ) : active === 'upload' ? (
          <Suspense fallback={<output>正在加载上传示例…</output>}>
            <UploadPage />
          </Suspense>
        ) : active === 'avatar' ? (
          <Suspense fallback={<output>正在加载头像示例…</output>}>
            <AvatarPage />
          </Suspense>
        ) : active === 'tree' ? (
          <Suspense fallback={<output>正在加载树形控件示例…</output>}>
            <TreePage />
          </Suspense>
        ) : feedbackPages.some((entry) => entry.id === active) ? (
          <Suspense fallback={<output>正在加载反馈组件示例…</output>}>
            <FeedbackPage key={active} id={active} />
          </Suspense>
        ) : dataDisplayPages.some((entry) => entry.id === active) ? (
          <Suspense fallback={<output>正在加载数据展示示例…</output>}>
            <DataDisplayPage key={active} id={active} />
          </Suspense>
        ) : plannedComponentPages.some((entry) => entry.id === active) ? (
          <section id="component-plan" className="section">
            <h2>文档规划</h2>
            <p className="sectionLead">
              当前已建立菜单入口，组件内容待完善。后续按“使用场景 → 交互示例 → 状态与变体 → Token →
              开发用法”展开。
            </p>
          </section>
        ) : ['color', 'type', 'spacing', 'icons'].includes(active) ? (
          <FoundationPage id={active} />
        ) : (
          <GenericPage id={active} />
        )}
        <ComponentPreview id={active} />
        <footer className="contentFooter">
          <span>Next Design System · 内部文档预览</span>
          <span>设计规范持续迭代中</span>
        </footer>
      </main>
      <aside className="toc" aria-label="本页内容">
        <h2>本页内容</h2>
        <div className="tocLinks">
          {sections.map(([id, label], i) => (
            <a
              className={i === 0 ? 'selected' : ''}
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </aside>
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} navigate={navigate} />}
    </div>
  );
}
