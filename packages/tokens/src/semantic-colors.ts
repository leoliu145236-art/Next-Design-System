import { basePalette } from './palette';

function palette(family: keyof typeof basePalette, step: number): string {
  const value = basePalette[family].find((item) => item.step === step);
  if (!value) throw new Error('Missing palette color: ' + family + '-' + step);
  return value.hex;
}

/** Light-mode semantic roles from ant-design-skill/references/global-style.css. */
const coreSemanticColors = [
  {
    token: '--color-primary',
    group: '品牌与链接',
    usage: '品牌色：主按钮、选中态、列表的操作列文本、表格的操作列文本',
    value: palette('blue', 500),
    source: 'blue-500',
  },
  {
    token: '--color-success',
    group: '成功',
    usage: '成功色：成功提示',
    value: palette('green', 500),
    source: 'green-500',
  },
  {
    token: '--color-warning',
    group: '警告',
    usage: '警告色：警告提示',
    value: palette('gold', 500),
    source: 'gold-500',
  },
  {
    token: '--color-error',
    group: '错误',
    usage: '错误色：错误提示',
    value: palette('red', 400),
    source: 'red-400',
  },
  {
    token: '--color-link',
    group: '品牌与链接',
    usage: '链接色：链接文本、列表的操作列文本',
    value: palette('blue', 500),
    source: 'blue-500',
  },
  {
    token: '--color-link-hover',
    group: '品牌与链接',
    usage: '链接色：悬浮态',
    value: palette('blue', 300),
    source: 'blue-300',
  },
  {
    token: '--color-link-active',
    group: '品牌与链接',
    usage: '链接色：激活态',
    value: palette('blue', 600),
    source: 'blue-600',
  },
  {
    token: '--color-primary-bg',
    group: '品牌与链接',
    usage: 'Primary 浅色背景色',
    value: palette('blue', 50),
    source: 'blue-50',
  },
  {
    token: '--color-primary-bg-hover',
    group: '品牌与链接',
    usage: 'Primary 浅色背景悬浮态',
    value: palette('blue', 100),
    source: 'blue-100',
  },
  {
    token: '--color-primary-border',
    group: '品牌与链接',
    usage: 'Primary 描边色',
    value: palette('blue', 200),
    source: 'blue-200',
  },
  {
    token: '--color-primary-border-hover',
    group: '品牌与链接',
    usage: 'Primary 描边色悬浮态',
    value: palette('blue', 300),
    source: 'blue-300',
  },
  {
    token: '--color-primary-hover',
    group: '品牌与链接',
    usage: 'Primary 悬浮态',
    value: palette('blue', 400),
    source: 'blue-400',
  },
  {
    token: '--color-primary-active',
    group: '品牌与链接',
    usage: 'Primary 激活态',
    value: palette('blue', 600),
    source: 'blue-600',
  },
  {
    token: '--color-primary-text',
    group: '品牌与链接',
    usage: 'Primary 文本默认态',
    value: palette('blue', 500),
    source: 'blue-500',
  },
  {
    token: '--color-primary-text-hover',
    group: '品牌与链接',
    usage: 'Primary 文本悬浮态',
    value: palette('blue', 400),
    source: 'blue-400',
  },
  {
    token: '--color-primary-text-active',
    group: '品牌与链接',
    usage: 'Primary 文本激活态',
    value: palette('blue', 600),
    source: 'blue-600',
  },
  {
    token: '--color-info',
    group: '品牌与链接',
    usage: '信息色：进行中/处理中状态，与 Primary 一致',
    value: palette('blue', 500),
    source: 'blue-500',
  },
  {
    token: '--color-success-bg',
    group: '成功',
    usage: 'Success 浅色背景色',
    value: palette('green', 50),
    source: 'green-50',
  },
  {
    token: '--color-success-bg-hover',
    group: '成功',
    usage: 'Success 浅色背景悬浮态',
    value: palette('green', 100),
    source: 'green-100',
  },
  {
    token: '--color-success-border',
    group: '成功',
    usage: 'Success 描边色',
    value: palette('green', 200),
    source: 'green-200',
  },
  {
    token: '--color-success-border-hover',
    group: '成功',
    usage: 'Success 描边色悬浮态',
    value: palette('green', 300),
    source: 'green-300',
  },
  {
    token: '--color-success-hover',
    group: '成功',
    usage: 'Success 深色悬浮态',
    value: palette('green', 300),
    source: 'green-300',
  },
  {
    token: '--color-success-active',
    group: '成功',
    usage: 'Success 深色激活态',
    value: palette('green', 600),
    source: 'green-600',
  },
  {
    token: '--color-success-text',
    group: '成功',
    usage: 'Success 文本默认态',
    value: palette('green', 500),
    source: 'green-500',
  },
  {
    token: '--color-success-text-hover',
    group: '成功',
    usage: 'Success 文本悬浮态',
    value: palette('green', 400),
    source: 'green-400',
  },
  {
    token: '--color-success-text-active',
    group: '成功',
    usage: 'Success 文本激活态',
    value: palette('green', 600),
    source: 'green-600',
  },
  {
    token: '--color-error-bg',
    group: '错误',
    usage: 'Error 浅色背景色',
    value: '#fff2f0',
    source: 'Skill 独立值',
  },
  {
    token: '--color-error-bg-hover',
    group: '错误',
    usage: 'Error 浅色背景悬浮态',
    value: palette('red', 50),
    source: 'red-50',
  },
  {
    token: '--color-error-border',
    group: '错误',
    usage: 'Error 描边色',
    value: palette('red', 100),
    source: 'red-100',
  },
  {
    token: '--color-error-border-hover',
    group: '错误',
    usage: 'Error 描边色悬浮态',
    value: palette('red', 200),
    source: 'red-200',
  },
  {
    token: '--color-error-hover',
    group: '错误',
    usage: 'Error 深色悬浮态',
    value: palette('red', 300),
    source: 'red-300',
  },
  {
    token: '--color-error-active',
    group: '错误',
    usage: 'Error 深色激活态',
    value: '#d9363e',
    source: 'Skill 独立值',
  },
  {
    token: '--color-error-text',
    group: '错误',
    usage: 'Error 文本默认态',
    value: palette('red', 400),
    source: 'red-400',
  },
  {
    token: '--color-error-text-hover',
    group: '错误',
    usage: 'Error 文本悬浮态',
    value: palette('red', 300),
    source: 'red-300',
  },
  {
    token: '--color-error-text-active',
    group: '错误',
    usage: 'Error 文本激活态',
    value: '#d9363e',
    source: 'Skill 独立值',
  },
  {
    token: '--color-warning-bg',
    group: '警告',
    usage: 'Warning 浅色背景色',
    value: '#fffbe6',
    source: 'Skill 独立值',
  },
  {
    token: '--color-warning-bg-hover',
    group: '警告',
    usage: 'Warning 浅色背景悬浮态',
    value: palette('gold', 100),
    source: 'gold-100',
  },
  {
    token: '--color-warning-border',
    group: '警告',
    usage: 'Warning 描边色',
    value: palette('gold', 200),
    source: 'gold-200',
  },
  {
    token: '--color-warning-border-hover',
    group: '警告',
    usage: 'Warning 描边色悬浮态',
    value: palette('gold', 300),
    source: 'gold-300',
  },
  {
    token: '--color-warning-hover',
    group: '警告',
    usage: 'Warning 悬浮态',
    value: palette('gold', 300),
    source: 'gold-300',
  },
  {
    token: '--color-warning-active',
    group: '警告',
    usage: 'Warning 深色激活态',
    value: palette('gold', 600),
    source: 'gold-600',
  },
  {
    token: '--color-warning-text',
    group: '警告',
    usage: 'Warning 文本默认态',
    value: palette('gold', 500),
    source: 'gold-500',
  },
  {
    token: '--color-warning-text-hover',
    group: '警告',
    usage: 'Warning 文本悬浮态',
    value: palette('gold', 400),
    source: 'gold-400',
  },
  {
    token: '--color-warning-text-active',
    group: '警告',
    usage: 'Warning 文本激活态',
    value: palette('gold', 600),
    source: 'gold-600',
  },
  {
    token: '--color-text',
    group: '文本',
    usage: '一级文本色：文本默认色，例如列表的常规文本、表格列表项文本、表单文本等场景',
    value: 'rgba(0, 0, 0, 0.88)',
    source: 'neutral-900 / 88%',
  },
  {
    token: '--color-text-secondary',
    group: '文本',
    usage:
      '二级文本色：用于不那么需要强化文本颜色的场景，例如 Label 文本、Menu 的文本选中态等场景。',
    value: 'rgba(0, 0, 0, 0.65)',
    source: 'neutral-900 / 65%',
  },
  {
    token: '--color-text-tertiary',
    group: '文本',
    usage: '三级文本色：用于描述性文本，例如表单的中的补充说明文本。',
    value: 'rgba(0, 0, 0, 0.45)',
    source: 'neutral-900 / 45%',
  },
  {
    token: '--color-text-quaternary',
    group: '文本',
    usage: '四级文本色：用于表单的输入提示文本色、禁用色文本等。',
    value: 'rgba(0, 0, 0, 0.25)',
    source: 'neutral-900 / 25%',
  },
  {
    token: '--color-border',
    group: '边框',
    usage: '一级边框色：默认边框颜色，用于分割不同的元素，例如：表单的分割线、卡片的分割线等。',
    value: palette('neutral', 300),
    source: 'neutral-300',
  },
  {
    token: '--color-border-secondary',
    group: '边框',
    usage: '二级边框色：比默认使用的边框色要浅一级，此颜色和 colorSplit 的颜色一致。使用的是实色。',
    value: palette('neutral', 200),
    source: 'neutral-200',
  },
  {
    token: '--color-fill',
    group: '填充',
    usage: '一级填充色：最深的填充色，目前只用在 Slider 的 hover 效果。',
    value: 'rgba(0, 0, 0, 0.15)',
    source: 'neutral-900 / 15%',
  },
  {
    token: '--color-fill-secondary',
    group: '填充',
    usage:
      '二级填充色：用于明显地勾勒出元素形体，如 Rate、Skeleton 等。也可以作为三级填充色的 Hover 状态，如 Table等。',
    value: 'rgba(0, 0, 0, 0.06)',
    source: 'neutral-900 / 6%',
  },
  {
    token: '--color-fill-tertiary',
    group: '填充',
    usage:
      '三级填充色：用于勾勒出元素形体的场景，如 Slider、Segmented 等。如无强调需求的情况下，建议使用三级填色作为默认填色。',
    value: 'rgba(0, 0, 0, 0.04)',
    source: 'neutral-900 / 4%',
  },
  {
    token: '--color-fill-quaternary',
    group: '填充',
    usage: '四级填充色：最弱一级的填充色，适用于不易引起注意的色块，例如斑马纹、区分边界的色块等。',
    value: 'rgba(0, 0, 0, 0.02)',
    source: 'neutral-900 / 2%',
  },
  {
    token: '--color-bg-container',
    group: '背景与遮罩',
    usage: '组件容器背景色：用于默认按钮、输入框组件容器背景色等。',
    value: palette('neutral', 0),
    source: 'neutral-0',
  },
  {
    token: '--color-bg-elevated',
    group: '背景与遮罩',
    usage: '浮层容器背景色：用于模态框、弹出框、菜单等浮层容器背景色。',
    value: palette('neutral', 0),
    source: 'neutral-0',
  },
  {
    token: '--color-bg-layout',
    group: '背景与遮罩',
    usage:
      '布局背景色：用于页面整体布局的背景色，只有需要在页面中处于B1的视觉层级时才会使用该token，其他用法都是错误的',
    value: palette('neutral', 100),
    source: 'neutral-100',
  },
  {
    token: '--color-bg-spotlight',
    group: '背景与遮罩',
    usage: '引起注意的背景色：该色用于引起用户强烈关注注意的背景色，目前只用在Tooltip 的背景色上。',
    value: 'rgba(0, 0, 0, 0.85)',
    source: 'neutral-900 / 85%',
  },
  {
    token: '--color-bg-mask',
    group: '背景与遮罩',
    usage:
      '浮层的背景蒙层颜色：浮层的背景蒙层颜色，用于遮罩浮层下面的内容，Modal、Drawer 等组件的蒙层使用的是该 token',
    value: 'rgba(0, 0, 0, 0.45)',
    source: 'neutral-900 / 45%',
  },
  {
    token: '--color-bg-canvas',
    group: '背景与遮罩',
    usage: '应用画布背景，采用 Skill 导航布局基线。',
    value: '#F7F8FA',
    source: 'Skill 独立值',
  },
] as const;

