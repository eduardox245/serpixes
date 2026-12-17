import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--brand-primary)] text-white border-b-4 border-[var(--brand-primary-depth)] hover:bg-[var(--brand-primary-hover)] active:border-b-0 active:translate-y-[4px] active:mb-0',
  secondary:
    'bg-[var(--bg-surface)] text-[var(--text-primary)] border-2 border-[var(--border-subtle)] border-b-4 border-b-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] active:border-b-2 active:translate-y-[2px]',
  success:
    'bg-[var(--semantic-success)] text-white border-b-4 border-[var(--semantic-success-depth)] hover:brightness-105 active:border-b-0 active:translate-y-[4px]',
  danger:
    'bg-[var(--semantic-danger)] text-white border-b-4 border-[var(--semantic-danger-depth)] hover:brightness-105 active:border-b-0 active:translate-y-[4px]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] border-b-2 border-transparent hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] active:scale-[0.98]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-3.5 py-2 text-xs font-extrabold rounded-[var(--radius-md)]',
  md: 'min-h-[48px] px-5 py-2.5 text-sm font-extrabold rounded-[var(--radius-md)]',
  lg: 'min-h-[54px] px-6 py-3 text-base font-extrabold rounded-[var(--radius-md)]',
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
        'inline-flex items-center justify-center gap-2 tracking-wide transition-all duration-[var(--duration-fast)] ease-[var(--ease-out)] cursor-pointer select-none',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 disabled:active:border-b-4',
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
