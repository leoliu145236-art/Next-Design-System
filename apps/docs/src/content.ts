export type Page = { id: string; label: string; navLabel?: string; group: string; summary: string };

export const dataDisplayPages: Page[] = [
  { id: 'avatar', label: '头像', group: '组件', summary: '用户、团队与对象身份的图像或文字标识。' },
  { id: 'badge', label: '徽标', group: '组件', summary: '数量、消息和对象状态的辅助标记。' },
  { id: 'calendar', label: '日历', group: '组件', summary: '按日期展示事件与日程。' },
  { id: 'card', label: '卡片', group: '组件', summary: '承载相关内容与操作的独立容器。' },
  { id: 'carousel', label: '走马灯', group: '组件', summary: '在有限空间中轮播展示内容。' },
  { id: 'collapse', label: '折叠面板', group: '组件', summary: '按需展开与收起分组内容。' },
  {
    id: 'descriptions',
    label: '描述列表',
    group: '组件',
    summary: '基础、可编辑与分组卡片描述列表。',
  },
  {
    id: 'empty',
    label: '空状态',
    group: '组件',
    summary: '无数据、无结果等状态的解释与后续操作。',
  },
  { id: 'image', label: '图片', group: '组件', summary: '图片展示、加载与预览。' },
  {
    id: 'list',
    label: '列表',
    group: '组件',
    summary: '基础、编辑、工具栏、展开、选中、查询、竖排与卡片列表。',
  },
  {
    id: 'popover',
    label: '气泡卡片',
    group: '组件',
    summary: '关联触发元素的补充信息与轻量操作。',
  },
  { id: 'qrcode', label: '二维码', group: '组件', summary: '将链接或文本编码为可扫描的二维码。' },
  { id: 'segmented', label: '分段控制器', group: '组件', summary: '在同级选项与视图之间切换。' },
  { id: 'statistic', label: '统计数值', group: '组件', summary: '突出展示数值、单位与变化趋势。' },
  {
    id: 'table',
    label: '表格',
    group: '组件',
    summary: '基础、筛选排序、嵌套、批量操作、拖拽排序及带工具栏表格。',
  },
  { id: 'tag', label: '标签', group: '组件', summary: '对象分类、属性与状态标记。' },
  { id: 'timeline', label: '时间轴', group: '组件', summary: '按时间顺序呈现事件与流程记录。' },
  {
    id: 'tooltip',
    label: '文字提示',
    group: '组件',
    summary: '为图标、缩略内容与操作提供简短说明。',
  },
  { id: 'tour', label: '漫游式引导', group: '组件', summary: '分步骤介绍界面功能与操作路径。' },
  { id: 'tree', label: '树形控件', group: '组件', summary: '展示层级数据与父子关系。' },
  {
    id: 'charts',
    label: '图表',
    group: '组件',
    summary: '基础图表、图例、Tooltip 与加载、空态、错误状态。',
  },
  {
    id: 'statistic-card',
    label: '指标卡',
    group: '组件',
    summary: '基础、同级、总分、嵌套与页签联动指标卡。',
  },
];

