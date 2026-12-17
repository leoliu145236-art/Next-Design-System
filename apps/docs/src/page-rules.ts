/**
 * 页面规则数据源（Page Rules）。
 *
 * 供规范板「页面模式」渲染，并作为后续 lint / 走查的同一份断言来源。
 * 规则分三层：global（所有页面）、archetype（同类页面）、exception（必须登记）。
 *
 * 取值规则：
 * - 优先引用 packages/tokens 的 CSS 变量，写进 source.tokens。
 * - 结构性尺寸没有对应 token（如侧栏 240px、页头 60px），用 source.type = 'size'
 *   并写明 reason，避免出现无来源的魔法值。
 */

/** 规则层级：全局 / 原型 / 例外 */
export type RuleLevel = 'global' | 'archetype' | 'exception';

/** 规则适用域，构成 Rule ID 前缀：PG-{DOMAIN}-{序号} */
export type PageRuleDomain = 'shell' | 'list' | 'detail' | 'form' | 'dash' | 'state' | 'action';

/** 各适用域的 Rule ID 前缀，与 pageRuleDomains 的 id 一一对应。 */
export const pageRulePrefixes = {
  shell: 'SHELL',
  list: 'LIST',
  detail: 'DETAIL',
  form: 'FORM',
  dash: 'DASH',
  state: 'STATE',
  action: 'ACT',
} as const;

export type PageRulePrefix = (typeof pageRulePrefixes)[PageRuleDomain];

/** 例：PG-SHELL-01 / PG-ACT-03 */
export type PageRuleId = `PG-${PageRulePrefix}-${string}`;

export type RuleSource =
  { type: 'token'; tokens: string[] } | { type: 'size'; value: string; reason: string };

export type VerificationMethod = '走查' | '截图比对' | '示例页' | 'lint';

export type PageRule = {
  id: PageRuleId;
  domain: PageRuleDomain;
  level: RuleLevel;
  title: string;
  /** 可判真假的断言，不使用「建议」「必要时」等无法验收的措辞 */
  assertion: string;
  source: RuleSource;
  verify: VerificationMethod;
  /** 违规示例，用于走查时快速识别 */
  violation: string;
};

export const pageRuleDomains: {
  id: PageRuleDomain;
  label: string;
  labelEn: string;
  summary: string;
}[] = [
  {
    id: 'shell',
    label: '页面骨架',
    labelEn: 'Page Shell',
    summary: '01–06 区域、表面层级与页级间距。',
  },
  { id: 'list', label: '列表页', labelEn: 'List', summary: '筛选、工具栏、表格与分页。' },
  { id: 'detail', label: '详情页', labelEn: 'Detail', summary: '概要信息、标签页与关联内容。' },
  { id: 'form', label: '表单页', labelEn: 'Form', summary: '字段布局、校验与底部操作条。' },
  { id: 'dash', label: '看板', labelEn: 'Dashboard', summary: '指标卡、图表与明细。' },
  { id: 'state', label: '状态契约', labelEn: 'State', summary: '加载、空、错误、无权限与提交中。' },
  { id: 'action', label: '动作语法', labelEn: 'Action', summary: '主次层级、排序与命名。' },
];

/**
 * 01–06 区域的结构尺寸，与 PagePatternsPage 的示意图同源。
 * 页面实现与文档渲染都从这里取数，避免两处各写一套。
 */
export const pageSkeleton = {
  sidebar: { width: 240, padding: 8, menuWidth: 224 },
  logo: { height: 32 },
  topbar: { height: 48 },
  breadcrumb: { height: 24 },
  heading: { height: 60, actionsWidth: 160 },
  content: { paddingTop: 16, paddingInline: 24, paddingBottom: 24, gap: 16 },
} as const;

