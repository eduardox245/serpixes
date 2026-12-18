import type { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'default' | 'elevated' | 'featured' | 'tinted' | 'interactive';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    'rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-subtle)]',
  elevated:
    'rounded-[var(--radius-lg)] bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-md)]',
  featured:
    'rounded-[var(--radius-lg)] bg-[var(--bg-surface-elevated)] border-2 border-[var(--brand-secondary)]/35 border-b-4 border-b-[var(--brand-secondary)] shadow-[var(--shadow-sm)]',
  tinted:
    'rounded-[var(--radius-md)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]',
  interactive:
    'rounded-[var(--radius-md)] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] border-b-4 border-b-[var(--border-strong)] hover:border-[var(--brand-primary)] active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer',
};

export function Card({ variant = 'default', children, className = '', ...rest }: CardProps) {
  return (
    <div className={[variantClasses[variant], className].join(' ')} {...rest}>
      {children}
    </div>
  );
}
