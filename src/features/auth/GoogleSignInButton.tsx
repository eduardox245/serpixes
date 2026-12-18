import { Loader2 } from 'lucide-react';

interface GoogleSignInButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  label?: string;
  className?: string;
}

/**
 * Official Google Sign-In button respecting Google Branding Guidelines
 * (unmodified 4-color "G" mark, high contrast surface) integrated with
 * Serpixes's tactile 3D button press style and 48px+ touch target.
 */
export function GoogleSignInButton({
  onClick,
  loading = false,
  disabled = false,
  label = 'Continuar con Google',
  className = '',
}: GoogleSignInButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`w-full min-h-[52px] px-5 py-3 rounded-[16px] flex items-center justify-center gap-3 font-extrabold text-[15px] transition-all cursor-pointer select-none
        bg-white text-[#1F1F1F] border-2 border-[#D4DCF0] border-b-[5px] border-b-[#B8C4E0]
        hover:bg-[#F8FAFF] active:translate-y-[2px] active:border-b-[3px]
        disabled:opacity-60 disabled:cursor-not-allowed disabled:active:translate-y-0
        dark:bg-[#FFFFFF] dark:text-[#1F1F1F] dark:border-[#C5CEE6] dark:border-b-[#98A4C4]
        focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--action-primary)]
        ${className}`}
    >
      {loading ? (
        <Loader2 className="w-5 h-5 animate-spin text-[#4285F4]" aria-hidden="true" />
      ) : (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
          />
          <path
            fill="#34A853"
            d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
          />
          <path
            fill="#EA4335"
            d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
          />
        </svg>
      )}
      <span>{loading ? 'Conectando con Google...' : label}</span>
    </button>
  );
}
