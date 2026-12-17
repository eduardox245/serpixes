import { Code2, Cpu, Database, Globe, Terminal } from 'lucide-react';
import { Card } from '@/shared/components/Card';

const RUNNERS = [
  {
    name: 'JavaScript / TypeScript',
    engine: 'Web Worker aislado + transpilación rápida',
    icon: Code2,
  },
  {
    name: 'Python (offline)',
    engine: 'Pyodide (WebAssembly) en Worker con carga diferida',
    icon: Terminal,
  },
  {
    name: 'SQL',
    engine: 'sql.js en Web Worker con tablas de práctica',
    icon: Database,
  },
  {
    name: 'HTML y CSS',
    engine: 'Vista previa segura en iframe sandbox',
    icon: Globe,
  },
];

export function SandboxView() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-extrabold tracking-tight">Laboratorio libre</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Experimenta con código sin conexión. En escritorio carga Monaco Editor de forma diferida; en móvil utiliza un editor ligero táctil.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {RUNNERS.map((runner) => {
          const Icon = runner.icon;
          return (
            <Card key={runner.name} className="p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold">{runner.name}</h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{runner.engine}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-5 flex items-center gap-3 text-sm text-[var(--text-secondary)]">
        <Cpu className="w-5 h-5 text-[var(--brand-primary)] shrink-0" aria-hidden="true" />
        <span>
          Los motores locales intercambiables (`CodeRunner`) se activan en la Fase 3.
        </span>
      </Card>
    </div>
  );
}
