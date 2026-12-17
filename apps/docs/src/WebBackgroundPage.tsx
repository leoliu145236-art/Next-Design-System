import { useEffect, useRef, useState } from 'react';
import { WebBackground } from '@next-design-system/ui';
import type { WebBackgroundVariant } from '@next-design-system/ui';
import { Button } from 'antd';
import shared from './DividerPage.module.css';
import styles from './WebBackgroundPage.module.css';

const backgrounds: { variant: WebBackgroundVariant; label: string }[] = [
  { variant: 'grid-gradient', label: '网格渐变' },
  { variant: 'aurora', label: '极光背景' },
  { variant: 'noise', label: '噪点纹理' },
  { variant: 'dot-grid', label: '点阵网格' },
  { variant: 'spotlight', label: '聚光灯效果' },
  { variant: 'animated-gradient', label: '动态渐变' },
];

const code = `import { WebBackground } from '@next-design-system/ui';

<WebBackground variant="aurora" className="pageBackground" />`;

export default function WebBackgroundPage() {
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<(typeof backgrounds)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && !dialog?.open) dialog?.showModal();
    if (!selected && dialog?.open) dialog.close();
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <section className="section" id="interactive">
        <h2>背景示例</h2>
        <div className={styles.examples}>
          {backgrounds.map(({ variant, label }) => (
            <figure className={styles.example} key={variant}>
              <WebBackground variant={variant} className={styles.swatch} paused={paused} />
              <figcaption>
                <span>{label}</span>
                <span className={styles.actions}>
                  {variant === 'animated-gradient' && (
                    <Button
                      size="small"
                      type="text"
                      className={styles.motionToggle ?? ''}
                      onClick={() => setPaused(!paused)}
                    >
                      {paused ? '播放动效' : '暂停动效'}
                    </Button>
                  )}
                  <Button size="small" type="text" onClick={() => setSelected({ variant, label })}>
                    全屏预览
                  </Button>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section" id="development">
        <h2>开发用法</h2>
        <p className="sectionLead">
          通过 <code>variant</code> 选择效果，<code>className</code> 设置容器尺寸和圆角。
          动态渐变可用 <code>paused</code> 暂停，并遵循系统的减少动态效果设置。
        </p>
        <p className="sectionLead">
          <code>variant</code> 可选 {backgrounds.map(({ variant }) => variant).join('、')}。
        </p>
        <pre className={shared.code}>
          <code>{code}</code>
        </pre>
      </section>

      <dialog
        ref={dialogRef}
        className={styles.fullscreenDialog}
        aria-label={selected ? `${selected.label}全屏预览` : '网页背景全屏预览'}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <WebBackground
            variant={selected.variant}
            paused={paused}
            className={styles.fullscreenBackground}
          >
            <div className={styles.fullscreenControls}>
              <span>{selected.label}</span>
              <span className={styles.actions}>
                {selected.variant === 'animated-gradient' && (
                  <Button onClick={() => setPaused(!paused)}>
                    {paused ? '播放动效' : '暂停动效'}
                  </Button>
                )}
                <Button onClick={() => dialogRef.current?.close()}>关闭预览</Button>
              </span>
            </div>
          </WebBackground>
        )}
      </dialog>
    </>
  );
}
