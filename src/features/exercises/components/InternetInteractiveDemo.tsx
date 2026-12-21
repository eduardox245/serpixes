import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Eye,
  Globe,
  Lock,
  LockOpen,
  Mail,
  RotateCcw,
  Send,
  Server,
  Smartphone,
} from 'lucide-react';
import type { InteractiveDemoId } from '../schema';
import { soundEngine } from '@/shared/audio/soundEngine';

interface InternetInteractiveDemoProps {
  demoId: InteractiveDemoId;
}

const PACKET_PRESETS = [
  { id: 'bodega', label: 'Pedido de bodega', parts: ['3 panes', '1 leche', 'S/ 12'] },
  { id: 'saludo', label: 'Mensaje familiar', parts: ['Hola', 'llego en', '10 min'] },
];

function PacketsDemo() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const preset = PACKET_PRESETS[presetIdx];

  const stepLabels = [
    'Tu mensaje está completo en tu celular, listo para salir.',
    '1. Se divide en 3 sobres numerados (paquetes) para viajar ligero.',
    '2. Cada sobre toma la ruta más libre y pueden llegar en desorden.',
    '3. El destino lee los números (1/3, 2/3, 3/3) y arma el mensaje intacto.',
  ];

  const handleNext = () => {
    soundEngine.tap();
    setStep((s) => (s < 3 ? ((s + 1) as 0 | 1 | 2 | 3) : 0));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PACKET_PRESETS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              soundEngine.tap();
              setPresetIdx(i);
              setStep(0);
            }}
            className={[
              'min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer border',
              presetIdx === i
                ? 'bg-[var(--brand-primary-soft)] text-[var(--trail-progress)] border-[var(--trail-progress)]'
                : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
            ].join(' ')}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Visual stage */}
      <div className="rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-[var(--trail-progress)]" aria-hidden="true" />
            Tu celular
          </span>
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Paso {step} de 3
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Server className="w-4 h-4 text-[var(--brand-secondary)]" aria-hidden="true" />
            Destino
          </span>
        </div>

        <div className="min-h-[82px] flex flex-wrap items-center justify-center gap-2.5 py-2">
          {step === 0 && (
            <div className="px-4 py-2.5 rounded-xl bg-[var(--bg-surface)] border-2 border-[var(--trail-progress)] text-sm font-extrabold text-[var(--text-primary)]">
              &ldquo;{preset.parts.join(' · ')}&rdquo;
            </div>
          )}

          {step === 1 &&
            preset.parts.map((part, idx) => (
              <div
                key={part}
                className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border-2 border-[var(--trail-progress)] flex items-center gap-2 text-xs font-extrabold"
              >
                <Mail className="w-4 h-4 text-[var(--trail-progress)] shrink-0" aria-hidden="true" />
                <span>
                  Sobre {idx + 1}/3: <code className="font-mono">{part}</code>
                </span>
              </div>
            ))}

          {step === 2 &&
            [1, 2, 0].map((origIdx, routeIdx) => (
              <div
                key={origIdx}
                className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-dashed border-[var(--accent-warm)] flex flex-col items-center text-xs font-bold"
              >
                <span className="text-[10px] uppercase text-[var(--text-muted)]">
                  Ruta {String.fromCharCode(65 + routeIdx)}
                </span>
                <span className="font-extrabold text-[var(--text-primary)]">
                  Sobre {origIdx + 1}/3 · {preset.parts[origIdx]}
                </span>
              </div>
            ))}

          {step === 3 && (
            <div className="px-4 py-2.5 rounded-xl bg-[var(--semantic-success-soft)] border-2 border-[var(--trail-progress)] text-sm font-extrabold text-[var(--text-primary)]">
              Armado en orden: &ldquo;{preset.parts.join(' · ')}&rdquo;
            </div>
          )}
        </div>

        <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-snug">
          {stepLabels[step]}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleNext}
          className="min-h-[48px] flex-1 px-4 py-2 rounded-[14px] bg-[var(--trail-progress)] text-white border-b-[4px] border-[var(--trail-progress-depth)] active:translate-y-[2px] active:border-b-[2px] text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {step === 3 ? (
            <>
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Probar otra vez</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{step === 0 ? 'Dividir en sobres' : 'Siguiente paso'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

const DNS_ENTRIES = [
  { domain: 'bodega-don-pepe.pe', ip: '198.51.100.24', place: 'Tienda del barrio' },
  { domain: 'recetas-casa.org', ip: '203.0.113.18', place: 'Recetario web' },
  { domain: 'buses-lima.pe', ip: '192.0.2.77', place: 'Horarios de rutas' },
  { domain: 'no-existe.xyz', ip: null, place: 'Dominio sin registrar' },
];

function DnsDemo() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const entry = DNS_ENTRIES[selectedIdx];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {DNS_ENTRIES.map((item, idx) => (
          <button
            key={item.domain}
            type="button"
            onClick={() => {
              soundEngine.tap();
              setSelectedIdx(idx);
            }}
            className={[
              'min-h-[48px] px-3 py-2 rounded-xl text-left border transition-colors cursor-pointer',
              selectedIdx === idx
                ? 'bg-[var(--brand-primary-soft)] border-[var(--trail-progress)] text-[var(--text-primary)]'
                : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
            ].join(' ')}
          >
            <span className="block font-mono text-xs font-extrabold">{item.domain}</span>
            <span className="block text-[11px] font-semibold opacity-80">{item.place}</span>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted)] block">
            Tú escribes el nombre
          </span>
          <code className="font-mono text-sm font-extrabold text-[var(--text-primary)]">
            {entry.domain}
          </code>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-extrabold text-[var(--trail-progress)]">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Agenda DNS</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </div>

        <div className="text-center sm:text-right">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted)] block">
            Dirección IP encontrada
          </span>
          {entry.ip ? (
            <code className="font-mono text-sm font-extrabold text-[var(--trail-progress)]">
              {entry.ip}
            </code>
          ) : (
            <span className="text-xs font-extrabold text-[var(--semantic-error)]">
              No existe en la agenda
            </span>
          )}
        </div>
      </div>

      <p className="text-xs font-semibold text-[var(--text-secondary)] leading-snug">
        {entry.ip
          ? `Tu navegador busca "${entry.domain}" en la agenda DNS y conecta con el servidor ${entry.ip}.`
          : 'Si escribes mal un dominio, la agenda DNS no encuentra ninguna IP y la página no abre.'}
      </p>
    </div>
  );
}

