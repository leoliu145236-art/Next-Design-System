import { useState } from 'react';
import { Avatar, Badge, ConfigProvider, Radio } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import shared from './DividerPage.module.css';
import styles from './AvatarPage.module.css';

const portrait = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#dbeafe"/><circle cx="60" cy="46" r="23" fill="#edb987"/><path d="M28 35Q34 5 61 12q29 2 31 28l-4 10q-8-21-28-21-19 0-28 21z" fill="#334155"/><path d="M8 120q5-48 52-48t52 48" fill="#2563eb"/></svg>')}`;
const solid = { backgroundColor: 'var(--color-primary)', color: 'var(--color-icon-inverse)' };

const code = `import { Avatar, Badge } from 'antd';
import { UserOutlined } from '@ant-design/icons';

function Assignee() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Badge dot color="var(--color-success)" offset={[-3, 32]}>
        <Avatar size={40} style={{ backgroundColor: 'var(--color-primary)' }}>
          刘
        </Avatar>
      </Badge>
      <span>刘工 · 在线</span>
    </div>
  );
}

// 无头像图片时可使用文字或 <UserOutlined /> 作为占位。`;

export default function AvatarPage() {
  const [kind, setKind] = useState<'text' | 'icon' | 'image'>('text');
  const [size, setSize] = useState<24 | 32 | 40>(40);
  const [shape, setShape] = useState<'circle' | 'square'>('circle');
  const readColor = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const avatarTheme = {
    token: { colorPrimary: readColor('--color-primary') },
    components: {
      Avatar: {
        avatarBg: readColor('--color-primary'),
        avatarColor: readColor('--color-icon-inverse'),
        groupBorderColor: readColor('--color-bg-container'),
      },
    },
  };

  return (
    <ConfigProvider theme={avatarTheme}>
      <div className={`${shared.page} ${styles.page}`}>
        <section className="section" id="use-cases">
          <h2>使用场景</h2>
          <p className="sectionLead">
            头像用稳定的图像、文字或图标识别用户和团队，常用于协作与身份信息附近。
          </p>
          <div className={shared.cards}>
            <article>
              <h3>个人身份</h3>
              <p>在个人资料、评论和账户入口中帮助用户快速确认身份。</p>
            </article>
            <article>
              <h3>负责人</h3>
              <p>在任务、工单和设备记录旁标识当前负责人，并配合姓名展示。</p>
            </article>
            <article>
              <h3>协作成员</h3>
              <p>使用头像组概览参与者；成员较多时收起超出数量。</p>
            </article>
          </div>
          <p className={shared.note}>
            重要场景同时显示姓名或角色，避免仅凭头像辨认；头像本身不应承担唯一的状态信息。
          </p>
        </section>

        <section className="section" id="interactive">
          <h2>交互示例</h2>
          <p className="sectionLead">切换内容、尺寸和形状，观察头像在不同身份信息中的表现。</p>
          <div className={styles.demo}>
            <div className={styles.controls}>
              <div>
                内容
                <Radio.Group
                  aria-label="内容"
                  value={kind}
                  onChange={(event) => setKind(event.target.value)}
                  options={[
                    { label: '文字', value: 'text' },
                    { label: '图像', value: 'image' },
                    { label: '图标', value: 'icon' },
                  ]}
                  optionType="button"
                />
              </div>
              <div>
                尺寸
                <Radio.Group
                  aria-label="尺寸"
                  value={size}
                  onChange={(event) => setSize(event.target.value)}
                  options={[
                    { label: '小', value: 24 },
                    { label: '中', value: 32 },
                    { label: '大', value: 40 },
                  ]}
                  optionType="button"
                />
              </div>
              <div>
                形状
                <Radio.Group
                  aria-label="形状"
                  value={shape}
                  onChange={(event) => setShape(event.target.value)}
                  options={[
                    { label: '圆形', value: 'circle' },
                    { label: '方形', value: 'square' },
                  ]}
                  optionType="button"
                />
              </div>
            </div>
            <div className={styles.identity}>
              {kind === 'image' ? (
                <Avatar size={size} shape={shape} src={portrait} />
              ) : kind === 'icon' ? (
                <Avatar size={size} shape={shape} icon={<UserOutlined />} style={solid} />
              ) : (
                <Avatar size={size} shape={shape} style={solid}>
                  刘
                </Avatar>
              )}
              <div>
                <strong>刘工</strong>
                <span>设备运维负责人</span>
              </div>
            </div>
          </div>
          <p className={shared.note}>
            图像加载失败时应回退到文字或图标；文字头像使用姓名中最有辨识度的字符。
          </p>
        </section>

        <section className="section" id="variants">
          <h2>状态与变体</h2>
          <p className="sectionLead">
            按展示密度选择尺寸和形状，按数据完整度选择图像、文字或默认图标。
          </p>
          <div className={styles.variants}>
            <article>
              <h3>图像与占位</h3>
              <p>有图片时优先使用图片，缺少图片时使用文字或通用图标。</p>
              <div className={styles.row}>
                <Avatar size={40} src={portrait} />
                <Avatar size={40} style={solid}>
                  刘
                </Avatar>
                <Avatar size={40} icon={<UserOutlined />} style={solid} />
              </div>
            </article>
            <article>
              <h3>尺寸</h3>
              <p>24px 用于紧凑列表，32px 用于常规内容，40px 用于重点信息。</p>
              <div className={styles.row}>
                <Avatar size={24} style={solid}>
                  刘
                </Avatar>
                <Avatar size={32} style={solid}>
                  刘
                </Avatar>
                <Avatar size={40} style={solid}>
                  刘
                </Avatar>
              </div>
            </article>
            <article>
              <h3>形状</h3>
              <p>圆形用于个人身份；方形可用于团队或业务对象。</p>
              <div className={styles.row}>
                <Avatar size={40} style={solid}>
                  刘
                </Avatar>
                <Avatar size={40} shape="square" style={solid}>
                  运维
                </Avatar>
              </div>
            </article>
            <article>
              <h3>头像组</h3>
              <p>多个成员并排展示；超出数量以 +N 汇总。</p>
              <Avatar.Group max={{ count: 3 }} size={40}>
                <Avatar style={solid}>刘</Avatar>
                <Avatar style={{ backgroundColor: 'var(--color-success)' }}>陈</Avatar>
                <Avatar style={{ backgroundColor: 'var(--color-warning)' }}>王</Avatar>
                <Avatar style={{ backgroundColor: 'var(--color-error)' }}>李</Avatar>
                <Avatar style={solid}>赵</Avatar>
              </Avatar.Group>
            </article>
            <article>
              <h3>在线状态</h3>
              <p>状态点与文字同步表达，避免仅依靠颜色传递在线信息。</p>
              <div className={styles.row}>
                <Badge dot color="var(--color-success)" offset={[-3, 32]}>
                  <Avatar size={40} style={solid}>
                    刘
                  </Avatar>
                </Badge>
                <span>刘工 · 在线</span>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="tokens">
          <h2>Token</h2>
          <p className="sectionLead">
            头像尺寸对齐控件高度；背景、文字与在线状态沿用设计系统的语义颜色。
          </p>
          <div className={shared.tokens}>
            <div>
              <code>--control-height-sm</code>
              <span>小头像 · 24px</span>
              <code>containerSizeSM</code>
            </div>
            <div>
              <code>--control-height</code>
              <span>标准头像 · 32px</span>
              <code>containerSize</code>
            </div>
            <div>
              <code>--control-height-lg</code>
              <span>大头像 · 40px</span>
              <code>containerSizeLG</code>
            </div>
            <div>
              <code>--color-primary</code>
              <span>文字占位背景</span>
              <code>avatarBg</code>
            </div>
            <div>
              <code>--color-icon-inverse</code>
              <span>文字占位前景</span>
              <code>avatarColor</code>
            </div>
            <div>
              <code>--radius-sm</code>
              <span>方形头像圆角</span>
              <code>borderRadius</code>
            </div>
            <div>
              <code>--color-bg-container</code>
              <span>头像组分隔边框</span>
              <code>groupBorderColor</code>
            </div>
            <div>
              <code>--color-success</code>
              <span>在线状态点</span>
              <code>Badge color</code>
            </div>
          </div>
        </section>

        <section className="section" id="development">
          <h2>开发用法</h2>
          <p className="sectionLead">
            用 Avatar 展示身份，用 Avatar.Group 汇总成员；姓名和状态保持为可读文字。
          </p>
          <pre className={shared.code}>
            <code>{code}</code>
          </pre>
          <p className={shared.note}>
            图片应提供可靠地址与加载失败的回退逻辑；头像组中的成员顺序应稳定，超出数量的弹层仍须提供姓名。
          </p>
        </section>
      </div>
    </ConfigProvider>
  );
}
