import { lazy, Suspense, useEffect, useState } from 'react';
import {
  AlertCircle,
  Code2,
  Database,
  Globe,
  Loader2,
  Play,
  RotateCcw,
  Send,
  Server,
  Terminal,
} from 'lucide-react';
import { runCode, type CodeRunResult } from '@/core/runners';
import type { SupportedLanguage } from '@/features/exercises/schema';
import { InlineCodeText } from '@/features/exercises/components/InlineCodeText';
import { EditorSkeleton } from '@/shared/components/Skeleton';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';

const DesktopMonacoEditor = lazy(() => import('./DesktopMonacoEditor'));
const CodeMirrorEditor = lazy(() =>
  import('@/features/exercises/components/CodeMirrorEditor').then((m) => ({
    default: m.CodeMirrorEditor,
  }))
);
const HttpRequestPlayground = lazy(() =>
  import('@/features/exercises/components/HttpRequestPlayground').then((m) => ({
    default: m.HttpRequestPlayground,
  }))
);
const NoSqlPlayground = lazy(() =>
  import('@/features/exercises/components/NoSqlPlayground').then((m) => ({
    default: m.NoSqlPlayground,
  }))
);
const ExpressPlayground = lazy(() =>
  import('@/features/exercises/components/ExpressPlayground').then((m) => ({
    default: m.ExpressPlayground,
  }))
);

type SandboxLang = 'python' | 'javascript' | 'typescript' | 'sql' | 'html' | 'http' | 'nosql' | 'express';

const SANDBOX_LANGS: {
  id: SandboxLang;
  label: string;
  icon: typeof Terminal;
  starter: string;
}[] = [
  {
    id: 'python',
    label: 'Python',
    icon: Terminal,
    starter: 'nombre = "Mundo"\nprint(f"Hola, {nombre}")\n',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    icon: Code2,
    starter: 'const numeros = [2, 4, 6];\nconst suma = numeros.reduce((a, b) => a + b, 0);\nconsole.log("Total:", suma);\n',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    icon: Code2,
    starter: 'function saludar(nombre: string): string {\n  return `Hola, ${nombre}`;\n}\nconsole.log(saludar("TypeScript"));\n',
  },
  {
    id: 'sql',
    label: 'SQL',
    icon: Database,
    starter: 'SELECT nombre, curso, puntos\nFROM estudiantes\nWHERE puntos >= 80\nORDER BY puntos DESC;\n',
  },
  {
    id: 'html',
    label: 'HTML / CSS',
    icon: Globe,
    starter: '<style>\n  .tarjeta { padding: 16px; border-radius: 12px; background: #eff6ff; color: #1e3a8a; }\n</style>\n<div class="tarjeta">\n  <h2>Mi primera tarjeta</h2>\n  <p>Edita este HTML y presiona Ejecutar para verlo en vivo.</p>\n</div>\n',
  },
  {
    id: 'http',
    label: 'API REST (Mock)',
    icon: Send,
    starter: '',
  },
  {
    id: 'nosql',
    label: 'NoSQL (Mock)',
    icon: Database,
    starter: '',
  },
  {
    id: 'express',
    label: 'Express (Mock)',
    icon: Server,
    starter: '',
  },
];

