import type { CSSProperties } from 'react';
import styles from './text-reveal.module.css';

export type TextRevealVariant =
  | 'fade'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'scale'
  | 'blur'
  | 'typewriter'
  | 'wave'
  | 'stagger'
  | 'rotate'
  | 'elastic';

type TextRevealProps = {
  children: string;
  variant?: TextRevealVariant;
  className?: string | undefined;
};

export function TextReveal({ children, variant = 'fade', className }: TextRevealProps) {
  const characters = Array.from(children);

  return (
    <span
      className={className ? `${styles.root} ${className}` : styles.root}
      data-variant={variant}
    >
      <span className={styles.srOnly}>{children}</span>
      <span aria-hidden="true">
        {characters.map((character, index) => (
          <span
            className={styles.character}
            key={index}
            style={{ '--index': index } as CSSProperties}
          >
            {character}
          </span>
        ))}
      </span>
    </span>
  );
}