export const pageRules: PageRule[] = [
  // —— 页面骨架 ——
  {
    id: 'PG-SHELL-01',
    domain: 'shell',
    level: 'global',
    title: '三层表面',
    assertion:
      '页面底色用 --color-bg-layout，内容表面用 --color-bg-container，浮层用 --color-bg-elevated 并仅靠阴影区分；三者不互换。',
    source: {
      type: 'token',
      tokens: ['--color-bg-layout', '--color-bg-container', '--color-bg-elevated'],
    },
    verify: '走查',
    violation: '卡片铺在 layout 底色上再加阴影做分隔。',
  },
  {
    id: 'PG-SHELL-02',
    domain: 'shell',
    level: 'global',
    title: '内容区边距',
    assertion: '内容区上边距 16px，左右与下边距 24px，四类页面取值一致，不随页面类型调整。',
    source: { type: 'token', tokens: ['--space', '--space-lg'] },
    verify: '截图比对',
    violation: '详情页把上边距改成 24px。',
  },
  {
    id: 'PG-SHELL-03',
    domain: 'shell',
    level: 'global',
    title: '面包屑',
    assertion: '面包屑高 24px；页面无层级时整行移除，不保留空占位。',
    source: { type: 'size', value: '24px', reason: '单行文字 12px / 行高 20px 加 4px 余量' },
    verify: '截图比对',
    violation: '隐藏面包屑但保留 24px 空白。',
  },
  {
    id: 'PG-SHELL-04',
    domain: 'shell',
    level: 'global',
    title: '页头',
    assertion:
      '页头高 60px，标题用 H3（24px / 行高 32px），主操作区在标题右侧；空间不足时主操作移到标题下方，页头改为两行。',
    source: { type: 'token', tokens: ['--font-size-heading-3', '--line-height-heading-3'] },
    verify: '截图比对',
    violation: '标题用 H4，页头压到 48px。',
  },
  {
    id: 'PG-SHELL-05',
    domain: 'shell',
    level: 'global',
    title: '页级间距',
    assertion: '区块之间 24px，卡片之间 16px，卡片内边距 24px；页级不使用 12px 与 20px。',
    source: { type: 'token', tokens: ['--space-lg', '--space'] },
    verify: 'lint',
    violation: '用 20px 分隔两个区块。',
  },
  {
    id: 'PG-SHELL-06',
    domain: 'shell',
    level: 'global',
    title: '圆角层级',
    assertion: '卡片与面板 8px，控件与菜单项 4px；嵌套时不使用大于外层容器的圆角。',
    source: { type: 'token', tokens: ['--radius-lg', '--radius-sm'] },
    verify: 'lint',
    violation: '8px 圆角卡片内放 12px 圆角按钮。',
  },

  // —— 列表页 ——
  {
    id: 'PG-LIST-01',
    domain: 'list',
    level: 'archetype',
    title: '筛选区',
    assertion: '筛选区默认收起，展开后不超过 1 行（1440 基准），超出项收进「更多筛选」。',
    source: { type: 'token', tokens: ['--space'] },
    verify: '示例页',
    violation: '首屏展开 3 行筛选。',
  },
  {
    id: 'PG-LIST-02',
    domain: 'list',
    level: 'archetype',
    title: '工具栏',
    assertion: '工具栏与表格间距 16px；批量操作靠左，列设置靠右，按钮间距 8px。',
    source: { type: 'token', tokens: ['--space', '--space-xs'] },
    verify: '示例页',
    violation: '批量操作与列设置混排在同一侧。',
  },
  {
    id: 'PG-LIST-03',
    domain: 'list',
    level: 'archetype',
    title: '分页',
    assertion: '分页固定在表格右下方、横向滚动区域之外，与表格间距 16px。',
    source: { type: 'token', tokens: ['--space'] },
    verify: '示例页',
    violation: '分页跟随表格一起横向滚动。',
  },
  {
    id: 'PG-LIST-04',
    domain: 'list',
    level: 'archetype',
    title: '空结果',
    assertion: '无结果时保留表头与已生效筛选条件，只在表格区展示空态。',
    source: { type: 'token', tokens: ['--color-bg-container', '--color-text-secondary'] },
    verify: '走查',
    violation: '整页替换为「暂无数据」，筛选条件丢失。',
  },

  // —— 详情页 ——
  {
    id: 'PG-DETAIL-01',
    domain: 'detail',
    level: 'archetype',
    title: '概要列数',
    assertion: '概要信息 2–3 列，字段间距 16px；第四列起改用标签页或分组，不横向压缩。',
    source: { type: 'size', value: '2–3 列', reason: '1440 基准下超过 3 列时值文本会折行' },
    verify: '截图比对',
    violation: '4 列以上的概要挤在首屏。',
  },
  {
    id: 'PG-DETAIL-02',
    domain: 'detail',
    level: 'archetype',
    title: '标签页切换',
    assertion: '切换标签页不清空页头主操作与筛选状态，返回时保留上次位置。',
    source: { type: 'token', tokens: ['--color-primary'] },
    verify: '示例页',
    violation: '切页后主操作变灰或消失。',
  },
  {
    id: 'PG-DETAIL-03',
    domain: 'detail',
    level: 'archetype',
    title: '关联内容',
    assertion: '关联列表放在详情页标签页内，不跳转新页面。',
    source: { type: 'token', tokens: ['--color-bg-container'] },
    verify: '走查',
    violation: '点「关联工单」打开新页面并丢失上下文。',
  },

  // —— 表单页 ——
  {
    id: 'PG-FORM-01',
    domain: 'form',
    level: 'archetype',
    title: '列与宽度',
    assertion: '单列表单，内容最大宽度 800px，字段间距 16px。',
    source: { type: 'size', value: '800px', reason: '单列长文本输入的可读上限' },
    verify: '截图比对',
    violation: '两列表单把姓名字段压到 300px。',
  },
  {
    id: 'PG-FORM-02',
    domain: 'form',
    level: 'archetype',
    title: '标签与控件',
    assertion: '标签与控件间距 8px，标签右对齐，同组标签宽度按最长项统一。',
    source: { type: 'token', tokens: ['--space-xs', '--color-text-secondary'] },
    verify: '走查',
    violation: '每个字段标签宽度不一致，控件左边缘参差。',
  },
  {
    id: 'PG-FORM-03',
    domain: 'form',
    level: 'archetype',
    title: '底部操作条',
    assertion: '操作条 sticky 于内容区底部，取消在左、主按钮在右，与表单间距 24px。',
    source: { type: 'token', tokens: ['--space-lg', '--space'] },
    verify: '示例页',
    violation: '主按钮放在左侧。',
  },
  {
    id: 'PG-FORM-04',
    domain: 'form',
    level: 'archetype',
    title: '校验反馈',
    assertion: '错误文案在控件下方 4px，12px 字号，颜色用 --color-error-text，不改变控件高度。',
    source: { type: 'token', tokens: ['--space-xxs', '--font-size-xs', '--color-error-text'] },
    verify: '走查',
    violation: '错误提示把后续字段整体下推 24px。',
  },

  // —— 看板 ——
  {
    id: 'PG-DASH-01',
    domain: 'dash',
    level: 'archetype',
    title: '指标卡',
    assertion: '指标卡一行 4 等分、间距 16px；超过 4 个换行，不压缩单卡宽度。',
    source: { type: 'token', tokens: ['--space'] },
    verify: '示例页',
    violation: '一行塞 6 张卡，数值折行。',
  },
  {
    id: 'PG-DASH-02',
    domain: 'dash',
    level: 'archetype',
    title: '图表区',
    assertion: '图表区两列布局，单卡高度不小于 320px，卡内边距 24px。',
    source: { type: 'size', value: '320px', reason: '含标题、图例与坐标轴的最小可读高度' },
    verify: '截图比对',
    violation: '图表压到 180px 后坐标轴标签被截断。',
  },

  // —— 状态契约 ——
  {
    id: 'PG-STATE-01',
    domain: 'state',
    level: 'global',
    title: '首屏加载',
    assertion: '首屏加载用骨架屏，禁止全屏 Spin 遮罩。',
    source: { type: 'token', tokens: ['--color-fill-secondary'] },
    verify: '走查',
    violation: '整页盖一层半透明 Spin。',
  },
  {
    id: 'PG-STATE-02',
    domain: 'state',
    level: 'global',
    title: '空态',
    assertion: '空态必须携带可执行动作（新建 / 清除筛选 / 返回），禁止只显示「暂无数据」。',
    source: { type: 'token', tokens: ['--color-text-secondary'] },
    verify: '走查',
    violation: '只写一行「暂无数据」。',
  },
  {
    id: 'PG-STATE-03',
    domain: 'state',
    level: 'global',
    title: '无权限',
    assertion:
      '可预判的权限缺失用禁用态加 Tooltip 说明；不可预判的用 403 结果页，禁止静默隐藏入口。',
    source: { type: 'token', tokens: ['--color-text-quaternary', '--color-warning-text'] },
    verify: '走查',
    violation: '无权限时菜单项直接不渲染。',
  },
  {
    id: 'PG-STATE-04',
    domain: 'state',
    level: 'global',
    title: '提交中',
    assertion: '提交时按钮进入 loading 并阻止重复提交，成功后用全局提示反馈，默认 2s 自动关闭。',
    source: { type: 'token', tokens: ['--color-primary'] },
    verify: '示例页',
    violation: '双击提交生成两条记录。',
  },
  {
    id: 'PG-STATE-05',
    domain: 'state',
    level: 'global',
    title: '破坏性操作',
    assertion: '删除、停用等不可逆操作需要二次确认，动词写在确认按钮上。',
    source: { type: 'token', tokens: ['--color-error-text'] },
    verify: '走查',
    violation: '确认按钮写「确定」，用户不清楚会发生什么。',
  },

  // —— 动作语法 ——
  {
    id: 'PG-ACT-01',
    domain: 'action',
    level: 'global',
    title: '唯一主操作',
    assertion: '一屏只有一个 primary 按钮，位置固定在 05 区右侧。',
    source: { type: 'token', tokens: ['--color-primary'] },
    verify: '走查',
    violation: '页头同时出现「新建」与「批量导入」两个实心主按钮。',
  },
  {
    id: 'PG-ACT-02',
    domain: 'action',
    level: 'global',
    title: '按钮顺序',
    assertion: '按钮从左到右依次为主、次、更多（下拉），相邻间距 8px。',
    source: { type: 'token', tokens: ['--space-xs'] },
    verify: '示例页',
    violation: '「更多」排在主按钮左侧。',
  },
  {
    id: 'PG-ACT-03',
    domain: 'action',
    level: 'global',
    title: '危险动作位置',
    assertion: '危险动作放在最右端，用文字按钮加 --color-error-text，不与主操作同级并排。',
    source: { type: 'token', tokens: ['--color-error-text'] },
    verify: '走查',
    violation: '「删除」做成实心按钮放在主按钮旁。',
  },
  {
    id: 'PG-ACT-04',
    domain: 'action',
    level: 'global',
    title: '动作命名',
    assertion: '按钮文案以动词开头（新建 / 编辑 / 导出 / 停用），禁止「确定」「提交」「操作」。',
    source: { type: 'token', tokens: ['--font-size-sm'] },
    verify: '走查',
    violation: '页头按钮写「提交」。',
  },
];

