import { useState } from 'react';
import { ConfigProvider, TimePicker } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import type { TimePickerProps } from 'antd';
import shared from './DividerPage.module.css';
import styles from './TimePickerPage.module.css';

type TimeValue = Parameters<NonNullable<TimePickerProps['onChange']>>[0];

const code = `import { useState } from 'react';
import { TimePicker } from 'antd';
import type { TimePickerProps } from 'antd';

type TimeValue = Parameters<NonNullable<TimePickerProps['onChange']>>[0];

function DeviceStartTime() {
  const [time, setTime] = useState<TimeValue>(null);
  return (
    <TimePicker
      aria-label="设备启动时间"
      value={time}
      onChange={setTime}
      format="HH:mm:ss"
      placeholder="选择启动时间"
      allowClear
    />
  );
}`;

export default function TimePickerPage() {
  const [time, setTime] = useState<TimeValue>(null);
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{ token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' } }}
    >
      <div className={shared.page}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">录入一天中的时刻或起止时段，并清楚标示使用的时制与精度。</p>
          <div className={shared.cards}>
            <article>
              <h3>定时任务</h3>
              <p>设置设备每天启动或停止的时间。</p>
            </article>
            <article>
              <h3>服务时段</h3>
              <p>选择工作时间、值班时间等起止区间。</p>
            </article>
            <article>
              <h3>精确记录</h3>
              <p>在需要秒级精度的操作记录中显示时、分、秒。</p>
            </article>
          </div>
          <p className={shared.note}>
            需要指定某一天的具体时刻时使用日期与时间组合；跨越午夜的区间应在业务说明中明确日期边界。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">
            为设备设置每天的启动时间，可输入或从浮层分别选择时、分、秒。
          </p>
          <div className={styles.preview}>
            <label className={styles.field} htmlFor="device-start-time">
              设备启动时间
            </label>
            <TimePicker
              id="device-start-time"
              aria-label="设备启动时间"
              className={styles.picker ?? ''}
              popupClassName={styles.timePopup ?? ''}
              value={time}
              onChange={setTime}
              format="HH:mm:ss"
              placeholder="选择启动时间"
              allowClear
            />
            <output className={styles.feedback} aria-live="polite">
              {time ? `每天 ${time.format('HH:mm:ss')} 启动` : '尚未设置启动时间'}
            </output>
          </div>
          <p className={shared.note}>
            示例只展示时间字段；实际定时任务还需明确时区、执行日期和重复规则。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            选择适合任务的时间精度和范围，并区分禁用、只读展示与校验错误。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>时与分</h3>
              <p>常规排班或定时配置使用 24 小时制。</p>
              <TimePicker
                aria-label="时分选择"
                className={styles.picker ?? ''}
                popupClassName={styles.timePopup ?? ''}
                format="HH:mm"
                placeholder="选择时间"
              />
            </article>
            <article>
              <h3>默认 · 时分秒</h3>
              <p>完整显示时、分、秒，三个时间列均可选择。</p>
              <TimePicker
                aria-label="时分秒选择"
                className={styles.picker ?? ''}
                popupClassName={styles.timePopup ?? ''}
                format="HH:mm:ss"
                placeholder="选择精确时间"
              />
            </article>
            <article>
              <h3>时间范围</h3>
              <p>按时、分、秒选择起止时间，也可只填写其中一侧。</p>
              <TimePicker.RangePicker
                aria-label="时间范围"
                className={styles.range ?? ''}
                popupClassName={styles.timePopup ?? ''}
                format="HH:mm:ss"
                allowEmpty={[true, true]}
                placeholder={['开始时间', '结束时间']}
              />
            </article>
            <article>
              <h3>12 小时制</h3>
              <p>面向习惯上午、下午表达的用户时可使用。</p>
              <TimePicker
                aria-label="上午下午时间"
                className={styles.picker ?? ''}
                popupClassName={styles.timePopup ?? ''}
                use12Hours
                format="h:mm a"
                placeholder="选择时间"
              />
            </article>
            <article>
              <h3>尺寸</h3>
              <p>根据表单密度使用小、标准和大尺寸。</p>
              <div className={styles.stack}>
                <TimePicker
                  aria-label="小尺寸时间"
                  size="small"
                  className={styles.picker ?? ''}
                  popupClassName={styles.timePopup ?? ''}
                  placeholder="小尺寸"
                />
                <TimePicker
                  aria-label="标准尺寸时间"
                  className={styles.picker ?? ''}
                  popupClassName={styles.timePopup ?? ''}
                  placeholder="标准尺寸"
                />
                <TimePicker
                  aria-label="大尺寸时间"
                  size="large"
                  className={styles.picker ?? ''}
                  popupClassName={styles.timePopup ?? ''}
                  placeholder="大尺寸"
                />
              </div>
            </article>
            <article>
              <h3>禁用与错误</h3>
              <p>不可更改时禁用；缺少必填时间时显示错误反馈。</p>
              <div className={styles.stack}>
                <TimePicker
                  aria-label="禁用的时间"
                  className={styles.picker ?? ''}
                  popupClassName={styles.timePopup ?? ''}
                  disabled
                  placeholder="不可编辑"
                />
                <div>
                  <TimePicker
                    aria-label="错误的时间"
                    className={styles.picker ?? ''}
                    popupClassName={styles.timePopup ?? ''}
                    status="error"
                    placeholder="选择启动时间"
                  />
                  <span className={styles.errorText}>请选择设备启动时间。</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            输入框沿用字段 Token，浮层中的选中项、悬停项和错误反馈使用语义色。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--input-height</code>
              <span>标准时间框高度 · 32px</span>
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
              <span>时间浮层背景</span>
              <code>colorBgElevated</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>选中时间强调</span>
              <code>colorPrimary</code>
            </div>
            <div>
              <code>--color-primary-bg</code>
              <span>选中项背景</span>
              <code>cellActiveWithRangeBg</code>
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
            用 value 与 onChange 管理时间，用 format 和步长确定用户可选择的精度。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            清空时返回 null；范围允许只填一侧时使用 <code>{'allowEmpty={[true, true]}'}</code>
            ，并在业务逻辑中分别处理起点与终点。保存定时配置时还需记录时区与重复规则。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
