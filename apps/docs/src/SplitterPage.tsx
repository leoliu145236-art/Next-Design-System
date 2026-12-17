import { useState } from 'react';
import { Button, ConfigProvider, Segmented, Splitter } from 'antd';
import shared from './DividerPage.module.css';
import styles from './SplitterPage.module.css';

const code = `import { Splitter } from 'antd';

<Splitter orientation="horizontal" style={{ height: 320 }}>
  <Splitter.Panel defaultSize="35%" min="20%" max="70%" collapsible>
    <DeviceList />
  </Splitter.Panel>
  <Splitter.Panel min="30%">
    <DeviceDetails />
  </Splitter.Panel>
</Splitter>

// 按需监听拖动完成：onResizeEnd={(sizes) => saveSizes(sizes)}
// 纵向分隔：orientation="vertical"`;

type Orientation = 'horizontal' | 'vertical';

export default function SplitterPage() {
  const [orientation, setOrientation] = useState<Orientation>('horizontal');
  const [resetKey, setResetKey] = useState(0);
  const [firstSize, setFirstSize] = useState<number | null>(null);

  const changeOrientation = (value: Orientation) => {
    setOrientation(value);
    setFirstSize(null);
  };

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">
          在同一工作区中并排或上下查看两块内容，并允许用户按任务需要分配空间。
        </p>
        <div className={shared.cards}>
          <article>
            <h3>列表与详情</h3>
            <p>左侧浏览设备列表，右侧查看详情；拖动边界给长内容更多宽度。</p>
          </article>
          <article>
            <h3>编辑与预览</h3>
            <p>一边调整配置，一边观察预览；可在不同任务阶段改变两侧比例。</p>
          </article>
          <article>
            <h3>上下工作区</h3>
            <p>主内容与日志、控制台上下排列时，拖动调整可见高度。</p>
          </article>
        </div>
        <p className={shared.note}>
          当区域尺寸需要由用户频繁调整时使用分隔面板；固定比例的页面结构可由普通布局组件承担。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          拖动中间的分隔条改变空间比例；可切换方向、折叠左侧（或上方）面板，并恢复初始尺寸。
        </p>
        <div className={styles.controls}>
          <div>
            分隔方向{' '}
            <Segmented
              aria-label="分隔方向"
              value={orientation}
              onChange={(value) => changeOrientation(value as Orientation)}
              options={[
                { label: '左右', value: 'horizontal' },
                { label: '上下', value: 'vertical' },
              ]}
            />
          </div>
          <Button
            onClick={() => {
              setResetKey((key) => key + 1);
              setFirstSize(null);
            }}
          >
            恢复默认比例
          </Button>
          <output className={styles.readout}>
            {firstSize === null ? '初始比例 35% / 65%' : `第一个面板约 ${Math.round(firstSize)}px`}
          </output>
        </div>
        <div className={styles.stage}>
          <ConfigProvider
            theme={{
              components: {
                Splitter: { splitBarSize: 2, splitBarDraggableSize: 20, splitTriggerSize: 8 },
              },
            }}
          >
            <Splitter
              key={`${orientation}-${resetKey}`}
              orientation={orientation}
              className={styles.splitter!}
              onResizeEnd={(sizes) => setFirstSize(sizes[0] ?? null)}
            >
              <Splitter.Panel defaultSize="35%" min="20%" max="70%" collapsible>
                <div className={styles.panel}>
                  <strong>设备列表</strong>
                  <span>选择设备后查看详细信息</span>
                  <div className={styles.list}>
                    <div>冷链网关 A-01</div>
                    <div>冷链网关 A-02</div>
                    <div>展示柜 B-03</div>
                  </div>
                </div>
              </Splitter.Panel>
              <Splitter.Panel min="30%">
                <div className={styles.panel}>
                  <strong>设备详情</strong>
                  <span>当前选中 · 冷链网关 A-01</span>
                  <div className={styles.detail}>
                    <div>
                      运行状态 <b>在线</b>
                    </div>
                    <div>
                      当前温度 <b>−18 ℃</b>
                    </div>
                    <div>
                      最近上报 <b>10:30</b>
                    </div>
                  </div>
                </div>
              </Splitter.Panel>
            </Splitter>
          </ConfigProvider>
        </div>
        <p className={shared.note}>
          拖动完成后显示第一个面板的实际尺寸；双击分隔条也可以重置为默认比例。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">根据内容关系选择分隔方向，并为可调整区域设置最小和最大尺寸。</p>
        <div className={shared.cards}>
          <article>
            <h3>左右分隔</h3>
            <p>列表和详情并排展示，拖动时限制列表的最小宽度，避免内容被压缩。</p>
          </article>
          <article>
            <h3>上下分隔</h3>
            <p>日志或预览区置于下方，拖动调节两块区域的高度。</p>
          </article>
          <article>
            <h3>折叠与固定</h3>
            <p>辅助面板可快捷折叠；不希望用户改变尺寸时可关闭 resizable。</p>
          </article>
        </div>
        <p className={shared.note}>
          折叠后仍需能从分隔条恢复面板；对不能缩得过小的区域设置 min，必要时设置 max。
        </p>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          分隔条的可见宽度和触发范围由 Ant Design Splitter Token
          控制，面板内容沿用项目的空间和颜色变量。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>splitBarSize</code>
            <span>可见分隔条宽度 · 2px</span>
            <code>Splitter Token</code>
          </div>
          <div>
            <code>splitTriggerSize</code>
            <span>分隔条可拖动触发范围 · 8px</span>
            <code>Splitter Token</code>
          </div>
          <div>
            <code>splitBarDraggableSize</code>
            <span>拖动标识尺寸 · 20px</span>
            <code>Splitter Token</code>
          </div>
          <div>
            <code>--space</code>
            <span>面板内容间距 · 16px</span>
            <code>padding / gap</code>
          </div>
          <div>
            <code>--color-bg-container</code>
            <span>面板表面背景</span>
            <code>background</code>
          </div>
          <div>
            <code>--color-border-secondary</code>
            <span>工作区外边界</span>
            <code>border</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 Splitter.Panel 作为直接子元素，设置初始比例和尺寸边界；通过 orientation
          决定左右或上下排列。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          示例中的 DeviceList 和 DeviceDetails 表示业务内容组件；需要保存比例时使用{' '}
          <code>onResizeEnd</code> 获取尺寸。
        </p>
      </section>
    </div>
  );
}