export const dataInputPages: Page[] = [
  { id: 'auto-complete', label: '自动完成', group: '组件', summary: '输入时提供候选建议与补全。' },
  { id: 'cascader', label: '级联选择', group: '组件', summary: '按层级选择关联数据。' },
  { id: 'checkbox', label: '多选框', group: '组件', summary: '在多个选项中选择一项或多项。' },
  {
    id: 'color-picker',
    label: '颜色选择器',
    group: '组件',
    summary: '颜色选择、格式转换与预设色。',
  },
  {
    id: 'date-picker',
    label: '日期选择器',
    group: '组件',
    summary: '日期、日期范围与时间组合选择。',
  },
  { id: 'form', label: '表单', group: '组件', summary: '字段组织、校验、提交与复杂表单模式。' },
  { id: 'input', label: '输入框', group: '组件', summary: '单行、多行、搜索与密码等文本输入。' },
  {
    id: 'input-number',
    label: '数字输入框',
    group: '组件',
    summary: '数字输入、范围限制与格式化。',
  },
  { id: 'mentions', label: '提及', group: '组件', summary: '通过触发符号选择用户或其他对象。' },
  { id: 'radio', label: '单选框', group: '组件', summary: '从互斥选项中选择一项。' },
  { id: 'rate', label: '评分', group: '组件', summary: '通过等级标记表达评分。' },
  { id: 'select', label: '选择器', group: '组件', summary: '单选、多选与可搜索选项。' },
  { id: 'slider', label: '滑动输入条', group: '组件', summary: '通过滑块选择连续数值或范围。' },
  { id: 'switch', label: '开关', group: '组件', summary: '切换开启或关闭状态。' },
  { id: 'time-picker', label: '时间选择器', group: '组件', summary: '时间与时间范围选择。' },
  { id: 'transfer', label: '穿梭框', group: '组件', summary: '在两个列表之间转移选择项。' },
  {
    id: 'tree-select',
    label: '树选择',
    group: '组件',
    summary: '从树形层级数据中选择一项或多项。',
  },
  { id: 'upload', label: '上传', group: '组件', summary: '文件选择、上传进度与结果反馈。' },
];

export const feedbackPages: Page[] = [
  {
    id: 'alert',
    label: '告警提示',
    group: '组件',
    summary: '在页面内持续展示重要信息、警告或错误。',
  },
  { id: 'drawer', label: '抽屉', group: '组件', summary: '从页面边缘展开的补充内容与任务操作。' },
  {
    id: 'message',
    label: '全局提示',
    group: '组件',
    summary: '对操作结果提供轻量、短暂的全局反馈。',
  },
  {
    id: 'modal',
    label: '对话框',
    group: '组件',
    summary: '承载需要用户关注、确认或完成的独立任务。',
  },
  {
    id: 'notification',
    label: '通知提醒框',
    group: '组件',
    summary: '展示需要关注的系统通知与事件详情。',
  },
  { id: 'popconfirm', label: '气泡确认框', group: '组件', summary: '在操作附近确认轻量危险行为。' },
  { id: 'progress', label: '进度条', group: '组件', summary: '呈现任务完成比例与执行进度。' },
  { id: 'result', label: '结果', group: '组件', summary: '展示任务结果与后续操作。' },
  { id: 'skeleton', label: '骨架屏', group: '组件', summary: '加载过程中预览内容结构。' },
  { id: 'spin', label: '加载中', group: '组件', summary: '提示当前区域或操作正在加载。' },
  { id: 'watermark', label: '水印', group: '组件', summary: '为内容添加身份或版权标记。' },
];

export const navigationPages: Page[] = [
  { id: 'anchor', label: '锚点', group: '组件', summary: '定位页面内的内容区块。' },
  { id: 'breadcrumb', label: '面包屑', group: '组件', summary: '展示当前页面在信息层级中的位置。' },
  { id: 'dropdown', label: '下拉菜单', group: '组件', summary: '收纳上下文操作与次级命令。' },
  { id: 'menu', label: '导航菜单', group: '组件', summary: '组织页面入口、层级与选中状态。' },
  { id: 'pagination', label: '分页', group: '组件', summary: '切换数据页与每页展示数量。' },
  { id: 'steps', label: '步骤条', group: '组件', summary: '展示任务阶段、当前进度与完成状态。' },
  { id: 'tabs', label: '标签页', group: '组件', summary: '在同级内容面板之间切换。' },
];

export const layoutPages: Page[] = [
  { id: 'divider', label: '分割线', group: '组件', summary: '分隔内容区块、列表项与相邻操作。' },
  { id: 'flex', label: '弹性布局', group: '组件', summary: '控制元素方向、对齐、换行与分布。' },
  { id: 'grid', label: '栅格', group: '组件', summary: '使用行列结构组织响应式页面内容。' },
  { id: 'layout', label: '布局', group: '组件', summary: '组织页头、侧边栏、内容区与页脚。' },
  { id: 'masonry', label: '瀑布流', group: '组件', summary: '以错落网格展示不同高度的内容。' },
  { id: 'space', label: '间距', group: '组件', summary: '统一相邻元素之间的水平与垂直距离。' },
  {
    id: 'splitter',
    label: '分隔面板',
    group: '组件',
    summary: '通过可拖拽分隔条调整相邻面板尺寸。',
  },
];

