import React from 'react';
import { semanticColors } from '../../../packages/tokens/src/semantic-colors';
import styles from './SemanticColors.module.css';

const groups = [...new Set(semanticColors.map((item) => item.group))];

export function SemanticColors() {
  return (
    <React.Fragment>
      <p className={styles.intro}>
        浅色模式 · 以 ant-design-skill 为语义基线。实色引用基础色板，透明色基于 neutral-900
        叠加；Skill 独立值明确保留，不近似替换。点击名称可选取并复制 Token。
      </p>
      <div className={styles.preview}>
        <span className={styles.info}>信息 / 运行中</span>
        <span className={styles.success}>成功 / 已完成</span>
        <span className={styles.warning}>警告 / 待处理</span>
        <span className={styles.error}>错误 / 失败</span>
      </div>
      {groups.map((group) => (
        <section className={styles.group} key={group}>
          <h4>{group}</h4>
          {group === '图标' && (
            <p className={styles.intro}>
              项目扩展角色：通过别名引用现有语义色。SVG 使用 currentColor
              继承颜色；图标按钮需覆盖悬停、按下和禁用。状态图标应搭配文字，并验证与背景的对比度。
            </p>
          )}
          <div className={styles.list}>
            {semanticColors
              .filter((item) => item.group === group)
              .map((item) => (
                <article className={styles.row} key={item.token}>
                  <div
                    className={item.group === '图标' ? styles.iconSample : styles.sample}
                    style={
                      item.group === '图标'
                        ? {
                            backgroundColor:
                              item.token === '--color-icon-inverse'
                                ? 'var(--neutral-800)'
                                : 'var(--color-bg-container)',
                          }
                        : undefined
                    }
                  >
                    {item.group === '图标' ? (
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={item.value}
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="m8 12 3 3 5-6" />
                      </svg>
                    ) : (
                      <span style={{ backgroundColor: item.value }} />
                    )}
                  </div>
                  <div className={styles.identity}>
                    <code>{item.token}</code>
                    <span>{item.usage}</span>
                  </div>
                  <div className={styles.value}>
                    <code>{item.value}</code>
                    <span>来源：{item.source}</span>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
      <p className={styles.intro}>
        状态基色用于图形、强调与反馈，不保证直接作为小字号文本时达到对比度要求。正式组件需按前景与背景组合验证；警告、成功等浅色文本应选用更深的基础色阶。菜单选中态仅使用填充，不添加选中边框。
      </p>
    </React.Fragment>
  );
}
