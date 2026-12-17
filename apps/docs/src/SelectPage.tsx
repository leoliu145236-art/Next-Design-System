import { useState } from 'react';
import { Select } from 'antd';
import shared from './DividerPage.module.css';
import styles from './SelectPage.module.css';

const deviceTypes = [
  { value: 'gateway', label: '网关设备' },
  { value: 'cabinet', label: '展示柜' },
  { value: 'cold-room', label: '冷库设备' },
  { value: 'legacy', label: '旧版设备（不可用）', disabled: true },
];

const code = `import { useState } from 'react';
import { Select } from 'antd';

const options = [
  { value: 'gateway', label: '网关设备' },
  { value: 'cabinet', label: '展示柜' },
  { value: 'legacy', label: '旧版设备', disabled: true },
];

function DeviceTypeField() {
  const [value, setValue] = useState<string | undefined>();
  return (
    <Select
      aria-label="设备类型"
      value={value}
      onChange={setValue}
      options={options}
      placeholder="请选择设备类型"
      allowClear
    />
  );
}`;

export default function SelectPage() {
  const [value, setValue] = useState<string | undefined>();
  const selectedLabel = deviceTypes.find((item) => item.value === value)?.label;

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          从预先定义的选项中选择一个或多个有效值，避免自由输入造成不一致。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>表单字段</h3>
            <p>设备类型、所属项目、状态等单选字段，候选项由业务规则提供。</p>
          </article>
          <article>
            <h3>筛选条件</h3>
            <p>选项较多时支持搜索；多个条件可使用多选并显示已选标签。</p>
          </article>
          <article>
            <h3>受限选项</h3>
            <p>保留上下文但暂不可选的条目，显示禁用状态及原因。</p>
          </article>
        </div>
        <p className={shared.note}>
          少量且需要同时看到全部选项时可用单选框；允许输入任意新值时使用自动完成。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          选择设备类型，尝试不可用选项或清空当前选择；下方同步显示结果。
        </p>
        <div className={styles.preview}>
          <label className={styles.field} htmlFor="device-type-select">
            设备类型
          </label>
          <Select
            id="device-type-select"
            aria-label="设备类型"
            className={styles.select ?? ''}
            value={value}
            onChange={setValue}
            options={deviceTypes}
            placeholder="请选择设备类型"
            allowClear
          />
          <output className={styles.feedback} aria-live="polite">
            {selectedLabel ? `当前选择：${selectedLabel}` : '尚未选择设备类型'}
          </output>
        </div>
        <p className={shared.note}>
          禁用选项不能选中；清空后保留占位提示。选项的 value 用于数据提交，label 用于界面显示。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据选项规模选择基础、搜索或多选形式，并明确尺寸、禁用与错误状态。
        </p>
        <div className={styles.variants}>
          <article>
            <h3>默认与已选</h3>
            <p>默认状态显示占位说明；选择后显示对应标签。</p>
            <div className={styles.stack}>
              <Select
                aria-label="默认设备类型"
                className={styles.select ?? ''}
                options={deviceTypes}
                placeholder="请选择设备类型"
              />
              <Select
                aria-label="已选设备类型"
                className={styles.select ?? ''}
                options={deviceTypes}
                defaultValue="gateway"
                allowClear
              />
            </div>
          </article>
          <article>
            <h3>搜索定位</h3>
            <p>候选项较多时输入名称快速定位，仍只能选取列表内的值。</p>
            <Select
              aria-label="搜索设备类型"
              className={styles.select ?? ''}
              showSearch
              optionFilterProp="label"
              options={deviceTypes}
              placeholder="搜索设备类型"
            />
          </article>
          <article>
            <h3>多选标签</h3>
            <p>选择多个设备类型；已选项以标签展示并可移除。</p>
            <Select
              aria-label="多个设备类型"
              className={styles.select ?? ''}
              mode="multiple"
              options={deviceTypes}
              defaultValue={['gateway', 'cabinet']}
              maxTagCount="responsive"
              placeholder="请选择设备类型"
              allowClear
            />
          </article>
          <article>
            <h3>尺寸</h3>
            <p>紧凑、标准和宽松三种高度与同一表单的字段尺寸协调。</p>
            <div className={styles.stack}>
              <Select
                aria-label="小尺寸选择器"
                className={styles.select ?? ''}
                size="small"
                options={deviceTypes}
                placeholder="小尺寸"
              />
              <Select
                aria-label="标准尺寸选择器"
                className={styles.select ?? ''}
                options={deviceTypes}
                placeholder="标准尺寸"
              />
              <Select
                aria-label="大尺寸选择器"
                className={styles.select ?? ''}
                size="large"
                options={deviceTypes}
                placeholder="大尺寸"
              />
            </div>
          </article>
          <article>
            <h3>禁用与错误</h3>
            <p>不可编辑时禁用；校验未通过时显示错误色及说明。</p>
            <div className={styles.stack}>
              <Select
                aria-label="禁用的选择器"
                className={styles.select ?? ''}
                options={deviceTypes}
                defaultValue="gateway"
                disabled
              />
              <div>
                <Select
                  aria-label="错误的选择器"
                  className={styles.select ?? ''}
                  options={deviceTypes}
                  status="error"
                  placeholder="请选择设备类型"
                />
                <span className={styles.errorText}>设备类型不能为空。</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          触发框沿用输入字段 Token；选项高亮、浮层与错误反馈使用语义颜色。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--input-height</code>
            <span>标准触发框高度 · 32px</span>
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
            <span>下拉浮层背景</span>
            <code>colorBgElevated</code>
          </div>
          <div>
            <code>--color-primary-bg</code>
            <span>选中项背景</span>
            <code>optionSelectedBg</code>
          </div>
          <div>
            <code>--color-primary</code>
            <span>选中项强调</span>
            <code>optionSelectedColor</code>
          </div>
          <div>
            <code>--color-error</code>
            <span>错误边框与提示</span>
            <code>colorError</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          用 options 传入稳定的 value 与可读的 label；通过 value 和 onChange 管理当前选择。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          多选模式的值是数组；提交前校验必填。异步选项需要提供加载与空结果反馈，避免把选项缺失误认为可自由输入。
        </p>
      </section>
    </div>
  );
}
