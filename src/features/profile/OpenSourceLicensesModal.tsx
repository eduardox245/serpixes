import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Search } from 'lucide-react';
import { Modal } from '@/shared/components/Modal';
import {
  OPEN_SOURCE_LICENSES,
  type LicenseCategory,
} from '@/core/licenses/openSourceLicenses.generated';

interface OpenSourceLicensesModalProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORY_TABS: { id: 'all' | LicenseCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'codigo', label: 'Código' },
  { id: 'tipografia', label: 'Tipografías' },
  { id: 'asset', label: 'Recursos y assets' },
];

export function OpenSourceLicensesModal({
  open,
  onClose,
}: OpenSourceLicensesModalProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | LicenseCategory>('all');
  const [expandedName, setExpandedName] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_SOURCE_LICENSES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.license.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Licencias de código abierto y recursos"
    >
      <div className="space-y-4">
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Serpixes incluye {OPEN_SOURCE_LICENSES.length} avisos de bibliotecas de código abierto, tipografías (SIL OFL 1.1) y recursos visuales/sonoros. El archivo completo también se distribuye en{' '}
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

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={[
                  'px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer transition-colors',
                  active
                    ? 'bg-[var(--brand-primary)] text-[var(--brand-primary-text)]'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                ].join(' ')}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar paquete, tipografía o licencia..."
            aria-label="Buscar licencia de código abierto"
            className="w-full pl-9 pr-3 py-2 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-primary)]"
          />
        </div>

        <div className="max-h-[48vh] overflow-y-auto space-y-2 pr-1">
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
              No se encontraron elementos que coincidan con "{query}".
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
