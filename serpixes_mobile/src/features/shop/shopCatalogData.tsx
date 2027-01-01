import React from 'react';
import Svg, { Circle, Defs, Ellipse, G, Polygon, RadialGradient, Stop } from 'react-native-svg';
import { UI_COLORS } from '../../shared/theme/tokens';

export interface AccessoryItem {
  id: string;
  name: string;
  shortDesc: string;
  priceGems: number;
  accentHex: string;
  free?: boolean;
  badgeText?: string;
}

export const BYTE_ACCESSORIES: AccessoryItem[] = [
  {
    id: 'acc_none',
    name: 'Clásico',
    shortDesc: 'Su gorrito original',
    priceGems: 0,
    accentHex: UI_COLORS.violetBright,
    free: true,
    badgeText: 'BASE',
  },
  {
    id: 'acc_shades',
    name: 'Lentes Pro',
    shortDesc: 'Estilo modo ninja',
    priceGems: 45,
    accentHex: UI_COLORS.cyan,
    badgeText: 'RARO',
  },
  {
    id: 'acc_scarf',
    name: 'Bufanda Dev',
    shortDesc: 'Rayas menta y violeta',
    priceGems: 55,
    accentHex: UI_COLORS.mintBright,
    badgeText: 'RARO',
  },
  {
    id: 'acc_headphones',
    name: 'Audífonos',
    shortDesc: 'Concentración total',
    priceGems: 65,
    accentHex: UI_COLORS.violetSoft,
    badgeText: 'ÉPICO',
  },
  {
    id: 'acc_monocle',
    name: 'Monóculo',
    shortDesc: 'Cazador de bugs',
    priceGems: 80,
    accentHex: UI_COLORS.yellowBright,
    badgeText: 'ÉPICO',
  },
  {
    id: 'acc_crown',
    name: 'Corona Real',
    shortDesc: 'Maestría absoluta',
    priceGems: 110,
    accentHex: UI_COLORS.yellowBright,
    badgeText: 'LEGENDARIO',
  },
];

export const AURA_CARD_META: Record<
  string,
  { subtitle: string; bgGlow: string; core: string; ring: string }
> = {
  aura_streak_fire: {
    subtitle: 'Llamas y chispas',
    bgGlow: 'rgba(255, 138, 0, 0.22)',
    core: UI_COLORS.yellow,
    ring: UI_COLORS.orange,
  },
  aura_emerald_code: {
    subtitle: 'Circuito neón',
    bgGlow: 'rgba(25, 227, 160, 0.20)',
    core: UI_COLORS.sky,
    ring: UI_COLORS.mint,
  },
  aura_galaxy_neon: {
    subtitle: 'Órbita cósmica',
    bgGlow: 'rgba(232, 121, 249, 0.22)',
    core: UI_COLORS.dangerBg,
    ring: UI_COLORS.fuchsia,
  },
  aura_gold_crown: {
    subtitle: 'Destellos reales',
    bgGlow: 'rgba(251, 191, 36, 0.22)',
    core: UI_COLORS.white,
    ring: UI_COLORS.gold,
  },
};

export function AuraMiniEmblem({ auraId }: { auraId: string }) {
  const meta = AURA_CARD_META[auraId] ?? AURA_CARD_META.aura_streak_fire;
  return (
    <Svg width={56} height={56} viewBox="0 0 64 64" fill="none">
      <Defs>
        <RadialGradient id={`mini_${auraId}`} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor={meta.core} stopOpacity="0.85" />
          <Stop offset="55%" stopColor={meta.ring} stopOpacity="0.45" />
          <Stop offset="100%" stopColor={meta.ring} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx="32" cy="32" r="30" fill={`url(#mini_${auraId})`} />
      {auraId === 'aura_streak_fire' && (
        <G>
          <Circle cx="32" cy="32" r="20" stroke={UI_COLORS.orange} strokeWidth="2.4" strokeDasharray="10 5" />
          <Circle cx="32" cy="12" r="3" fill={UI_COLORS.yellow} />
          <Circle cx="52" cy="32" r="2.5" fill={UI_COLORS.orange} />
          <Circle cx="32" cy="32" r="9" fill={UI_COLORS.orange} opacity={0.9} />
          <Circle cx="32" cy="30" r="4.5" fill={UI_COLORS.yellowSoft} />
        </G>
      )}
      {auraId === 'aura_emerald_code' && (
        <G>
          <Polygon
            points="32,10 51,21 51,43 32,54 13,43 13,21"
            stroke={UI_COLORS.mint}
            strokeWidth="2.4"
            fill="rgba(25,227,160,0.16)"
          />
          <Circle cx="32" cy="32" r="10" stroke={UI_COLORS.sky} strokeWidth="2" strokeDasharray="5 4" />
          <Circle cx="32" cy="10" r="2.8" fill={UI_COLORS.mintGlow} />
          <Circle cx="51" cy="43" r="2.8" fill={UI_COLORS.sky} />
          <Circle cx="13" cy="43" r="2.8" fill={UI_COLORS.mint} />
        </G>
      )}
      {auraId === 'aura_galaxy_neon' && (
        <G>
          <Ellipse cx="32" cy="32" rx="23" ry="13" stroke={UI_COLORS.fuchsia} strokeWidth="2.2" />
          <Ellipse cx="32" cy="32" rx="13" ry="23" stroke={UI_COLORS.sky} strokeWidth="2" strokeDasharray="6 4" />
          <Polygon points="32,18 35,28 45,32 35,36 32,46 29,36 19,32 29,28" fill={UI_COLORS.white} />
        </G>
      )}
      {auraId === 'aura_gold_crown' && (
        <G>
          <Circle cx="32" cy="32" r="20" stroke={UI_COLORS.gold} strokeWidth="2.4" />
          <Polygon points="32,11 35,25 49,32 35,39 32,53 29,39 15,32 29,25" fill={UI_COLORS.yellowSoft} />
          <Circle cx="32" cy="32" r="5" fill={UI_COLORS.white} />
        </G>
      )}
    </Svg>
  );
}
