import { useState } from 'react';
import { Button, Segmented, Space, Switch } from 'antd';
import shared from './DividerPage.module.css';
import styles from './SpacePage.module.css';

const code = `import { Button, Card, Input, Space } from 'antd';

// 同一组独立按钮：8px 间距，对应 --space-xs
<Space size={8} wrap>
  <Button type="primary">保存</Button>
  <Button>预览</Button>
  <Button>取消</Button>
</Space>

// 纵向排列组件：16px 间距，对应 --space
<Space orientation="vertical" size={16} style={{ display: 'flex' }}>
  <Input.Search placeholder="搜索设备" />
  <Card size="small">设备列表</Card>
</Space>

// 普通容器也复用同一等级
// .actionRow { display: flex; flex-wrap: wrap; gap: var(--space-xs); }`;

export default function SpacePage() {
  const [size, setSize] = useState(8);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [wrap, setWrap] = useState(true);
  const [lastAction, setLastAction] = useState('点击按钮可查看操作反馈');

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          在有关联、但需要保持独立的组件之间留出统一空间，避免按钮和信息项紧贴在一起。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>按钮操作组</h3>
            <p>保存、预览、取消等独立操作并排出现时，用一致的间距区分点击区域。</p>
          </article>
          <article>
            <h3>表单和筛选项</h3>
            <p>输入框、筛选器与操作按钮组成同一区域时，统一横向间距并允许窄屏换行。</p>
          </article>
          <article>
            <h3>纵向内容组</h3>
            <p>多个卡片或表单区块纵向排列时，以更大的间距划分内容层次。</p>
          </article>
        </div>
        <p className={shared.note}>
          间距用于建立组件关系；标题与正文、控件内部文字等细节由各自组件的样式控制。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          调整按钮之间的间距和排列方向，观察留白变化；窄屏下可切换自动换行。
        </p>
        <div className={styles.controls}>
          <div>
            间距等级{' '}
            <Segmented
              aria-label="间距等级"
              value={size}
              onChange={(value) => setSize(Number(value))}
              options={[
                { label: '4px', value: 4 },
                { label: '8px', value: 8 },
                { label: '16px', value: 16 },
                { label: '24px', value: 24 },
              ]}
            />
          </div>
          <div>
            排列方向{' '}
            <Segmented
              aria-label="排列方向"
              value={orientation}
              onChange={(value) => setOrientation(value as typeof orientation)}
              options={[
                { label: '水平', value: 'horizontal' },
                { label: '垂直', value: 'vertical' },
              ]}
            />
          </div>
          <div className={styles.switchLabel}>
            自动换行{' '}
            <Switch
              aria-label="自动换行"
              checked={wrap}
              disabled={orientation === 'vertical'}
              onChange={setWrap}
            />
          </div>
        </div>
        <div className={styles.preview}>
          <p className={styles.previewLabel}>操作按钮 · 当前间距 {size}px</p>
          <Space orientation={orientation} size={size} wrap={orientation === 'horizontal' && wrap}>
            <Button type="primary" onClick={() => setLastAction('已点击保存')}>
              保存
            </Button>
            <Button onClick={() => setLastAction('已点击预览')}>预览</Button>
            <Button onClick={() => setLastAction('已点击导出')}>导出</Button>
            <Button onClick={() => setLastAction('已点击取消')}>取消</Button>
          </Space>
          <output className={styles.feedback}>{lastAction}</output>
        </div>
        <p className={shared.note}>
          同一组按钮建议从 8px 起步；间距调节仅影响组件之间，不改变按钮内部尺寸。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          间距容器没有选中或加载状态，主要通过方向、间距大小和是否换行适配场景。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>水平操作组</h3>
            <p>独立按钮并列，默认使用 8px；容器空间不足时开启换行。</p>
          </article>
          <article>
            <h3>垂直内容组</h3>
            <p>表单区块或卡片上下排列，通常使用 16–24px 表达内容层次。</p>
          </article>
          <article>
            <h3>紧凑连接</h3>
            <p>输入框与附属按钮需要拼接为整体时使用 Space.Compact；普通独立按钮仍保留间距。</p>
          </article>
        </div>
        <p className={shared.note}>
          按钮的禁用、加载等状态属于按钮本身；改变状态时，组内间距保持一致。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          复用 Next Design System 的统一间距等级；同一等级可用于 Space 的 size 或 CSS 的 gap。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--space-xxs</code>
            <span>4px · 图标或紧密关联的小元素</span>
            <code>size={'{4}'}</code>
          </div>
          <div>
            <code>--space-xs</code>
            <span>8px · 默认按钮组</span>
            <code>size={'{8}'}</code>
          </div>
          <div>
            <code>--space-sm</code>
            <span>12px · 稍宽松的操作组</span>
            <code>size={'{12}'}</code>
          </div>
          <div>
            <code>--space</code>
            <span>16px · 筛选项与纵向组件</span>
            <code>size={'{16}'}</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>24px · 内容区块之间</span>
            <code>size={'{24}'}</code>
          </div>
        </div>
        <p className={shared.note}>
          Space 的数值 size 与项目 Token 的像素值对应；非 Space 容器直接使用{' '}
          <code>gap: var(--space-xs)</code> 等变量。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          Ant Design 6 的 Space 使用 size 控制组件间距、orientation 控制排列方向，水平排列时可用
          wrap 换行。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          仅对需要统一排列的同级组件使用 Space；容器内边距和按钮内部间距由各自组件或布局样式负责。
        </p>
      </section>
    </div>
  );
}
