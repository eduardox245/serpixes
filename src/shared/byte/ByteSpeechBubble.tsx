import { useEffect, useState } from 'react';
import { useSettingsStore } from '@/core/store/useSettingsStore';

interface ByteSpeechBubbleProps {
  text: string;
  className?: string;
}

/**
 * Compact speech bubble with smooth typewriter reveal (respects reducedMotion).
 */
export function ByteSpeechBubble({ text, className = '' }: ByteSpeechBubbleProps) {
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const [visibleChars, setVisibleChars] = useState(text.length);

  useEffect(() => {
    const osReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || osReduced) {
      setVisibleChars(text.length);
      return;
    }

    setVisibleChars(0);
    let idx = 0;
    const id = window.setInterval(() => {
      idx += 1;
      setVisibleChars(idx);
      if (idx >= text.length) {
        window.clearInterval(id);
      }
    }, 24);

    return () => window.clearInterval(id);
  }, [text, reducedMotion]);

  return (
    <div
      className={[
        'relative px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--bg-surface-elevated)] border-2 border-[var(--brand-secondary)]/35 shadow-[var(--shadow-sm)] text-xs sm:text-sm font-extrabold text-[var(--text-primary)] leading-snug',
        className,
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      <span>{text.slice(0, visibleChars)}</span>
      {visibleChars < text.length && (
        <span
          className="inline-block w-1.5 h-3.5 ml-0.5 align-middle bg-[var(--brand-secondary)] animate-pulse"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
