import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { soundEngine } from '@/shared/audio/soundEngine';
import { haptics } from '@/shared/haptics/haptics';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'violet'
  | 'success'
  | 'danger'
  | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--action-primary)] text-[var(--action-primary-text)] border-2 border-[var(--action-primary)] border-b-4 border-b-[var(--action-primary-depth)] hover:bg-[var(--action-primary-hover)] active:border-b-2 active:translate-y-[2px]',
  secondary:
    'bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border-2 border-[var(--border-subtle)] border-b-4 border-b-[var(--border-strong)] hover:bg-[var(--bg-surface-muted)] active:border-b-2 active:translate-y-[2px]',
  violet:
    'bg-[var(--brand-secondary)] text-[var(--brand-secondary-text)] border-2 border-[var(--brand-secondary)] border-b-4 border-b-[var(--brand-secondary-depth)] hover:bg-[var(--brand-secondary-hover)] active:border-b-2 active:translate-y-[2px]',
  success:
    'bg-[var(--semantic-success)] text-[var(--semantic-success-text)] border-2 border-[var(--semantic-success)] border-b-4 border-b-[var(--semantic-success-depth)] hover:brightness-105 active:border-b-2 active:translate-y-[2px]',
  danger:
    'bg-[var(--semantic-danger)] text-[var(--semantic-danger-text)] border-2 border-[var(--semantic-danger)] border-b-4 border-b-[var(--semantic-danger-depth)] hover:brightness-105 active:border-b-2 active:translate-y-[2px]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] border-2 border-transparent hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)] active:scale-[0.98]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-xs font-extrabold rounded-[var(--radius-sm)]',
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
        'disabled:bg-[var(--bg-disabled)] disabled:text-[var(--text-disabled)] disabled:border-[var(--border-disabled)] disabled:border-b-[var(--border-disabled)] disabled:cursor-not-allowed disabled:translate-y-0 disabled:active:border-b-4',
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
