export type SceneThemeId =
  | 'bodega'
  | 'mototaxi'
  | 'delivery'
  | 'chat'
  | 'web'
  | 'studio'
  | 'archivo'
  | 'correo';

export interface ScenePalette {
  skyTop: string;
  skyBottom: string;
  hillBack: string;
  hillFront: string;
  groundFill: string;
  dirtBorder: string;
  dirtFill: string;
  dirtDash: string;
  nextGroundFill: string;
}

export interface SceneConfig {
  themeId: SceneThemeId;
  nextSceneLabel: string;
  accentDepth: string;
  light: ScenePalette;
  dark: ScenePalette;
}

const SCENE_PALETTES: Record<SceneThemeId, { light: ScenePalette; dark: ScenePalette }> = {
  bodega: {
    light: {
      skyTop: '#C4DCFF',
      skyBottom: '#EAF4FF',
      hillBack: '#A8E4B6',
      hillFront: '#85D59B',
      groundFill: '#DCF0C9',
      dirtBorder: '#9B764F',
      dirtFill: '#ECCFA5',
      dirtDash: '#FFF5DF',
      nextGroundFill: '#CBE5D4',
    },
    dark: {
      skyTop: '#181A38',
      skyBottom: '#2C2358',
      hillBack: '#202B48',
      hillFront: '#19223B',
      groundFill: '#221E3D',
      dirtBorder: '#141126',
      dirtFill: '#453A68',
      dirtDash: '#9888CC',
      nextGroundFill: '#1B1A33',
    },
  },
  mototaxi: {
    light: {
      skyTop: '#B8DCFF',
      skyBottom: '#E6F3FF',
      hillBack: '#9CD4EC',
      hillFront: '#7CC2E0',
      groundFill: '#DCE7F3',
      dirtBorder: '#697894',
      dirtFill: '#BFCBE0',
      dirtDash: '#FFFFFF',
      nextGroundFill: '#CFE8DC',
    },
    dark: {
      skyTop: '#131936',
      skyBottom: '#1F2C5C',
      hillBack: '#19274A',
      hillFront: '#141E3A',
      groundFill: '#1A203B',
      dirtBorder: '#0F1326',
      dirtFill: '#333F69',
      dirtDash: '#8EA6E0',
      nextGroundFill: '#162836',
    },
  },
  delivery: {
    light: {
      skyTop: '#C7F0DF',
      skyBottom: '#ECFBF3',
      hillBack: '#9CE0B6',
      hillFront: '#7AD19D',
      groundFill: '#D9F2DC',
      dirtBorder: '#8E6D49',
      dirtFill: '#E8CBA0',
      dirtDash: '#FFF6E3',
      nextGroundFill: '#F5E4CA',
    },
    dark: {
      skyTop: '#112529',
      skyBottom: '#1C3B3F',
      hillBack: '#173332',
      hillFront: '#122829',
      groundFill: '#18292E',
      dirtBorder: '#0D191D',
      dirtFill: '#324B4F',
      dirtDash: '#88C9B8',
      nextGroundFill: '#292130',
    },
  },
  chat: {
    light: {
      skyTop: '#FFE0C2',
      skyBottom: '#FFF3E4',
      hillBack: '#F6C99E',
      hillFront: '#EDB37E',
      groundFill: '#F7E7D2',
      dirtBorder: '#9A6B46',
      dirtFill: '#E5BE92',
      dirtDash: '#FFF6E8',
      nextGroundFill: '#E2E4F8',
    },
    dark: {
      skyTop: '#241833',
      skyBottom: '#3D2448',
      hillBack: '#2F1F40',
      hillFront: '#251836',
      groundFill: '#271D38',
      dirtBorder: '#171024',
      dirtFill: '#4B365E',
      dirtDash: '#E8A878',
      nextGroundFill: '#1C1E3B',
    },
  },
  web: {
    light: {
      skyTop: '#FFF0B8',
      skyBottom: '#FFF9E2',
      hillBack: '#F5DA82',
      hillFront: '#E8C564',
      groundFill: '#F7EED0',
      dirtBorder: '#997A3D',
      dirtFill: '#E8D29B',
      dirtDash: '#FFFDF2',
      nextGroundFill: '#E5E9FA',
    },
    dark: {
      skyTop: '#241F1A',
      skyBottom: '#382F22',
      hillBack: '#2C261E',
      hillFront: '#221E18',
      groundFill: '#24201C',
      dirtBorder: '#15120F',
      dirtFill: '#4A4031',
      dirtDash: '#F2C96B',
      nextGroundFill: '#1D1E36',
    },
  },
  studio: {
    light: {
      skyTop: '#FFD9C8',
      skyBottom: '#FFF0E8',
      hillBack: '#F5B89E',
      hillFront: '#EB9D7D',
      groundFill: '#F9E4DA',
      dirtBorder: '#9C624A',
      dirtFill: '#EBC2AE',
      dirtDash: '#FFF7F2',
      nextGroundFill: '#E4ECFA',
    },
    dark: {
      skyTop: '#291923',
      skyBottom: '#422531',
      hillBack: '#331E2A',
      hillFront: '#271721',
      groundFill: '#281A24',
      dirtBorder: '#170E14',
      dirtFill: '#4F3342',
      dirtDash: '#F5A082',
      nextGroundFill: '#1B1F38',
    },
  },
  archivo: {
    light: {
      skyTop: '#C9E1FF',
      skyBottom: '#EDF5FF',
      hillBack: '#A7C8F5',
      hillFront: '#88B3EB',
      groundFill: '#DFEBFA',
      dirtBorder: '#5E7599',
      dirtFill: '#C2D5EE',
      dirtDash: '#FFFFFF',
      nextGroundFill: '#E4E2FA',
    },
    dark: {
      skyTop: '#141C33',
      skyBottom: '#1E2D52',
      hillBack: '#182545',
      hillFront: '#131D36',
      groundFill: '#182038',
      dirtBorder: '#0E1424',
      dirtFill: '#31426B',
      dirtDash: '#8FB4F0',
      nextGroundFill: '#1B1C38',
    },
  },
  correo: {
    light: {
      skyTop: '#D4D9FF',
      skyBottom: '#EFF1FF',
      hillBack: '#B4BCFA',
      hillFront: '#96A0F2',
      groundFill: '#E4E7FA',
      dirtBorder: '#5B6299',
      dirtFill: '#C7CCF2',
      dirtDash: '#FFFFFF',
      nextGroundFill: '#E0F2EA',
    },
    dark: {
      skyTop: '#171936',
      skyBottom: '#262959',
      hillBack: '#1F224A',
      hillFront: '#181B3B',
      groundFill: '#1D2040',
      dirtBorder: '#111329',
      dirtFill: '#3A3E70',
      dirtDash: '#9EA6F2',
      nextGroundFill: '#182436',
    },
  },
};

