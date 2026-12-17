import { useState } from 'react';
import { Checkbox, ConfigProvider } from 'antd';
import shared from './DividerPage.module.css';
import styles from './CheckboxPage.module.css';

const options = [
  { label: '设备告警', value: 'alarm' },
  { label: '运行日报', value: 'daily' },
  { label: '维护提醒', value: 'maintenance' },
];
const values = options.map((option) => option.value);

const code = `import { useState } from 'react';
import { Checkbox } from 'antd';

const options = [
  { label: '设备告警', value: 'alarm' },
  { label: '运行日报', value: 'daily' },
  { label: '维护提醒', value: 'maintenance' },
];
const allValues = options.map((option) => option.value);

function NotificationPreferences() {
  const [selected, setSelected] = useState<string[]>(['alarm']);
  const allChecked = selected.length === allValues.length;
  return (
    <>
      <Checkbox
        checked={allChecked}
        indeterminate={selected.length > 0 && !allChecked}
        onChange={(event) => setSelected(event.target.checked ? allValues : [])}
      >全选</Checkbox>
      <Checkbox.Group options={options} value={selected} onChange={setSelected} />
    </>
  );
}

// 表单字段使用 Form.Item name="channels" + Checkbox.Group；
// 设置 valuePropName="checked" 绑定单个 Checkbox。`;

export default function CheckboxPage() {
  const [selected, setSelected] = useState<string[]>(['alarm']);
  const allChecked = selected.length === values.length;

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">多选框用于选择多个互不排斥的选项，或确认一项独立声明。</p>
        <div className={shared.cards}>
          <article>
            <h3>多项配置</h3>
            <p>选择需要接收的告警、日报和维护提醒，可同时启用多项。</p>
          </article>
          <article>
            <h3>批量选择</h3>
            <p>列表或设置项较多时使用全选；部分选中时展示半选状态。</p>
          </article>
          <article>
            <h3>确认声明</h3>
            <p>提交前确认独立条款或操作范围，文案与勾选框组成一个点击区域。</p>
          </article>
        </div>
        <p className={shared.note}>只能选择一项时使用单选框；开关用于立即生效的开启与关闭。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">选择通知类型；全选随子项变化在未选、半选与全选之间切换。</p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.preview}>
            <h3>通知偏好</h3>
            <p>选择需要接收的消息，可选择多项。</p>
            <div className={styles.group}>
              <Checkbox
                className={styles.selectAll ?? ''}
                checked={allChecked}
                indeterminate={selected.length > 0 && !allChecked}
                onChange={(event) => setSelected(event.target.checked ? values : [])}
              >
                全选通知
              </Checkbox>
              <Checkbox.Group
                className={styles.options ?? ''}
                options={options}
                value={selected}
                onChange={setSelected}
              />
            </div>
            <output className={styles.feedback} aria-live="polite">
              已选择 {selected.length} 项：
              {selected.length
                ? options
                    .filter((option) => selected.includes(option.value))
                    .map((option) => option.label)
                    .join('、')
                : '暂无'}
            </output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          半选只表示一部分子项已选中；点击全选会一次选中或清空全部选项。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          默认、选中、半选与禁用状态要清晰区分；较长的确认文案与勾选框首行对齐。
        </p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.variants}>
            <article>
              <h3>基础状态</h3>
              <p>点击切换选中状态，选中框使用主题色。</p>
              <div className={styles.stateRow}>
                <Checkbox>未选中</Checkbox>
                <Checkbox defaultChecked>已选中</Checkbox>
              </div>
            </article>
            <article>
              <h3>半选状态</h3>
              <p>父项下只有部分子项选中时展示，提交时仍以子项值为准。</p>
              <Checkbox indeterminate>部分设备已选择</Checkbox>
            </article>
            <article>
              <h3>禁用状态</h3>
              <p>不可操作时保留当前的选中结果并降低视觉权重。</p>
              <div className={styles.stateRow}>
                <Checkbox disabled>不可选择</Checkbox>
                <Checkbox disabled defaultChecked>
                  已选但不可修改
                </Checkbox>
              </div>
            </article>
            <article>
              <h3>长文案确认</h3>
              <p>多行文字从第一行开始与勾选框对齐。</p>
              <Checkbox className={styles.longLabel ?? ''}>
                我已阅读设备接入范围，并确认本次配置会应用到当前项目下所选的设备。
              </Checkbox>
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">选中态跟随主题色，禁用态和边框使用设计系统的语义颜色。</p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>选中框填充与半选标记</span>
            <code>colorPrimary</code>
          </div>
          <div>
            <code>--color-primary-border-hover</code>
            <span>未选中方框悬停边界</span>
            <code>hover border</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>未选中框背景</span>
            <code>colorBgContainer</code>
          </div>
          <div>
            <code>--color-border</code>
            <span>未选中框边界</span>
            <code>colorBorder</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>选项文案</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--control-bg-disabled</code>
            <span>禁用框背景</span>
            <code>colorBgContainerDisabled</code>
          </div>
          <div>
            <code>--control-text-disabled</code>
            <span>禁用选项文案</span>
            <code>colorTextDisabled</code>
          </div>
          <div>
            <code>--space-xs</code>
            <span>选项之间的基础间距</span>
            <code>layout gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          用 Checkbox.Group 管理多项值；全选的 checked 与 indeterminate 由已选择数量推导。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          表单场景可将 <code>Checkbox.Group</code> 放入 <code>Form.Item</code>；单个确认框使用{' '}
          <code>valuePropName="checked"</code>。
        </p>
      </section>
    </div>
  );
}
