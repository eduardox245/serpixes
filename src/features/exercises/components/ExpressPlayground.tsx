import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Play,
  RotateCcw,
  Server,
} from 'lucide-react';
import {
  MockExpressRunner,
  type ExpressHttpMethod,
  type MockExpressRequest,
  type MockExpressRunResult,
} from '@/core/runners/mockExpress/mockExpressRunner';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

interface ExpressPreset {
  label: string;
  code: string;
  request: MockExpressRequest;
}

const EXPRESS_PRESETS: ExpressPreset[] = [
  {
    label: 'Ruta GET + JSON',
    code: `app.get('/api/saludo', (req, res) => {\n  const nombre = req.query.nombre || 'vecino';\n  res.json({ mensaje: 'Hola ' + nombre + ' desde la bodega' });\n});`,
    request: { method: 'GET', path: '/api/saludo?nombre=Rosa' },
  },
  {
    label: 'Parámetro :id',
    code: `const menu = { '1': 'Pan francés', '2': 'Café pasado' };\n\napp.get('/api/menu/:id', (req, res) => {\n  const item = menu[req.params.id];\n  if (!item) return res.status(404).json({ error: 'Plato no encontrado' });\n  res.json({ id: req.params.id, nombre: item });\n});`,
    request: { method: 'GET', path: '/api/menu/2' },
  },
  {
    label: 'POST + req.body',
    code: `app.use(express.json());\n\napp.post('/api/pedidos', (req, res) => {\n  if (!req.body || !req.body.cliente) {\n    return res.status(400).json({ error: 'Falta el cliente' });\n  }\n  res.status(201).json({ creado: true, cliente: req.body.cliente });\n});`,
    request: {
      method: 'POST',
      path: '/api/pedidos',
      body: '{"cliente":"Luis","total":14}',
    },
  },
  {
    label: 'Middleware + Error 4 args',
    code: `app.use((req, res, next) => {\n  res.set('X-Recepcion', 'Activa');\n  next();\n});\n\napp.get('/api/fallo', (req, res, next) => {\n  next(new Error('Sin stock disponible'));\n});\n\napp.use((err, req, res, next) => {\n  res.status(500).json({ atrapado: true, aviso: err.message });\n});`,
    request: { method: 'GET', path: '/api/fallo' },
  },
];

const METHODS: ExpressHttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export interface ExpressPlaygroundProps {
  initialCode?: string;
  fixedRequests?: MockExpressRequest[];
  compact?: boolean;
  resetKey?: string;
  disabled?: boolean;
  onResult?: (code: string, result: MockExpressRunResult) => void;
}

