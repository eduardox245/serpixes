import type { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'default' | 'elevated' | 'featured' | 'tinted' | 'cream' | 'mint' | 'interactive';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    'rounded-[20px] bg-[var(--bg-surface)] border-2 border-[var(--border-subtle)]',
  elevated:
    'rounded-[22px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] border-b-4 border-b-[var(--border-strong)] shadow-[var(--shadow-sm)]',
  featured:
    'rounded-[22px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--brand-primary)]/45 border-b-[5px] border-b-[var(--brand-primary)] shadow-[var(--shadow-md)]',
  tinted:
    'rounded-[18px] bg-[var(--bg-surface-muted)] border-2 border-[var(--border-subtle)]',
  cream:
    'rounded-[22px] bg-[var(--bg-cream)] border-2 border-[#F2D59B]/70 dark:border-[#49523D] border-b-4 border-b-[#DFB86B] dark:border-b-[#363E2C]',
  mint:
    'rounded-[22px] bg-[var(--brand-primary-soft)] border-2 border-[var(--brand-primary)]/40 border-b-4 border-b-[var(--brand-primary)]',
  interactive:
    'rounded-[18px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] border-b-[5px] border-b-[var(--border-strong)] hover:border-[var(--brand-primary)] hover:border-b-[var(--brand-primary-depth)] active:border-b-[2px] active:translate-y-[3px] transition-all cursor-pointer',
};

export function Card({ variant = 'default', children, className = '', ...rest }: CardProps) {
  return (
    <div className={[variantClasses[variant], className].join(' ')} {...rest}>
      {children}
    </div>
  );
}
