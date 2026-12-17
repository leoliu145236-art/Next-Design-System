import { useState } from 'react';
import { ConfigProvider, Divider, Segmented } from 'antd';
import type { DividerProps } from 'antd';
import styles from './DividerPage.module.css';

const code = `import { Divider } from 'antd';

// 分隔同一页面内的内容章节
<Divider />

// 带标题，标题靠左；虚线用于轻量的辅助分组
<Divider titlePlacement="start">设备信息</Divider>
<Divider variant="dashed" size="small" />

// 行内操作之间的分隔
<span>查看</span><Divider orientation="vertical" /><span>编辑</span>`;

export default function DividerPage() {
  const [variant, setVariant] = useState<NonNullable<DividerProps['variant']>>('solid');
  const [size, setSize] = useState<NonNullable<DividerProps['size']>>('medium');
  const [titlePlacement, setTitlePlacement] =
    useState<NonNullable<DividerProps['titlePlacement']>>('center');

  return (
    <div className={styles.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          用分割线标明同级内容的边界，让章节、信息组和行内操作更容易区分。
        </p>
        <div className={styles.cards}>
          <article>
            <h3>章节分隔</h3>
            <p>长页面中相邻的独立内容区块，可用水平分割线建立清晰边界。</p>
          </article>
          <article>
            <h3>带标题分组</h3>
            <p>需要明确新分组名称时，把短标题放在分割线上；标题不代替页面的语义标题层级。</p>
          </article>
          <article>
            <h3>行内操作</h3>
            <p>两个或多个紧邻的文字操作之间，可用垂直分割线辅助区分。</p>
          </article>
        </div>
        <p className={styles.note}>
          避免用连续分割线堆叠出表格边框；内容之间有足够留白时，可优先使用间距。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">选择线型、上下间距和标题位置，观察同一组信息的分隔效果。</p>
        <div className={styles.controls}>
          <div>
            线型{' '}
            <Segmented
              aria-label="线型"
              value={variant}
              onChange={(value) => setVariant(value as typeof variant)}
              options={[
                { label: '实线', value: 'solid' },
                { label: '虚线', value: 'dashed' },
                { label: '点线', value: 'dotted' },
              ]}
            />
          </div>
          <div>
            间距{' '}
            <Segmented
              aria-label="间距"
              value={size}
              onChange={(value) => setSize(value as typeof size)}
              options={[
                { label: '紧凑', value: 'small' },
                { label: '标准', value: 'medium' },
                { label: '宽松', value: 'large' },
              ]}
            />
          </div>
          <div>
            标题位置{' '}
            <Segmented
              aria-label="标题位置"
              value={titlePlacement}
              onChange={(value) => setTitlePlacement(value as typeof titlePlacement)}
              options={[
                { label: '左', value: 'start' },
                { label: '中', value: 'center' },
                { label: '右', value: 'end' },
              ]}
            />
          </div>
        </div>
        <ConfigProvider
          theme={{
            token: {
              colorSplit: 'var(--color-border-secondary)',
              colorText: 'var(--color-text)',
              fontFamily: 'var(--font-family)',
            },
          }}
        >
          <div className={styles.preview}>
            <div>
              <strong>设备概览</strong>
              <p>查看设备的名称、状态和所属空间。</p>
            </div>
            <Divider variant={variant} size={size} titlePlacement={titlePlacement}>
              运行信息
            </Divider>
            <div>
              <strong>当前状态：运行中</strong>
              <p>最近一次更新：今天 10:30</p>
            </div>
            <div className={styles.actions}>
              <a href="#interactive" onClick={(event) => event.preventDefault()}>
                查看
              </a>
              <Divider orientation="vertical" />
              <a href="#interactive" onClick={(event) => event.preventDefault()}>
                编辑
              </a>
            </div>
          </div>
        </ConfigProvider>
        <p className={styles.note}>
          分割线只组织视觉层次，本身没有点击或切换状态；示例中的文字操作保持各自的交互。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">分割线是静态结构元素，重点选择方向、线型、标题和间距。</p>
        <div className={styles.cards}>
          <article>
            <h3>水平 · 默认</h3>
            <p>用于块级内容分组。</p>
            <Divider />
          </article>
          <article>
            <h3>虚线 · 辅助</h3>
            <p>用于较轻的次级分组。</p>
            <Divider variant="dashed" />
          </article>
          <article>
            <h3>点线 · 辅助</h3>
            <p>需要更细微的节奏时使用。</p>
            <Divider variant="dotted" />
          </article>
          <article>
            <h3>带文字 · 标题</h3>
            <Divider titlePlacement="start" plain>
              分组标题
            </Divider>
          </article>
          <article>
            <h3>垂直 · 行内</h3>
            <span>查看</span>
            <Divider orientation="vertical" />
            <span>编辑</span>
          </article>
        </div>
        <p className={styles.note}>
          无需为分割线设计悬停、按下、禁用等操作状态；不要把它当作可拖拽的分隔面板。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          沿用 Next Design System 的语义颜色与间距，组件通过 Ant Design 6 的主题变量映射。
        </p>
        <div className={styles.tokens}>
          <div>
            <code>--color-border-secondary</code>
            <span>水平及垂直分隔线颜色</span>
            <code>colorSplit</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>带标题分割线的文字</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--font-family</code>
            <span>标题字体</span>
            <code>fontFamily</code>
          </div>
          <div>
            <code>--space-xs / --space / --space-lg</code>
            <span>紧凑、标准、宽松场景的间距参考</span>
            <code>size</code>
          </div>
        </div>
        <p className={styles.note}>
          Ant Design 的 <code>size</code>{' '}
          管理水平分割线的间距；垂直分割线在行内使用，不套用水平尺寸。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Ant Design 6 的 Divider API；布局从内容结构出发，避免把分割线用作纯粹的间距补丁。
        </p>
        <pre className={styles.code}>
          <code>{code}</code>
        </pre>
        <p className={styles.note}>
          常用属性：<code>orientation</code>、<code>variant</code>、<code>size</code>、
          <code>titlePlacement</code>、<code>plain</code>。标题对齐使用 <code>titlePlacement</code>
          ，水平或垂直方向使用 <code>orientation</code>。
        </p>
      </section>
    </div>
  );
}