export const compositeComponentsPage: Page = {
  id: 'composite-components',
  label: '复合组件',
  navLabel: '概览',
  group: '复合组件',
  summary: '由基础组件组合而成的可复用界面区块。',
};

export const compositeCategoryPages = [
  { id: 'composite-ai', label: 'AI 组件', summary: '对话、生成与结果展示。' },
  { id: 'composite-scenarios', label: '场景组件', summary: '由基础组件组合而成的可复用场景界面。' },
  { id: 'composite-primitives', label: '形态原语', summary: '复合组件共用的基础形态与结构。' },
  { id: 'composite-data-display', label: '数据展示', summary: '表格、列表与详情信息的组合。' },
  { id: 'composite-form-input', label: '表单 / 输入', summary: '筛选、录入与提交的组合。' },
  { id: 'composite-navigation', label: '导航', summary: '页面定位、切换与跳转的组合。' },
  { id: 'composite-feedback', label: '反馈 / 弹层', summary: '反馈、确认与弹层内容的组合。' },
  { id: 'composite-layout', label: '布局', summary: '页面框架与内容区块的组合。' },
  { id: 'composite-charts', label: '图表', summary: '指标、图例与图表的组合。' },
  { id: 'composite-decoration', label: '装饰', summary: '用于分隔或强调内容的视觉元素。' },
].map((page) => ({ ...page, group: compositeComponentsPage.group }));

export const scenarioPages = [
  { id: 'composite-scenario-metrics', label: '指标/强调', summary: '突出关键指标和重点信息。' },
  { id: 'composite-scenario-collections', label: '列表/集合', summary: '组织重复内容与对象集合。' },
  { id: 'composite-scenario-comparison', label: '对比/方案', summary: '并列比较信息与方案。' },
  { id: 'composite-scenario-details', label: '详情/实体', summary: '呈现对象详情与实体信息。' },
  { id: 'composite-scenario-forms', label: '表单/配置', summary: '组合录入、设置与配置内容。' },
  { id: 'composite-scenario-entry', label: '入口/导航', summary: '组织功能入口与页面导航。' },
  { id: 'composite-scenario-status', label: '状态/反馈', summary: '呈现状态、结果与反馈信息。' },
  { id: 'composite-scenario-containers', label: '容器/结构', summary: '组织页面容器与内容结构。' },
].map((page) => ({ ...page, group: compositeComponentsPage.group }));

export const metricPages = [
  { id: 'composite-action-card', label: '动作卡片', summary: '将关键动作与说明组织在卡片中。' },
  { id: 'composite-stat-card', label: '统计卡', summary: '集中展示单项指标及其变化。' },
  { id: 'composite-inline-stat', label: '行内统计', summary: '在紧凑行内呈现指标信息。' },
].map((page) => ({ ...page, group: compositeComponentsPage.group }));

export const decorationPages = [
  {
    id: 'composite-web-background',
    label: '网页背景',
    summary: '适用于页面、横幅和空状态的六种背景效果。',
  },
  {
    id: 'composite-shimmering-text',
    label: '闪光文字',
    summary: '带渐变高光的文字（ShimmeringText）。',
  },
  {
    id: 'composite-text-reveal',
    label: '文字显现',
    summary: '展示文字出现时的动画效果（TextReveal）。',
  },
].map((page) => ({ ...page, group: compositeComponentsPage.group }));

export const groups = [
  {
    label: '概览',
    icon: '▣',
    pages: ['position', 'philosophy', 'architecture', 'delivery-workflow', 'roadmap'],
  },
  { label: '基础', icon: '◈', pages: ['color', 'type', 'spacing', 'icons', 'motion'] },
  {
    label: '组件',
    icon: '▦',
    pages: [
      'actions',
      'float-button',
      ...layoutPages.map((page) => page.id),
      ...navigationPages.map((page) => page.id),
      ...dataInputPages.map((page) => page.id),
      ...dataDisplayPages.map((page) => page.id),
      ...feedbackPages.map((page) => page.id),
    ],
  },
  {
    label: compositeComponentsPage.group,
    icon: '▧',
    pages: compositeCategoryPages.map((page) => page.id),
  },
  {
    label: '模式',
    icon: '⌘',
    pages: ['page-patterns', 'business-patterns', 'workflow', 'interaction'],
  },
  { label: '治理', icon: '◇', pages: ['usage', 'accessibility', 'quality', 'change'] },
] as const;

