import { useState } from 'react';
import { ColorPicker } from 'antd';
import shared from './DividerPage.module.css';
import styles from './ColorPickerPage.module.css';

const presets = [
  { label: '品牌与语义色', colors: ['#1677FF', '#52C41A', '#FAAD14', '#FF4D4F', '#722ED1'] },
];

const code = `import { useState } from 'react';
import { ColorPicker } from 'antd';

function AccentColorField() {
  const [color, setColor] = useState<string | null>('#1677FF');
  return (
    <ColorPicker
      value={color}
      onChange={(next) => setColor(next.toHexString())}
      onClear={() => setColor(null)}
      format="hex"
      showText
      allowClear
    />
  );
}`;

export default function ColorPickerPage() {
  const [color, setColor] = useState<string | null>('#1677FF');

  return (
    <div className={shared.page}>
      <section className="section" id="use-cases">
        <h2>使用场景</h2>
        <p className="sectionLead">让用户为可自定义的对象选择颜色，同时提供色板和精确色值输入。</p>
        <div className={shared.cards}>
          <article>
            <h3>外观配置</h3>
            <p>配置图表系列、标签或工作区的自定义强调色。</p>
          </article>
          <article>
            <h3>标注与分类</h3>
            <p>为分类设置易于辨识的颜色，预设色能减少重复选择。</p>
          </article>
          <article>
            <h3>精确编辑</h3>
            <p>已有指定色值时输入 HEX；需要叠加效果时调整透明度。</p>
          </article>
        </div>
        <p className={shared.note}>
          系统级语义色应由设计 Token 固定管理；颜色选择器用于允许用户自定义的业务内容。
        </p>
      </section>

      <section className="section" id="interactive">
        <h2>交互示例</h2>
        <p className="sectionLead">
          选择或输入图表强调色，也可从预设色中选择；下方同步预览当前结果。
        </p>
        <div className={styles.preview}>
          <span className={styles.label}>图表强调色</span>
          <ColorPicker
            aria-label="图表强调色"
            value={color}
            onChange={(next) => setColor(next.toHexString())}
            onClear={() => setColor(null)}
            presets={presets}
            format="hex"
            placement="bottomLeft"
            showText
            allowClear
          />
          <div className={styles.colorResult}>
            <span className={styles.swatch} style={{ background: color ?? 'transparent' }} />
            <output aria-live="polite">{color ? `当前颜色：${color}` : '尚未选择颜色'}</output>
          </div>
        </div>
        <p className={shared.note}>
          示例仅修改本地预览色；清空后回到未选择状态，不会改变设计系统的主题色。
        </p>
      </section>

      <section className="section" id="variants">
        <h2>状态与变体</h2>
        <p className="sectionLead">
          根据使用范围选择基础色、预设色、透明度与渐变，并明确不可编辑状态。
        </p>
        <div className={styles.variants}>
          <article>
            <h3>基础选择</h3>
            <p>紧凑触发器打开面板，适合设置单个自定义颜色。</p>
            <ColorPicker aria-label="基础颜色" defaultValue="#1677FF" />
          </article>
          <article>
            <h3>显示色值与预设色</h3>
            <p>直接展示 HEX 色值；常用颜色集中在预设色板。</p>
            <ColorPicker
              aria-label="预设颜色"
              defaultValue="#52C41A"
              format="hex"
              showText
              presets={presets}
            />
          </article>
          <article>
            <h3>透明度与渐变</h3>
            <p>允许叠加时保留透明度；渐变用于确实需要多色过渡的内容。</p>
            <div className={styles.stack}>
              <ColorPicker aria-label="透明颜色" defaultValue="rgba(22,119,255,0.6)" showText />
              <ColorPicker
                aria-label="渐变颜色"
                defaultValue="#1677FF"
                mode={['single', 'gradient']}
                showText
              />
            </div>
          </article>
          <article>
            <h3>固定颜色与禁用</h3>
            <p>仅允许不透明颜色时锁定透明度；不可修改时禁用控件。</p>
            <div className={styles.stack}>
              <ColorPicker aria-label="不透明颜色" defaultValue="#722ED1" disabledAlpha showText />
              <ColorPicker aria-label="禁用的颜色选择" defaultValue="#8C8C8C" disabled showText />
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="tokens">
        <h2>Token</h2>
        <p className="sectionLead">
          触发器、浮层与交互反馈使用语义 Token；业务选中的颜色作为数据保存。
        </p>
        <div className={shared.tokens}>
          <div>
            <code>--color-bg-container</code>
            <span>触发器背景</span>
            <code>colorBgContainer</code>
          </div>
          <div>
            <code>--color-bg-elevated</code>
            <span>颜色面板背景</span>
            <code>colorBgElevated</code>
          </div>
          <div>
            <code>--color-border</code>
            <span>触发器边框</span>
            <code>colorBorder</code>
          </div>
          <div>
            <code>--color-primary</code>
            <span>聚焦与交互强调</span>
            <code>colorPrimary</code>
          </div>
          <div>
            <code>--color-text</code>
            <span>色值文字</span>
            <code>colorText</code>
          </div>
          <div>
            <code>--color-text-secondary</code>
            <span>辅助说明</span>
            <code>colorTextSecondary</code>
          </div>
          <div>
            <code>--radius-sm</code>
            <span>触发器与色块圆角</span>
            <code>borderRadiusSM</code>
          </div>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          通过 onChange 的颜色对象取得 HEX 色值；也可按业务需要转为 RGB 或 HSB。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
        <p className={shared.note}>
          如果业务不允许透明度，设置 disabledAlpha；需要用户显式确认时可在 onChangeComplete
          处理提交。对比度校验应由使用该颜色的界面负责。
        </p>
      </section>
    </div>
  );
}
