import { useState } from 'react';
import { Flex, Segmented } from 'antd';
import type { FlexProps } from 'antd';
import shared from './DividerPage.module.css';
import styles from './FlexPage.module.css';

const code = `import { Flex } from 'antd';

// 工具栏：左右分组，中间留出可伸缩空间
<Flex align="center" justify="space-between" gap={16} wrap>
  <div>筛选条件</div>
  <div>操作按钮</div>
</Flex>

// 卡片列表：空间不足时自动换行
<Flex gap={16} wrap>
  <div className="card">设备 A</div>
  <div className="card">设备 B</div>
</Flex>

// 纵向内容：保持标题、说明、操作的间距
<Flex vertical gap={8}>
  <strong>设备状态</strong>
  <span>最近更新：今天 10:30</span>
</Flex>`;

export default function FlexPage() {
  const [vertical, setVertical] = useState(false);
  const [justify, setJustify] = useState<NonNullable<FlexProps['justify']>>('start');
  const [align, setAlign] = useState<NonNullable<FlexProps['align']>>('center');
  const [gap, setGap] = useState(16);
  const [wrap, setWrap] = useState(false);
  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">用弹性布局组织一维内容，控制排列方向、对齐、间距与换行。</p>
        <div className={shared.cards}>
          <article>
            <h3>工具栏与操作区</h3>
            <p>筛选条件与操作按钮沿一条轴排列，使用主轴对齐分配剩余空间。</p>
          </article>
          <article>
            <h3>卡片与标签组</h3>
            <p>项目宽度不一时启用换行，使窄屏下仍保持自然排列。</p>
          </article>
          <article>
            <h3>纵向信息组</h3>
            <p>标题、说明与辅助信息纵向堆叠，统一控制组内间距。</p>
          </article>
        </div>
        <p className={shared.note}>
          二维行列关系或严格对齐的表单布局，优先使用栅格或专用布局组件。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">调整方向、主轴、交叉轴、间距与换行，观察子项在容器中的位置。</p>
        <div className={styles.controls}>
          <div>
            方向{' '}
            <Segmented
              aria-label="方向"
              value={vertical ? 'vertical' : 'horizontal'}
              onChange={(value) => setVertical(value === 'vertical')}
              options={[
                { label: '水平', value: 'horizontal' },
                { label: '垂直', value: 'vertical' },
              ]}
            />
          </div>
          <div>
            主轴对齐{' '}
            <Segmented
              aria-label="主轴对齐"
              value={justify}
              onChange={(value) => setJustify(value as typeof justify)}
              options={[
                { label: '起点', value: 'start' },
                { label: '居中', value: 'center' },
                { label: '两端', value: 'space-between' },
                { label: '终点', value: 'end' },
              ]}
            />
          </div>
          <div>
            交叉轴对齐{' '}
            <Segmented
              aria-label="交叉轴对齐"
              value={align}
              onChange={(value) => setAlign(value as typeof align)}
              options={[
                { label: '起点', value: 'start' },
                { label: '居中', value: 'center' },
                { label: '终点', value: 'end' },
              ]}
            />
          </div>
          <div>
            间距{' '}
            <Segmented
              aria-label="间距"
              value={gap}
              onChange={(value) => setGap(Number(value))}
              options={[
                { label: '8px', value: 8 },
                { label: '16px', value: 16 },
                { label: '24px', value: 24 },
              ]}
            />
          </div>
          <div>
            换行{' '}
            <Segmented
              aria-label="换行"
              value={wrap ? 'wrap' : 'nowrap'}
              onChange={(value) => setWrap(value === 'wrap')}
              options={[
                { label: '不换行', value: 'nowrap' },
                { label: '自动换行', value: 'wrap' },
              ]}
            />
          </div>
        </div>
        <div className={styles.stage}>
          <Flex
            className={styles.demo}
            vertical={vertical}
            justify={justify}
            align={align}
            gap={gap}
            wrap={wrap}
          >
            <div className={styles.item}>设备 A</div>
            <div className={styles.item}>设备 B</div>
            <div className={styles.item}>设备 C</div>
          </Flex>
        </div>
        <p className={shared.note}>
          容器的固定尺寸仅用于观察布局变化；实际页面应让内容和可用空间共同决定尺寸。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          Flex 是布局容器，没有悬停或禁用状态；常见变体由方向、对齐和换行组合而成。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>水平排列</h3>
            <Flex gap={8}>
              <span className={styles.pill}>筛选</span>
              <span className={styles.pill}>查询</span>
            </Flex>
          </article>
          <article>
            <h3>两端对齐</h3>
            <Flex justify="space-between" align="center">
              <span>设备列表</span>
              <span className={styles.pill}>添加设备</span>
            </Flex>
          </article>
          <article>
            <h3>纵向堆叠</h3>
            <Flex vertical gap={8}>
              <span>运行状态</span>
              <span className={styles.pill}>正常</span>
            </Flex>
          </article>
          <article>
            <h3>自动换行</h3>
            <Flex gap={8} wrap>
              <span className={styles.pill}>制冷</span>
              <span className={styles.pill}>监控</span>
              <span className={styles.pill}>告警</span>
            </Flex>
          </article>
        </div>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          Flex 的间距使用项目统一的 Spacing Token；对齐与换行属于布局属性。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--space-xs</code>
            <span>紧凑的图文或操作间距 · 8px</span>
            <code>gap={8}</code>
          </div>
          <div>
            <code>--space</code>
            <span>常规内容组间距 · 16px</span>
            <code>gap={16}</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>较宽松的模块间距 · 24px</span>
            <code>gap={24}</code>
          </div>
        </div>
        <p className={shared.note}>
          组件用数字传入实际像素值；在业务样式中可直接使用相应的 CSS Variable，保持间距等级一致。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Ant Design 6 的 Flex 组织同级内容；子项需要伸缩时显式设置 flex，并为可截断文本设置
          min-width: 0。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          常用属性：<code>vertical</code>、<code>justify</code>、<code>align</code>、
          <code>gap</code>、<code>wrap</code>。窄屏内容可换行时启用 <code>wrap</code>
          ，避免挤压关键操作。
        </p>
      </section>
    </div>
  );
}