/**
 * 页级间距授权：页面级只开放 16 / 24 两档（外加标签与控件之间的 8px），
 * 其余档位留在组件内部，避免 12px 与 20px 渗进版式。
 */
export const spacingGrants: {
  usage: string;
  token: string;
  value: number;
  scope: 'page' | 'component';
}[] = [
  { usage: '内容区上边距', token: '--space', value: 16, scope: 'page' },
  { usage: '内容区左右与下边距', token: '--space-lg', value: 24, scope: 'page' },
  { usage: '区块之间', token: '--space-lg', value: 24, scope: 'page' },
  { usage: '卡片之间', token: '--space', value: 16, scope: 'page' },
  { usage: '卡片内边距', token: '--space-lg', value: 24, scope: 'page' },
  { usage: '字段之间', token: '--space', value: 16, scope: 'page' },
  { usage: '标签与控件', token: '--space-xs', value: 8, scope: 'page' },
  { usage: '同排按钮、图标与文字', token: '--space-xs', value: 8, scope: 'page' },
  { usage: '正文与备注行距', token: '--space-3xs', value: 2, scope: 'component' },
  { usage: '控件内部横向留白', token: '--space-sm', value: 12, scope: 'component' },
  { usage: '密集表单行距', token: '--space-md', value: 20, scope: 'component' },
  { usage: '大幅留白、引导区', token: '--space-xxl', value: 48, scope: 'component' },
];

