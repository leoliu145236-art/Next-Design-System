import { radiusTokens } from './radius';
/** Skill spacing/shadow values; legacy radius names remain compatibility aliases. */
export const foundationTokens = [
  {
    token: '--shadow',
    value:
      '0 1px 2px 0 rgba(0, 0, 0, 0.018), 0 4px 12px -4px rgba(0, 0, 0, 0.026), 0 8px 20px -8px rgba(0, 0, 0, 0.018)',
    category: '阴影',
  },
  {
    token: '--shadow-hover',
    value:
      '0 1px 2px -2px rgba(0, 0, 0, 0.16), 0 3px 6px 0 rgba(0, 0, 0, 0.12), 0 5px 12px 4px rgba(0, 0, 0, 0.09)',
    category: '阴影',
  },
  {
    token: '--shadow-modal',
    value:
      '0 6px 16px -8px rgba(0, 0, 0, 0.08), 0 9px 28px 0 rgba(0, 0, 0, 0.05), 0 12px 48px 16px rgba(0, 0, 0, 0.03)',
    category: '阴影',
  },
  {
    token: '--shadow-tooltip',
    value:
      '0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 9px 28px 8px rgba(0, 0, 0, 0.05)',
    category: '阴影',
  },
  {
    token: '--border-radius',
    value: '6px',
    category: '圆角',
  },
  {
    token: '--border-radius-xs',
    value: '2px',
    category: '圆角',
  },
  {
    token: '--border-radius-sm',
    value: '4px',
    category: '圆角',
  },
  {
    token: '--border-radius-lg',
    value: '8px',
    category: '圆角',
  },
  {
    token: '--nav-radius-sm',
    value: '6px',
    alias: '--border-radius',
    category: '圆角',
  },
  {
    token: '--nav-radius-md',
    value: '8px',
    alias: '--border-radius-lg',
    category: '圆角',
  },
  {
    token: '--nav-radius-pill',
    value: '16px',
    category: '圆角',
  },
  {
    token: '--margin-xxs',
    value: '4px',
    category: '外间距',
  },
  {
    token: '--margin-xs',
    value: '8px',
    category: '外间距',
  },
  {
    token: '--margin-sm',
    value: '12px',
    category: '外间距',
  },
  {
    token: '--margin',
    value: '16px',
    category: '外间距',
  },
  {
    token: '--margin-md',
    value: '20px',
    category: '外间距',
  },
  {
    token: '--margin-lg',
    value: '24px',
    category: '外间距',
  },
  {
    token: '--margin-xl',
    value: '32px',
    category: '外间距',
  },
  {
    token: '--margin-xxl',
    value: '48px',
    category: '外间距',
  },
  {
    token: '--padding-xxs',
    value: '4px',
    category: '内间距',
  },
  {
    token: '--padding-xs',
    value: '8px',
    category: '内间距',
  },
  {
    token: '--padding-sm',
    value: '12px',
    category: '内间距',
  },
  {
    token: '--padding',
    value: '16px',
    category: '内间距',
  },
  {
    token: '--padding-md',
    value: '20px',
    category: '内间距',
  },
  {
    token: '--padding-lg',
    value: '24px',
    category: '内间距',
  },
  {
    token: '--padding-xl',
    value: '32px',
    category: '内间距',
  },
] as const;

/** Shared spacing scale. Margin and padding are usage aliases. */
const spacingNames: Record<number, string> = {
  2: '--space-3xs',
  4: '--space-xxs',
  8: '--space-xs',
  12: '--space-sm',
  16: '--space',
  20: '--space-md',
  24: '--space-lg',
  32: '--space-xl',
  48: '--space-xxl',
};

export const spacingTokens = [2, 4, 8, 12, 16, 20, 24, 32, 48].map((size) => ({
  token: spacingNames[size]!,
  value: `${size}px`,
  aliases: foundationTokens
    .filter(
      (item) =>
        (item.category === '外间距' || item.category === '内间距') && item.value === `${size}px`,
    )
    .map((item) => item.token),
}));

export function getFoundationCssVariables(): Record<string, string> {
  return Object.fromEntries([
    ...spacingTokens.map((item) => [item.token, item.value]),
    ...radiusTokens.map((item) => [item.token, item.value]),
    ...foundationTokens.map((item) => [
      item.token,
      item.category === '外间距' || item.category === '内间距'
        ? `var(${spacingTokens.find((spacing) => spacing.value === item.value)!.token})`
        : item.category === '圆角'
          ? `var(${radiusTokens.find((radius) => radius.value === item.value)!.token})`
          : 'alias' in item
            ? `var(${item.alias})`
            : item.value,
    ]),
  ]);
}
