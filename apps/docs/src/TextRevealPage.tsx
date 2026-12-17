import { useState } from 'react';
import { Button } from 'antd';
import { TextReveal } from '@next-design-system/ui';
import type { TextRevealVariant } from '@next-design-system/ui';
import shared from './DividerPage.module.css';
import styles from './TextRevealPage.module.css';

const variants: TextRevealVariant[] = [
  'fade',
  'slideUp',
  'slideDown',
  'slideLeft',
  'slideRight',
  'scale',
  'blur',
  'typewriter',
  'wave',
  'stagger',
  'rotate',
  'elastic',
];

const code = `import { TextReveal } from '@next-design-system/ui';

<TextReveal variant="slideUp">让好想法，自然呈现。</TextReveal>`;

export default function TextRevealPage() {
  const [variant, setVariant] = useState<TextRevealVariant>('fade');
  const [replay, setReplay] = useState(0);

  return (
    <>
      <section className="section" id="interactive">
        <h2>动画示例</h2>
        <p className="sectionLead">切换动画类型，查看每个字如何依次进入页面。</p>
        <div className={styles.toolbar}>
          <span className={styles.toolbarLabel}>点击切换动画类型</span>
          <Button size="small" onClick={() => setReplay((value) => value + 1)}>
            重播
          </Button>
        </div>
        <fieldset className={styles.variants} aria-label="文字显现动画类型">
          {variants.map((item) => (
            <Button
              key={item}
              size="small"
              type={variant === item ? 'primary' : 'default'}
              aria-pressed={variant === item}
              onClick={() => {
                setVariant(item);
                setReplay((value) => value + 1);
              }}
            >
              {item}
            </Button>
          ))}
        </fieldset>
        <div className={styles.preview}>
          <TextReveal key={`${variant}-${replay}`} variant={variant} className={styles.previewText}>
            让好想法，自然呈现。
          </TextReveal>
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          通过 <code>variant</code>{' '}
          选择逐字进入方式。动画播放一次；系统开启“减少动态效果”时直接显示文字。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
      </section>
    </>
  );
}
