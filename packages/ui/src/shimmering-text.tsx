import type { ReactNode } from 'react';
import styles from './shimmering-text.module.css';

type ShimmeringTextProps = {
  children: ReactNode;
  className?: string | undefined;
  paused?: boolean;
};

export function ShimmeringText({ children, className, paused = false }: ShimmeringTextProps) {
  return (
    <span
      className={className ? `${styles.root} ${className}` : styles.root}
      data-paused={paused || undefined}
    >
      {children}
    </span>
  );
}
