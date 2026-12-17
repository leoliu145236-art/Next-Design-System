import type { ReactNode } from 'react';
import styles from './aurora-background.module.css';

type AuroraBackgroundProps = {
  children?: ReactNode;
  className?: string | undefined;
};

export function AuroraBackground({ children, className }: AuroraBackgroundProps) {
  return <div className={className ? `${styles.root} ${className}` : styles.root}>{children}</div>;
}
