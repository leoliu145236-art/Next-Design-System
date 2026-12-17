import React, { useState } from 'react';
import { basePalette } from '../../../packages/tokens/src/palette';
import styles from './BasePalette.module.css';

const labels: Record<string, string> = {
  red: '红色',
  volcano: '橙红色',
  orange: '橙色',
  gold: '金色',
  yellow: '黄色',
  lime: '青柠色',
  green: '绿色',
  cyan: '青色',
  blue: '蓝色',
  geekblue: '靛蓝色',
  purple: '紫色',
  magenta: '洋红色',
  neutral: '中性色',
};

export function BasePalette() {
  const [message, setMessage] = useState('');
  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setMessage(`已复制 ${hex}`);
    } catch {
      setMessage(`色值：${hex}`);
    }
  }
  return (
    <React.Fragment>
      <p className={styles.description}>
        来自 Figma Base Palette：彩色采用 50–900 色阶；中性色采用 0、50–900，0
        表示纯白。仅统一命名，所有色值保持不变。点击色块复制 HEX。
      </p>
      <div className={styles.families}>
        {Object.entries(basePalette).map(([family, colors]) => (
          <section className={styles.family} key={family} aria-label={`${labels[family]}调色板`}>
            <h4>
              {labels[family]} <span>{family}</span>
            </h4>
            <div className={styles.colors}>
              {colors.map(({ step, hex, sourceStep }) => (
                <button
                  key={step}
                  title={`Figma 原色阶：${family}-${sourceStep}`}
                  className={styles.chip}
                  onClick={() => copy(hex)}
                  aria-label={`复制 ${family}-${step} ${hex}`}
                >
                  <span className={styles.fill} style={{ backgroundColor: hex }} />
                  <span>
                    {family}-{step}
                  </span>
                  <code>{hex}</code>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <output className={styles.message} aria-live="polite">
        {message}
      </output>
    </React.Fragment>
  );
}