/** 页面原型：06 内容展示区内的固定序列。 */
export const pageArchetypes: {
  id: 'list' | 'detail' | 'form' | 'dashboard' | 'exception';
  label: string;
  labelEn: string;
  sequence: { name: string; required: boolean; rule: string }[];
  constraint: string;
}[] = [
  {
    id: 'list',
    label: '列表页',
    labelEn: 'List',
    sequence: [
      { name: '筛选区', required: false, rule: '默认收起，展开最多 1 行。' },
      { name: '工具栏', required: true, rule: '批量操作靠左，列设置靠右。' },
      { name: '表格', required: true, rule: '保留表头，空结果时只替换表体。' },
      { name: '分页', required: true, rule: '右下角，位于横向滚动区之外。' },
    ],
    constraint: '分页不可出现在表格上方。',
  },
  {
    id: 'detail',
    label: '详情页',
    labelEn: 'Detail',
    sequence: [
      { name: '概要信息', required: true, rule: '2–3 列，字段间距 16px。' },
      { name: '标签页', required: false, rule: '切换不清空页头主操作。' },
      { name: '关联列表', required: false, rule: '留在页内，不跳新页。' },
    ],
    constraint: '概要区不超过 3 列。',
  },
  {
    id: 'form',
    label: '表单页',
    labelEn: 'Form',
    sequence: [
      { name: '分组卡片', required: true, rule: '单列，最大宽度 800px。' },
      { name: '底部操作条', required: true, rule: 'sticky，取消在左、主按钮在右。' },
    ],
    constraint: '不使用两列表单。',
  },
  {
    id: 'dashboard',
    label: '看板',
    labelEn: 'Dashboard',
    sequence: [
      { name: '指标卡行', required: true, rule: '4 等分，间距 16px。' },
      { name: '图表区', required: false, rule: '两列，单卡高度不小于 320px。' },
      { name: '明细表', required: false, rule: '沿用列表页表格与分页规则。' },
    ],
    constraint: '指标卡一行固定 4 个。',
  },
  {
    id: 'exception',
    label: '异常页',
    labelEn: 'Exception',
    sequence: [{ name: '结果块', required: true, rule: '标题说明原因，附可执行动作。' }],
    constraint: '必须提供「返回」或「重试」，不能只有文案。',
  },
];

