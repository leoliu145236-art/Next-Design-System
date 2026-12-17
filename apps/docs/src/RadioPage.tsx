import { useState } from 'react';
import { ConfigProvider, Radio } from 'antd';
import shared from './DividerPage.module.css';
import styles from './RadioPage.module.css';

type Channel = 'email' | 'sms' | 'inapp';

const options = [
  { label: '邮件通知', value: 'email' },
  { label: '短信通知', value: 'sms' },
  { label: '站内消息', value: 'inapp' },
];

const channelNames: Record<Channel, string> = {
  email: '邮件通知',
  sms: '短信通知',
  inapp: '站内消息',
};

const code = `import { useState } from 'react';
import { Form, Radio } from 'antd';

const options = [
  { label: '邮件通知', value: 'email' },
  { label: '短信通知', value: 'sms' },
  { label: '站内消息', value: 'inapp' },
];

function NotificationChannel() {
  const [channel, setChannel] = useState('email');
  return (
    <Radio.Group
      name="notificationChannel"
      options={options}
      value={channel}
      onChange={(event) => setChannel(event.target.value)}
    />
  );
}

// 表单中使用：
// <Form.Item name="channel" label="通知方式" rules={[{ required: true }]}>
//   <Radio.Group options={options} />
// </Form.Item>`;

export default function RadioPage() {
  const [channel, setChannel] = useState<Channel>('email');

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">单选框用于从少量互斥选项中选择一项，并让所有选项同时可见。</p>
        <div className={shared.cards}>
          <article>
            <h3>单项配置</h3>
            <p>从邮件、短信和站内消息中选择一个默认通知渠道。</p>
          </article>
          <article>
            <h3>明确的取舍</h3>
            <p>选项数量少、需要比较内容时直接展示选择项，避免进入下拉层。</p>
          </article>
          <article>
            <h3>紧凑切换</h3>
            <p>短标签且互斥的视图或模式可使用按钮式单选框。</p>
          </article>
        </div>
        <p className={shared.note}>需要选择多项时使用多选框；预定义选项较多时使用选择器。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">选择默认通知渠道，新的选择会替换原有选项。</p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.preview}>
            <h3>默认通知方式</h3>
            <p>告警通知只通过一种默认渠道发送。</p>
            <Radio.Group
              className={styles.options ?? ''}
              name="channelDemo"
              value={channel}
              onChange={(event) => setChannel(event.target.value as Channel)}
              options={options}
            />
            <output className={styles.feedback} aria-live="polite">
              当前选择：{channelNames[channel]}
            </output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          同组单选框始终只有一个选中项；如允许不选择，初始值可留空，并由业务规则决定是否必填。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">提供标准、按钮式、纵向说明及禁用状态；选中项使用主题色。</p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.variants}>
            <article>
              <h3>基础状态</h3>
              <p>同组内未选与已选状态清晰区分。</p>
              <Radio.Group
                defaultValue="online"
                options={[
                  { label: '在线', value: 'online' },
                  { label: '离线', value: 'offline' },
                ]}
              />
            </article>
            <article>
              <h3>按钮式</h3>
              <p>短选项可用按钮式呈现，适合紧凑切换。</p>
              <Radio.Group
                defaultValue="day"
                optionType="button"
                buttonStyle="solid"
                options={[
                  { label: '日', value: 'day' },
                  { label: '周', value: 'week' },
                  { label: '月', value: 'month' },
                ]}
              />
            </article>
            <article>
              <h3>纵向 · 带说明</h3>
              <p>每个选项有说明时，纵向排列便于阅读。</p>
              <Radio.Group className={styles.vertical ?? ''} defaultValue="auto">
                <Radio value="auto">
                  <span className={styles.optionText}>
                    <strong>自动发送</strong>
                    <small>系统按规则发送通知</small>
                  </span>
                </Radio>
                <Radio value="manual">
                  <span className={styles.optionText}>
                    <strong>人工确认</strong>
                    <small>先由管理员确认再发送</small>
                  </span>
                </Radio>
              </Radio.Group>
            </article>
            <article>
              <h3>禁用状态</h3>
              <p>不可操作的选项保留当前状态，并显示禁用语义。</p>
              <Radio.Group
                defaultValue="active"
                options={[
                  { label: '当前方案', value: 'active', disabled: true },
                  { label: '暂不可用', value: 'unavailable', disabled: true },
                ]}
              />
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          选中圆点与按钮式选中态遵循主题色，文字和禁用状态使用语义 Token。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>选中圆点与按钮式选中背景</span>
            <code>colorPrimary</code>
          </div>
          <div>
            <code>--color-primary-border-hover</code>
            <span>未选中圆框悬停边界</span>
            <code>hover border</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>未选中控件背景</span>
            <code>colorBgContainer</code>
          </div>
          <div>
            <code>--color-border</code>
            <span>未选中控件边界</span>
            <code>colorBorder</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>默认选项文字</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--control-bg-disabled</code>
            <span>禁用控件背景</span>
            <code>colorBgContainerDisabled</code>
          </div>
          <div>
            <code>--control-text-disabled</code>
            <span>禁用选项文字</span>
            <code>colorTextDisabled</code>
          </div>
          <div>
            <code>--space</code>
            <span>选项之间的间距 · 16px</span>
            <code>layout gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Radio.Group 统一管理互斥选项；value 和 onChange 控制当前值。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          表单内使用 <code>Form.Item</code> 绑定整组的值；不要分别给组内每个 Radio 设置表单字段名。
        </p>
      </section>
    </div>
  );
}
