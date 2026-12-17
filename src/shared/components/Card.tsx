import type { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'default' | 'elevated' | 'interactive';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    'bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]',
  elevated:
    'bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-md)]',
  interactive:
    'bg-[var(--bg-surface)] border-2 border-[var(--border-subtle)] border-b-4 hover:border-[var(--brand-primary)]/50 transition-colors cursor-pointer',
};

export function Card({ variant = 'default', children, className = '', ...rest }: CardProps) {
  return (
    <div
      className={['rounded-[var(--radius-lg)]', variantClasses[variant], className].join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
