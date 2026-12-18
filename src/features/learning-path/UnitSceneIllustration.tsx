interface UnitSceneIllustrationProps {
  unitId: string;
  size?: number;
}

/**
 * Everyday local scene illustrations matching Byte's visual language
 * (flat with soft volume, thick uniform outlines, Palette 3A accents):
 *  - fund-u1: Bodega de barrio (pan y monedas en soles)
 *  - fund-u2: Mototaxi y semáforo de decisiones
 *  - py-u1: Delivery y recibo en soles
 *  - py-u2: Chat familiar y presupuesto
 */
export function UnitSceneIllustration({
  unitId,
  size = 64,
}: UnitSceneIllustrationProps) {
  if (unitId === 'fund-u1') {
    // Bodega awning + bread basket + coin
    return (
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
        <rect x="10" y="30" width="60" height="40" rx="10" fill="#FFF3D6" stroke="#18214A" strokeWidth="3.2" />
        {/* Striped awning */}
        <path d="M8 32L14 14H66L72 32Z" fill="#FF8A24" stroke="#18214A" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M24 14L22 32M40 14V32M56 14L58 32" stroke="#FFF3D6" strokeWidth="4" />
        {/* Counter window */}
        <rect x="19" y="40" width="26" height="18" rx="5" fill="#EAF0FF" stroke="#18214A" strokeWidth="2.8" />
        {/* Warm bread bun */}
        <ellipse cx="32" cy="52" rx="8" ry="5" fill="#F2A600" stroke="#8F4200" strokeWidth="2.2" />
        {/* Coin S/ */}
        <circle cx="57" cy="52" r="9.5" fill="#FFC93C" stroke="#8F4200" strokeWidth="2.6" />
        <text x="52" y="56" fill="#2A1500" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">S/</text>
      </svg>
    );
  }

  if (unitId === 'fund-u2') {
    // Mototaxi + decision traffic light
    return (
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
        {/* Road shadow */}
        <ellipse cx="40" cy="67" rx="28" ry="5" fill="#12152A" fillOpacity="0.22" />
        {/* Mototaxi roof & cabin */}
        <path d="M16 46V30C16 24 21 20 28 20H50C57 20 62 25 64 34L66 46H16Z" fill="#3D8BFF" stroke="#18214A" strokeWidth="3.2" strokeLinejoin="round" />
        <rect x="24" y="27" width="18" height="13" rx="4" fill="#EAF0FF" stroke="#18214A" strokeWidth="2.5" />
        <path d="M14 46H66V56C66 58 64 60 62 60H18C16 60 14 58 14 56V46Z" fill="#FF8A24" stroke="#18214A" strokeWidth="3.2" />
        {/* Wheels */}
        <circle cx="24" cy="60" r="8" fill="#18214A" stroke="#EAF0FF" strokeWidth="2.5" />
        <circle cx="56" cy="60" r="8" fill="#18214A" stroke="#EAF0FF" strokeWidth="2.5" />
        {/* Mini green traffic light */}
        <circle cx="64" cy="18" r="7" fill="#34D399" stroke="#146E4A" strokeWidth="2.5" />
      </svg>
    );
  }

  if (unitId === 'py-u1') {
    // Delivery box + receipt
    return (
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
        <rect x="12" y="28" width="40" height="38" rx="8" fill="#FF8A24" stroke="#18214A" strokeWidth="3.2" />
        <path d="M12 40H52" stroke="#8F4200" strokeWidth="3" />
        <rect x="27" y="28" width="10" height="16" rx="2" fill="#FFC93C" stroke="#8F4200" strokeWidth="2.4" />
        {/* Floating receipt paper */}
        <rect x="42" y="14" width="26" height="34" rx="6" fill="#FFFFFF" stroke="#18214A" strokeWidth="3" />
        <path d="M48 24H62M48 31H60M48 38H56" stroke="#6A4FE8" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  // py-u2 & default: Chat bubbles + budget coins
  return (
    <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
      <rect x="10" y="14" width="44" height="28" rx="11" fill="#34D399" stroke="#146E4A" strokeWidth="3.2" />
      <path d="M20 26H42M20 33H34" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="26" y="38" width="44" height="28" rx="11" fill="#FFFFFF" stroke="#18214A" strokeWidth="3.2" />
      <path d="M36 49H56M36 56H48" stroke="#7C63FF" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="62" cy="22" r="9" fill="#FFC93C" stroke="#8F4200" strokeWidth="2.6" />
      <text x="57" y="26" fill="#2A1500" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">S/</text>
    </svg>
  );
}
