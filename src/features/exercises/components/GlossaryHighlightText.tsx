import { useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { GlossaryTerm } from '../schema';

interface GlossaryHighlightTextProps {
  text: string;
  terms?: GlossaryTerm[];
  className?: string;
}

/**
 * Renders plain-Spanish prose while turning any glossary term into a tappable
 * button that reveals its brief plain-Spanish definition + example inline.
 */
export function GlossaryHighlightText({
  text,
  terms = [],
  className,
}: GlossaryHighlightTextProps) {
  const [selected, setSelected] = useState<GlossaryTerm | null>(null);

  if (!terms.length) {
    return <p className={className}>{text}</p>;
  }

  const escaped = terms
    .map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <div className="space-y-2">
      <p className={className}>
        {parts.map((part, idx) => {
          const match = terms.find((t) => t.term.toLowerCase() === part.toLowerCase());
          if (!match) return <span key={idx}>{part}</span>;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected((cur) => (cur?.term === match.term ? null : match))}
              className="inline font-extrabold text-[var(--brand-secondary)] underline decoration-dotted decoration-2 underline-offset-4 hover:opacity-80 cursor-pointer min-h-0 px-0.5"
            >
              {part}
            </button>
          );
        })}
      </p>

      {selected && (
        <div
          role="note"
          className="p-3 rounded-[14px] bg-[var(--brand-secondary-soft)] border border-[var(--brand-secondary)]/30 text-xs sm:text-sm space-y-1"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-extrabold text-[var(--brand-secondary)] inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{selected.term}</span>
            </span>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Cerrar definición"
              className="p-1 min-h-0 rounded-full hover:bg-black/10 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="font-semibold text-[var(--text-primary)]">{selected.simpleDefinition}</p>
          <p className="font-mono text-xs text-[var(--text-secondary)]">
            Ejemplo: {selected.example}
          </p>
        </div>
      )}
    </div>
  );
}