export function getSceneConfig(unitId: string, courseId: string): SceneConfig {
  if (unitId === 'fund-u1') {
    return {
      themeId: 'bodega',
      nextSceneLabel: 'Siguiente escena · Unidad 2: Parada de Mototaxis',
      accentDepth: '#4930B8',
      ...SCENE_PALETTES.bodega,
    };
  }
  if (unitId === 'fund-u2') {
    return {
      themeId: 'mototaxi',
      nextSceneLabel: '¡Fin de Fundamentos! Siguiente curso · Python: Mercado y Delivery',
      accentDepth: '#174EB0',
      ...SCENE_PALETTES.mototaxi,
    };
  }
  if (unitId === 'py-u1') {
    return {
      themeId: 'delivery',
      nextSceneLabel: 'Siguiente escena · Unidad 2: Café y Chat del Barrio',
      accentDepth: '#0A6E48',
      ...SCENE_PALETTES.delivery,
    };
  }
  if (unitId === 'py-u2') {
    return {
      themeId: 'chat',
      nextSceneLabel: '¡Unidad completada! Explora los próximos cursos',
      accentDepth: '#9C4400',
      ...SCENE_PALETTES.chat,
    };
  }
  if (courseId === 'javascript') {
    return {
      themeId: 'web',
      nextSceneLabel: 'Siguiente parada · JavaScript interactivo',
      accentDepth: '#9E6200',
      ...SCENE_PALETTES.web,
    };
  }
  if (courseId === 'html-css') {
    return {
      themeId: 'studio',
      nextSceneLabel: 'Siguiente parada · Diseño web adaptable',
      accentDepth: '#A84B00',
      ...SCENE_PALETTES.studio,
    };
  }
  if (courseId === 'sql') {
    return {
      themeId: 'archivo',
      nextSceneLabel: 'Siguiente parada · Consultas y tablas SQL',
      accentDepth: '#174EB0',
      ...SCENE_PALETTES.archivo,
    };
  }
  if (courseId === 'apis-rest') {
    return {
      themeId: 'correo',
      nextSceneLabel: 'Siguiente parada · Peticiones y respuestas JSON',
      accentDepth: '#2F3DB5',
      ...SCENE_PALETTES.correo,
    };
  }
  return {
    themeId: 'bodega',
    nextSceneLabel: 'Siguiente parada en tu ruta',
    accentDepth: '#4930B8',
    ...SCENE_PALETTES.bodega,
  };
}

