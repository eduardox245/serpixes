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
    // El Claro del Nido: hatched mint-green eggshell in a woven woodland nest
    return (
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
        {/* Soft forest canopy glow */}
        <circle cx="40" cy="40" r="34" fill="#3DDC97" fillOpacity="0.18" />
        {/* Woodland leaves framing nest */}
        <path d="M12 52C12 36 22 26 32 30C26 42 22 50 18 56Z" fill="#48A878" stroke="#16382C" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M68 52C68 36 58 26 48 30C54 42 58 50 62 56Z" fill="#48A878" stroke="#16382C" strokeWidth="2.8" strokeLinejoin="round" />
        {/* Hatched mint-green egg */}
        <path d="M26 48C26 30 32 18 40 18C48 18 54 30 54 48Z" fill="#3DDC97" stroke="#16382C" strokeWidth="3.2" />
        <path d="M28 36L35 31L40 37L46 30L52 36" stroke="#16382C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="35" cy="27" rx="3" ry="5" fill="#C9FCE4" opacity="0.7" />
        {/* Woven twig nest */}
        <path d="M14 48C14 60 26 66 40 66C54 66 66 60 66 48C56 53 24 53 14 48Z" fill="#B5753C" stroke="#3B2312" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M22 57H58M28 62H52" stroke="#7A481E" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (unitId === 'fund-u2') {
    // El Puente del Arroyo: wooden plank bridge over woodland stream + ivy arch
    return (
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
        {/* Sparkling stream */}
        <path d="M8 58C24 50 56 50 72 58V68H8V58Z" fill="#5CB5F2" stroke="#18214A" strokeWidth="2.8" />
        {/* Stone sanctuary arch behind bridge */}
        <path d="M24 44V26C24 18 31 12 40 12C49 12 56 18 56 26V44" stroke="#DCE2D5" strokeWidth="9" strokeLinecap="round" />
        <path d="M24 44V26C24 18 31 12 40 12C49 12 56 18 56 26V44" stroke="#18214A" strokeWidth="2.8" strokeLinecap="round" />
        {/* Wooden plank footbridge */}
        <path d="M12 52C28 42 52 42 68 52L64 60C50 52 30 52 16 60Z" fill="#C98A4B" stroke="#2B1D14" strokeWidth="3" strokeLinejoin="round" />
        {/* Bridge posts & warm lantern */}
        <rect x="16" y="34" width="6" height="22" rx="2" fill="#9E622B" stroke="#2B1D14" strokeWidth="2.4" />
        <rect x="58" y="34" width="6" height="22" rx="2" fill="#9E622B" stroke="#2B1D14" strokeWidth="2.4" />
        <circle cx="61" cy="36" r="5" fill="#FFC93C" stroke="#8F4200" strokeWidth="2.2" />
      </svg>
    );
  }

  if (unitId === 'py-u1') {
    // La Selva del Templo: mossy stone pillar with glowing mint rune & jungle fern
    return (
      <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#15935F" fillOpacity="0.2" />
        {/* Jungle leaves */}
        <path d="M10 60C14 40 24 28 34 32C28 46 22 56 16 64Z" fill="#2CA36E" stroke="#123829" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M70 60C66 40 56 28 46 32C52 46 58 56 64 64Z" fill="#2CA36E" stroke="#123829" strokeWidth="2.8" strokeLinejoin="round" />
        {/* Mossy stone pillar */}
        <rect x="26" y="16" width="28" height="48" rx="6" fill="#D9CFA8" stroke="#18214A" strokeWidth="3.2" />
        <rect x="22" y="12" width="36" height="10" rx="4" fill="#E6DCB8" stroke="#18214A" strokeWidth="3" />
        {/* Glowing mint rune */}
        <path d="M40 29V49M34 35L40 41L46 35" stroke="#3DDC97" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // py-u2 & default: El Templo de la Serpiente Sabia (stepped pyramid + mint portal)
  return (
    <svg viewBox="0 0 80 80" width={size} height={size} fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="34" fill="#FF8A24" fillOpacity="0.18" />
      {/* Stepped temple tiers */}
      <rect x="10" y="52" width="60" height="14" rx="4" fill="#D9B87A" stroke="#2B1D14" strokeWidth="3" />
      <rect x="18" y="38" width="44" height="14" rx="4" fill="#E5C78E" stroke="#2B1D14" strokeWidth="3" />
      <rect x="26" y="24" width="28" height="14" rx="4" fill="#F0D8A8" stroke="#2B1D14" strokeWidth="3" />
      {/* Glowing mint temple archway */}
      <path d="M33 66V48C33 44 36 41 40 41C44 41 47 44 47 48V66H33Z" fill="#3DDC97" stroke="#123829" strokeWidth="2.8" />
      {/* Warm torch embers */}
      <circle cx="22" cy="48" r="4" fill="#FFC93C" />
      <circle cx="58" cy="48" r="4" fill="#FFC93C" />
    </svg>
  );
}
