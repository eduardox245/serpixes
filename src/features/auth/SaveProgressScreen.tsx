import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Cloud, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuthStore } from '@/core/store/useAuthStore';
import { useSettingsStore } from '@/core/store/useSettingsStore';
import { ByteSpeechBubble } from '@/shared/byte/ByteSpeechBubble';
import { Button } from '@/shared/components/Button';
import { Mascot } from '@/shared/components/Mascot';
import { GoogleSignInButton } from './GoogleSignInButton';

interface SaveProgressScreenProps {
  secondaryLabel?: string;
  onSkip: () => void;
  onSuccess?: () => void;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export function SaveProgressScreen({
  secondaryLabel = 'Más tarde',
  onSkip,
  onSuccess,
  title = 'Guarda tu progreso',
  subtitle = 'Conecta tu cuenta de Google para respaldar tus lecciones, rachas y continuar en cualquier dispositivo.',
  compact = false,
}: SaveProgressScreenProps) {
  const status = useAuthStore((s) => s.status);
  const error = useAuthStore((s) => s.error);
  const signInWithGoogle = useAuthStore((s) => s.signInWithGoogle);
  const clearError = useAuthStore((s) => s.clearError);
  const theme = useSettingsStore((s) => s.theme);
  const [celebrating, setCelebrating] = useState(false);

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const handleGoogleSignIn = async () => {
    clearError();
    const user = await signInWithGoogle();
    if (user) {
      setCelebrating(true);
      window.setTimeout(() => {
        onSuccess?.();
      }, 900);
    }
  };

  return (
    <div
      className={`${
        compact ? '' : 'w-full max-w-lg mx-auto'
      } rounded-[22px] overflow-hidden border-2 border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] shadow-[var(--shadow-lg)]`}
    >
      {/* Escena del Mundo de Byte (El Nido) con Byte protagonista */}
      <div className={`relative ${compact ? 'h-48' : 'h-56'} overflow-hidden bg-[#163630]`}>
        <img
          src={isDark ? './scenes/el-nido/nido-night.webp' : './scenes/el-nido/nido-day.webp'}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D191B]/30 via-transparent to-[var(--bg-surface-elevated)]"
        />

        {/* Insignia flotante de bóveda de progreso */}
        <motion.div
          animate={celebrating ? { y: -28, scale: 1.1, opacity: 0 } : { y: [0, -3, 0] }}
          transition={
            celebrating
              ? { duration: 0.7, ease: 'easeOut' }
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }
          className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-surface-elevated)]/95 border border-[var(--border-subtle)] text-[11px] font-extrabold text-[var(--brand-primary)] shadow-sm"
        >
          <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{celebrating ? '¡Subiendo a la nube!' : 'Respaldo seguro'}</span>
        </motion.div>

        {/* Byte grande y vivo con burbuja */}
        <div className="relative z-10 h-full flex flex-col items-center justify-end pt-9 pb-1 px-4">
          <div className="mb-0.5">
            <ByteSpeechBubble
              text={
                celebrating
                  ? '¡Genial! Tu progreso ya está protegido.'
                  : '¡Guardo tu mapa de progreso a salvo!'
              }
            />
          </div>
          <Mascot
            mood={celebrating ? 'celebrating' : status === 'loading' ? 'thinking' : 'greeting'}
            size={compact ? 108 : 128}
            followCursor
          />
        </div>
      </div>

      {/* Cuerpo */}
      <div className="p-6 space-y-5">
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {celebrating ? '¡Cuenta conectada!' : title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Ventajas claras en píldoras */}
        <div className="grid grid-cols-2 gap-2.5 text-left">
          <div className="p-3 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[var(--semantic-success)] shrink-0 mt-0.5" aria-hidden="true" />
            <span className="text-xs font-bold text-[var(--text-primary)] leading-snug">
              Funciona sin internet y sin perder nada
            </span>
          </div>
          <div className="p-3 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[var(--brand-secondary)] shrink-0 mt-0.5" aria-hidden="true" />
            <span className="text-xs font-bold text-[var(--text-primary)] leading-snug">
              Solo correo, nombre y foto de perfil
            </span>
          </div>
        </div>

        {/* Error amigable en español */}
        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-[14px] bg-[var(--semantic-danger-soft)] border border-[var(--semantic-danger)]/40 text-[var(--semantic-danger)] text-xs font-bold flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Botones */}
        <div className="space-y-2.5">
          <GoogleSignInButton
            onClick={() => void handleGoogleSignIn()}
            loading={status === 'loading'}
            disabled={celebrating}
          />
          <Button
            variant="ghost"
            fullWidth
            onClick={onSkip}
            disabled={status === 'loading' || celebrating}
          >
            {secondaryLabel}
          </Button>
        </div>

        {/* Nota breve de privacidad */}
        <p className="text-[11px] text-center text-[var(--text-muted)] leading-relaxed flex items-center justify-center gap-1.5 flex-wrap">
          <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>
            Sin anuncios ni rastreadores. Al continuar aceptas nuestra{' '}
            <a
              href="./politica-de-privacidad.html"
              target="_blank"
              rel="noreferrer"
              className="underline font-bold text-[var(--brand-primary)]"
            >
              Política de privacidad
            </a>{' '}
            y{' '}
            <a
              href="./terminos.html"
              target="_blank"
              rel="noreferrer"
              className="underline font-bold text-[var(--brand-primary)]"
            >
              Términos
            </a>
            .
          </span>
        </p>
      </div>
    </div>
  );
}
