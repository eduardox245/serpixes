export type ThemeMode = 'light' | 'dark';

export interface SelvaPalette {
  mode: ThemeMode;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderStrong: string;
  text: string;
  textMuted: string;
  // Boton y acento principal (contraste AA >= 4.5:1 con onPrimary)
  primary: string;
  primaryBright: string;
  primaryShadow: string;
  onPrimary: string;
  // Acento azul cielo (gemas / seleccion)
  sky: string;
  skyBright: string;
  skyShadow: string;
  skyBg: string;
  onSky: string;
  // Racha naranja mango
  streak: string;
  streakText: string;
  streakBg: string;
  // Combo / cofre violeta uva
  combo: string;
  comboShadow: string;
  comboBg: string;
  onCombo: string;
  // Estados feedback
  success: string;
  successBg: string;
  danger: string;
  dangerShadow: string;
  dangerBg: string;
  onDanger: string;
  // Bloque de codigo
  codeBg: string;
  codeBorder: string;
  codeText: string;
  codeKeyword: string;
  codeNumber: string;
  codeFn: string;
  // Escenario del Rastro de Byte (bioma base)
  sceneSkyTop: string;
  sceneSkyBottom: string;
  sceneHillBack: string;
  sceneHillFront: string;
  trailPath: string;
  trailDash: string;
  trackBg: string;
  // 4 biomas por unidad (todos con contraste AA)
  biomes: Array<{
    bg: string;
    hillBack: string;
    hillFront: string;
    accent: string;
    trail: string;
    dash: string;
  }>;
}

export const LIGHT_PALETTE: SelvaPalette = {
  mode: 'light',
  bg: '#F2F8FD',
  surface: '#FFFFFF',
  surfaceAlt: '#EAF2FB',
  border: '#DCE6F4',
  borderStrong: '#C5D4EB',
  text: '#1E2440',
  textMuted: '#667091',
  primary: '#18C97E',
  primaryBright: '#2EE086',
  primaryShadow: '#0E9F60',
  onPrimary: '#FFFFFF',
  sky: '#6366F1',
  skyBright: '#818CF8',
  skyShadow: '#4338CA',
  skyBg: '#EEF0FF',
  onSky: '#FFFFFF',
  streak: '#FF8A3D',
  streakText: '#C2590A',
  streakBg: '#FFF3EB',
  combo: '#7C5CFF',
  comboShadow: '#5B3FD9',
  comboBg: '#F1ECFF',
  onCombo: '#FFFFFF',
  success: '#18C97E',
  successBg: '#E3FBF0',
  danger: '#F43F5E',
  dangerShadow: '#BE123C',
  dangerBg: '#FFE8EC',
  onDanger: '#FFFFFF',
  codeBg: '#1F2340',
  codeBorder: '#353B66',
  codeText: '#F8FAFF',
  codeKeyword: '#C084FC',
  codeNumber: '#FBBF24',
  codeFn: '#34D399',
  sceneSkyTop: '#EAF5FF',
  sceneSkyBottom: '#F2F8FD',
  sceneHillBack: '#DCEEFF',
  sceneHillFront: '#CBE4FF',
  trailPath: '#DCE6F4',
  trailDash: '#8FA6CC',
  trackBg: '#E2ECF8',
  biomes: [
    {
      // Unidad 1: Cielo Cobalto (azul estudio limpio, sin verde)
      bg: '#EFF6FF',
      hillBack: '#DBEAFE',
      hillFront: '#BFDBFE',
      accent: '#1D4ED8',
      trail: '#FFFFFF',
      dash: '#93C5FD',
    },
    {
      // Unidad 2: Atardecer Coral (cálido artesanal)
      bg: '#FFF7ED',
      hillBack: '#FFEDD5',
      hillFront: '#FED7AA',
      accent: '#E11D48',
      trail: '#FFFBEB',
      dash: '#FB923C',
    },
    {
      // Unidad 3: Cumbre Índigo (lavanda-índigo)
      bg: '#EEF2FF',
      hillBack: '#E0E7FF',
      hillFront: '#C7D2FE',
      accent: '#4F46E5',
      trail: '#FFFFFF',
      dash: '#818CF8',
    },
    {
      // Unidad 4: Horizonte Ámbar (dorado suave)
      bg: '#FFFBEB',
      hillBack: '#FEF3C7',
      hillFront: '#FDE68A',
      accent: '#B45309',
      trail: '#FFFFFF',
      dash: '#F59E0B',
    },
  ],
};