export function SandboxView() {
  const [lang, setLang] = useState<SandboxLang>('javascript');
  const [codeByLang, setCodeByLang] = useState<Record<SandboxLang, string>>(() => ({
    python: SANDBOX_LANGS[0].starter,
    javascript: SANDBOX_LANGS[1].starter,
    typescript: SANDBOX_LANGS[2].starter,
    sql: SANDBOX_LANGS[3].starter,
    html: SANDBOX_LANGS[4].starter,
    http: '',
    nosql: '',
    express: '',
  }));
  const [isRunning, setIsRunning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [result, setResult] = useState<CodeRunResult | null>(null);
  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    const handleResize = () => setIsDesktopViewport(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentCode = codeByLang[lang];

  const handleRun = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setStatusMessage('Preparando entorno...');
    try {
      const runRes = await runCode({
        language: lang as SupportedLanguage,
        code: currentCode,
        onStatusChange: (_st, msg) => {
          if (msg) setStatusMessage(msg);
        },
      });
      setResult(runRes);
    } finally {
      setIsRunning(false);
      setStatusMessage(null);
    }
  };

  const handleReset = () => {
    const preset = SANDBOX_LANGS.find((l) => l.id === lang);
    if (!preset) return;
    setCodeByLang((prev) => ({ ...prev, [lang]: preset.starter }));
    setResult(null);
  };

  return (
    <div className="space-y-5">
      {/* Language selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {SANDBOX_LANGS.map((item) => {
          const Icon = item.icon;
          const active = item.id === lang;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setLang(item.id);
                setResult(null);
              }}
              className={[
                'shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-extrabold border-2 transition-colors cursor-pointer',
                active
                  ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
              ].join(' ')}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Visual HTTP & NoSQL Mock Client tabs */}
      {lang === 'http' ? (
        <Suspense fallback={<EditorSkeleton />}>
          <HttpRequestPlayground />
        </Suspense>
      ) : lang === 'nosql' ? (
        <Suspense fallback={<EditorSkeleton />}>
          <NoSqlPlayground />
        </Suspense>
      ) : lang === 'express' ? (
        <Suspense fallback={<EditorSkeleton />}>
          <ExpressPlayground />
        </Suspense>
      ) : (
        <>
          {/* Editor: Monaco lazy ONLY on desktop (>=1024px), CodeMirror 6 on mobile/tablet */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
              <span>
                Editor: {isDesktopViewport ? 'Monaco (escritorio)' : 'CodeMirror 6 (móvil)'}
              </span>
              <span>Aislado · Límite 4 s · Sin red</span>
            </div>

            {isDesktopViewport ? (
              <Suspense fallback={<EditorSkeleton />}>
                <DesktopMonacoEditor
                  value={currentCode}
                  onChange={(val) => setCodeByLang((prev) => ({ ...prev, [lang]: val }))}
                  language={lang}
                />
              </Suspense>
            ) : (
              <Suspense fallback={<EditorSkeleton />}>
                <CodeMirrorEditor
                  value={currentCode}
                  onChange={(val) => setCodeByLang((prev) => ({ ...prev, [lang]: val }))}
                  language={lang}
                  minHeight="220px"
                />
              </Suspense>
            )}
          </div>

          {/* Action bar */}
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              disabled={isRunning}
              onClick={() => {
                void handleRun();
              }}
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{statusMessage ?? 'Ejecutando...'}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Ejecutar</span>
                </>
              )}
            </Button>

            <Button variant="secondary" onClick={handleReset} disabled={isRunning}>
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Restablecer</span>
            </Button>
          </div>
        </>
      )}

      {/* Output / Error / HTML Preview */}
      {result && (
        <div className="space-y-3">
          {result.friendlyError && (
            <Card className="p-4 bg-[var(--semantic-danger-soft)] border-[var(--semantic-danger)]/40 flex items-start gap-3">
              <AlertCircle
                className="w-5 h-5 text-[var(--semantic-danger)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1 text-sm">
                <p className="font-extrabold text-[var(--semantic-danger)]">
                  Revisa tu código
                </p>
                <p className="font-bold text-[var(--text-primary)]">
                  <InlineCodeText text={result.friendlyError} />
                </p>
              </div>
            </Card>
          )}

          {result.htmlPreview ? (
            <Card className="overflow-hidden">
              <div className="px-4 py-2 bg-[var(--bg-surface-muted)] border-b border-[var(--border-subtle)] text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                Vista previa segura (iframe sandbox)
              </div>
              <iframe
                title="Vista previa HTML/CSS"
                sandbox="allow-scripts"
                srcDoc={result.htmlPreview}
                className="w-full h-56 bg-white border-0"
              />
            </Card>
          ) : (
            <Card className="overflow-hidden">
              <div className="px-4 py-2 bg-[var(--bg-surface-muted)] border-b border-[var(--border-subtle)] flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                <span>Salida ({result.durationMs} ms)</span>
                {result.truncated && <span>Salida truncada por límite</span>}
              </div>
              <pre className="p-4 text-sm font-mono whitespace-pre-wrap overflow-x-auto min-h-[64px]">
                {result.stdout || '(Sin salida en consola)'}
              </pre>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
