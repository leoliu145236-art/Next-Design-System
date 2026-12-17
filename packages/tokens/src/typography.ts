/** Typography baseline from ant-design-skill/references/global-style.css. */
export const typography = {
  families: {
    default:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif',
    chinese: '"PingFang SC", "Microsoft YaHei", sans-serif',
    english: '"SF UI Text", -apple-system, "Segoe UI", sans-serif',
    number: '"Helvetica Neue", Arial, sans-serif',
    code: 'Consolas, "Courier New", monospace',
    emoji: '"Apple Color Emoji", "Segoe UI Emoji"',
  },
  weights: { regular: 400, secondary: 500, bold: 600 },
  scale: [
    {
      name: 'H1',
      token: '--font-size-heading-1',
      size: 38,
      lineHeight: 46,
      weight: 500,
      sample: '一级标题',
      use: '大页面主标题',
    },
    {
      name: 'H2',
      token: '--font-size-heading-2',
      size: 30,
      lineHeight: 38,
      weight: 500,
      sample: '二级标题',
      use: '重要分区标题',
    },
    {
      name: 'H3',
      token: '--font-size-heading-3',
      size: 24,
      lineHeight: 32,
      weight: 500,
      sample: '三级标题',
      use: '内容区标题',
    },
    {
      name: 'H4',
      token: '--font-size-heading-4',
      size: 20,
      lineHeight: 28,
      weight: 500,
      sample: '四级标题',
      use: '常规页面标题',
    },
    {
      name: 'H5',
      token: '--font-size-heading-5',
      size: 16,
      lineHeight: 24,
      weight: 500,
      sample: '五级标题',
      use: '卡片、分组标题',
    },
    {
      name: 'Body XL',
      token: '--font-size-xl',
      size: 20,
      lineHeight: 28,
      weight: 400,
      sample: '特大正文与突出信息',
      use: '大号正文',
    },
    {
      name: 'Body L',
      token: '--font-size-lg',
      size: 16,
      lineHeight: 24,
      weight: 400,
      sample: '用于重要的正文说明',
      use: '较大正文',
    },
    {
      name: 'Body M',
      token: '--font-size-sm',
      size: 14,
      lineHeight: 22,
      weight: 400,
      sample: '默认正文、标签与表单内容',
      use: '默认正文',
    },
    {
      name: 'Body S',
      token: '--font-size-xs',
      size: 12,
      lineHeight: 20,
      weight: 400,
      sample: '辅助信息与紧凑内容',
      use: '注释、辅助信息',
    },
  ],
} as const;

/** CSS values consumed by both documentation surfaces. */
export function getTypographyCssVariables(): Record<string, string> {
  const variables: Record<string, string> = {
    '--font-family': typography.families.default,
    '--font-zh': typography.families.chinese,
    '--font-en': typography.families.english,
    '--font-number': typography.families.number,
    '--font-code': typography.families.code,
    '--font-emoji': typography.families.emoji,
    '--font-weight': String(typography.weights.regular),
    '--font-weight-secondary': String(typography.weights.secondary),
    '--font-weight-bold': String(typography.weights.bold),
  };
  for (const item of typography.scale) {
    variables[item.token] = `${item.size}px`;
    variables[item.token.replace('--font-size-', '--line-height-')] = `${item.lineHeight}px`;
  }
  return variables;
}