export const DARK_PALETTE: SelvaPalette = {
  mode: 'dark',
  bg: '#191A36',
  surface: '#25264B',
  surfaceAlt: '#2F315E',
  border: '#3B3D70',
  borderStrong: '#4D508C',
  text: '#F8FAFF',
  textMuted: '#A5AED1',
  primary: '#2EE086',
  primaryBright: '#54EE9E',
  primaryShadow: '#16A35B',
  onPrimary: '#06331B',
  sky: '#7C6CF6',
  skyBright: '#9B8EFA',
  skyShadow: '#5445C9',
  skyBg: '#2B2B5C',
  onSky: '#FFFFFF',
  streak: '#FF9F43',
  streakText: '#FDE68A',
  streakBg: '#332824',
  combo: '#9B8EFA',
  comboShadow: '#6353D4',
  comboBg: '#2D2B5E',
  onCombo: '#FFFFFF',
  success: '#2EE086',
  successBg: '#183633',
  danger: '#FB7185',
  dangerShadow: '#BE123C',
  dangerBg: '#382032',
  onDanger: '#FFFFFF',
  codeBg: '#13142B',
  codeBorder: '#353766',
  codeText: '#F8FAFF',
  codeKeyword: '#C4B5FD',
  codeNumber: '#FCD34D',
  codeFn: '#4ADE80',
  sceneSkyTop: '#1E1F42',
  sceneSkyBottom: '#191A36',
  sceneHillBack: '#25264B',
  sceneHillFront: '#2E305D',
  trailPath: '#3B3D70',
  trailDash: '#7C6CF6',
  trackBg: '#313361',
  biomes: [
    {
      // Unidad 1 oscuro: Noche Cobalto
      bg: '#0E1730',
      hillBack: '#142246',
      hillFront: '#1B2D5C',
      accent: '#60A5FA',
      trail: '#1E3468',
      dash: '#60A5FA',
    },
    {
      // Unidad 2 oscuro: Noche Índigo Coral
      bg: '#161333',
      hillBack: '#211B4A',
      hillFront: '#2E2363',
      accent: '#FB7185',
      trail: '#2F2564',
      dash: '#FB923C',
    },
    {
      // Unidad 3 oscuro: Galaxia Violeta
      bg: '#18142E',
      hillBack: '#231D45',
      hillFront: '#30275E',
      accent: '#A78BFA',
      trail: '#2C2354',
      dash: '#818CF8',
    },
    {
      // Unidad 4 oscuro: Ámbar Nocturno
      bg: '#231A10',
      hillBack: '#332515',
      hillFront: '#45311B',
      accent: '#FBBF24',
      trail: '#3D2C18',
      dash: '#F59E0B',
    },
  ],
};

export const RADIUS = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const TOUCH_MIN = 48;

export type ThemeSkinId = 'obsidian' | 'crimson' | 'matrix' | 'royal_gold' | 'cyber_cyan';

export interface ThemeSkinDef {
  id: ThemeSkinId;
  name: string;
  subtitle: string;
  previewBg: string;
  previewCard: string;
  previewAccent: string;
  priceGems: number;
  proOnly?: boolean;
}

