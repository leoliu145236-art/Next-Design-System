import { useState } from 'react';
import { AutoComplete, ConfigProvider } from 'antd';
import shared from './DividerPage.module.css';
import styles from './AutoCompletePage.module.css';

const devices = ['冷柜网关 01', '冷柜网关 02', '冷库网关 03', '展示柜温控器 01', '展示柜温控器 02'];

const code = `import { useState } from 'react';
import { AutoComplete } from 'antd';

const devices = ['冷柜网关 01', '冷柜网关 02', '冷库网关 03'];

function DeviceNameInput() {
  const [value, setValue] = useState('');
  const options = value.trim()
    ? devices.filter((name) => name.includes(value.trim())).map((name) => ({ value: name }))
    : [];

  return (
    <AutoComplete
      aria-label="设备名称"
      value={value}
      onChange={setValue}
      options={options}
      placeholder="输入设备名称"
      allowClear
    />
  );
}

// onChange 同时接收键入与选中后的值；onSelect 用于处理候选项被确认的事件。`;

export default function AutoCompletePage() {
  const [value, setValue] = useState('');
  const [selected, setSelected] = useState('');
  const suggestions = value.trim()
    ? devices
        .filter((name) => name.toLowerCase().includes(value.trim().toLowerCase()))
        .map((name) => ({ value: name }))
    : [];

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">自动完成在用户输入时提供相关建议，同时保留自由输入的能力。</p>
        <div className={shared.cards}>
          <article>
            <h3>名称补全</h3>
            <p>输入设备或项目名称时提示常用值，减少重复键入。</p>
          </article>
          <article>
            <h3>历史输入</h3>
            <p>提供最近使用的关键词或地址，用户可以继续输入新的内容。</p>
          </article>
          <article>
            <h3>带说明的建议</h3>
            <p>名称相近的候选项可以附上辅助说明，帮助用户识别。</p>
          </article>
        </div>
        <p className={shared.note}>
          必须从固定列表中选择有效值时使用选择器；自动完成允许输入不在建议中的内容。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          输入“冷柜”或“展示柜”查看建议；选择候选项后，下方显示已选择的名称。
        </p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.preview}>
            <div className={styles.field}>
              <span>设备名称</span>
              <AutoComplete
                aria-label="设备名称"
                className={styles.autocomplete ?? ''}
                value={value}
                options={suggestions}
                onChange={(next) => {
                  setValue(next);
                  setSelected('');
                }}
                onSelect={setSelected}
                placeholder="输入设备名称"
                allowClear
              />
            </div>
            <output className={styles.feedback} aria-live="polite">
              {selected
                ? `已选择建议：${selected}`
                : value
                  ? `当前输入：${value}${suggestions.length ? ` · ${suggestions.length} 条匹配建议` : ' · 暂无匹配建议'}`
                  : '输入关键词以查看建议'}
            </output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          候选项只是输入辅助；没有匹配项时也可以继续输入。清空后回到初始提示。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据字段密度和候选内容选择基础、小尺寸或带说明的建议，并明确禁用与错误状态。
        </p>
        <ConfigProvider
          theme={{
            token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' },
          }}
        >
          <div className={styles.variants}>
            <article>
              <h3>基础建议</h3>
              <p>输入文字后匹配候选项，选中项回填输入框。</p>
              <AutoComplete
                className={styles.autocomplete ?? ''}
                aria-label="项目名称"
                placeholder="输入项目名称"
                options={[
                  { value: '冷链设备接入' },
                  { value: '设备运维中心' },
                  { value: '网关部署计划' },
                ]}
              />
            </article>
            <article>
              <h3>带说明的建议</h3>
              <p>相似名称可以增加辅助信息，候选项仍保持清晰的主次层级。</p>
              <AutoComplete
                className={styles.autocomplete ?? ''}
                aria-label="网关型号"
                placeholder="输入网关型号"
                options={[
                  {
                    value: 'GW-100',
                    label: (
                      <span className={styles.option}>
                        <strong>GW-100</strong>
                        <small>标准网关 · 室内</small>
                      </span>
                    ),
                  },
                  {
                    value: 'GW-200',
                    label: (
                      <span className={styles.option}>
                        <strong>GW-200</strong>
                        <small>工业网关 · 室外</small>
                      </span>
                    ),
                  },
                ]}
              />
            </article>
            <article>
              <h3>小尺寸</h3>
              <p>适合列表工具区中的短关键词输入。</p>
              <AutoComplete
                className={styles.autocomplete ?? ''}
                size="small"
                aria-label="短关键词"
                placeholder="输入关键词"
                options={[{ value: '告警' }, { value: '设备' }]}
              />
            </article>
            <article>
              <h3>禁用与错误</h3>
              <p>禁用时不能编辑；错误状态提供对应说明。</p>
              <div className={styles.stack}>
                <AutoComplete
                  className={styles.autocomplete ?? ''}
                  aria-label="禁用自动完成"
                  placeholder="不可编辑"
                  disabled
                  options={[]}
                />
                <div>
                  <AutoComplete
                    className={styles.autocomplete ?? ''}
                    aria-label="错误自动完成"
                    status="error"
                    defaultValue="无效设备"
                    options={[]}
                  />
                  <span className={styles.errorText}>请核对设备名称后重试。</span>
                </div>
              </div>
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          输入区域沿用输入框 Token，建议浮层使用容器、文字和选中状态的语义色。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--input-height</code>
            <span>标准输入高度 · 32px</span>
            <code>controlHeight</code>
          </div>
          <div>
            <code>--input-border</code>
            <span>默认输入边框</span>
            <code>colorBorder</code>
          </div>
          <div>
            <code>--input-border-hover</code>
            <span>悬停边框</span>
            <code>hoverBorderColor</code>
          </div>
          <div>
            <code>--input-border-focus</code>
            <span>焦点边框与建议选中强调</span>
            <code>activeBorderColor</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>输入框与建议浮层背景</span>
            <code>colorBgContainer</code>
          </div>
          <div>
            <code>--color-primary-bg</code>
            <span>候选项悬停背景</span>
            <code>optionActiveBg</code>
          </div>
          <div>
            <code>--color-text-secondary</code>
            <span>候选项辅助说明</span>
            <code>colorTextSecondary</code>
          </div>
          <div>
            <code>--color-error</code>
            <span>错误状态边框与提示</span>
            <code>colorError</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 options 提供候选项，onChange 同步输入值，onSelect 处理明确选择建议的动作。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          异步建议应处理加载、过期请求和空结果；输入框可自由输入，不应把提示结果当作唯一合法值。
        </p>
      </section>
    </div>
  );
}
