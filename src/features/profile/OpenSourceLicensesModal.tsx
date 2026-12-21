import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Search } from 'lucide-react';
import { Modal } from '@/shared/components/Modal';
import { OPEN_SOURCE_LICENSES } from '@/core/licenses/openSourceLicenses.generated';

interface OpenSourceLicensesModalProps {
  open: boolean;
  onClose: () => void;
}

export function OpenSourceLicensesModal({
  open,
  onClose,
}: OpenSourceLicensesModalProps) {
  const [query, setQuery] = useState('');
  const [expandedName, setExpandedName] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return OPEN_SOURCE_LICENSES;
    return OPEN_SOURCE_LICENSES.filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.license.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Licencias de código abierto"
    >
      <div className="space-y-4">
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Serpixes utiliza {OPEN_SOURCE_LICENSES.length} bibliotecas de código abierto (incluyendo TypeScript, Pyodide, sql.js, CodeMirror, Firebase, Capacitor y Electron). El archivo completo también se incluye en{' '}
          <a
            href="./LICENSES.txt"
            target="_blank"
            rel="noreferrer"
            className="font-extrabold text-[var(--brand-primary)] underline"
          >
            LICENSES.txt
          </a>
          .
        </p>

        <div className="relative">
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar paquete o licencia (ej. typescript, MIT)..."
            aria-label="Buscar licencia de código abierto"
            className="w-full pl-9 pr-3 py-2 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-primary)]"
          />
        </div>

        <div className="max-h-[52vh] overflow-y-auto space-y-2 pr-1">
          {filtered.map((entry) => {
            const isOpen = expandedName === entry.name;
            return (
              <div
                key={entry.name}
                className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedName(isOpen ? null : entry.name)
                  }
                  aria-expanded={isOpen}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[var(--bg-surface-muted)] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <FileText
                        className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-extrabold text-[var(--text-primary)] truncate">
                        {entry.name}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        v{entry.version}
                      </span>
                    </div>
                    {entry.copyright && (
                      <p className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                        {entry.copyright}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {entry.license}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3 pt-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-2">
                    {entry.url && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-bold text-[var(--brand-primary)] underline break-all"
                      >
                        {entry.url}
                      </a>
                    )}
                    <pre className="text-[10px] leading-relaxed font-mono text-[var(--text-secondary)] whitespace-pre-wrap break-words max-h-48 overflow-y-auto p-2.5 rounded bg-[var(--bg-surface-muted)]">
                      {entry.licenseText}
                    </pre>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <p className="text-xs text-center text-[var(--text-muted)] py-6">
              No se encontraron paquetes que coincidan con "{query}".
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
