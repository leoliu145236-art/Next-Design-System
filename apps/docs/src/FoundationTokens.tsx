import React from 'react';
import { foundationTokens, spacingTokens } from '../../../packages/tokens/src/foundations';
import styles from './FoundationTokens.module.css';
import { radiusTokens } from '../../../packages/tokens/src/radius';

const usage: Record<string, string> = {
  '--margin-xxs': '元素间最小间距',
  '--margin-xs': '图标与文字、按钮组间距',
  '--margin-sm': '组件间距、列表项间距',
  '--margin': '标准区块间距',
  '--margin-md': '较宽松的区块间距',
  '--margin-lg': '大区块间距',
  '--margin-xl': '页面大区块分隔',
  '--margin-xxl': '需要强调的空间分隔',
  '--padding-xxs': '紧凑标签、徽章内边距',
  '--padding-xs': '小号控件内边距',
  '--padding-sm': '中等元素内边距',
  '--padding': '垂直内容留白、常规内边距',
  '--padding-md': '宽松内容留白',
  '--padding-lg': '大容器留白',
  '--padding-xl': '大型容器内边距',
  '--border-radius-xs': '高度不超过 8px 的元素',
  '--border-radius-sm': '小号按钮、标签、复选框',
  '--border-radius': '常规按钮、输入框、选择器',
  '--border-radius-lg': '卡片、抽屉、模态框容器',
  '--nav-radius-sm': '导航小圆角、Logo 容器；引用 --border-radius',
  '--nav-radius-md': '导航面板、下拉菜单容器；引用 --border-radius-lg',
  '--nav-radius-pill': '导航胶囊、用户操作按钮；半径为 16px',
  '--shadow': '页面级白卡、常规容器的轻投影',
  '--shadow-hover': '悬停时的层级反馈',
  '--shadow-modal': '模态框投影',
  '--shadow-tooltip': 'Tooltip 提示浮层投影',
};

export function FoundationTokens() {
  return (
    <React.Fragment>
      <section id="scale" className={styles.category}>
        <h3>间距</h3>
        <p>
          基础间距统一采用 Spacing 尺度，1 单位 = 4px。可用于 gap、margin 或
          padding；同一尺寸只定义一次。Margin 与 Padding 保留为 Skill
          适配别名，不再重复展示为两套基础 Token。
        </p>
        <div className={styles.list}>
          {spacingTokens.map((item) => (
            <article className={styles.row} key={item.token}>
              <div className={styles.identity}>
                <code>{item.token}</code>
                <span>适配别名：{item.aliases.join('、')}</span>
              </div>
              <div className={styles.spacingPreview}>
                <span style={{ width: 'var(' + item.token + ')' }} />
              </div>
              <code>{item.value}</code>
            </article>
          ))}
        </div>
      </section>
      <section id="geometry" className={styles.category}>
        <h3>圆角</h3>
        <p>
          以 Figma Dimensions/Radius 为基线，完整展示 11 档圆角。Token
          名称、数值、用途均来自设计文件；示例按真实半径绘制。
        </p>
        <div className={styles.list}>
          {radiusTokens.map((item) => (
            <article className={styles.row} key={item.token}>
              <div className={styles.identity}>
                <code>{item.token}</code>
                <span>{item.usage}</span>
                <code>{item.figmaName}</code>
              </div>
              <div
                className={styles.radiusPreview}
                style={{ borderRadius: 'var(' + item.token + ')' }}
              />
              <code>{item.value}</code>
            </article>
          ))}
        </div>
      </section>
      <section id="shadows" className={styles.category}>
        <h3>阴影</h3>
        <p>
          展示 Skill 的完整多层投影值。基础卡片使用轻投影，悬停、Modal 和 Tooltip 分别引用对应
          Token。
        </p>
        <div className={styles.shadowList}>
          {foundationTokens
            .filter((item) => item.category === '阴影')
            .map((item) => (
              <article className={styles.shadowRow} key={item.token}>
                <div className={styles.shadowPreview} style={{ boxShadow: `var(${item.token})` }}>
                  示例容器
                </div>
                <div className={styles.identity}>
                  <code>{item.token}</code>
                  <span>{usage[item.token]}</span>
                  <code className={styles.shadowValue}>{item.value}</code>
                </div>
              </article>
            ))}
        </div>
      </section>
    </React.Fragment>
  );
}
