import { useState } from 'react';
import { ConfigProvider, Rate } from 'antd';
import shared from './DividerPage.module.css';
import styles from './RatePage.module.css';

const code = `import { useState } from 'react';
import { Rate } from 'antd';

function ServiceRating() {
  const [score, setScore] = useState(0);
  return (
    <Rate
      aria-label="服务评分"
      value={score}
      onChange={setScore}
      allowClear
      tooltips={['很差', '较差', '一般', '满意', '非常满意']}
    />
  );
}

// 提交时存储数值；未评分用 0 或 null，由业务规则明确区分。`;

export default function RatePage() {
  const [score, setScore] = useState(0);
  return (
    <ConfigProvider theme={{ components: { Rate: { starColor: 'var(--color-warning)' } } }}>
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            用连续的等级表达主观体验或质量评价，选择后立即看到当前分值。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>服务评价</h3>
              <p>工单完成后评价响应与处理体验。</p>
            </article>
            <article>
              <h3>内容反馈</h3>
              <p>对文档、帮助内容的实用程度进行分级反馈。</p>
            </article>
            <article>
              <h3>结果展示</h3>
              <p>以只读评分展示历史评价或汇总结果。</p>
            </article>
          </div>
          <p className={shared.note}>
            评分反映有序程度；明确的“是／否”或单项选择使用对应表单控件。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">选择本次工单服务评分。再次点击已选中的星级可清空。</p>
          <div className={styles.preview}>
            <h3>服务体验</h3>
            <p>本次设备维护服务是否符合预期？</p>
            <Rate
              aria-label="服务评分"
              value={score}
              onChange={setScore}
              allowClear
              tooltips={['很差', '较差', '一般', '满意', '非常满意']}
            />
            <output className={styles.feedback} aria-live="polite">
              {score ? `当前评分：${score} / 5` : '尚未评分'}
            </output>
          </div>
          <p className={shared.note}>悬停可预览等级说明；键盘聚焦后也可用方向键调整评分。</p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            根据评价精度和页面任务选择整星、半星或更多等级，展示态使用只读。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>标准评分</h3>
              <p>五级整星，适合快速评价。</p>
              <Rate aria-label="标准评分" defaultValue={3} />
            </article>
            <article>
              <h3>半星评分</h3>
              <p>需要更细的评价粒度时允许半星。</p>
              <Rate aria-label="半星评分" allowHalf defaultValue={3.5} />
            </article>
            <article>
              <h3>十级评分</h3>
              <p>更多等级需要在页面中说明分值含义。</p>
              <Rate aria-label="十级评分" count={10} defaultValue={7} />
            </article>
            <article>
              <h3>只读展示</h3>
              <p>历史得分不可修改，保留半星精度。</p>
              <Rate aria-label="只读评分" allowHalf defaultValue={4.5} disabled />
              <span className={styles.caption}>4.5 / 5</span>
            </article>
            <article>
              <h3>禁用状态</h3>
              <p>当前流程不允许评价时保持不可操作。</p>
              <Rate aria-label="禁用评分" defaultValue={2} disabled />
            </article>
            <article>
              <h3>尺寸</h3>
              <p>紧凑信息或重点评价可调整星形尺寸。</p>
              <div className={styles.sizes}>
                <Rate aria-label="紧凑评分" className={styles.small ?? ''} defaultValue={3} />
                <Rate aria-label="大尺寸评分" className={styles.large ?? ''} defaultValue={3} />
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            选中星形使用警示色系，未选中与禁用态沿用中性色与组件语义 Token。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--color-warning</code>
              <span>选中星形</span>
              <code>starColor</code>
            </div>
            <div>
              <code>--color-text-quaternary</code>
              <span>未选中星形</span>
              <code>starBg</code>
            </div>
            <div>
              <code>--control-text-disabled</code>
              <span>禁用说明</span>
              <code>colorTextDisabled</code>
            </div>
            <div>
              <code>--color-text-secondary</code>
              <span>评分反馈文字</span>
              <code>colorTextSecondary</code>
            </div>
            <div>
              <code>--space-xs</code>
              <span>星形与反馈间距</span>
              <code>layout gap</code>
            </div>
            <div>
              <code>--font-size</code>
              <span>默认星形尺寸</span>
              <code>starSize</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            用 value 与 onChange 管理分值；需要半星时开启 allowHalf，并明确空值的业务含义。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            只读展示使用 disabled；提交后同时保存评分尺度，避免五级与十级数据混用。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
