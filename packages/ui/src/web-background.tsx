import type { CSSProperties, ReactNode } from 'react';
import { AuroraBackground } from './aurora-background';
import noiseTexture from './noise-tile.png?inline';
import styles from './web-background.module.css';

export type WebBackgroundVariant =
  'grid-gradient' | 'aurora' | 'noise' | 'dot-grid' | 'spotlight' | 'animated-gradient';

type WebBackgroundProps = {
  variant: WebBackgroundVariant;
  children?: ReactNode;
  className?: string | undefined;
  paused?: boolean;
};

const noiseStyle = { '--noise-texture': `url("${noiseTexture}")` } as CSSProperties;

export function WebBackground({
  variant,
  children,
  className,
  paused = false,
}: WebBackgroundProps) {
  if (variant === 'aurora') {
    return <AuroraBackground className={className}>{children}</AuroraBackground>;
  }

  return (
    <div
      className={className ? `${styles.root} ${className}` : styles.root}
      data-background={variant}
      data-paused={variant === 'animated-gradient' && paused ? true : undefined}
      style={variant === 'noise' ? noiseStyle : undefined}
    >
      {children}
    </div>
  );
}
