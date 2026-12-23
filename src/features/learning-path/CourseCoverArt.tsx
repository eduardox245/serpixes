/**
 * Unique Ceramic Botanical Book-Cover Artwork & Identity per Course
 * Used by Variant A ("Galería de portadas") Course Selector.
 * Every course has its own distinct color glaze and original emblem (zero shared icons, zero third-party logos).
 */

export interface CourseVisualIdentity {
  coverBg: string;
  coverDepth: string;
  spineBg: string;
  accentLight: string;
  badgeText: string;
  level: 'Principiante' | 'Intermedio';
  badge?: 'Recomendado' | 'Nuevo';
  byteGreeting: string;
  worldTone: string;
}

export const COURSE_VISUALS: Record<string, CourseVisualIdentity> = {
  fundamentos: {
    coverBg: '#169E74',
    coverDepth: '#0E7555',
    spineBg: '#0F825E',
    accentLight: '#A8F0D4',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    badge: 'Recomendado',
    byteGreeting: '¡Vamos paso a paso con Fundamentos!',
    worldTone: '#169E74',
  },
  'terminal-git': {
    coverBg: '#159088',
    coverDepth: '#0D6862',
    spineBg: '#107670',
    accentLight: '#A2EAE4',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    byteGreeting: '¡Dominemos la Terminal y Git!',
    worldTone: '#159088',
  },
  'como-funciona-internet': {
    coverBg: '#0E8BB0',
    coverDepth: '#08607A',
    spineBg: '#0B7291',
    accentLight: '#B4ECFF',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    badge: 'Nuevo',
    byteGreeting: '¡Descubramos cómo viaja cada mensaje por internet!',
    worldTone: '#0E8BB0',
  },
  'html-css': {
    coverBg: '#E05A3F',
    coverDepth: '#B23E27',
    spineBg: '#C44930',
    accentLight: '#FFD2C7',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    byteGreeting: '¡A diseñar páginas con HTML y CSS!',
    worldTone: '#E05A3F',
  },
  javascript: {
    coverBg: '#DDA024',
    coverDepth: '#AC7812',
    spineBg: '#C48A17',
    accentLight: '#FFF0B8',
    badgeText: '#241904',
    level: 'Intermedio',
    byteGreeting: '¡Dale vida a la web con JavaScript!',
    worldTone: '#DDA024',
  },
  python: {
    coverBg: '#2B7AD9',
    coverDepth: '#1D59A3',
    spineBg: '#2265B8',
    accentLight: '#C7E2FF',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    badge: 'Recomendado',
    byteGreeting: '¡Vamos con Python!',
    worldTone: '#2B7AD9',
  },
  sql: {
    coverBg: '#8B55C4',
    coverDepth: '#663896',
    spineBg: '#7643AB',
    accentLight: '#E5D1FF',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    byteGreeting: '¡Exploremos datos con SQL!',
    worldTone: '#8B55C4',
  },
  'ia-principiantes': {
    coverBg: '#7C4DFF',
    coverDepth: '#5529CC',
    spineBg: '#663AE0',
    accentLight: '#E0D1FF',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    badge: 'Nuevo',
    byteGreeting: '¡Entendamos la IA con claridad y criterio!',
    worldTone: '#7C4DFF',
  },
  'modelado-bd': {
    coverBg: '#3B5BDB',
    coverDepth: '#253D9E',
    spineBg: '#2F4BC2',
    accentLight: '#C5D5FF',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    badge: 'Nuevo',
    byteGreeting: '¡Diseñemos bases de datos limpias y sólidas!',
    worldTone: '#3B5BDB',
  },
  'prompts-efectivos': {
    coverBg: '#A842C4',
    coverDepth: '#7B2594',
    spineBg: '#9132AB',
    accentLight: '#F3D4FF',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    badge: 'Nuevo',
    byteGreeting: '¡Aprendamos a pedir con claridad en 4 bloques!',
    worldTone: '#A842C4',
  },
  'etica-ia': {
    coverBg: '#6B3FA0',
    coverDepth: '#4A2675',
    spineBg: '#5A328B',
    accentLight: '#E8D6FF',
    badgeText: '#FFFFFF',
    level: 'Principiante',
    badge: 'Nuevo',
    byteGreeting: '¡Cuidemos la privacidad y el criterio humano con IA!',
    worldTone: '#6B3FA0',
  },
  typescript: {
    coverBg: '#1E64B7',
    coverDepth: '#134480',
    spineBg: '#185399',
    accentLight: '#BDE0FF',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    badge: 'Nuevo',
    byteGreeting: '¡Blindemos tu JavaScript con tipos claros!',
    worldTone: '#1E64B7',
  },
  'apis-rest': {
    coverBg: '#2C6BED',
    coverDepth: '#1C49A8',
    spineBg: '#2259C7',
    accentLight: '#C4DBFF',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    badge: 'Nuevo',
    byteGreeting: '¡Enviemos peticiones REST al mesero local!',
    worldTone: '#2C6BED',
  },
  nosql: {
    coverBg: '#0E8A5F',
    coverDepth: '#085C3F',
    spineBg: '#0B704D',
    accentLight: '#B4F5DC',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    badge: 'Nuevo',
    byteGreeting: '¡Organicemos fichas flexibles en el archivero NoSQL!',
    worldTone: '#0E8A5F',
  },
  'node-express': {
    coverBg: '#15803D',
    coverDepth: '#0F592A',
    spineBg: '#126D34',
    accentLight: '#BBF7D0',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    badge: 'Nuevo',
    byteGreeting: '¡Abramos la recepción de tu servidor Express!',
    worldTone: '#15803D',
  },
  'auth-seguridad': {
    coverBg: '#C83333',
    coverDepth: '#8F1F1F',
    spineBg: '#A92828',
    accentLight: '#FECACA',
    badgeText: '#FFFFFF',
    level: 'Intermedio',
    badge: 'Nuevo',
    byteGreeting: '¡Protejamos accesos, datos y claves en capas!',
    worldTone: '#C83333',
  },
};

