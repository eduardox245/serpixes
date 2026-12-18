import { Crown, RotateCcw } from 'lucide-react';
import { isRealBillingEnabled } from '@/config/proConfig';
import {
  isEntitlementProActive,
  useEntitlementStore,
} from '@/core/store/useEntitlementStore';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { useToastStore } from '@/shared/components/useToastStore';

/**
 * Local developer/test-mode simulator for Serpixes Pro.
 * Automatically hidden when real billing (VITE_ENABLE_REAL_BILLING=true) is active in production.
 */
export function ProDevPanel() {
  const entitlement = useEntitlementStore();
  const pushToast = useToastStore((s) => s.push);

  if (!import.meta.env.DEV && isRealBillingEnabled()) {
    return null;
  }

  const proActive = isEntitlementProActive(entitlement);

  return (
    <Card className="p-4 space-y-3 border-2 border-dashed border-[var(--brand-secondary)]/50 bg-[var(--brand-secondary-soft)]/25">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-[var(--brand-secondary)]" aria-hidden="true" />
          <p className="text-xs font-extrabold text-[var(--text-primary)]">
            Simulador de Plan Pro (Modo Prueba)
          </p>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
          Estado: {entitlement.status} · {proActive ? 'PRO' : 'FREE'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            entitlement.simulatePurchase('pro_mensual');
            pushToast('Simulado: Pro Mensual activo.', 'success');
          }}
        >
          Simular Pro Mensual
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            entitlement.simulatePurchase('pro_anual');
            pushToast('Simulado: Pro Anual activo.', 'success');
          }}
        >
          Simular Pro Anual
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            entitlement.simulateCancel();
            pushToast('Simulado: cancelado (sigue activo hasta fecha fin).', 'info');
          }}
        >
          Simular Cancelación
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            entitlement.simulateGracePeriod();
            pushToast('Simulado: periodo de gracia.', 'warning');
          }}
        >
          Periodo de gracia
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            entitlement.simulateExpire();
            pushToast('Simulado: suscripción expirada (vuelve a Free).', 'info');
          }}
        >
          Simular Expiración
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            entitlement.resetToFree();
            pushToast('Restablecido a plan Free.', 'info');
          }}
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Free</span>
        </Button>
      </div>
    </Card>
  );
}
