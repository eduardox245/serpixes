import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  KeyRound,
  Plus,
  RotateCcw,
  Send,
  Trash2,
  WifiOff,
} from 'lucide-react';
import {
  DEMO_AUTH_TOKEN,
  MockHttpRunner,
  SUPPORTED_HTTP_METHODS,
  type HttpMethod,
  type MockHttpRequest,
  type MockHttpResponse,
} from '@/core/runners/mockHttp/mockHttpRunner';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

interface HeaderRow {
  id: number;
  key: string;
  value: string;
}

interface PresetRequest {
  label: string;
  method: HttpMethod;
  path: string;
  headers: { key: string; value: string }[];
  body: string;
}

const PRESETS: PresetRequest[] = [
  {
    label: 'Listar productos',
    method: 'GET',
    path: '/api/productos',
    headers: [],
    body: '',
  },
  {
    label: 'Filtrar bebidas',
    method: 'GET',
    path: '/api/productos?categoria=bebidas',
    headers: [],
    body: '',
  },
  {
    label: 'Paginar (pág. 2)',
    method: 'GET',
    path: '/api/productos?page=2&limit=2',
    headers: [],
    body: '',
  },
  {
    label: 'Crear producto',
    method: 'POST',
    path: '/api/productos',
    headers: [{ key: 'Content-Type', value: 'application/json' }],
    body: '{\n  "nombre": "Queso fresco",\n  "categoria": "lacteos",\n  "precio": 9.5,\n  "stock": 12\n}',
  },
  {
    label: 'Actualizar precio',
    method: 'PATCH',
    path: '/api/productos/1',
    headers: [{ key: 'Content-Type', value: 'application/json' }],
    body: '{\n  "precio": 0.5\n}',
  },
  {
    label: 'Protegida (401/200)',
    method: 'GET',
    path: '/api/pedidos',
    headers: [],
    body: '',
  },
  {
    label: 'Sin permiso (403)',
    method: 'GET',
    path: '/api/admin/caja',
    headers: [{ key: 'Authorization', value: `Bearer ${DEMO_AUTH_TOKEN}` }],
    body: '',
  },
  {
    label: 'Límite (429)',
    method: 'GET',
    path: '/api/limite-demo',
    headers: [],
    body: '',
  },
  {
    label: 'Eliminar #2',
    method: 'DELETE',
    path: '/api/productos/2',
    headers: [],
    body: '',
  },
];

const METHOD_COLORS: Record<HttpMethod, string> = {
  GET: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40',
  POST: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40',
  PUT: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40',
  PATCH: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/40',
  DELETE: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/40',
};

function statusBadgeStyle(status: number): string {
  if (status >= 200 && status < 300) {
    return 'bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] border-[var(--semantic-success)]/40';
  }
  if (status >= 400 && status < 500) {
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40';
  }
  return 'bg-[var(--semantic-danger-soft)] text-[var(--semantic-danger)] border-[var(--semantic-danger)]/40';
}

export interface HttpRequestPlaygroundProps {
  initialMethod?: HttpMethod;
  initialPath?: string;
  initialHeaders?: Record<string, string>;
  initialBody?: string;
  /** Compact mode hides Sandbox presets & network simulation switches for inline lesson exercises */
  compact?: boolean;
  /** Changing resetKey resets the in-memory mock server and form state */
  resetKey?: string;
  disabled?: boolean;
  onResult?: (request: MockHttpRequest, response: MockHttpResponse) => void;
  onResponse?: (response: MockHttpResponse) => void;
}

function toHeaderRows(
  initialHeaders?: Record<string, string>,
  fallbackContentType = true
): HeaderRow[] {
  if (initialHeaders) {
    return Object.entries(initialHeaders).map(([key, value], idx) => ({
      id: idx + 1,
      key,
      value,
    }));
  }
  return fallbackContentType
    ? [{ id: 1, key: 'Content-Type', value: 'application/json' }]
    : [];
}