/**
 * 响应式与基准宽度。
 * 1440（设计基准）、1280（折叠）、768（抽屉）三条已确认；1920 上限仍为 proposed。
 */
export const pageBreakpoints: {
  id: string;
  label: string;
  condition: string;
  behavior: string;
  status: 'confirmed' | 'proposed';
}[] = [
  {
    id: 'baseline',
    label: '设计基准',
    condition: '1440px',
    behavior: '内容区 1200px，所有页面以该宽度走查与截图验收。',
    status: 'confirmed',
  },
  {
    id: 'max',
    label: '上限',
    condition: '≥ 1920px',
    behavior: '内容区居中，最大 1440px，不随窗口继续拉伸。',
    status: 'proposed',
  },
  {
    id: 'collapse',
    label: '导航折叠',
    condition: '< 1280px',
    behavior: '侧边导航收为 64px 图标栏，主操作保持右侧。',
    status: 'confirmed',
  },
  {
    id: 'drawer',
    label: '导航抽屉',
    condition: '< 768px',
    behavior: '侧边导航转抽屉，筛选区强制收起。',
    status: 'confirmed',
  },
];

/** L3 例外登记表。任何偏离上述断言的页面都要在这里留记录，空数组表示无例外。 */
export type PageException = {
  ruleId: PageRuleId;
  page: string;
  reason: string;
  owner: string;
  date: string;
};

export const pageExceptions: PageException[] = [];

export function rulesByDomain(domain: PageRuleDomain): PageRule[] {
  return pageRules.filter((rule) => rule.domain === domain);
}

export function ruleById(id: PageRuleId): PageRule | undefined {
  return pageRules.find((rule) => rule.id === id);
}
