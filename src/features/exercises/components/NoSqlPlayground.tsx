import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  MockNoSqlRunner,
  type NoSqlDocument,
  type NoSqlQueryResult,
} from '@/core/runners/mockNoSql/mockNoSqlRunner';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

interface NoSqlPreset {
  label: string;
  query: string;
}

const NOSQL_PRESETS: NoSqlPreset[] = [
  {
    label: 'Ver productos',
    query: 'db.productos.find({})',
  },
  {
    label: 'Precio > 6 + proyección + sort',
    query:
      'db.productos.find({ precio: { $gt: 6 } }, { nombre: 1, precio: 1, _id: 0 }).sort({ precio: -1 }).limit(2)',
  },
  {
    label: 'Filtrar con $in',
    query: 'db.productos.find({ categoria: { $in: ["bebidas", "lacteos"] } })',
  },
  {
    label: 'Contar pedidos',
    query: 'db.pedidos.countDocuments({ distrito: "Miraflores" })',
  },
  {
    label: 'Insertar documento',
    query:
      'db.productos.insertOne({ nombre: "Miel de abeja", categoria: "dulces", precio: 18, stock: 5 })',
  },
  {
    label: 'Actualizar ($set y $inc)',
    query:
      'db.productos.updateOne({ nombre: "Pan francés" }, { $set: { precio: 0.5 }, $inc: { stock: -5 } })',
  },
  {
    label: 'Eliminar uno',
    query: 'db.productos.deleteOne({ _id: 2 })',
  },
];

export interface NoSqlPlaygroundProps {
  initialQuery?: string;
  compact?: boolean;
  resetKey?: string;
  disabled?: boolean;
  onResult?: (query: string, result: NoSqlQueryResult) => void;
}

