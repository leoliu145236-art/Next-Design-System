import { useState } from 'react';
import { Col, Row, Segmented } from 'antd';
import shared from './DividerPage.module.css';
import styles from './GridPage.module.css';

const code = `import { Row, Col } from 'antd';

// 基础栅格：24 栏中每项占 8 栏
<Row gutter={[16, 16]}>
  <Col span={8}>设备 A</Col>
  <Col span={8}>设备 B</Col>
  <Col span={8}>设备 C</Col>
</Row>

// 响应式：手机一列，中屏两列，大屏三列
<Row gutter={[16, 16]}>
  <Col xs={24} md={12} lg={8}>设备 A</Col>
  <Col xs={24} md={12} lg={8}>设备 B</Col>
  <Col xs={24} md={12} lg={8}>设备 C</Col>
</Row>`;

export default function GridPage() {
  const [columns, setColumns] = useState(3);
  const [gutter, setGutter] = useState(16);
  const span = 24 / columns;
  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          用 24 栏栅格建立可预测的宽度关系，组织页面主体、卡片和表单区块。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>信息卡片</h3>
            <p>指标或设备卡片按相同列宽排列，窄屏时逐级减少列数。</p>
          </article>
          <article>
            <h3>主次内容</h3>
            <p>列表与侧栏可按 16 : 8 的栏宽分配，保持明确的信息主次。</p>
          </article>
          <article>
            <h3>复杂表单</h3>
            <p>不同字段使用 24、12 或 8 栏宽，沿同一网格对齐。</p>
          </article>
        </div>
        <p className={shared.note}>只有单行对齐或简短操作组时，优先使用弹性布局。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">切换每行列数与栅格间距，观察 24 栏如何分配卡片宽度。</p>
        <div className={styles.controls}>
          <div>
            每行列数{' '}
            <Segmented
              aria-label="每行列数"
              value={columns}
              onChange={(value) => setColumns(Number(value))}
              options={[
                { label: '2 列', value: 2 },
                { label: '3 列', value: 3 },
                { label: '4 列', value: 4 },
              ]}
            />
          </div>
          <div>
            间距{' '}
            <Segmented
              aria-label="间距"
              value={gutter}
              onChange={(value) => setGutter(Number(value))}
              options={[
                { label: '8px', value: 8 },
                { label: '16px', value: 16 },
                { label: '24px', value: 24 },
              ]}
            />
          </div>
        </div>
        <div className={styles.stage}>
          <Row gutter={[gutter, gutter]}>
            {Array.from({ length: 6 }, (_, index) => (
              <Col span={span} key={index}>
                <div className={styles.cell}>
                  {String(index + 1).padStart(2, '0')}
                  <small>span {span}</small>
                </div>
              </Col>
            ))}
          </Row>
        </div>
        <p className={shared.note}>
          这里展示固定栏宽的计算方式；实际业务页面请结合断点设置响应式列宽。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          栅格是布局结构，没有悬停或禁用状态；常见变体是等分、主次、偏移与响应式。
        </p>
        <div className={styles.variants}>
          <article>
            <h3>等分 · 8 + 8 + 8</h3>
            <Row gutter={8}>
              <Col span={8}>
                <div className={styles.cell}>8</div>
              </Col>
              <Col span={8}>
                <div className={styles.cell}>8</div>
              </Col>
              <Col span={8}>
                <div className={styles.cell}>8</div>
              </Col>
            </Row>
          </article>
          <article>
            <h3>主次 · 16 + 8</h3>
            <Row gutter={8}>
              <Col span={16}>
                <div className={styles.cell}>主内容 16</div>
              </Col>
              <Col span={8}>
                <div className={styles.cell}>侧栏 8</div>
              </Col>
            </Row>
          </article>
          <article>
            <h3>偏移 · 8 + offset 4 + 8</h3>
            <Row gutter={8}>
              <Col span={8}>
                <div className={styles.cell}>8</div>
              </Col>
              <Col span={8} offset={4}>
                <div className={styles.cell}>8</div>
              </Col>
            </Row>
          </article>
          <article>
            <h3>响应式 · 24 / 12 / 8</h3>
            <Row gutter={[8, 8]}>
              <Col xs={24} md={12} lg={8}>
                <div className={styles.cell}>设备 A</div>
              </Col>
              <Col xs={24} md={12} lg={8}>
                <div className={styles.cell}>设备 B</div>
              </Col>
              <Col xs={24} md={12} lg={8}>
                <div className={styles.cell}>设备 C</div>
              </Col>
            </Row>
          </article>
        </div>
        <p className={shared.note}>
          响应式示例按浏览器视口断点变化；缩放浏览器窗口可查看列数变化。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">栅格的栏数固定为 24；间距引用项目统一的 Spacing 等级。</p>
        <div className={shared.tokens}>
          <div>
            <code>24 栏</code>
            <span>每行总宽度；Col 的 span 与 offset 按栏计算</span>
            <code>span / offset</code>
          </div>
          <div>
            <code>--space-xs</code>
            <span>紧凑间距 · 8px</span>
            <code>gutter={8}</code>
          </div>
          <div>
            <code>--space</code>
            <span>常规间距 · 16px</span>
            <code>gutter={16}</code>
          </div>
          <div>
            <code>--space-lg</code>
            <span>宽松间距 · 24px</span>
            <code>gutter={24}</code>
          </div>
        </div>
        <p className={shared.note}>
          gutter 可传入 [水平, 垂直] 两个间距；响应式断点使用 xs、sm、md、lg、xl、xxl 等属性。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          Col 放在 Row 内；相邻列宽总和以 24 为基准，超过 24 时会换到下一行。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          常用属性：Row 的 <code>gutter</code>、<code>justify</code>、<code>align</code>；Col 的{' '}
          <code>span</code>、<code>offset</code> 和各断点列宽。
        </p>
      </section>
    </div>
  );
}
