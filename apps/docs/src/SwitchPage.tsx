import { useState } from 'react';
import { ConfigProvider, Switch } from 'antd';
import shared from './DividerPage.module.css';
import styles from './SwitchPage.module.css';

const code = `import { useState } from 'react';
import { Form, Switch } from 'antd';

function AlertSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch
      aria-label="设备告警通知"
      checked={enabled}
      onChange={setEnabled}
    />
  );
}

// 表单中绑定布尔值：
// <Form.Item name="alertEnabled" label="设备告警通知" valuePropName="checked">
//   <Switch />
// </Form.Item>`;

export default function SwitchPage() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">开关用于立即生效的开启与关闭，适合独立的布尔设置。</p>
        <div className={shared.cards}>
          <article>
            <h3>通知设置</h3>
            <p>用户开启或关闭设备告警通知，当前状态立即反馈。</p>
          </article>
          <article>
            <h3>功能控制</h3>
            <p>管理自动同步、定时任务等可以独立启停的功能。</p>
          </article>
          <article>
            <h3>即时状态</h3>
            <p>开关直接表达当前生效状态；需要提交整张表单时按表单流程处理。</p>
          </article>
        </div>
        <p className={shared.note}>
          需要从多个选项中选择一项时使用单选框；需要独立确认声明时使用多选框。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">点击开关切换设备告警通知，状态说明随之更新。</p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.preview}>
            <div className={styles.setting}>
              <div>
                <h3>设备告警通知</h3>
                <p>接收所管理设备的异常告警。</p>
              </div>
              <Switch aria-label="设备告警通知" checked={enabled} onChange={setEnabled} />
            </div>
            <output className={styles.feedback} aria-live="polite">
              当前状态：{enabled ? '已开启' : '已关闭'}
            </output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          示例仅更新本地状态；真实项目中如需请求接口，应在保存期间反馈加载状态，失败时恢复原值并提示原因。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          开启态使用主题色，关闭态使用中性色；禁用和加载状态需要明确反馈。
        </p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.variants}>
            <article>
              <h3>标准尺寸</h3>
              <p>默认用于设置项，展示开启与关闭状态。</p>
              <div className={styles.row}>
                <span>开启</span>
                <Switch aria-label="标准开启" defaultChecked />
                <span>关闭</span>
                <Switch aria-label="标准关闭" />
              </div>
            </article>
            <article>
              <h3>小尺寸</h3>
              <p>用于空间紧凑的列表行或工具区。</p>
              <div className={styles.row}>
                <Switch size="small" aria-label="小尺寸开启" defaultChecked />
                <Switch size="small" aria-label="小尺寸关闭" />
              </div>
            </article>
            <article>
              <h3>内嵌文案</h3>
              <p>简短的开关状态可在控件内直接表达。</p>
              <div className={styles.row}>
                <Switch
                  aria-label="自动同步"
                  checkedChildren="开"
                  unCheckedChildren="关"
                  defaultChecked
                />
                <Switch aria-label="自动备份" checkedChildren="开" unCheckedChildren="关" />
              </div>
            </article>
            <article>
              <h3>禁用与加载</h3>
              <p>禁用时不能操作；提交设置期间用加载态避免重复切换。</p>
              <div className={styles.row}>
                <Switch aria-label="禁用开启" disabled defaultChecked />
                <Switch aria-label="禁用关闭" disabled />
                <Switch aria-label="正在保存" loading defaultChecked />
              </div>
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">轨道、滑块和文字使用现有的主题与中性色 Token。</p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>开启态轨道</span>
            <code>colorPrimary</code>
          </div>
          <div>
            <code>--color-text-quaternary</code>
            <span>关闭态轨道</span>
            <code>colorTextQuaternary</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>滑块与内嵌文字</span>
            <code>handleBg</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>设置标题</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--color-text-secondary</code>
            <span>设置说明与反馈</span>
            <code>colorTextSecondary</code>
          </div>
          <div>
            <code>--control-bg-disabled</code>
            <span>禁用态背景语义</span>
            <code>colorBgContainerDisabled</code>
          </div>
          <div>
            <code>--space</code>
            <span>设置项内容与反馈间距 · 16px</span>
            <code>layout gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 checked 与 onChange 管理布尔值，表单中使用 valuePropName="checked" 绑定字段。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          开关应有明确的可访问名称；接口保存期间可设置 <code>loading</code>，避免用户重复提交。
        </p>
      </section>
    </div>
  );
}
