import React from 'react';
import { typography } from '../../../packages/tokens/src/typography';
import styles from './TypographyPage.module.css';

const roles = [
  {
    key: 'default',
    label: '默认界面',
    usage: '正文、标签、表单与列表',
    sample: '设备运行正常 / System online',
  },
  {
    key: 'chinese',
    label: '中文',
    usage: '中文内容；Windows 使用微软雅黑回退',
    sample: '设备运行状态与告警记录',
  },
  { key: 'english', label: '英文', usage: '英文界面与英文内容', sample: 'Automation workspace' },
  { key: 'number', label: '数字 / 金额', usage: '金额、指标与数值对比', sample: '12,580.00 kWh' },
  {
    key: 'code',
    label: '代码 / ID',
    usage: '设备编号、API 路径与代码',
    sample: 'DEV-001 /api/devices',
  },
  { key: 'emoji', label: 'Emoji', usage: '系统彩色表情符号', sample: '✅ 📊' },
] as const;

export function TypographyPage() {
  return (
    <React.Fragment>
      <section id="hierarchy" className="section">
        <h2>文字层级</h2>
        <p className="sectionLead">
          基于 ant-design-skill 的字体排版规范。与 DS-02 规范板共用同一份 Token：默认正文为 14px /
          22px，行高按字号增加 8px。
        </p>
        <div className={styles.samples}>
          {typography.scale.map((item) => (
            <div className={styles.row} key={item.token}>
              <div className={styles.metadata}>
                <strong>
                  {item.name} · {item.size} / {item.lineHeight} · {item.weight}
                </strong>
                <code>{item.token}</code>
                <small>{item.use}</small>
              </div>
              <div
                className={styles.specimen}
                style={{
                  fontFamily: typography.families.default,
                  fontSize: `var(${item.token})`,
                  lineHeight: `var(${item.token.replace('--font-size-', '--line-height-')})`,
                  fontWeight:
                    item.weight === 400 ? 'var(--font-weight)' : 'var(--font-weight-secondary)',
                }}
              >
                {item.sample}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="families" className="section">
        <h2>字体角色</h2>
        <p className="sectionLead">
          按内容语义选择字体。未安装的字体会使用后续字体回退，无需额外下载。
        </p>
        <div className={styles.families}>
          {roles.map(({ key, label, usage, sample }) => (
            <article key={key}>
              <h3>{label}</h3>
              <p>{usage}</p>
              <div style={{ fontFamily: typography.families[key] }}>{sample}</div>
              <code>{typography.families[key]}</code>
            </article>
          ))}
        </div>
      </section>
      <section id="weights" className="section">
        <h2>字重与用途</h2>
        <div className={styles.weightList}>
          {Object.entries(typography.weights).map(([key, value]) => (
            <div key={key}>
              <strong
                style={{
                  fontWeight: `var(${value === 400 ? '--font-weight' : value === 500 ? '--font-weight-secondary' : '--font-weight-bold'})`,
                }}
              >
                {value} · {key}
              </strong>
              <p>
                {value === 400
                  ? '默认正文、字段标签、表单内容、列表文字与列表操作。'
                  : value === 500
                    ? '常规标题、按钮文字、选中 Tab 和表格表头。'
                    : '页面级需要重点强调的信息；避免整段正文加粗。'}
              </p>
              <code>
                {value === 400
                  ? '--font-weight'
                  : value === 500
                    ? '--font-weight-secondary'
                    : '--font-weight-bold'}
              </code>
            </div>
          ))}
        </div>
      </section>
      <section id="rules" className="section">
        <h2>排版与写作规则</h2>
        <div className="guideline">
          <ul>
            <li>根据内容结构选择 H1–H5，不跳过语义层级；同一页面仅使用一个主标题。</li>
            <li>正文默认 14px / 22px，辅助文字使用 12px / 20px；保持足够对比度。</li>
            <li>正文建议每行 28–40 个中文字符；长段落适当分段，避免挤压行高。</li>
            <li>数据使用统一单位、精度、千分位与日期格式；数值对齐可启用等宽数字。</li>
            <li>按钮文案采用动词加对象，错误提示说明原因并给出恢复动作。</li>
            <li>字体层级由字号、字重、颜色与间距共同表达；避免仅靠颜色区分信息。</li>
          </ul>
        </div>
      </section>
    </React.Fragment>
  );
}
