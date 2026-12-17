import { useState } from 'react';
import { ConfigProvider, Pagination, Segmented } from 'antd';
import shared from './DividerPage.module.css';
import styles from './PaginationPage.module.css';

const total = 237;
type DisplayMode = 'standard' | 'simple';

const code = `import { useState } from 'react';
import { Pagination, Table } from 'antd';

const [current, setCurrent] = useState(1);
const [pageSize, setPageSize] = useState(10);

<Pagination
  current={current}
  pageSize={pageSize}
  total={237}
  showSizeChanger
  pageSizeOptions={[10, 20, 50]}
  showQuickJumper
  showTotal={(count, [start, end]) => \`第 \${start}–\${end} 条，共 \${count} 条\`}
  onChange={(page, size) => {
    setCurrent(page);
    setPageSize(size);
    // 使用 page / size 请求对应页的数据。
  }}
/>

// 使用 Table 内置分页时，改用 Table pagination={{ ... }}。
// 如在表格外放置上述 Pagination，则设置 Table pagination={false}。`;

export default function PaginationPage() {
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [mode, setMode] = useState<DisplayMode>('standard');
  const first = (current - 1) * pageSize + 1;
  const last = Math.min(current * pageSize, total);

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">当列表内容较多，需要分批浏览并明确当前位置时使用分页。</p>
        <div className={shared.cards}>
          <article>
            <h3>数据列表</h3>
            <p>设备、订单和告警记录按页加载；保留当前页与总条数，方便继续查看。</p>
          </article>
          <article>
            <h3>表格结果</h3>
            <p>表格底部放置分页器，筛选条件变化后重新计算总数并回到有效页码。</p>
          </article>
          <article>
            <h3>紧凑区域</h3>
            <p>空间有限或页数不重要时，可使用简洁式分页，只显示当前页与总页数。</p>
          </article>
        </div>
        <p className={shared.note}>内容量较少且无需分批加载时，不必单独展示分页器。</p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          切换页码、每页条数或输入目标页；下方范围会同步更新。也可以切换标准与简洁模式。
        </p>
        <div className={styles.controls}>
          <div>
            展示方式{' '}
            <Segmented
              aria-label="分页展示方式"
              value={mode}
              onChange={(value) => setMode(value as DisplayMode)}
              options={[
                { label: '标准', value: 'standard' },
                { label: '简洁', value: 'simple' },
              ]}
            />
          </div>
        </div>
        <div className={styles.preview}>
          <div className={styles.listHeading}>
            <strong>设备记录</strong>
            <span>共 {total} 条</span>
          </div>
          <div className={styles.sampleRows} aria-live="polite">
            {[first, Math.min(first + 1, last), Math.min(first + 2, last)]
              .filter((value, index, all) => all.indexOf(value) === index)
              .map((value) => (
                <div key={value}>
                  <span>网关设备 {String(value).padStart(3, '0')}</span>
                  <small>记录 #{value}</small>
                </div>
              ))}
          </div>
          <div className={styles.paginationRow}>
            <Pagination
              aria-label="设备记录分页"
              current={current}
              pageSize={pageSize}
              total={total}
              simple={mode === 'simple'}
              showSizeChanger={mode === 'standard'}
              pageSizeOptions={[10, 20, 50]}
              showQuickJumper={mode === 'standard'}
              {...(mode === 'standard'
                ? {
                    showTotal: (count: number, [start, end]: [number, number]) =>
                      `第 ${start}–${end} 条，共 ${count} 条`,
                  }
                : {})}
              onChange={(page, size) => {
                setCurrent(page);
                setPageSize(size);
              }}
            />
          </div>
          <output className={styles.feedback}>
            当前第 {current} 页 · 显示第 {first}–{last} 条 · 每页 {pageSize} 条
          </output>
        </div>
        <p className={shared.note}>
          示例用本地数据演示范围。接入业务时，页码和每页条数变化后应请求对应数据；筛选后若当前页超出范围，应返回有效页。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          标准分页适合需要页码和总数的列表；简洁式与小尺寸用于空间受限的区域。
        </p>
        <ConfigProvider theme={{ token: { colorPrimary: 'var(--color-primary)' } }}>
          <div className={styles.variants}>
            <article>
              <h3>标准分页</h3>
              <p>当前页使用主题色；首页和末页的方向按钮自动禁用。</p>
              <Pagination defaultCurrent={2} total={75} showSizeChanger={false} />
            </article>
            <article>
              <h3>简洁式</h3>
              <p>只显示当前页与总页数，保留上一页、下一页操作。</p>
              <Pagination simple defaultCurrent={2} total={75} showSizeChanger={false} />
            </article>
            <article>
              <h3>小尺寸</h3>
              <p>用于密度较高的辅助列表，保留相同的页码逻辑。</p>
              <Pagination size="small" defaultCurrent={2} total={75} showSizeChanger={false} />
            </article>
            <article>
              <h3>整体禁用</h3>
              <p>数据暂不可操作时，控件不可切换且呈现禁用态。</p>
              <Pagination disabled defaultCurrent={2} total={75} showSizeChanger={false} />
            </article>
          </div>
        </ConfigProvider>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          页码使用设计系统的主题色、文本色和控制尺寸；列表到分页的间距使用统一的间距等级。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-primary</code>
            <span>当前页文字与边框</span>
            <code>colorPrimary</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>页码与控件背景</span>
            <code>itemBg</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>页码文字</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--color-text-disabled</code>
            <span>禁用文字</span>
            <code>colorTextDisabled</code>
          </div>
          <div>
            <code>--control-height</code>
            <span>标准控件高度 · 32px</span>
            <code>itemSize</code>
          </div>
          <div>
            <code>--radius-sm</code>
            <span>页码圆角</span>
            <code>itemBorderRadius</code>
          </div>
          <div>
            <code>--space</code>
            <span>列表与分页的距离 · 16px</span>
            <code>layout gap</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          传入 total、current 和 pageSize，用 onChange 同步状态并请求数据。与 Table
          搭配时只保留一套分页。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          表格内置分页由 <code>Table pagination</code> 承担；独立分页器配合{' '}
          <code>pagination={false}</code> 使用，列表到分页的 16px 间距只由一处容器提供。
        </p>
      </section>
    </div>
  );
}
