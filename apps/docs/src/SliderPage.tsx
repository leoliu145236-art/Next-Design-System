import { useState } from 'react';
import { ConfigProvider, InputNumber, Slider } from 'antd';
import shared from './DividerPage.module.css';
import styles from './SliderPage.module.css';

const code = `import { useState } from 'react';
import { Slider, InputNumber } from 'antd';

function TemperatureThreshold() {
  const [value, setValue] = useState(24);
  return (
    <>
      <Slider min={0} max={50} value={value} onChange={setValue} aria-label="温度告警阈值" />
      <InputNumber min={0} max={50} value={value} onChange={(next) => setValue(next ?? 0)} addonAfter="°C" />
    </>
  );
}`;

export default function SliderPage() {
  const [threshold, setThreshold] = useState(24);
  return (
    <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            在明确的最小值与最大值之间快速调节数值，拖动时即时反馈结果。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>设备阈值</h3>
              <p>调整温度、湿度等允许连续变化的设置。</p>
            </article>
            <article>
              <h3>区间筛选</h3>
              <p>以双滑块设置数值的下限和上限。</p>
            </article>
            <article>
              <h3>比例控制</h3>
              <p>调节亮度、音量等具有直观方向的强度。</p>
            </article>
          </div>
          <p className={shared.note}>
            需要精确输入或范围很大时，搭配数字输入框；离散且只有少数选项时使用单选。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">拖动滑块或输入数值设置温度告警阈值，两处数值保持同步。</p>
          <div className={styles.preview}>
            <label className={styles.label} htmlFor="temperature-threshold">
              温度告警阈值
            </label>
            <p>允许范围：0–50 °C</p>
            <div className={styles.controlRow}>
              <Slider
                className={styles.slider ?? ''}
                min={0}
                max={50}
                value={threshold}
                onChange={setThreshold}
                aria-label="温度告警阈值滑块"
                tooltip={{ formatter: (value) => `${value} °C` }}
              />
              <InputNumber
                id="temperature-threshold"
                aria-label="温度告警阈值数值"
                min={0}
                max={50}
                value={threshold}
                onChange={(next) => setThreshold(next ?? 0)}
                addonAfter="°C"
              />
            </div>
            <output className={styles.feedback} aria-live="polite">
              当前阈值：{threshold} °C
            </output>
          </div>
          <p className={shared.note}>滑块支持键盘方向键微调；提交前按业务规则校验上下限与单位。</p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">根据选择的是单值还是区间、是否存在固定刻度，采用相应形态。</p>
          <div className={styles.variants}>
            <article>
              <h3>单值</h3>
              <p>在连续范围内选择一个值。</p>
              <Slider aria-label="单值滑块" defaultValue={35} />
            </article>
            <article>
              <h3>范围</h3>
              <p>两个滑块共同确定区间。</p>
              <Slider aria-label="范围滑块" range defaultValue={[20, 70]} />
            </article>
            <article>
              <h3>刻度</h3>
              <p>仅可选择预设档位，文字标出关键节点。</p>
              <Slider
                aria-label="刻度滑块"
                min={0}
                max={100}
                step={null}
                marks={{ 0: '0%', 25: '25%', 50: '50%', 75: '75%', 100: '100%' }}
                defaultValue={50}
              />
            </article>
            <article>
              <h3>垂直方向</h3>
              <p>用于与纵向控制或图表布局配合的场景。</p>
              <div className={styles.verticalStage}>
                <Slider aria-label="垂直滑块" vertical defaultValue={60} />
              </div>
            </article>
            <article>
              <h3>禁用状态</h3>
              <p>当前配置不可编辑时显示已有值，但停止交互。</p>
              <Slider aria-label="禁用滑块" defaultValue={40} disabled />
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">轨道与滑块柄沿用组件 Token；已选区间和交互态使用主题色。</p>
          <div className={shared.tokens}>
            <div>
              <code>--color-primary</code>
              <span>已选轨道与滑块柄</span>
              <code>trackBg / handleColor</code>
            </div>
            <div>
              <code>--color-primary-hover</code>
              <span>悬停状态</span>
              <code>trackHoverBg / handleActiveColor</code>
            </div>
            <div>
              <code>--color-fill-tertiary</code>
              <span>未选轨道</span>
              <code>railBg</code>
            </div>
            <div>
              <code>--color-text-secondary</code>
              <span>刻度标签</span>
              <code>colorTextSecondary</code>
            </div>
            <div>
              <code>--control-text-disabled</code>
              <span>禁用状态</span>
              <code>colorTextDisabled</code>
            </div>
            <div>
              <code>--space</code>
              <span>控件间距</span>
              <code>layout gap</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            使用 value 和 onChange 保存单值；范围模式使用由最小值、最大值构成的数组。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            设置 min、max、step 与 marks 时，确保刻度符合业务单位；不要仅凭滑块位置表达精确值。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
