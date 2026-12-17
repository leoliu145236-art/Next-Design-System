import { useState } from 'react';
import { InputNumber } from 'antd';
import shared from './DividerPage.module.css';
import styles from './InputNumberPage.module.css';

const code = `import { useState } from 'react';
import { InputNumber } from 'antd';

function DeviceQuantity() {
  const [quantity, setQuantity] = useState<number | null>(2);
  return (
    <InputNumber
      aria-label="采购数量"
      value={quantity}
      onChange={setQuantity}
      min={1}
      max={100}
      step={1}
      precision={0}
      addonAfter="台"
    />
  );
}`;

export default function InputNumberPage() {
  const [quantity, setQuantity] = useState<number | null>(2);

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          输入可计算、可比较或有数值边界的字段；提供键盘输入与步进控制。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>数量配置</h3>
            <p>采购数量、设备台数等整数，明确最小值、最大值与单位。</p>
          </article>
          <article>
            <h3>参数调节</h3>
            <p>阈值、温度或比例，按业务精度设置小数和步长。</p>
          </article>
          <article>
            <h3>金额录入</h3>
            <p>价格、预算等数值可显示币种；提交时保留纯数字值。</p>
          </article>
        </div>
        <p className={shared.note}>
          电话号码、编号和邮编虽然由数字组成，但不是可计算数值，应使用普通输入框。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          输入或使用上下控制器调整采购数量，单价为 ¥268；数量范围为 1–100 台。
        </p>
        <div className={styles.preview}>
          <label className={styles.field} htmlFor="purchase-quantity">
            采购数量
          </label>
          <InputNumber
            id="purchase-quantity"
            aria-label="采购数量"
            className={styles.number ?? ''}
            value={quantity}
            onChange={setQuantity}
            min={1}
            max={100}
            step={1}
            precision={0}
            addonAfter="台"
          />
          <output className={styles.feedback} aria-live="polite">
            {quantity === null
              ? '请输入采购数量'
              : `当前数量：${quantity} 台 · 预计金额：¥${(quantity * 268).toLocaleString('zh-CN')}`}
          </output>
        </div>
        <p className={shared.note}>
          达到边界时对应的步进操作不可继续增加或减少；输入留空时保留空值，不自动代入 0。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          依据字段密度、业务单位和精度选择样式，并明确禁用与校验错误反馈。
        </p>
        <div className={styles.variants}>
          <article>
            <h3>尺寸</h3>
            <p>紧凑表格可用小尺寸；标准表单使用默认尺寸。</p>
            <div className={styles.stack}>
              <InputNumber
                aria-label="小尺寸数量"
                className={styles.number ?? ''}
                size="small"
                defaultValue={3}
                min={0}
              />
              <InputNumber
                aria-label="标准尺寸数量"
                className={styles.number ?? ''}
                defaultValue={12}
                min={0}
              />
              <InputNumber
                aria-label="大尺寸数量"
                className={styles.number ?? ''}
                size="large"
                defaultValue={24}
                min={0}
              />
            </div>
          </article>
          <article>
            <h3>小数与步长</h3>
            <p>温度每次调整 0.5 °C，保留一位小数。</p>
            <InputNumber
              aria-label="温度阈值"
              className={styles.number ?? ''}
              defaultValue={4.5}
              min={-20}
              max={20}
              step={0.5}
              precision={1}
              addonAfter="°C"
            />
          </article>
          <article>
            <h3>单位与控制器</h3>
            <p>单位显示在字段旁；不需要频繁步进时可隐藏控制器。</p>
            <div className={styles.stack}>
              <InputNumber
                aria-label="设备数量"
                className={styles.number ?? ''}
                defaultValue={8}
                min={0}
                addonAfter="台"
              />
              <InputNumber
                aria-label="年度预算"
                className={styles.number ?? ''}
                defaultValue={12000}
                min={0}
                prefix="¥"
                controls={false}
              />
            </div>
          </article>
          <article>
            <h3>禁用与错误</h3>
            <p>不可操作时禁用；无效数值用错误色及文字说明。</p>
            <div className={styles.stack}>
              <InputNumber
                aria-label="禁用的数量"
                className={styles.number ?? ''}
                defaultValue={5}
                disabled
              />
              <div>
                <InputNumber
                  aria-label="错误的数量"
                  className={styles.number ?? ''}
                  defaultValue={0}
                  status="error"
                />
                <span className={styles.errorText}>采购数量至少为 1 台。</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          数字输入框沿用字段尺寸、边框与交互状态 Token；单位和反馈文字使用语义文字色。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--input-height</code>
            <span>标准控件高度 · 32px</span>
            <code>controlHeight</code>
          </div>
          <div>
            <code>--input-radius</code>
            <span>控件圆角</span>
            <code>borderRadius</code>
          </div>
          <div>
            <code>--input-border</code>
            <span>默认边框</span>
            <code>colorBorder</code>
          </div>
          <div>
            <code>--input-border-hover</code>
            <span>悬停边框</span>
            <code>hoverBorderColor</code>
          </div>
          <div>
            <code>--input-border-focus</code>
            <span>聚焦边框</span>
            <code>activeBorderColor</code>
          </div>
          <div>
            <code>--input-shadow-focus</code>
            <span>聚焦外发光</span>
            <code>activeShadow</code>
          </div>
          <div>
            <code>--color-text-secondary</code>
            <span>单位与辅助说明</span>
            <code>colorTextSecondary</code>
          </div>
          <div>
            <code>--color-error</code>
            <span>错误边框与说明</span>
            <code>colorError</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          用 value 与 onChange 管理数值；min、max、step 和 precision 与字段规则保持一致。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          onChange 可能返回
          null；提交前校验必填与范围。金额计算应由业务层处理精度，展示单位不应写进提交值。
        </p>
      </section>
    </div>
  );
}