export function ExpressPlayground({
  initialCode = EXPRESS_PRESETS[0].code,
  fixedRequests,
  compact = false,
  resetKey,
  disabled = false,
  onResult,
}: ExpressPlaygroundProps) {
  const runnerRef = useRef<MockExpressRunner | null>(null);
  if (!runnerRef.current) {
    runnerRef.current = new MockExpressRunner();
  }

  const [code, setCode] = useState(initialCode);
  const [method, setMethod] = useState<ExpressHttpMethod>(
    EXPRESS_PRESETS[0].request.method
  );
  const [path, setPath] = useState(EXPRESS_PRESETS[0].request.path);
  const [bodyText, setBodyText] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<MockExpressRunResult | null>(null);

  useEffect(() => {
    return () => {
      runnerRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (resetKey === undefined) return;
    setCode(initialCode);
    setResult(null);
  }, [resetKey, initialCode]);

  const handleRun = async () => {
    if (isRunning || disabled || !runnerRef.current) return;
    setIsRunning(true);
    try {
      const reqs: MockExpressRequest[] =
        fixedRequests && fixedRequests.length > 0
          ? fixedRequests
          : [
              {
                method,
                path,
                body:
                  method === 'POST' || method === 'PUT' || method === 'PATCH'
                    ? bodyText
                    : undefined,
              },
            ];
      const runRes = await runnerRef.current.run(code, reqs);
      setResult(runRes);
      onResult?.(code, runRes);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setResult(null);
  };

  return (
    <div
      className="space-y-4 w-full max-w-full min-w-0"
      data-testid="express-playground"
    >
      {!compact && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-bold text-[var(--text-muted)]">
            <span>Simulador local de Express (sin red ni puertos)</span>
            <span>100 % offline · Límite 1.5 s</span>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Ejemplos rápidos de rutas Express"
          >
            {EXPRESS_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setCode(preset.code);
                  setMethod(preset.request.method);
                  setPath(preset.request.path);
                  setBodyText(
                    typeof preset.request.body === 'string'
                      ? preset.request.body
                      : ''
                  );
                  setResult(null);
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-extrabold bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Code Editor Card */}
      <Card className="p-3.5 sm:p-4 space-y-3 min-w-0">
        <label
          htmlFor={`express-code-${resetKey ?? 'sandbox'}`}
          className="block text-xs font-extrabold text-[var(--text-secondary)]"
        >
          Código de rutas Express (`app` y `express` ya están listos)
        </label>

        <textarea
          id={`express-code-${resetKey ?? 'sandbox'}`}
          aria-label="Código Express"
          rows={compact ? 6 : 8}
          value={code}
          disabled={disabled}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full min-w-0 p-3 rounded-[var(--radius-sm)] bg-[#0f172a] text-[#e2e8f0] border border-[var(--border-subtle)] font-mono text-xs leading-relaxed focus:outline-none focus:border-[var(--brand-primary)]"
        />

        {!compact && (
          <div className="space-y-2 pt-1 border-t border-[var(--border-subtle)]">
            <p className="text-xs font-extrabold text-[var(--text-secondary)]">
              Petición de prueba hacia tu `app`
            </p>
            <div className="flex flex-wrap gap-2">
              <select
                aria-label="Método HTTP de prueba"
                value={method}
                onChange={(e) => setMethod(e.target.value as ExpressHttpMethod)}
                className="min-h-[48px] px-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--text-primary)]"
              >
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <input
                type="text"
                aria-label="Ruta de prueba"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="/api/saludo"
                className="flex-1 min-w-[160px] min-h-[48px] px-3 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
              />
            </div>

            {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
              <textarea
                aria-label="Cuerpo JSON de prueba"
                rows={2}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder='{"nombre":"Miel","precio":18}'
                className="w-full min-w-0 p-2.5 rounded-[var(--radius-sm)] bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)]"
              />
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="primary"
            size="sm"
            className="min-h-[48px]"
            disabled={isRunning || disabled}
            onClick={() => void handleRun()}
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>
              {isRunning
                ? 'Probando rutas...'
                : compact
                ? 'Probar rutas'
                : 'Ejecutar petición'}
            </span>
          </Button>

          {!compact && (
            <Button
              variant="secondary"
              size="sm"
              className="min-h-[44px]"
              onClick={handleReset}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restaurar ejemplo</span>
            </Button>
          )}
        </div>
      </Card>

      {/* Result Panel */}
      {result && (
        <Card
          className="p-3.5 sm:p-4 space-y-3 min-w-0 overflow-hidden"
          data-testid="express-result-panel"
          aria-live="polite"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-extrabold">
              {result.ok ? (
                <CheckCircle2
                  className="w-4 h-4 text-[var(--semantic-success)] shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="w-4 h-4 text-[var(--semantic-error)] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span className="text-[var(--text-primary)]">
                {result.friendlyMessage}
              </span>
            </div>
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              {result.durationMs} ms
            </span>
          </div>

          {!result.ok && result.friendlyError && (
            <p className="text-xs font-bold text-[var(--semantic-error)] bg-[var(--semantic-error-soft)] p-3 rounded-[var(--radius-sm)] leading-relaxed">
              {result.friendlyError}
            </p>
          )}

          {result.ok && result.responses.length > 0 && (
            <div className="space-y-2.5">
              {result.responses.map((res, idx) => {
                const reqInfo =
                  fixedRequests && fixedRequests[idx]
                    ? fixedRequests[idx]
                    : { method, path };
                return (
                  <div
                    key={idx}
                    className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-mono font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
                        <Server className="w-3.5 h-3.5 text-[var(--brand-primary)]" aria-hidden="true" />
                        {reqInfo.method} {reqInfo.path}
                      </span>
                      <span
                        className={
                          res.status >= 200 && res.status < 300
                            ? 'text-[var(--semantic-success)]'
                            : 'text-[var(--semantic-error)]'
                        }
                      >
                        HTTP {res.status}
                      </span>
                    </div>
                    <pre className="p-2.5 rounded-[var(--radius-sm)] bg-[#0f172a] text-[#e2e8f0] font-mono text-[11px] overflow-x-auto max-h-[180px] whitespace-pre-wrap break-words">
                      {res.rawBody || '(sin cuerpo)'}
                    </pre>
                  </div>
                );
              })}
            </div>
          )}

          {result.logs.length > 0 && (
            <div className="text-xs font-mono bg-[var(--bg-surface-muted)] p-2.5 rounded-[var(--radius-sm)] text-[var(--text-secondary)]">
              <p className="font-extrabold mb-1 text-[var(--text-primary)]">
                Consola:
              </p>
              {result.logs.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