export const THEME_SKIN_CATALOG: ThemeSkinDef[] = [
  {
    id: 'obsidian',
    name: 'Obsidiana',
    subtitle: 'Negro profundo + menta y violeta',
    previewBg: '#0A0B10',
    previewCard: '#13151F',
    previewAccent: '#7C4DFF',
    priceGems: 0,
  },
  {
    id: 'crimson',
    name: 'Carmesí Neón',
    subtitle: 'Rubí oscuro + coral eléctrico',
    previewBg: '#10080C',
    previewCard: '#1B1016',
    previewAccent: '#FF3366',
    priceGems: 75,
  },
  {
    id: 'matrix',
    name: 'Esmeralda Matrix',
    subtitle: 'Consola hacker verde fósforo',
    previewBg: '#060E0A',
    previewCard: '#0E1C15',
    previewAccent: '#00FF88',
    priceGems: 85,
  },
  {
    id: 'cyber_cyan',
    name: 'Ciberpunk Cian',
    subtitle: 'Azul abisal + cian y magenta',
    previewBg: '#060D16',
    previewCard: '#0F1A29',
    previewAccent: '#00E5FF',
    priceGems: 95,
  },
  {
    id: 'royal_gold',
    name: 'Oro Real',
    subtitle: 'Ébano cálido + oro brillante',
    previewBg: '#0E0B06',
    previewCard: '#1B160D',
    previewAccent: '#FFE600',
    priceGems: 120,
    proOnly: true,
  },
];

export function getDarkPaletteForSkin(skin: ThemeSkinId): SelvaPalette {
  switch (skin) {
    case 'crimson':
      return {
        ...DARK_PALETTE,
        bg: '#10080C',
        surface: '#1B1016',
        surfaceAlt: '#261720',
        border: '#3C2230',
        borderStrong: '#563044',
        sky: '#FF3366',
        skyBright: '#FF5C85',
        skyShadow: '#BE123C',
        skyBg: '#361322',
        primary: '#FF9600',
        primaryBright: '#FBBF24',
        primaryShadow: '#B45309',
        trailDash: '#FF3366',
        trackBg: '#2E1A25',
        codeBg: '#120A0E',
      };
    case 'matrix':
      return {
        ...DARK_PALETTE,
        bg: '#060E0A',
        surface: '#0E1C15',
        surfaceAlt: '#162920',
        border: '#214032',
        borderStrong: '#2F5C47',
        primary: '#00FF88',
        primaryBright: '#4DFFA6',
        primaryShadow: '#059669',
        sky: '#00E5A0',
        skyBright: '#34F5B5',
        skyShadow: '#047857',
        skyBg: '#0E2E22',
        trailDash: '#00FF88',
        trackBg: '#193226',
        codeBg: '#08120D',
      };
    case 'cyber_cyan':
      return {
        ...DARK_PALETTE,
        bg: '#060D16',
        surface: '#0F1A29',
        surfaceAlt: '#17263B',
        border: '#223854',
        borderStrong: '#304E75',
        primary: '#00E5FF',
        primaryBright: '#5CEEFF',
        primaryShadow: '#0284C7',
        sky: '#0EA5E9',
        skyBright: '#38BDF8',
        skyShadow: '#0369A1',
        skyBg: '#102A42',
        combo: '#E879F9',
        trailDash: '#00E5FF',
        trackBg: '#192B42',
        codeBg: '#08111D',
      };
    case 'royal_gold':
      return {
        ...DARK_PALETTE,
        bg: '#0E0B06',
        surface: '#1B160D',
        surfaceAlt: '#282114',
        border: '#3F3420',
        borderStrong: '#5B4B2E',
        primary: '#FFE600',
        primaryBright: '#FEF08A',
        primaryShadow: '#B45309',
        onPrimary: '#141007',
        sky: '#F59E0B',
        skyBright: '#FBBF24',
        skyShadow: '#B45309',
        skyBg: '#33260F',
        trailDash: '#FFE600',
        trackBg: '#2F2617',
        codeBg: '#120E08',
      };
    default:
      return DARK_PALETTE;
  }
}
