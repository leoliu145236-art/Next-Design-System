import type { ReactNode } from 'react';
import styles from './inline-stat.module.css';

export type InlineStatItem = {
  label: string;
  icon?: ReactNode;
  iconTone?: 'positive' | 'negative';
  value: string;
  description: string;
  trend?: {
    value: string;
    direction: 'up' | 'down';
    tone: 'positive' | 'negative';
  };
};

type InlineStatProps = {
  items: InlineStatItem[];
  className?: string;
};

export function InlineStat({ items, className }: InlineStatProps) {
  return (
    <dl className={`${styles.root} ${className ?? ''}`}>
      {items.map((item) => (
        <div className={styles.item} key={item.label}>
          <dt className={styles.label}>
            {item.icon && (
              <span
                className={`${styles.icon} ${item.iconTone === 'positive' ? styles.iconPositive : item.iconTone === 'negative' ? styles.iconNegative : ''}`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
            )}
            {item.label}
          </dt>
          <dd className={styles.detail}>
            <div className={styles.main}>
              <span className={styles.value}>{item.value}</span>
              {item.trend && (
                <span
                  className={`${styles.trend} ${item.trend.tone === 'positive' ? styles.positive : styles.negative}`}
                >
                  <span aria-hidden="true">{item.trend.direction === 'up' ? '↑' : '↓'}</span>
                  {item.trend.value}
                </span>
              )}
            </div>
            <span className={styles.description}>{item.description}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
