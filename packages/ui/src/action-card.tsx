import type { ReactNode } from 'react';
import styles from './action-card.module.css';

type ActionCardSecondaryAction = {
  label: string;
  icon?: ReactNode | undefined;
  onClick?: (() => void) | undefined;
  disabled?: boolean | undefined;
};

type ActionCardProps = {
  title: string;
  value?: ReactNode;
  description?: ReactNode | undefined;
  action: string;
  secondaryAction?: ActionCardSecondaryAction | undefined;
  onAction?: (() => void) | undefined;
  loading?: boolean | undefined;
  disabled?: boolean | undefined;
  icon?: ReactNode | undefined;
  actionIcon?: ReactNode | undefined;
  layout?: 'default' | 'metric' | 'task' | undefined;
  className?: string | undefined;
};

export function ActionCard({
  title,
  value,
  description,
  action,
  secondaryAction,
  onAction,
  loading = false,
  disabled = false,
  icon,
  actionIcon,
  layout = 'default',
  className,
}: ActionCardProps) {
  const unavailable = disabled || loading;

  return (
    <article
      className={`${styles.root} ${layout === 'metric' ? styles.metric : ''} ${layout === 'task' ? styles.task : ''} ${className ?? ''}`}
    >
      <div className={styles.content}>
        <div className={styles.heading}>
          {icon && (
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
          )}
          <h3 className={styles.title}>{title}</h3>
          {layout !== 'metric' && description && <span className={styles.help}>{description}</span>}
        </div>
        {value !== undefined && <div className={styles.value}>{loading ? '加载中…' : value}</div>}
        {layout === 'metric' && description && <p className={styles.description}>{description}</p>}
      </div>
      <div className={styles.actions}>
        {secondaryAction && (
          <button
            className={styles.secondaryAction}
            type="button"
            disabled={unavailable || secondaryAction.disabled}
            onClick={secondaryAction.onClick}
          >
            {secondaryAction.icon}
            {secondaryAction.label}
          </button>
        )}
        <button
          className={styles.action}
          type="button"
          disabled={unavailable}
          aria-busy={loading || undefined}
          onClick={onAction}
        >
          {actionIcon}
          {loading ? '处理中…' : action}
        </button>
      </div>
    </article>
  );
}