/** Crisp non-distorted hero scene illustration at the top of each unit (viewBox 0 0 640 240) */
export function SceneHeaderArt({
  themeId,
  isDark,
}: {
  themeId: SceneThemeId;
  isDark: boolean;
}) {
  return (
    <svg
      className="relative mx-auto w-full max-w-[640px] h-full"
      viewBox="0 0 640 240"
      preserveAspectRatio="xMidYMin meet"
    >
      {/* Sky details: stars + crescent moon at night, soft clouds in daylight */}
      {isDark ? (
        <g fill="#FFC93C" opacity="0.9">
          <circle cx="72" cy="36" r="2.2" />
          <circle cx="145" cy="24" r="1.6" />
          <circle cx="510" cy="34" r="2.4" />
          <circle cx="576" cy="58" r="1.8" />
          <circle cx="445" cy="20" r="1.5" />
          <path d="M556 26A14 14 0 1 1 540 42A11 11 0 1 0 556 26Z" fill="#FFF3D6" />
        </g>
      ) : (
        <g fill="#FFFFFF" opacity="0.88">
          <ellipse cx="95" cy="42" rx="36" ry="14" />
          <ellipse cx="116" cy="36" rx="22" ry="12" />
          <ellipse cx="535" cy="48" rx="40" ry="14" />
          <ellipse cx="512" cy="42" rx="24" ry="12" />
        </g>
      )}

      {themeId === 'bodega' && (
        <g transform="translate(170, 34)">
          <ellipse cx="150" cy="176" rx="146" ry="14" fill="#12152A" fillOpacity="0.22" />
          <rect
            x="34"
            y="58"
            width="232"
            height="116"
            rx="14"
            fill={isDark ? '#322C59' : '#FFF3D6'}
            stroke="#18214A"
            strokeWidth="4.5"
          />
          <rect
            x="58"
            y="8"
            width="184"
            height="34"
            rx="9"
            fill="#6A4FE8"
            stroke="#18214A"
            strokeWidth="4"
          />
          <text
            x="150"
            y="30"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            BODEGA DE DON PEPE
          </text>
          <path
            d="M22 68L36 42H264L278 68Z"
            fill="#FF8A24"
            stroke="#18214A"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M68 42L62 68M112 42L110 68M150 42V68M188 42L190 68M232 42L238 68"
            stroke="#FFF3D6"
            strokeWidth="10"
          />
          <rect
            x="54"
            y="84"
            width="92"
            height="58"
            rx="8"
            fill={isDark ? '#FFC93C' : '#D9EBFF'}
            stroke="#18214A"
            strokeWidth="4"
          />
          {isDark && (
            <rect x="54" y="84" width="92" height="58" rx="8" fill="#FF8A24" fillOpacity="0.25" />
          )}
          <ellipse cx="82" cy="128" rx="13" ry="8" fill="#E88B28" stroke="#8F4200" strokeWidth="2.5" />
          <ellipse cx="106" cy="128" rx="13" ry="8" fill="#F2A600" stroke="#8F4200" strokeWidth="2.5" />
          <ellipse cx="128" cy="128" rx="11" ry="7" fill="#E88B28" stroke="#8F4200" strokeWidth="2.5" />
          <rect
            x="168"
            y="84"
            width="54"
            height="90"
            rx="8"
            fill="#3D8BFF"
            stroke="#18214A"
            strokeWidth="4"
          />
          <rect
            x="178"
            y="95"
            width="34"
            height="32"
            rx="5"
            fill={isDark ? '#FFC93C' : '#EAF4FF'}
            stroke="#18214A"
            strokeWidth="3"
          />
          <circle cx="212" cy="138" r="4" fill="#FFC93C" stroke="#18214A" strokeWidth="2" />
          <ellipse cx="248" cy="162" rx="18" ry="14" fill="#E6C79C" stroke="#18214A" strokeWidth="3.5" />
          <ellipse cx="236" cy="166" rx="15" ry="11" fill="#F5DFC0" stroke="#18214A" strokeWidth="3.5" />
          <rect x="6" y="144" width="38" height="28" rx="5" fill="#C97E36" stroke="#18214A" strokeWidth="3.5" />
          <circle cx="18" cy="142" r="7" fill="#FF5A6E" stroke="#18214A" strokeWidth="2.5" />
          <circle cx="32" cy="142" r="7" fill="#34D399" stroke="#18214A" strokeWidth="2.5" />
        </g>
      )}

      {themeId === 'mototaxi' && (
        <g transform="translate(155, 36)">
          {/* Ground shadow */}
          <ellipse cx="165" cy="174" rx="152" ry="14" fill="#12152A" fillOpacity="0.22" />
          {/* Street lamp (warm glow at night) */}
          <rect x="26" y="38" width="9" height="134" rx="4" fill="#465480" stroke="#18214A" strokeWidth="3.5" />
          <path d="M30 42H62" stroke="#18214A" strokeWidth="5" strokeLinecap="round" />
          {isDark && <circle cx="60" cy="54" r="24" fill="#FFC93C" fillOpacity="0.24" />}
          <ellipse cx="60" cy="48" rx="12" ry="7" fill={isDark ? '#FFC93C' : '#E2ECFF'} stroke="#18214A" strokeWidth="3" />

          {/* Parada Signpost */}
          <rect x="274" y="48" width="10" height="124" rx="4" fill="#465480" stroke="#18214A" strokeWidth="3.5" />
          <rect x="228" y="12" width="102" height="44" rx="10" fill="#2672F0" stroke="#18214A" strokeWidth="4" />
          <text x="279" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
            PARADA
          </text>
          <text x="279" y="46" textAnchor="middle" fill="#FFC93C" fontSize="11" fontWeight="800" fontFamily="sans-serif">
            MOTOTAXI
          </text>

          {/* Iconic Blue & Yellow Mototaxi */}
          <g transform="translate(80, 62)">
            {/* Canopy roof */}
            <path d="M24 22Q86 2 146 24L138 66H28Z" fill="#2672F0" stroke="#18214A" strokeWidth="4.5" strokeLinejoin="round" />
            {/* Windshield */}
            <rect x="108" y="28" width="32" height="32" rx="6" fill={isDark ? '#FFC93C' : '#D9EBFF'} stroke="#18214A" strokeWidth="3.5" />
            {/* Cabin opening */}
            <rect x="36" y="28" width="60" height="36" rx="7" fill={isDark ? '#272E54' : '#FFF3D6'} stroke="#18214A" strokeWidth="3.5" />
            {/* Lower chassis */}
            <rect x="16" y="64" width="144" height="36" rx="12" fill="#FFC93C" stroke="#18214A" strokeWidth="4.5" />
            {/* Stripe */}
            <rect x="22" y="76" width="132" height="10" rx="4" fill="#FF8A24" />
            {/* Headlight */}
            <circle cx="158" cy="78" r="8" fill={isDark ? '#FFF3A6' : '#FFFFFF'} stroke="#18214A" strokeWidth="3" />
            {isDark && <polygon points="166,72 204,58 204,98 166,84" fill="#FFC93C" fillOpacity="0.22" />}
            {/* Wheels */}
            <circle cx="44" cy="100" r="18" fill="#18214A" />
            <circle cx="44" cy="100" r="8" fill="#CBD6F5" />
            <circle cx="136" cy="100" r="18" fill="#18214A" />
            <circle cx="136" cy="100" r="8" fill="#CBD6F5" />
          </g>
        </g>
      )}

      {themeId === 'delivery' && (
        <g transform="translate(155, 34)">
          <ellipse cx="165" cy="176" rx="154" ry="14" fill="#12152A" fillOpacity="0.22" />
          {/* Market Stall Frame */}
          <rect
            x="22"
            y="64"
            width="176"
            height="108"
            rx="12"
            fill={isDark ? '#1F3A3D' : '#FFF6E3'}
            stroke="#18214A"
            strokeWidth="4.5"
          />
          <rect x="36" y="10" width="148" height="34" rx="9" fill="#15935F" stroke="#18214A" strokeWidth="4" />
          <text x="110" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800" fontFamily="sans-serif">
            MERCADO EXPRESS
          </text>
          {/* Green & Cream Striped Awning */}
          <path d="M12 72L26 44H194L208 72Z" fill="#15935F" stroke="#18214A" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M52 44L48 72M88 44L86 72M124 44L126 72M160 44L164 72" stroke="#FFF3D6" strokeWidth="10" />
          {/* Counter & Produce */}
          <rect x="34" y="122" width="152" height="50" rx="8" fill="#C97E36" stroke="#18214A" strokeWidth="4" />
          <circle cx="62" cy="116" r="11" fill="#FF5A6E" stroke="#18214A" strokeWidth="3" />
          <circle cx="84" cy="116" r="11" fill="#FFC93C" stroke="#18214A" strokeWidth="3" />
          <circle cx="106" cy="116" r="11" fill="#34D399" stroke="#18214A" strokeWidth="3" />
          <circle cx="128" cy="116" r="11" fill="#FF8A24" stroke="#18214A" strokeWidth="3" />
          <circle cx="150" cy="116" r="11" fill="#7C63FF" stroke="#18214A" strokeWidth="3" />
          {isDark && (
            <g>
              <circle cx="56" cy="84" r="6" fill="#FFC93C" />
              <circle cx="110" cy="84" r="6" fill="#FFC93C" />
              <circle cx="164" cy="84" r="6" fill="#FFC93C" />
            </g>
          )}

          {/* Delivery Scooter on Right */}
          <g transform="translate(216, 86)">
            {/* Orange thermal box */}
            <rect x="6" y="14" width="44" height="36" rx="8" fill="#FF8A24" stroke="#18214A" strokeWidth="4" />
            <path d="M18 32H38" stroke="#FFF3D6" strokeWidth="4" strokeLinecap="round" />
            {/* Scooter body */}
            <path d="M18 52H76L88 30H74" fill="none" stroke="#18214A" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 52H74L84 36" fill="none" stroke="#3DDC97" strokeWidth="5" strokeLinecap="round" />
            <circle cx="24" cy="74" r="14" fill="#18214A" />
            <circle cx="24" cy="74" r="6" fill="#CBD6F5" />
            <circle cx="78" cy="74" r="14" fill="#18214A" />
            <circle cx="78" cy="74" r="6" fill="#CBD6F5" />
          </g>
        </g>
      )}

      {themeId === 'chat' && (
        <g transform="translate(160, 34)">
          <ellipse cx="160" cy="176" rx="148" ry="14" fill="#12152A" fillOpacity="0.22" />
          {/* Cozy Neighborhood Café Counter */}
          <rect
            x="32"
            y="58"
            width="256"
            height="114"
            rx="16"
            fill={isDark ? '#38254A' : '#FFF4E6'}
            stroke="#18214A"
            strokeWidth="4.5"
          />
          <rect x="68" y="8" width="184" height="34" rx="9" fill="#D9640A" stroke="#18214A" strokeWidth="4" />
          <text x="160" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            CAFÉ Y CHAT DEL BARRIO
          </text>
          {/* Giant Smartphone Chat Screen inside scene */}
          <rect x="54" y="76" width="96" height="80" rx="12" fill={isDark ? '#1F2347' : '#EAF0FF'} stroke="#18214A" strokeWidth="4" />
          <rect x="66" y="88" width="52" height="16" rx="8" fill="#34D399" stroke="#18214A" strokeWidth="2.5" />
          <rect x="84" y="110" width="54" height="16" rx="8" fill="#FF8A24" stroke="#18214A" strokeWidth="2.5" />
          <rect x="66" y="132" width="44" height="14" rx="7" fill="#7C63FF" stroke="#18214A" strokeWidth="2.5" />
          {/* Coffee Cup + Budget Notebook */}
          <rect x="174" y="96" width="48" height="58" rx="8" fill="#FFC93C" stroke="#18214A" strokeWidth="4" />
          <text x="198" y="130" textAnchor="middle" fill="#2A1B00" fontSize="16" fontWeight="900" fontFamily="sans-serif">
            S/
          </text>
          <rect x="234" y="114" width="34" height="40" rx="7" fill="#FF8A24" stroke="#18214A" strokeWidth="3.5" />
          <path d="M268 122C278 122 278 144 268 144" fill="none" stroke="#18214A" strokeWidth="3.5" />
          {/* Warm lamp */}
          {isDark && <circle cx="248" cy="84" r="22" fill="#FFC93C" fillOpacity="0.24" />}
          <path d="M236 92L248 74L260 92Z" fill="#FFC93C" stroke="#18214A" strokeWidth="3" strokeLinejoin="round" />
        </g>
      )}

      {(themeId === 'web' || themeId === 'studio' || themeId === 'archivo' || themeId === 'correo') && (
        <g transform="translate(170, 38)">
          <ellipse cx="150" cy="172" rx="142" ry="14" fill="#12152A" fillOpacity="0.22" />
          <rect
            x="40"
            y="48"
            width="220"
            height="120"
            rx="16"
            fill={isDark ? '#2B2F59' : '#FFFFFF'}
            stroke="#18214A"
            strokeWidth="4.5"
          />
          <rect
            x="40"
            y="48"
            width="220"
            height="32"
            rx="12"
            fill={
              themeId === 'web'
                ? '#D98A00'
                : themeId === 'studio'
                ? '#E86F0C'
                : themeId === 'archivo'
                ? '#2672F0'
                : '#4B5BF0'
            }
            stroke="#18214A"
            strokeWidth="4"
          />
          <circle cx="62" cy="64" r="5" fill="#FF5A6E" />
          <circle cx="78" cy="64" r="5" fill="#FFC93C" />
          <circle cx="94" cy="64" r="5" fill="#34D399" />
          <text
            x="176"
            y="69"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            {themeId === 'web'
              ? 'JAVASCRIPT'
              : themeId === 'studio'
              ? 'HTML & CSS'
              : themeId === 'archivo'
              ? 'ARCHIVO SQL'
              : 'APIs REST'}
          </text>
          <rect x="64" y="96" width="84" height="16" rx="6" fill="#7C63FF" fillOpacity="0.85" />
          <rect x="64" y="122" width="132" height="14" rx="6" fill="#3DDC97" fillOpacity="0.85" />
          <rect x="64" y="144" width="96" height="12" rx="6" fill="#FF8A24" fillOpacity="0.85" />
        </g>
      )}
    </svg>
  );
}