function HttpsDemo() {
  const [secure, setSecure] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            setSecure(false);
          }}
          aria-pressed={!secure}
          className={[
            'min-h-[48px] px-3 py-2 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border cursor-pointer transition-colors',
            !secure
              ? 'bg-[var(--semantic-error)]/15 border-[var(--semantic-error)] text-[var(--semantic-error)]'
              : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
          ].join(' ')}
        >
          <LockOpen className="w-4 h-4" aria-hidden="true" />
          <span>HTTP (sin candado)</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.tap();
            setSecure(true);
          }}
          aria-pressed={secure}
          className={[
            'min-h-[48px] px-3 py-2 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 border cursor-pointer transition-colors',
            secure
              ? 'bg-[var(--brand-primary-soft)] border-[var(--trail-progress)] text-[var(--trail-progress)]'
              : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)]',
          ].join(' ')}
        >
          <Lock className="w-4 h-4" aria-hidden="true" />
          <span>HTTPS (con candado)</span>
        </button>
      </div>

      <div className="rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <span className={secure ? 'text-[var(--trail-progress)]' : 'text-[var(--semantic-error)]'}>
            {secure ? 'https://mi-bodega.pe/pagar' : 'http://mi-bodega.pe/pagar'}
          </span>
          {secure ? (
            <Lock className="w-3.5 h-3.5 text-[var(--trail-progress)]" aria-hidden="true" />
          ) : (
            <LockOpen className="w-3.5 h-3.5 text-[var(--semantic-error)]" aria-hidden="true" />
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-muted)] block">
              Lo que tú envías
            </span>
            <code className="font-mono text-xs font-extrabold text-[var(--text-primary)]">
              clave = &quot;sol2026&quot;
            </code>
          </div>

          <div
            className={[
              'p-3 rounded-xl border space-y-1',
              secure
                ? 'bg-[var(--semantic-success-soft)] border-[var(--trail-progress)]'
                : 'bg-[var(--semantic-error)]/10 border-[var(--semantic-error)]',
            ].join(' ')}
          >
            <span className="text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 text-[var(--text-secondary)]">
              <Eye className="w-3 h-3" aria-hidden="true" />
              Lo que ve un curioso en Wi-Fi
            </span>
            <code className="font-mono text-xs font-extrabold block text-[var(--text-primary)]">
              {secure ? '9f#k2!xQ8@m7$pL' : 'clave = "sol2026"'}
            </code>
          </div>
        </div>

        <p className="text-xs font-semibold text-[var(--text-primary)] leading-snug">
          {secure
            ? 'Con HTTPS el sobre viaja sellado y revuelto. Solo el servidor destino puede abrirlo.'
            : 'Con HTTP el mensaje viaja como una postal abierta: cualquiera en la misma red puede leerlo.'}
        </p>
      </div>
    </div>
  );
}

export function InternetInteractiveDemo({ demoId }: InternetInteractiveDemoProps) {
  const titleMap: Record<InteractiveDemoId, string> = {
    internet_packets: 'Prueba en vivo: cómo viajan los paquetes',
    internet_dns: 'Prueba en vivo: traductor de nombres DNS',
    internet_https: 'Prueba en vivo: HTTP abierto vs HTTPS sellado',
  };

  return (
    <section
      aria-label={titleMap[demoId]}
      className="rounded-[20px] bg-[var(--bg-surface)] border-2 border-[var(--border-subtle)] p-4 sm:p-5 space-y-3"
    >
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-[var(--trail-progress)] shrink-0" aria-hidden="true" />
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
          {titleMap[demoId]}
        </h2>
      </div>

      {demoId === 'internet_packets' && <PacketsDemo />}
      {demoId === 'internet_dns' && <DnsDemo />}
      {demoId === 'internet_https' && <HttpsDemo />}
    </section>
  );
}

export default InternetInteractiveDemo;