export function HttpRequestPlayground({
  initialMethod = 'GET',
  initialPath = '/api/productos',
  initialHeaders,
  initialBody = '',
  compact = false,
  resetKey,
  disabled = false,
  onResult,
  onResponse,
}: HttpRequestPlaygroundProps) {
  const runnerRef = useRef<MockHttpRunner | null>(null);
  if (!runnerRef.current) {
    runnerRef.current = new MockHttpRunner();
  }

  useEffect(() => {
    return () => {
      runnerRef.current?.dispose();
    };
  }, []);

  const [method, setMethod] = useState<HttpMethod>(initialMethod);
  const [path, setPath] = useState(initialPath);
  const [headers, setHeaders] = useState<HeaderRow[]>(() =>
    toHeaderRows(initialHeaders, !compact)
  );
  const [body, setBody] = useState(initialBody);
  const [simulateDelay, setSimulateDelay] = useState(false);
  const [simulateTimeout, setSimulateTimeout] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [response, setResponse] = useState<MockHttpResponse | null>(null);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const nextRowId = useRef(100);

  // Reset server & form when switching exercise
  useEffect(() => {
    if (resetKey === undefined) return;
    setMethod(initialMethod);
    setPath(initialPath);
    setHeaders(toHeaderRows(initialHeaders, !compact));
    setBody(initialBody);
    setResponse(null);
    setResetNotice(null);
    void runnerRef.current?.reset();
  }, [resetKey, initialMethod, initialPath, initialHeaders, initialBody, compact]);

  const hasBody = method === 'POST' || method === 'PUT' || method === 'PATCH';

  const hasAuthHeader = useMemo(
    () => headers.some((h) => h.key.trim().toLowerCase() === 'authorization'),
    [headers]
  );

  const hasContentTypeHeader = useMemo(
    () => headers.some((h) => h.key.trim().toLowerCase() === 'content-type'),
    [headers]
  );

  const applyPreset = (preset: PresetRequest) => {
    setMethod(preset.method);
    setPath(preset.path);
    setHeaders(
      preset.headers.map((h) => ({
        id: nextRowId.current++,
        key: h.key,
        value: h.value,
      }))
    );
    setBody(preset.body);
    setResetNotice(null);
  };

  const toggleAuthHeader = () => {
    if (hasAuthHeader) {
      setHeaders((prev) =>
        prev.filter((h) => h.key.trim().toLowerCase() !== 'authorization')
      );
    } else {
      setHeaders((prev) => [
        ...prev,
        {
          id: nextRowId.current++,
          key: 'Authorization',
          value: `Bearer ${DEMO_AUTH_TOKEN}`,
        },
      ]);
    }
  };

  const toggleContentTypeHeader = () => {
    if (hasContentTypeHeader) {
      setHeaders((prev) =>
        prev.filter((h) => h.key.trim().toLowerCase() !== 'content-type')
      );
    } else {
      setHeaders((prev) => [
        ...prev,
        {
          id: nextRowId.current++,
          key: 'Content-Type',
          value: 'application/json',
        },
      ]);
    }
  };

  const addHeaderRow = () => {
    setHeaders((prev) => [
      ...prev,
      { id: nextRowId.current++, key: '', value: '' },
    ]);
  };

  const updateHeaderRow = (id: number, field: 'key' | 'value', val: string) => {
    setHeaders((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: val } : row))
    );
  };

  const removeHeaderRow = (id: number) => {
    setHeaders((prev) => prev.filter((row) => row.id !== id));
  };

  const handleSend = async () => {
    if (isSending || disabled || !runnerRef.current) return;
    setIsSending(true);
    setResetNotice(null);
    try {
      const headerMap: Record<string, string> = {};
      for (const row of headers) {
        const k = row.key.trim();
        if (k) headerMap[k] = row.value;
      }

      const req: MockHttpRequest = {
        method,
        path,
        headers: headerMap,
        body: hasBody ? body : undefined,
        delayMs: simulateDelay ? 800 : undefined,
        simulateTimeout: simulateTimeout || undefined,
      };

      const res = await runnerRef.current.send(req);
      setResponse(res);
      onResponse?.(res);
      onResult?.(req, res);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetServer = async () => {
    if (!runnerRef.current) return;
    await runnerRef.current.reset();
    setResponse(null);
    setResetNotice('Datos restaurados al estado inicial (4 productos, 1 pedido y 1 mototaxi).');
  };

  return (
    <div
      className="space-y-4 w-full max-w-full min-w-0"
      data-testid="http-request-playground"
    >
      {/* Presets & network toggles (Sandbox mode) */}
      {!compact && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-bold text-[var(--text-muted)]">
            <span>Servidor simulado local: Bodega y Mototaxi API</span>
            <span>100 % offline · Sin internet</span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Ejemplos rápidos de peticiones"
          >
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset)}
                className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-extrabold bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer transition-colors"
              >
                <span className="font-mono mr-1">{preset.method}</span>
                {preset.label}
              </button>
            ))}
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Simulación de red"
          >
            <button
              type="button"
              role="switch"
              aria-checked={simulateDelay}
              onClick={() => setSimulateDelay((v) => !v)}
              className={[
                'min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer transition-colors',
                simulateDelay
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Simular demora (800 ms)</span>
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={simulateTimeout}
              onClick={() => setSimulateTimeout((v) => !v)}
              className={[
                'min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border cursor-pointer transition-colors',
                simulateTimeout
                  ? 'bg-[var(--semantic-danger-soft)] text-[var(--semantic-danger)] border-[var(--semantic-danger)]/40'
                  : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
              ].join(' ')}
            >
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Simular timeout</span>
            </button>
          </div>
        </div>
      )}

      {/* Request form: 48px touch targets, zero overflow at 360px */}
      <Card className="p-3.5 sm:p-4 space-y-4 min-w-0">
        <div className="flex flex-col sm:flex-row gap-2 min-w-0">
          <select
            aria-label="Método HTTP"
            value={method}
            disabled={disabled}
            onChange={(e) => setMethod(e.target.value as HttpMethod)}
            className={[
              'min-h-[48px] px-3 py-2 rounded-[var(--radius-sm)] border-2 text-xs font-mono font-extrabold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]',
              METHOD_COLORS[method],
            ].join(' ')}
          >
            {SUPPORTED_HTTP_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <input
            type="text"
            aria-label="Ruta de la petición"
            value={path}
            disabled={disabled}
            onChange={(e) => setPath(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                void handleSend();
              }
            }}
            placeholder="/api/productos"
            className="min-h-[48px] min-w-0 flex-1 px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand-primary)]"
          />

          <Button
            variant="primary"
            size="sm"
            className="min-h-[48px] shrink-0"
            onClick={() => void handleSend()}
            disabled={isSending || disabled}
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{isSending ? 'Enviando...' : 'Enviar'}</span>
          </Button>
        </div>

        {/* Headers editor */}
        <div className="space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-extrabold text-[var(--text-secondary)]">
              Cabeceras ({headers.length})
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={disabled}
                onClick={toggleContentTypeHeader}
                className={[
                  'min-h-[40px] inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold border cursor-pointer transition-colors',
                  hasContentTypeHeader
                    ? 'bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] border-[var(--semantic-success)]/40'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                ].join(' ')}
              >
                <span>{hasContentTypeHeader ? 'JSON ✓' : '+ Content-Type JSON'}</span>
              </button>

              <button
                type="button"
                disabled={disabled}
                onClick={toggleAuthHeader}
                className={[
                  'min-h-[40px] inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold border cursor-pointer transition-colors',
                  hasAuthHeader
                    ? 'bg-[var(--semantic-success-soft)] text-[var(--semantic-success)] border-[var(--semantic-success)]/40'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
                ].join(' ')}
              >
                <KeyRound className="w-3 h-3" aria-hidden="true" />
                <span>{hasAuthHeader ? 'Token demo ✓' : '+ Token demo'}</span>
              </button>

              <button
                type="button"
                disabled={disabled}
                onClick={addHeaderRow}
                className="min-h-[40px] inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer hover:text-[var(--text-primary)]"
              >
                <Plus className="w-3 h-3" aria-hidden="true" />
                <span>Cabecera</span>
              </button>
            </div>
          </div>

          {headers.length > 0 && (
            <div className="space-y-2">
              {headers.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 min-w-0"
                >
                  <input
                    type="text"
                    aria-label="Nombre de cabecera"
                    value={row.key}
                    disabled={disabled}
                    onChange={(e) => updateHeaderRow(row.id, 'key', e.target.value)}
                    placeholder="Ej. Content-Type"
                    className="min-h-[44px] min-w-0 sm:w-[40%] px-2.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
                  />
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    <input
                      type="text"
                      aria-label="Valor de cabecera"
                      value={row.value}
                      disabled={disabled}
                      onChange={(e) => updateHeaderRow(row.id, 'value', e.target.value)}
                      placeholder="Ej. application/json"
                      className="min-h-[44px] min-w-0 flex-1 px-2.5 py-1.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      disabled={disabled}
                      aria-label="Quitar cabecera"
                      onClick={() => removeHeaderRow(row.id)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:text-[var(--semantic-danger)] hover:bg-[var(--bg-surface-muted)] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Body editor */}
        <div className="space-y-1.5 min-w-0">
          <label
            htmlFor={`http-body-${resetKey ?? 'sandbox'}`}
            className="block text-xs font-extrabold text-[var(--text-secondary)]"
          >
            Cuerpo (JSON)
          </label>
          {hasBody ? (
            <textarea
              id={`http-body-${resetKey ?? 'sandbox'}`}
              aria-label="Cuerpo JSON de la petición"
              rows={compact ? 4 : 5}
              value={body}
              disabled={disabled}
              onChange={(e) => setBody(e.target.value)}
              placeholder='{"nombre": "Té verde", "precio": 4.5}'
              className="w-full min-w-0 p-3 rounded-[var(--radius-sm)] bg-[#0f172a] text-[#e2e8f0] border border-[var(--border-subtle)] font-mono text-xs leading-relaxed focus:outline-none focus:border-[var(--brand-primary)]"
            />
          ) : (
            <p className="text-xs text-[var(--text-muted)] bg-[var(--bg-surface-muted)] px-3 py-2.5 rounded-[var(--radius-sm)] leading-relaxed">
              Las peticiones <code className="font-mono font-bold">{method}</code> no envían cuerpo JSON. Cambia el método a <code className="font-mono font-bold">POST</code>, <code className="font-mono font-bold">PUT</code> o <code className="font-mono font-bold">PATCH</code> para enviar datos.
            </p>
          )}
        </div>

        {!compact && (
          <div className="flex justify-end">
            <Button
              variant="secondary"
              size="sm"
              className="min-h-[44px]"
              onClick={() => void handleResetServer()}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar datos del servidor</span>
            </Button>
          </div>
        )}
      </Card>

      {resetNotice && (
        <p className="text-xs font-bold text-[var(--text-secondary)] px-1" role="status">
          {resetNotice}
        </p>
      )}

      {/* Response Panel */}
      {response && (
        <Card
          className="p-3.5 sm:p-4 space-y-3 min-w-0 overflow-hidden"
          data-testid="http-response-panel"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={[
                  'px-2.5 py-1 rounded-full text-xs font-mono font-extrabold border',
                  statusBadgeStyle(response.status),
                ].join(' ')}
              >
                {response.timedOut
                  ? 'TIMEOUT'
                  : `${response.status} ${response.statusText}`}
              </span>
              <span className="text-xs font-bold text-[var(--text-muted)]">
                {response.durationMs} ms
              </span>
            </div>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              {response.headers['x-request-id']}
            </span>
          </div>

          <div
            className={[
              'p-3 rounded-[var(--radius-sm)] text-xs flex items-start gap-2 min-w-0',
              response.ok
                ? 'bg-[var(--semantic-success-soft)]/70 text-[var(--text-primary)]'
                : 'bg-[var(--semantic-danger-soft)]/70 text-[var(--text-primary)]',
            ].join(' ')}
          >
            {response.ok ? (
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
              <p className="font-extrabold">{response.friendlyMessage}</p>
              {response.friendlyError && (
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {response.friendlyError}
                </p>
              )}
            </div>
          </div>

          {!compact && (
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] font-extrabold text-[var(--text-muted)] uppercase tracking-wide">
                Cabeceras de respuesta
              </p>
              <div className="p-2.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] font-mono text-[11px] text-[var(--text-secondary)] space-y-0.5 overflow-x-auto">
                {Object.entries(response.headers).map(([k, v]) => (
                  <div key={k} className="break-all">
                    <span className="font-bold text-[var(--text-primary)]">{k}:</span> {v}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-1 min-w-0">
            <p className="text-[11px] font-extrabold text-[var(--text-muted)] uppercase tracking-wide">
              Cuerpo de respuesta
            </p>
            <pre className="p-3 rounded-[var(--radius-sm)] bg-[#0f172a] text-[#e2e8f0] font-mono text-xs overflow-x-auto max-h-60 whitespace-pre">
              {response.rawBody ||
                (response.timedOut
                  ? '(Sin respuesta — la conexión tardó demasiado)'
                  : '(Sin cuerpo — 204 No Content)')}
            </pre>
          </div>
        </Card>
      )}
    </div>
  );
}
