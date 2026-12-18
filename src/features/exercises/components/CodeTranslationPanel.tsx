import { Languages } from 'lucide-react';
import type { CommentedExample } from '../schema';

interface CodeTranslationPanelProps {
  example: CommentedExample;
}

/**
 * "Mira cómo se traduce": 2-column line-by-line table pairing each line of code
 * on the left with its plain-Spanish translation on the right.
 */
export function CodeTranslationPanel({ example }: CodeTranslationPanelProps) {
  return (
    <div className="rounded-[18px] bg-[var(--bg-surface-elevated)] border-2 border-[var(--border-subtle)] overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center gap-2">
        <Languages className="w-4 h-4 text-[var(--brand-secondary)]" aria-hidden="true" />
        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
          Mira cómo se traduce · {example.title}
        </p>
      </div>

      <div className="divide-y divide-[var(--border-subtle)]">
        {example.lines.map((line, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3 px-4 py-2.5 items-center"
          >
            <code className="font-mono text-xs sm:text-sm font-bold px-2.5 py-1.5 rounded-[10px] bg-[#141830] text-[#F1F3FF] break-all">
              {line.code}
            </code>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-snug">
              → {line.explanation}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