export const pages: Page[] = [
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
  {
    id: 'position',
    label: '定位与目标用户',
    group: '概览',
    summary: '明确系统使命、受众、适用边界与业务场景。',
  },
  {
    id: 'philosophy',
    label: '设计理念',
    group: '概览',
    summary: '一致、清晰、高效、稳定与可扩展。',
  },
  {
    id: 'architecture',
    label: '架构与能力',
    group: '概览',
    summary: '从设计 Token 到组件、模式和产品应用。',
  },
  {
    id: 'delivery-workflow',
    label: '前端交付工作流',
    group: '概览',
    summary:
      '从需求讨论到前端验收，在同一个 React 工程中复用设计规范、生成页面、预览调整和交付源码。',
  },
  {
    id: 'roadmap',
    label: '版本与路线图',
    group: '概览',
    summary: '渐进构建自有组件库的阶段规划。',
  },
  {
    id: 'color',
    label: '色彩',
    group: '基础',
    summary: '浅色模式、石板中性色与科技蓝的语义映射。',
  },
  { id: 'type', label: '字体', group: '基础', summary: '面向高密度工作台的清晰文字层级。' },
  {
    id: 'spacing',
    label: '排版与间距',
    group: '基础',
    summary: '网格、尺寸、间距、圆角与表面层级。',
  },
  { id: 'icons', label: '图标', group: '基础', summary: '统一图标语义、光学尺寸与交互状态。' },
  { id: 'motion', label: '动效', group: '基础', summary: '以状态反馈和空间连续性为目标的动效。' },
  {
    id: 'actions',
    label: '按钮',
    group: '组件',
    summary: '即时操作的层级、状态、尺寸与交互规范。',
  },
  {
    id: 'float-button',
    label: '悬浮按钮',
    group: '组件',
    summary: '全局辅助操作、悬浮按钮组与返回顶部。',
  },
  {
    id: 'display',
    label: '数据展示',
    group: '组件',
    summary: '表格、卡片、统计、描述列表与图表容器。',
  },
  {
    id: 'feedback',
    label: '反馈与提示',
    group: '组件',
    summary: '消息、警告、弹窗、进度与空状态。',
  },
  { id: 'navigation', label: '导航', group: '组件', summary: '菜单、面包屑、标签页与分页。' },
  {
    id: 'page-patterns',
    label: '页面模式',
    group: '模式',
    summary: '通用页面骨架、区域规则、页面类型与可交互的工作台示例。',
  },
  {
    id: 'business-patterns',
    label: '业务模式',
    group: '模式',
    summary: '涵盖监控、设备管理与数据分析，先以监控与告警处置为例。',
  },
  {
    id: 'workflow',
    label: '流程模式',
    group: '模式',
    summary: '覆盖创建、审批与批量操作，先以告警转工单说明发起、提交和异常恢复。',
  },
  {
    id: 'interaction',
    label: '交互模式',
    group: '模式',
    summary: '筛选、搜索、编辑、反馈与状态切换。',
  },
  { id: 'usage', label: '使用规范', group: '治理', summary: '设计与开发协作中的使用约束。' },
  {
    id: 'accessibility',
    label: '可访问性',
    group: '治理',
    summary: '键盘、焦点、对比度和辅助技术要求。',
  },
  {
    id: 'quality',
    label: '质量与发布',
    group: '治理',
    summary: '组件验收、视觉回归、文档和发布门槛。',
  },
  { id: 'change', label: '变更与兼容性', group: '治理', summary: '版本语义、弃用窗口与迁移说明。' },
];

export const pageById = Object.fromEntries(pages.map((page) => [page.id, page])) as Record<
  string,
  Page
>;
