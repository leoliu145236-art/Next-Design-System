import { useState } from 'react';
import { ConfigProvider, DatePicker } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import type { DatePickerProps } from 'antd';
import shared from './DividerPage.module.css';
import styles from './DatePickerPage.module.css';

type DateValue = Exclude<
  Parameters<NonNullable<DatePickerProps['onChange']>>[0],
  readonly unknown[]
>;

const code = `import { useState } from 'react';
import { DatePicker } from 'antd';
import type { DatePickerProps } from 'antd';

type DateValue = Exclude<Parameters<NonNullable<DatePickerProps['onChange']>>[0], readonly unknown[]>;

function MaintenanceDateField() {
  const [date, setDate] = useState<DateValue>(null);
  return (
    <DatePicker
      aria-label="计划维护日期"
      value={date}
      onChange={setDate}
      format="YYYY-MM-DD"
      placeholder="请选择日期"
      allowClear
    />
  );
}`;

export default function DatePickerPage() {
  const [date, setDate] = useState<DateValue>(null);

  return (
    <ConfigProvider locale={zhCN}>
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            录入明确的日历日期或时间范围，帮助用户按年、月、日定位有效日期。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>单日计划</h3>
              <p>设备维护日、交付日等单一日期，使用清楚的格式。</p>
            </article>
            <article>
              <h3>起止区间</h3>
              <p>报表统计周期或筛选区间，使用范围选择保持起止关系。</p>
            </article>
            <article>
              <h3>年月汇总</h3>
              <p>账期或年度规划只需要月份、年份时，降低选择精度。</p>
            </article>
          </div>
          <p className={shared.note}>
            日期与时间均要填写时再使用时间选择能力；没有具体日期含义的文本不要套用日期选择器。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            选择设备的计划维护日期；可键入日期或从日历中选择，清空后恢复未选择状态。
          </p>
          <div className={styles.preview}>
            <label className={styles.field} htmlFor="maintenance-date">
              计划维护日期
            </label>
            <DatePicker
              id="maintenance-date"
              aria-label="计划维护日期"
              className={styles.picker ?? ''}
              value={date}
              onChange={setDate}
              format="YYYY-MM-DD"
              placeholder="请选择日期"
              allowClear
            />
            <output className={styles.feedback} aria-live="polite">
              {date ? `当前选择：${date.format('YYYY-MM-DD')}` : '尚未选择维护日期'}
            </output>
          </div>
          <p className={shared.note}>
            示例不限制过去日期，以便查看完整日历行为；实际业务应按计划规则设置可选日期范围。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            按任务精度选择单日、日期范围、月份或年份，并明确禁用与校验错误状态。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>单日选择</h3>
              <p>标准表单使用 YYYY-MM-DD 格式，清空后保留占位提示。</p>
              <DatePicker
                aria-label="单日日期"
                className={styles.picker ?? ''}
                format="YYYY-MM-DD"
                placeholder="选择日期"
                allowClear
              />
            </article>
            <article>
              <h3>日期范围</h3>
              <p>一次选择起始和结束日期，适合筛选或统计周期。</p>
              <DatePicker.RangePicker
                aria-label="日期范围"
                className={styles.range ?? ''}
                format="YYYY-MM-DD"
                placeholder={['开始日期', '结束日期']}
                allowClear
              />
            </article>
            <article>
              <h3>月份与年份</h3>
              <p>账期使用月份，年度规划只选择年份。</p>
              <div className={styles.stack}>
                <DatePicker
                  aria-label="账单月份"
                  className={styles.picker ?? ''}
                  picker="month"
                  format="YYYY-MM"
                  placeholder="选择月份"
                />
                <DatePicker
                  aria-label="规划年份"
                  className={styles.picker ?? ''}
                  picker="year"
                  format="YYYY"
                  placeholder="选择年份"
                />
              </div>
            </article>
            <article>
              <h3>日期与时间</h3>
              <p>预约时刻或精确到分钟的任务，按日期和时间共同选择。</p>
              <DatePicker
                aria-label="预约日期与时间"
                className={styles.picker ?? ''}
                showTime={{ format: 'HH:mm' }}
                format="YYYY-MM-DD HH:mm"
                placeholder="选择日期与时间"
              />
            </article>
            <article>
              <h3>尺寸</h3>
              <p>紧凑、标准与大尺寸对应不同的表单密度。</p>
              <div className={styles.stack}>
                <DatePicker
                  aria-label="小尺寸日期"
                  className={styles.picker ?? ''}
                  size="small"
                  placeholder="小尺寸"
                />
                <DatePicker
                  aria-label="标准尺寸日期"
                  className={styles.picker ?? ''}
                  placeholder="标准尺寸"
                />
                <DatePicker
                  aria-label="大尺寸日期"
                  className={styles.picker ?? ''}
                  size="large"
                  placeholder="大尺寸"
                />
              </div>
            </article>
            <article>
              <h3>禁用与错误</h3>
              <p>不可编辑时禁用；校验失败时显示错误色及文字说明。</p>
              <div className={styles.stack}>
                <DatePicker
                  aria-label="禁用的日期"
                  className={styles.picker ?? ''}
                  disabled
                  placeholder="不可编辑"
                />
                <div>
                  <DatePicker
                    aria-label="错误的日期"
                    className={styles.picker ?? ''}
                    status="error"
                    placeholder="请选择维护日期"
                  />
                  <span className={styles.errorText}>计划维护日期不能为空。</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            输入框沿用字段 Token；日历浮层、选中日期与错误反馈使用语义颜色。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--input-height</code>
              <span>标准日期框高度 · 32px</span>
              <code>controlHeight</code>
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
              <code>--color-bg-elevated</code>
              <span>日历浮层背景</span>
              <code>colorBgElevated</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>选中日期与范围强调</span>
              <code>colorPrimary</code>
            </div>
            <div>
              <code>--color-primary-bg</code>
              <span>范围内日期背景</span>
              <code>colorPrimaryBg</code>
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
            用 value 与 onChange 管理选中日期；显示格式由 format 决定，提交前转换为业务需要的格式。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            清空时 onChange 返回
            null。日期范围应同时验证起止值；跨时区业务需明确日期所对应的时区与边界。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
