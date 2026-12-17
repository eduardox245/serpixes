import { Fragment } from 'react';

interface InlineCodeTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose with inline `code` spans highlighted cleanly as monospace pills.
 */
export function InlineCodeText({ text, className = '' }: InlineCodeTextProps) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="mx-0.5 px-1.5 py-0.5 rounded-[6px] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border border-[var(--brand-primary)]/20 text-[0.9em] font-bold"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </span>
  );
}