export function NoSqlPlayground({
  initialQuery = 'db.productos.find({ categoria: "bebidas" })',
  compact = false,
  resetKey,
  disabled = false,
  onResult,
}: NoSqlPlaygroundProps) {
  const runnerRef = useRef<MockNoSqlRunner | null>(null);
  if (!runnerRef.current) {
    runnerRef.current = new MockNoSqlRunner();
  }

  const [query, setQuery] = useState(initialQuery);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<NoSqlQueryResult | null>(null);
  const [snapshot, setSnapshot] = useState<Record<string, NoSqlDocument[]>>({});
  const [activeCollection, setActiveCollection] = useState<string>('productos');
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void runnerRef.current?.getSnapshot().then((snap) => {
      if (active) setSnapshot(snap);
    });
    return () => {
      active = false;
      runnerRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (resetKey === undefined) return;
    setQuery(initialQuery);
    setResult(null);
    setResetNotice(null);
    void runnerRef.current?.reset().then((snap) => setSnapshot(snap));
  }, [resetKey, initialQuery]);

  const handleRun = async () => {
    if (isRunning || disabled || !runnerRef.current) return;
    setIsRunning(true);
    setResetNotice(null);
    try {
      const res = await runnerRef.current.execute(query);
      setResult(res);
      if (res.collectionsSnapshot) {
        setSnapshot(res.collectionsSnapshot);
      }
      onResult?.(query, res);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = async () => {
    if (!runnerRef.current) return;
    const snap = await runnerRef.current.reset();
    setSnapshot(snap);
    setResult(null);
    setResetNotice('Colecciones restauradas (5 productos y 3 pedidos).');
  };

  const collectionNames = Object.keys(snapshot);
  const visibleDocs = snapshot[activeCollection] ?? [];

  return (
    <div
      className="space-y-4 w-full max-w-full min-w-0"
      data-testid="nosql-playground"
    >
      {!compact && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-bold text-[var(--text-muted)]">
            <span>Simulador local NoSQL: Bodega y Delivery</span>
            <span>100 % offline · En memoria</span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Ejemplos rápidos de consultas NoSQL"
          >
            {NOSQL_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setQuery(preset.query);
                  setResetNotice(null);
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-extrabold bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Query Editor Card */}
      <Card className="p-3.5 sm:p-4 space-y-3 min-w-0">
        <label
          htmlFor={`nosql-query-${resetKey ?? 'sandbox'}`}
          className="block text-xs font-extrabold text-[var(--text-secondary)]"
        >
          Consulta NoSQL (`db.&lt;colección&gt;.&lt;método&gt;(...)`)
        </label>

        <textarea
          id={`nosql-query-${resetKey ?? 'sandbox'}`}
          aria-label="Consulta NoSQL"
          rows={compact ? 3 : 4}
          value={query}
          disabled={disabled}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='db.productos.find({ precio: { $gt: 5 } })'
          className="w-full min-w-0 p-3 rounded-[var(--radius-sm)] bg-[#0f172a] text-[#e2e8f0] border border-[var(--border-subtle)] font-mono text-xs leading-relaxed focus:outline-none focus:border-[var(--brand-primary)]"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="primary"
            size="sm"
            className="min-h-[48px]"
            disabled={isRunning || disabled}
            onClick={() => void handleRun()}
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>{isRunning ? 'Ejecutando...' : 'Ejecutar consulta'}</span>
          </Button>

          {!compact && (
            <Button
              variant="secondary"
              size="sm"
              className="min-h-[44px]"
              onClick={() => void handleReset()}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar colecciones</span>
            </Button>
          )}
        </div>
      </Card>

      {resetNotice && (
        <p className="text-xs font-bold text-[var(--text-secondary)] px-1" role="status">
          {resetNotice}
        </p>
      )}

      {/* Query Result Panel */}
      {result && (
        <Card
          className="p-3.5 sm:p-4 space-y-3 min-w-0 overflow-hidden"
          data-testid="nosql-result-panel"
          aria-live="polite"
        >
          <div
            className={[
              'p-3 rounded-[var(--radius-sm)] text-xs flex items-start gap-2 min-w-0',
              result.ok
                ? 'bg-[var(--semantic-success-soft)]/70 text-[var(--text-primary)]'
                : 'bg-[var(--semantic-danger-soft)]/70 text-[var(--text-primary)]',
            ].join(' ')}
          >
            {result.ok ? (
              <CheckCircle2
                className="w-4 h-4 text-[var(--semantic-success)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="w-4 h-4 text-[var(--semantic-danger)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            <div className="space-y-1 min-w-0 break-words">
              <p className="font-extrabold">
                {result.friendlyMessage} ({result.durationMs} ms)
              </p>
              {result.friendlyError && (
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {result.friendlyError}
                </p>
              )}
            </div>
          </div>

          {result.ok && (
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] font-extrabold text-[var(--text-muted)] uppercase tracking-wide">
                Resultado JSON
              </p>
              <pre className="p-3 rounded-[var(--radius-sm)] bg-[#0f172a] text-[#e2e8f0] font-mono text-xs overflow-x-auto max-h-60 whitespace-pre">
                {result.rawJson}
              </pre>
            </div>
          )}
        </Card>
      )}

      {/* Live Collections Inspector (Sandbox mode) */}
      {!compact && collectionNames.length > 0 && (
        <Card className="p-3.5 sm:p-4 space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--text-secondary)]">
              <Database className="w-4 h-4 text-[var(--brand-primary)]" aria-hidden="true" />
              <span>Colecciones en memoria</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {collectionNames.map((name) => {
                const active = name === activeCollection;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setActiveCollection(name)}
                    className={[
                      'min-h-[36px] px-2.5 py-1 rounded-full text-xs font-mono font-extrabold border cursor-pointer transition-colors',
                      active
                        ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                        : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                    ].join(' ')}
                  >
                    {name} ({snapshot[name]?.length ?? 0})
                  </button>
                );
              })}
            </div>
          </div>

          <pre className="p-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] font-mono text-[11px] overflow-x-auto max-h-56 whitespace-pre">
            {JSON.stringify(visibleDocs, null, 2)}
          </pre>
        </Card>
      )}
    </div>
  );
}