export function getCourseVisual(courseId: string): CourseVisualIdentity {
  return (
    COURSE_VISUALS[courseId] ?? {
      coverBg: '#169E74',
      coverDepth: '#0E7555',
      spineBg: '#0F825E',
      accentLight: '#A8F0D4',
      badgeText: '#FFFFFF',
      level: 'Principiante',
      byteGreeting: '¡Excelente elección! Empecemos.',
      worldTone: '#169E74',
    }
  );
}

/** Unique matte-ceramic emblem centered on each vertical book cover */
function CourseEmblemSvg({ courseId, accent }: { courseId: string; accent: string }) {
  switch (courseId) {
    case 'fundamentos':
      // Botanical sprout + compass medallion
      return (
        <g>
          <circle cx="64" cy="66" r="28" fill="#FAF5EC" fillOpacity="0.16" stroke="#FAF5EC" strokeWidth="2.2" />
          <path d="M64 44 V66" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M64 56 C55 54 50 48 50 42 C57 42 63 47 64 56 Z" fill={accent} />
          <path d="M64 52 C72 49 77 44 78 38 C71 39 65 44 64 52 Z" fill="#FAF5EC" />
          <circle cx="64" cy="72" r="10" fill="#FAF5EC" />
          <path d="M69 67 L65.5 74.5 L59 77 L62.5 69.5 Z" fill="#E05A3F" />
        </g>
      );

    case 'html-css':
      // Ceramic layout frame + warm artist palette
      return (
        <g>
          <rect x="38" y="42" width="52" height="44" rx="8" fill="#FAF5EC" fillOpacity="0.16" stroke="#FAF5EC" strokeWidth="2.2" />
          <line x1="38" y1="54" x2="90" y2="54" stroke="#FAF5EC" strokeWidth="2" />
          <circle cx="45" cy="48" r="2" fill={accent} />
          <circle cx="52" cy="48" r="2" fill="#FAF5EC" />
          <rect x="45" y="61" width="16" height="18" rx="3" fill={accent} />
          <rect x="66" y="61" width="17" height="7" rx="2.5" fill="#FAF5EC" />
          <rect x="66" y="72" width="12" height="7" rx="2.5" fill="#FAF5EC" fillOpacity="0.7" />
        </g>
      );

    case 'javascript':
      // Crisp braces { } + energetic spark
      return (
        <g>
          <path
            d="M46 44 C41 44 39 47 39 52 V59 C39 62 36 64 33 65 C36 66 39 68 39 71 V78 C39 83 41 86 46 86"
            stroke="#241904"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M82 44 C87 44 89 47 89 52 V59 C89 62 92 64 95 65 C92 66 89 68 89 71 V78 C89 83 87 86 82 86"
            stroke="#241904"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M66 44 L54 67 H64 L61 86 L74 62 H64 L66 44 Z"
            fill="#FAF5EC"
            stroke="#241904"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'python':
      // Original modular stacked logic blocks (NOT the official Python snake logo)
      return (
        <g>
          <rect x="40" y="42" width="34" height="14" rx="6" fill="#FAF5EC" />
          <circle cx="48" cy="49" r="2.6" fill="#2B7AD9" />
          <rect x="52" y="60" width="36" height="14" rx="6" fill={accent} />
          <circle cx="60" cy="67" r="2.6" fill="#1D59A3" />
          <rect x="44" y="78" width="28" height="12" rx="5.5" fill="#F2BE49" />
          <path d="M46 56 V66 H52" stroke="#FAF5EC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'sql':
      // Crystal hexagonal data vault
      return (
        <g>
          <polygon
            points="64,38 86,50 86,78 64,90 42,78 42,50"
            fill="#FAF5EC"
            fillOpacity="0.16"
            stroke="#FAF5EC"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse cx="64" cy="54" rx="14" ry="5.5" fill={accent} />
          <path d="M50 54 V74 C50 77 56.3 79.5 64 79.5 C71.7 79.5 78 77 78 74 V54" stroke="#FAF5EC" strokeWidth="2.2" />
          <path d="M50 64 C50 67 56.3 69.5 64 69.5 C71.7 69.5 78 67 78 64" stroke="#FAF5EC" strokeWidth="2" />
        </g>
      );

    case 'terminal-git':
      // Git branch tree + command prompt >_
      return (
        <g>
          <path d="M48 46 V82" stroke="#FAF5EC" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 70 C48 60 64 62 64 52" stroke={accent} strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="46" r="5" fill="#FAF5EC" />
          <circle cx="48" cy="82" r="5" fill="#FAF5EC" />
          <circle cx="64" cy="52" r="5" fill={accent} />
          <path d="M72 72 L78 77 L72 82" stroke="#FAF5EC" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="81" y1="82" x2="88" y2="82" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'como-funciona-internet':
      // Original ceramic globe + orbiting signal nodes & packet route arcs
      return (
        <g>
          <circle cx="64" cy="65" r="24" fill="#FAF5EC" fillOpacity="0.16" stroke="#FAF5EC" strokeWidth="2.2" />
          <ellipse cx="64" cy="65" rx="11" ry="24" stroke="#FAF5EC" strokeOpacity="0.85" strokeWidth="1.9" />
          <line x1="41" y1="65" x2="87" y2="65" stroke="#FAF5EC" strokeOpacity="0.85" strokeWidth="1.9" />
          <path d="M46 53 C55 57 73 57 82 53" stroke={accent} strokeWidth="1.8" fill="none" />
          <path d="M46 77 C55 73 73 73 82 77" stroke={accent} strokeWidth="1.8" fill="none" />
          <circle cx="42" cy="45" r="5.5" fill={accent} stroke="#08607A" strokeWidth="1.6" />
          <circle cx="86" cy="84" r="5.5" fill="#FAF5EC" stroke="#08607A" strokeWidth="1.6" />
          <path d="M46 43 C60 34 78 40 86 52" stroke={accent} strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'ia-principiantes':
      // Original faceted ceramic prism + 3 connected pattern nodes (zero third-party logos)
      return (
        <g>
          <polygon
            points="64,39 87,64 64,89 41,64"
            fill="#FAF5EC"
            fillOpacity="0.16"
            stroke="#FAF5EC"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="64" y1="39" x2="64" y2="89" stroke={accent} strokeWidth="1.6" strokeOpacity="0.7" />
          <line x1="41" y1="64" x2="87" y2="64" stroke={accent} strokeWidth="1.6" strokeOpacity="0.7" />
          <circle cx="64" cy="64" r="7.5" fill="#FAF5EC" />
          <circle cx="51" cy="53" r="4.2" fill={accent} />
          <circle cx="78" cy="55" r="4.2" fill={accent} />
          <circle cx="64" cy="80" r="4.2" fill={accent} />
          <path d="M54 55 L60 61 M74 57 L69 61 M64 71 L64 76" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'modelado-bd':
      // Original linked ceramic blueprint tables (1:N relational connector, distinct from SQL crystal vault)
      return (
        <g>
          <rect x="37" y="42" width="24" height="22" rx="4.5" fill="#FAF5EC" fillOpacity="0.18" stroke="#FAF5EC" strokeWidth="2.1" />
          <line x1="37" y1="50" x2="61" y2="50" stroke="#FAF5EC" strokeWidth="1.8" />
          <circle cx="44" cy="57" r="2.6" fill={accent} />
          <rect x="67" y="66" width="24" height="22" rx="4.5" fill="#FAF5EC" fillOpacity="0.18" stroke="#FAF5EC" strokeWidth="2.1" />
          <line x1="67" y1="74" x2="91" y2="74" stroke="#FAF5EC" strokeWidth="1.8" />
          <circle cx="74" cy="81" r="2.6" fill={accent} />
          <path d="M61 53 H78 V66" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="78" cy="66" r="3" fill="#FAF5EC" />
        </g>
      );

    case 'prompts-efectivos':
      // Original ceramic dialogue card with 4 structured prompt-block bars
      return (
        <g>
          <path
            d="M39 45 C39 41.7 41.7 39 45 39 H83 C86.3 39 89 41.7 89 45 V71 C89 74.3 86.3 77 83 77 H57 L45 87 V77 H45 C41.7 77 39 74.3 39 71 Z"
            fill="#FAF5EC"
            fillOpacity="0.16"
            stroke="#FAF5EC"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="47" y="47" width="18" height="4" rx="2" fill="#FAF5EC" />
          <rect x="47" y="55" width="32" height="4" rx="2" fill={accent} />
          <rect x="47" y="63" width="24" height="4" rx="2" fill="#FAF5EC" fillOpacity="0.85" />
          <circle cx="78" cy="49" r="3" fill={accent} />
        </g>
      );

    case 'etica-ia':
      // Original ceramic balance scale emblem (ethics & human oversight)
      return (
        <g>
          <line x1="64" y1="41" x2="64" y2="85" stroke="#FAF5EC" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="51" y1="85" x2="77" y2="85" stroke="#FAF5EC" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="43" y1="51" x2="85" y2="51" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="64" cy="45" r="4" fill="#FAF5EC" />
          <path d="M45 51 L39 67 H51 Z" fill="#FAF5EC" fillOpacity="0.22" stroke="#FAF5EC" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M83 51 L77 67 H89 Z" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.9" strokeLinejoin="round" />
        </g>
      );

    case 'typescript':
      // Original ceramic shield with geometric angle-brackets & check seal (NOT official TS logo)
      return (
        <g>
          <path
            d="M64 39 L86 48 V64 C86 76 76.5 85 64 89 C51.5 85 42 76 42 64 V48 L64 39 Z"
            fill="#FAF5EC"
            fillOpacity="0.16"
            stroke="#FAF5EC"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M53 58 L48 63 L53 68" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M75 58 L80 63 L75 68" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 64 L62.5 68.5 L71 58.5" stroke="#FAF5EC" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'apis-rest':
      // Original ceramic waiter-cloche + bidirectional HTTP exchange arrows
      return (
        <g>
          <path
            d="M42 64 C42 51 52 43 64 43 C76 43 86 51 86 64 Z"
            fill="#FAF5EC"
            fillOpacity="0.18"
            stroke="#FAF5EC"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="40" r="3.2" fill={accent} />
          <line x1="37" y1="64" x2="91" y2="64" stroke="#FAF5EC" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M44 74 H80 M74 69 L80 74 L74 79" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M84 85 H48 M54 80 L48 85 L54 90" stroke="#FAF5EC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'nosql':
      // Original ceramic filing folder + stacked flexible index cards { } (zero brand logos)
      return (
        <g>
          <rect
            x="44"
            y="40"
            width="40"
            height="14"
            rx="4"
            fill={accent}
            fillOpacity="0.35"
            stroke="#FAF5EC"
            strokeWidth="2"
          />
          <rect
            x="40"
            y="48"
            width="48"
            height="38"
            rx="7"
            fill="#FAF5EC"
            fillOpacity="0.18"
            stroke="#FAF5EC"
            strokeWidth="2.4"
          />
          <path
            d="M57 59 C54 59 54 62 54 64 C54 66 52 67 51 67 C52 67 54 68 54 70 C54 72 54 75 57 75"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M71 59 C74 59 74 62 74 64 C74 66 76 67 77 67 C76 67 74 68 74 70 C74 72 74 75 71 75"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="64" cy="67" r="3" fill="#FAF5EC" />
        </g>
      );

    case 'node-express':
      // Original ceramic server rack + 3 branching reception route lanes (zero Node/Express logos)
      return (
        <g>
          <rect
            x="40"
            y="41"
            width="48"
            height="15"
            rx="5"
            fill="#FAF5EC"
            fillOpacity="0.2"
            stroke="#FAF5EC"
            strokeWidth="2.2"
          />
          <circle cx="49" cy="48.5" r="2.8" fill={accent} />
          <line x1="57" y1="48.5" x2="79" y2="48.5" stroke="#FAF5EC" strokeWidth="2.2" strokeLinecap="round" />
          <rect
            x="40"
            y="62"
            width="48"
            height="15"
            rx="5"
            fill="#FAF5EC"
            fillOpacity="0.14"
            stroke="#FAF5EC"
            strokeWidth="2.2"
          />
          <circle cx="49" cy="69.5" r="2.8" fill={accent} />
          <line x1="57" y1="69.5" x2="75" y2="69.5" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M64 77 V85 M50 85 H78" stroke="#FAF5EC" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="50" cy="85" r="3" fill={accent} />
          <circle cx="78" cy="85" r="3" fill={accent} />
        </g>
      );

    case 'auth-seguridad':
      // Original ceramic defensive shield + padlock keyhole (zero third-party logos)
      return (
        <g>
          <path
            d="M64 38 L86 47 V63 C86 76 76.5 85.5 64 90 C51.5 85.5 42 76 42 63 V47 L64 38 Z"
            fill="#FAF5EC"
            fillOpacity="0.18"
            stroke="#FAF5EC"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M57 60 V55 C57 51.2 60.1 48 64 48 C67.9 48 71 51.2 71 55 V60"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <rect
            x="53"
            y="60"
            width="22"
            height="16"
            rx="4"
            fill="#FAF5EC"
            fillOpacity="0.25"
            stroke="#FAF5EC"
            strokeWidth="2.2"
          />
          <circle cx="64" cy="67" r="2.6" fill={accent} />
          <line x1="64" y1="69.5" x2="64" y2="73" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    default:
      return (
        <circle cx="64" cy="64" r="22" fill="#FAF5EC" fillOpacity="0.2" stroke="#FAF5EC" strokeWidth="2.4" />
      );
  }
}

/** Vertical ceramic book cover for the Gallery Grid */
export function CourseBookCover({
  courseId,
  completed = false,
}: {
  courseId: string;
  completed?: boolean;
}) {
  const v = getCourseVisual(courseId);

  return (
    <div
      className="relative w-full aspect-[4/4.2] rounded-[16px] overflow-hidden border-b-[4px] select-none"
      style={{
        backgroundColor: v.coverBg,
        borderBottomColor: v.coverDepth,
      }}
    >
      <svg
        viewBox="0 0 128 134"
        className="w-full h-full block"
        fill="none"
        aria-hidden="true"
      >
        {/* Notebook left spine */}
        <rect x="0" y="0" width="13" height="134" fill={v.spineBg} />
        <line x1="13.5" y1="0" x2="13.5" y2="134" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />

        {/* Subtle botanical corner leaf */}
        <path
          d="M128 0 C112 4 102 14 98 28 C112 28 122 18 128 0 Z"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />
        <path
          d="M14 134 C24 120 38 114 54 116 C42 126 30 132 14 134 Z"
          fill="#FFFFFF"
          fillOpacity="0.12"
        />

        {/* Subtle ceramic frame border inside cover */}
        <rect
          x="21"
          y="10"
          width="97"
          height="112"
          rx="10"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />

        {/* Course unique emblem */}
        <g transform="translate(5, 2)">
          <CourseEmblemSvg courseId={courseId} accent={v.accentLight} />
        </g>

        {/* Gold completion crown seal if 100% finished */}
        {completed && (
          <g transform="translate(94, 14)">
            <circle cx="11" cy="11" r="11" fill="#F2BE49" stroke="#BD8719" strokeWidth="1.6" />
            <path
              d="M6.5 14 L7.5 8.5 L11 11 L14.5 8.5 L15.5 14 Z"
              fill="#241904"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

/** Horizontal ceramic-botanical mosaic strip for the Hero "Curso actual" card */
export function CourseHeroArtwork({ courseId }: { courseId: string }) {
  const v = getCourseVisual(courseId);

  return (
    <div
      className="relative w-full h-full min-h-[96px] rounded-[14px] overflow-hidden border-b-[3px]"
      style={{
        backgroundColor: v.coverBg,
        borderBottomColor: v.coverDepth,
      }}
    >
      <svg
        viewBox="0 0 220 112"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        fill="none"
        aria-hidden="true"
      >
        {/* Ceramic tile mosaic strips */}
        <rect x="0" y="0" width="54" height="112" fill={v.spineBg} />
        <rect x="166" y="0" width="54" height="112" fill={v.coverDepth} fillOpacity="0.35" />
        {/* Botanical ceramic tiles on left/right */}
        <path d="M10 92 C22 72 34 62 48 56 C38 74 28 86 10 92 Z" fill="#FAF5EC" fillOpacity="0.22" />
        <path d="M12 22 C24 26 34 34 42 46 C26 42 18 34 12 22 Z" fill={v.accentLight} fillOpacity="0.35" />
        <circle cx="192" cy="28" r="16" fill="#FAF5EC" fillOpacity="0.14" />
        <path d="M174 96 C184 82 198 74 214 72 C204 86 190 94 174 96 Z" fill={v.accentLight} fillOpacity="0.28" />
        {/* Centered course emblem */}
        <g transform="translate(46, -8)">
          <CourseEmblemSvg courseId={courseId} accent={v.accentLight} />
        </g>
      </svg>
    </div>
  );
}
