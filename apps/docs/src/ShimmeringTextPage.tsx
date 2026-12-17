import { useState } from 'react';
import { Button } from 'antd';
import { ShimmeringText } from '@next-design-system/ui';
import shared from './DividerPage.module.css';
import styles from './ShimmeringTextPage.module.css';

const code = `import { ShimmeringText } from '@next-design-system/ui';

<ShimmeringText>让好想法，轻轻发光。</ShimmeringText>`;

export default function ShimmeringTextPage() {
  const [paused, setPaused] = useState(false);
  const [replay, setReplay] = useState(0);

  return (
    <>
      <section className="section" id="interactive">
        <div className={styles.heading}>
          <div>
            <h2>交互示例</h2>
            <p className="sectionLead">一道柔和的高光掠过文字，主体始终保持清晰。</p>
          </div>
          <div className={styles.controls}>
            <Button
              onClick={() => {
                setPaused(false);
                setReplay((value) => value + 1);
              }}
            >
              重播
            </Button>
            <Button onClick={() => setPaused((value) => !value)}>
              {paused ? '播放动效' : '暂停动效'}
            </Button>
          </div>
        </div>
        <div className={styles.preview}>
          <ShimmeringText key={replay} className={styles.showcaseText} paused={paused}>
            让好想法，轻轻发光。
          </ShimmeringText>
        </div>
      </section>

      <section className="section" id="guidance">
        <h2>使用建议</h2>
        <p className="sectionLead">
          适合短标题或需要轻微强调的提示。保持文字与背景的对比度，避免用于长段落或高频操作区域。系统开启“减少动态效果”时，文字静态显示。
        </p>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          使用 <code>children</code> 传入文字；通过 <code>className</code> 设置字号和颜色，通过{' '}
          <code>paused</code> 显示静态文字。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
      </section>
    </>
  );
}
