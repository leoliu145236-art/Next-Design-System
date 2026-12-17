import { useState } from 'react';
import { ConfigProvider, Input } from 'antd';
import { LinkOutlined, UserOutlined } from '@ant-design/icons';
import shared from './DividerPage.module.css';
import styles from './InputPage.module.css';

const otpCode = `import { Input } from 'antd';

function VerificationCodeField({ onComplete }: { onComplete: (code: string) => void }) {
  return <Input.OTP length={6} onChange={onComplete} />;
}`;

const code = `import { useState } from 'react';
import { Form, Input } from 'antd';

function DeviceNameField() {
  const [name, setName] = useState('冷柜网关 01');
  return (
    <Input
      aria-label="设备名称"
      value={name}
      onChange={(event) => setName(event.target.value)}
      placeholder="请输入设备名称"
      allowClear
      maxLength={40}
    />
  );
}

// 表单内使用 <Form.Item name="name" label="设备名称" rules={[{ required: true }]}>
//   <Input placeholder="请输入设备名称" />
// </Form.Item>
// 长文本使用 Input.TextArea；密码使用 Input.Password。`;

export default function InputPage() {
  const [name, setName] = useState('冷柜网关 01');
  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState('');
  const [otpLength, setOtpLength] = useState(0);

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          输入框用于录入和编辑短文本；内容类型决定是否使用搜索、密码或多行形式。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>基础字段</h3>
            <p>录入设备名称、联系人或编号等单行内容，标签明确字段含义。</p>
          </article>
          <article>
            <h3>搜索与筛选</h3>
            <p>按设备名称或关键词检索，提交搜索后反馈当前查询条件。</p>
          </article>
          <article>
            <h3>长文本与凭据</h3>
            <p>备注使用多行输入；密码使用可切换可见性的专用输入框。</p>
          </article>
        </div>
        <p className={shared.note}>
          输入框的宽度应与字段内容匹配；同一表单中的单行字段保持统一宽度。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">编辑设备名称或清空内容，预览下方同步显示当前值。</p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.preview}>
            <div className={styles.field}>
              <span>设备名称</span>
              <Input
                aria-label="设备名称"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="请输入设备名称"
                allowClear
                maxLength={40}
              />
            </div>
            <output className={styles.feedback} aria-live="polite">
              当前输入：{name || '尚未填写'}
            </output>
          </div>
        </ConfigProvider>
        <p className={shared.note}>
          示例限制为 40 个字符；清除后输入框保留占位提示，实际保存与校验由表单流程决定。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据内容与操作选用基础输入、前后缀、密码、搜索或多行形式，并明确禁用与错误反馈。
        </p>
        <ConfigProvider
          theme={{
            token: { colorPrimary: 'var(--color-primary)', colorError: 'var(--color-error)' },
          }}
        >
          <div className={styles.variants}>
            <article>
              <h3>一次性密码</h3>
              <p>用于短信或邮箱发送的短期验证码；输入满 6 位后由业务逻辑校验。</p>
              <div className={styles.otpGroup}>
                <Input.OTP
                  aria-label="六位验证码"
                  length={6}
                  onInput={(digits) => setOtpLength(digits.filter(Boolean).length)}
                />
                <output aria-live="polite">
                  {otpLength === 6 ? '已输入 6 位验证码，可进行校验' : `已输入 ${otpLength}/6 位`}
                </output>
                <span className={styles.otpLabel}>禁用状态</span>
                <Input.OTP aria-label="禁用的六位验证码" length={6} disabled />
              </div>
            </article>
            <article>
              <h3>基础尺寸</h3>
              <p>标准高度为 32px；紧凑和宽松场景可分别使用小号与大号。</p>
              <div className={styles.stack}>
                <Input size="small" aria-label="小尺寸输入" placeholder="小尺寸 · 24px" />
                <Input aria-label="标准尺寸输入" placeholder="标准尺寸 · 32px" />
                <Input size="large" aria-label="大尺寸输入" placeholder="大尺寸 · 40px" />
              </div>
            </article>
            <article>
              <h3>前缀与后缀</h3>
              <p>图标辅助理解字段类型，不代替可见的字段名称。</p>
              <div className={styles.stack}>
                <Input aria-label="负责人" prefix={<UserOutlined />} placeholder="负责人" />
                <Input
                  aria-label="项目地址"
                  prefix={<LinkOutlined />}
                  suffix=".com"
                  placeholder="项目域名"
                />
              </div>
            </article>
            <article>
              <h3>密码</h3>
              <p>默认隐藏输入内容，用户可按需切换可见性。</p>
              <Input.Password aria-label="登录密码" placeholder="请输入密码" />
            </article>
            <article>
              <h3>搜索</h3>
              <p>输入关键词后点击搜索或按 Enter 提交。</p>
              <Input.Search
                aria-label="搜索设备"
                placeholder="搜索设备名称"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onSearch={(value) => setSearchResult(value.trim())}
              />
              <output className={styles.result}>搜索条件：{searchResult || '未提交'}</output>
            </article>
            <article>
              <h3>多行文本</h3>
              <p>用于备注与描述；字数统计位于输入框内部右下角。</p>
              <Input.TextArea
                aria-label="设备备注"
                placeholder="填写设备备注"
                showCount
                maxLength={120}
                rows={3}
              />
            </article>
            <article>
              <h3>禁用与错误</h3>
              <p>禁用项不能编辑；错误项显示边框和明确的说明。</p>
              <div className={styles.stack}>
                <Input aria-label="禁用设备编号" value="设备编号不可修改" disabled readOnly />
                <div>
                  <Input aria-label="错误设备编号" status="error" defaultValue="ABC?" />
                  <span className={styles.errorText}>设备编号只能包含字母和数字。</span>
                </div>
              </div>
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">输入框尺寸、内边距、边框与焦点状态沿用项目已有的组件 Token。</p>
        <div className={shared.tokens}>
          <div>
            <code>--input-height</code>
            <span>标准输入框高度 · 32px</span>
            <code>controlHeight</code>
          </div>
          <div>
            <code>--input-padding-inline</code>
            <span>单行输入框左右内边距</span>
            <code>paddingInline</code>
          </div>
          <div>
            <code>--input-radius</code>
            <span>输入框圆角</span>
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
            <span>焦点边框</span>
            <code>activeBorderColor</code>
          </div>
          <div>
            <code>--input-shadow-focus</code>
            <span>焦点外发光</span>
            <code>activeShadow</code>
          </div>
          <div>
            <code>--input-placeholder</code>
            <span>占位文字</span>
            <code>colorTextPlaceholder</code>
          </div>
          <div>
            <code>--color-error</code>
            <span>错误边框与反馈</span>
            <code>colorError</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Input 的 value 与 onChange 管理输入；表单字段、校验与错误提示交给 Form.Item。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <h3>一次性密码输入</h3>
        <pre className={shared.code}>
          <code>{otpCode}</code>
        </pre>
        <p className={shared.note}>
          onInput 可用于显示已填写位数；onChange
          在验证码填满时交给业务校验。示例只显示输入进度，不回显验证码内容。
        </p>
        <p className={shared.note}>
          原生单行 Input 默认采用 328px 宽度档位，多行备注可采用
          552px；窄容器下限制最大宽度以免溢出。
        </p>
      </section>
    </div>
  );
}