/** Grounded everyday side props along the trail (non-distorted fixed-aspect SVGs) */
export function SceneSideProps({ themeId }: { themeId: SceneThemeId }) {
  if (themeId === 'mototaxi') {
    return (
      <>
        {/* Traffic light (left mid) */}
        <svg className="hidden sm:block absolute left-6 top-[440px] w-[72px] h-[84px]" viewBox="0 0 72 84">
          <ellipse cx="36" cy="76" rx="24" ry="6" fill="#12152A" fillOpacity="0.16" />
          <rect x="32" y="52" width="8" height="24" fill="#465480" stroke="#18214A" strokeWidth="3" />
          <rect x="20" y="10" width="32" height="48" rx="8" fill="#262B52" stroke="#18214A" strokeWidth="3.5" />
          <circle cx="36" cy="22" r="5.5" fill="#FF5A6E" />
          <circle cx="36" cy="34" r="5.5" fill="#FFC93C" />
          <circle cx="36" cy="46" r="5.5" fill="#34D399" />
        </svg>
        {/* Fare board S/ 3.00 (right mid) */}
        <svg className="hidden sm:block absolute right-5 top-[770px] w-[82px] h-[78px]" viewBox="0 0 82 78">
          <ellipse cx="41" cy="69" rx="30" ry="7" fill="#12152A" fillOpacity="0.16" />
          <rect x="14" y="18" width="54" height="44" rx="9" fill="#FFC93C" stroke="#18214A" strokeWidth="3.5" />
          <text x="41" y="38" textAnchor="middle" fill="#2A1B00" fontSize="11" fontWeight="800" fontFamily="sans-serif">
            PASAJE
          </text>
          <text x="41" y="53" textAnchor="middle" fill="#18214A" fontSize="13" fontWeight="900" fontFamily="sans-serif">
            S/ 3.00
          </text>
        </svg>
        {/* Orange road cone (left lower) */}
        <svg className="hidden sm:block absolute left-6 top-[1110px] w-[74px] h-[74px]" viewBox="0 0 74 74">
          <ellipse cx="37" cy="64" rx="26" ry="7" fill="#12152A" fillOpacity="0.16" />
          <path d="M18 62L31 18H43L56 62Z" fill="#FF8A24" stroke="#18214A" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M26 42H48" stroke="#FFFFFF" strokeWidth="7" />
        </svg>
      </>
    );
  }

  if (themeId === 'delivery') {
    return (
      <>
        {/* Thermal delivery backpack (left mid) */}
        <svg className="hidden sm:block absolute left-6 top-[440px] w-[76px] h-[78px]" viewBox="0 0 76 78">
          <ellipse cx="38" cy="69" rx="28" ry="7" fill="#12152A" fillOpacity="0.16" />
          <rect x="16" y="20" width="44" height="46" rx="10" fill="#FF8A24" stroke="#18214A" strokeWidth="3.5" />
          <rect x="24" y="32" width="28" height="14" rx="4" fill="#FFF3D6" stroke="#18214A" strokeWidth="2.5" />
        </svg>
        {/* Receipt ticket (right mid) */}
        <svg className="hidden sm:block absolute right-5 top-[770px] w-[76px] h-[80px]" viewBox="0 0 76 80">
          <ellipse cx="38" cy="71" rx="26" ry="6" fill="#12152A" fillOpacity="0.16" />
          <rect x="18" y="14" width="40" height="54" rx="6" fill="#FFFFFF" stroke="#18214A" strokeWidth="3.5" />
          <path d="M26 28H50M26 38H46M26 48H48" stroke="#15935F" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        {/* Fruit crate (left lower) */}
        <svg className="hidden sm:block absolute left-6 top-[1110px] w-[78px] h-[74px]" viewBox="0 0 78 74">
          <ellipse cx="39" cy="65" rx="30" ry="7" fill="#12152A" fillOpacity="0.16" />
          <rect x="14" y="34" width="50" height="30" rx="6" fill="#C97E36" stroke="#18214A" strokeWidth="3.5" />
          <circle cx="28" cy="30" r="9" fill="#FF5A6E" stroke="#18214A" strokeWidth="2.5" />
          <circle cx="48" cy="30" r="9" fill="#34D399" stroke="#18214A" strokeWidth="2.5" />
        </svg>
      </>
    );
  }

  if (themeId === 'chat') {
    return (
      <>
        {/* Chat bubble stand (left mid) */}
        <svg className="hidden sm:block absolute left-6 top-[440px] w-[78px] h-[76px]" viewBox="0 0 78 76">
          <ellipse cx="39" cy="67" rx="28" ry="7" fill="#12152A" fillOpacity="0.16" />
          <rect x="14" y="18" width="50" height="36" rx="12" fill="#34D399" stroke="#18214A" strokeWidth="3.5" />
          <circle cx="29" cy="36" r="4" fill="#FFFFFF" />
          <circle cx="39" cy="36" r="4" fill="#FFFFFF" />
          <circle cx="49" cy="36" r="4" fill="#FFFFFF" />
        </svg>
        {/* Budget calculator (right mid) */}
        <svg className="hidden sm:block absolute right-5 top-[770px] w-[76px] h-[80px]" viewBox="0 0 76 80">
          <ellipse cx="38" cy="71" rx="26" ry="6" fill="#12152A" fillOpacity="0.16" />
          <rect x="16" y="14" width="44" height="54" rx="9" fill="#6A4FE8" stroke="#18214A" strokeWidth="3.5" />
          <rect x="24" y="22" width="28" height="14" rx="4" fill="#34D399" stroke="#18214A" strokeWidth="2" />
          <circle cx="28" cy="46" r="4" fill="#FFC93C" />
          <circle cx="38" cy="46" r="4" fill="#FFC93C" />
          <circle cx="48" cy="46" r="4" fill="#FF8A24" />
          <circle cx="28" cy="58" r="4" fill="#FFFFFF" />
          <circle cx="38" cy="58" r="4" fill="#FFFFFF" />
          <circle cx="48" cy="58" r="4" fill="#FF8A24" />
        </svg>
        {/* Coins & coffee cup (left lower) */}
        <svg className="hidden sm:block absolute left-6 top-[1110px] w-[78px] h-[74px]" viewBox="0 0 78 74">
          <ellipse cx="39" cy="65" rx="30" ry="7" fill="#12152A" fillOpacity="0.16" />
          <circle cx="26" cy="50" r="14" fill="#FFC93C" stroke="#18214A" strokeWidth="3.5" />
          <text x="26" y="55" textAnchor="middle" fill="#2A1B00" fontSize="11" fontWeight="900" fontFamily="sans-serif">
            S/
          </text>
          <rect x="44" y="34" width="24" height="30" rx="6" fill="#FF8A24" stroke="#18214A" strokeWidth="3.5" />
        </svg>
      </>
    );
  }

  // Default: Bodega props (Scale, Cash Register, Sacks)
  return (
    <>
      <svg className="hidden sm:block absolute left-5 top-[440px] w-[76px] h-[76px]" viewBox="0 0 76 76">
        <ellipse cx="38" cy="68" rx="30" ry="7" fill="#12152A" fillOpacity="0.16" />
        <rect x="18" y="38" width="40" height="28" rx="7" fill="#3D8BFF" stroke="#18214A" strokeWidth="3.5" />
        <circle cx="38" cy="52" r="9" fill="#FFFFFF" stroke="#18214A" strokeWidth="2.5" />
        <path d="M38 52L43 48" stroke="#E8434F" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 28H60L54 38H22Z" fill="#FFC93C" stroke="#18214A" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
      <svg className="hidden sm:block absolute right-5 top-[770px] w-[82px] h-[78px]" viewBox="0 0 82 78">
        <ellipse cx="41" cy="69" rx="34" ry="7" fill="#12152A" fillOpacity="0.16" />
        <rect x="11" y="39" width="60" height="28" rx="6" fill="#6A4FE8" stroke="#18214A" strokeWidth="3.5" />
        <rect x="17" y="21" width="48" height="20" rx="5" fill="#7C63FF" stroke="#18214A" strokeWidth="3.5" />
        <rect x="25" y="25" width="32" height="10" rx="3" fill="#34D399" stroke="#18214A" strokeWidth="2" />
        <rect x="27" y="49" width="28" height="8" rx="3" fill="#FFC93C" stroke="#18214A" strokeWidth="2" />
      </svg>
      <svg className="hidden sm:block absolute left-6 top-[1110px] w-[80px] h-[74px]" viewBox="0 0 80 74">
        <ellipse cx="40" cy="65" rx="32" ry="7" fill="#12152A" fillOpacity="0.16" />
        <ellipse cx="30" cy="51" rx="20" ry="15" fill="#E6C79C" stroke="#18214A" strokeWidth="3.5" />
        <ellipse cx="52" cy="53" rx="18" ry="13" fill="#F5DFC0" stroke="#18214A" strokeWidth="3.5" />
        <rect x="28" y="27" width="24" height="14" rx="4" fill="#FF8A24" stroke="#18214A" strokeWidth="3" />
      </svg>
    </>
  );
}
