import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';
type ButtonSize = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-primary)] text-white shadow-[0_4px_0_var(--brand-primary-depth)] hover:bg-[var(--brand-primary-hover)] active:translate-y-[2px] active:shadow-[0_2px_0_var(--brand-primary-depth)]',
  secondary:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border-2 border-[var(--border-subtle)] hover:border-[var(--border-strong)] active:translate-y-[1px]',
  success:
    'bg-[var(--semantic-success)] text-white shadow-[0_4px_0_var(--semantic-success-depth)] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_var(--semantic-success-depth)]',
  danger:
    'bg-[var(--semantic-danger)] text-white shadow-[0_4px_0_var(--semantic-danger-depth)] hover:brightness-105 active:translate-y-[2px] active:shadow-[0_2px_0_var(--semantic-danger-depth)]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-[48px] px-4 py-2.5 text-sm font-bold rounded-[var(--radius-md)]',
  lg: 'min-h-[52px] px-6 py-3 text-base font-bold rounded-[var(--radius-md)]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  onClick,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        if (!disabled) {
          soundEngine.tap();
          haptics.light();
        }
        onClick?.(e);
      }}
      className={[
        'inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer select-none',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}