/** Project icon roles extend the skill via aliases to its existing semantic colors. */
const iconAliases = [
  ['default', '--color-text-secondary', '默认图标：导航、工具栏及一般操作。'],
  ['secondary', '--color-text-tertiary', '次要图标：辅助说明和非关键装饰。'],
  ['disabled', '--color-text-quaternary', '禁用图标：不可操作状态，不单独承载重要信息。'],
  ['inverse', '--color-bg-container', '反白图标：深色或实色按钮背景。'],
  ['hover', '--color-text', '中性图标按钮悬停状态。'],
  ['active', '--color-text', '中性图标按钮按下状态。'],
  ['primary', '--color-primary', '品牌图标及选中状态。'],
  ['primary-hover', '--color-primary-hover', '品牌操作图标悬停状态。'],
  ['primary-active', '--color-primary-active', '品牌操作图标按下状态。'],
  ['info', '--color-info', '信息提示图标，配合状态文字使用。'],
  ['success', '--color-success', '成功反馈图标，配合状态文字使用。'],
  ['warning', '--color-warning', '警告反馈图标，配合状态文字使用。'],
  ['error', '--color-error', '错误反馈图标，配合状态文字使用。'],
] as const;

export const semanticColors = [
  ...coreSemanticColors,
  ...iconAliases.map(([role, alias, usage]) => {
    const target = coreSemanticColors.find((item) => item.token === alias);
    if (!target) throw new Error('Missing icon alias: ' + alias);
    return {
      token: '--color-icon-' + role,
      group: '图标',
      usage,
      value: target.value,
      source: alias,
      alias,
    };
  }),
];

export function getColorCssVariables(): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [family, colors] of Object.entries(basePalette))
    for (const color of colors) result['--' + family + '-' + color.step] = color.hex;
  for (const item of semanticColors)
    result[item.token] = 'alias' in item ? `var(${item.alias})` : item.value;
  return result;
}
