export type AchievementCategory = 'constancia' | 'aprendizaje' | 'cursos' | 'exploracion';
export type AchievementRarity = 'bronce' | 'plata' | 'oro' | 'diamante' | 'mitico';

export type BadgeArtworkId =
  | 'first_lesson'
  | 'first_review'
  | 'streak_3'
  | 'xp_250'
  | 'first_crown'
  | 'explorer'
  | 'streak_7'
  | 'perfect_score'
  | 'streak_14'
  | 'streak_30'
  | 'course_logica'
  | 'course_python'
  | 'course_js'
  | 'course_html'
  | 'course_sql'
  | 'course_git'
  | 'internet_navigator'
  | 'ia_thinker'
  | 'data_architect'
  | 'prompt_crafter'
  | 'ia_guardian'
  | 'ts_guardian'
  | 'api_architect'
  | 'nosql_builder'
  | 'express_host'
  | 'sec_guardian';

export interface AchievementDef {
  id: BadgeArtworkId;
  title: string;
  shortTag: string;
  description: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  target: number;
  xpReward: number;
  coursePrefix?: string;
  metric:
    | 'lessons'
    | 'crowns'
    | 'streak'
    | 'xp'
    | 'reviews'
    | 'courses'
    | 'flag'
    | 'course_prefix';
  colors: {
    c1: string;
    c2: string;
    cHi: string;
    coreBg: string;
    glow: string;
  };
}

export const RARITY_META: Record<
  AchievementRarity,
  { label: string; badgeBg: string; badgeText: string; order: number }
> = {
  bronce: { label: 'Bronce', badgeBg: '#EA580C', badgeText: '#FFF7ED', order: 1 },
  plata: { label: 'Plata', badgeBg: '#38BDF8', badgeText: '#082F49', order: 2 },
  oro: { label: 'Oro', badgeBg: '#FFD644', badgeText: '#1A1305', order: 3 },
  diamante: { label: 'Diamante', badgeBg: '#34D399', badgeText: '#022C22', order: 4 },
  mitico: { label: 'Mítico', badgeBg: '#E879F9', badgeText: '#2E0538', order: 5 },
};

export const CATEGORY_LABELS: Record<'todas' | AchievementCategory, string> = {
  todas: 'Todas',
  constancia: 'Constancia',
  aprendizaje: 'Aprendizaje',
  cursos: 'Cursos',
  exploracion: 'Exploración',
};

export const ACHIEVEMENTS_CATALOG: AchievementDef[] = [
  {
    id: 'first_lesson',
    title: 'Primer paso',
    shortTag: 'PRIMER PASO',
    description: 'Completa tu primera lección guiada.',
    category: 'aprendizaje',
    rarity: 'bronce',
    target: 1,
    xpReward: 50,
    metric: 'lessons',
    colors: { c1: '#EA580C', c2: '#7C2D12', cHi: '#FED7AA', coreBg: '#27140C', glow: 'rgba(234,88,12,0.55)' },
  },
  {
    id: 'first_review',
    title: 'Sin miedo al error',
    shortTag: 'REPASO ACTIVO',
    description: 'Completa tu primer ejercicio en modo repaso.',
    category: 'exploracion',
    rarity: 'bronce',
    target: 1,
    xpReward: 50,
    metric: 'reviews',
    colors: { c1: '#E85A47', c2: '#7F1D1D', cHi: '#FECACA', coreBg: '#291112', glow: 'rgba(232,90,71,0.55)' },
  },
  {
    id: 'streak_3',
    title: 'Ritmo constante',
    shortTag: 'RACHA 3 DÍAS',
    description: 'Mantén una racha de 3 días seguidos practicando.',
    category: 'constancia',
    rarity: 'bronce',
    target: 3,
    xpReward: 75,
    metric: 'streak',
    colors: { c1: '#F97316', c2: '#9A3412', cHi: '#FFEDD5', coreBg: '#29150A', glow: 'rgba(249,115,22,0.55)' },
  },
  {
    id: 'xp_250',
    title: 'Impulso inicial',
    shortTag: '250 XP',
    description: 'Acumula 250 XP practicando en cualquier ruta.',
    category: 'aprendizaje',
    rarity: 'bronce',
    target: 250,
    xpReward: 75,
    metric: 'xp',
    colors: { c1: '#D97706', c2: '#78350F', cHi: '#FEF08A', coreBg: '#261909', glow: 'rgba(217,119,6,0.55)' },
  },
  {
    id: 'first_crown',
    title: 'Corona de maestría',
    shortTag: 'MAESTRÍA',
    description: 'Consigue tu primera corona al dominar una lección.',
    category: 'aprendizaje',
    rarity: 'plata',
    target: 1,
    xpReward: 100,
    metric: 'crowns',
    colors: { c1: '#3B82F6', c2: '#1E3A8A', cHi: '#DBEAFE', coreBg: '#0E1B36', glow: 'rgba(59,130,246,0.55)' },
  },
  {
    id: 'explorer',
    title: 'Mente curiosa',
    shortTag: 'EXPLORADOR',
    description: 'Completa lecciones en al menos 2 rutas distintas.',
    category: 'exploracion',
    rarity: 'plata',
    target: 2,
    xpReward: 100,
    metric: 'courses',
    colors: { c1: '#06B6D4', c2: '#164E63', cHi: '#CFFAFE', coreBg: '#0B242E', glow: 'rgba(6,182,212,0.55)' },
  },
  {
    id: 'streak_7',
    title: 'Semana imparable',
    shortTag: 'RACHA 7 DÍAS',
    description: 'Llega a 7 días consecutivos de aprendizaje.',
    category: 'constancia',
    rarity: 'plata',
    target: 7,
    xpReward: 150,
    metric: 'streak',
    colors: { c1: '#FF5722', c2: '#881337', cHi: '#FDBA74', coreBg: '#2A1014', glow: 'rgba(255,87,34,0.58)' },
  },
  {
    id: 'perfect_score',
    title: 'Precisión total',
    shortTag: 'SIN ERRORES',
    description: 'Termina una lección sin cometer ningún error.',
    category: 'aprendizaje',
    rarity: 'oro',
    target: 1,
    xpReward: 150,
    metric: 'flag',
    colors: { c1: '#F5B724', c2: '#92400E', cHi: '#FEF9C3', coreBg: '#241B0B', glow: 'rgba(245,183,36,0.6)' },
  },
  {
    id: 'streak_14',
    title: 'Fuego constante',
    shortTag: 'RACHA 14 DÍAS',
    description: 'Alcanza 14 días seguidos practicando programación.',
    category: 'constancia',
    rarity: 'oro',
    target: 14,
    xpReward: 250,
    metric: 'streak',
    colors: { c1: '#EAB308', c2: '#854D0E', cHi: '#FEF9C3', coreBg: '#241D08', glow: 'rgba(234,179,8,0.6)' },
  },
  {
    id: 'streak_30',
    title: 'Leyenda diaria',
    shortTag: 'RACHA 30 DÍAS',
    description: 'Supera un mes entero de constancia imparable.',
    category: 'constancia',
    rarity: 'mitico',
    target: 30,
    xpReward: 500,
    metric: 'streak',
    colors: { c1: '#D946EF', c2: '#581C87', cHi: '#F5D0FE', coreBg: '#1E0B2B', glow: 'rgba(217,70,239,0.65)' },
  },
  {
    id: 'course_logica',
    title: 'Mente lógica',
    shortTag: 'LÓGICA',
    description: 'Completa las 12 lecciones de Fundamentos de lógica.',
    category: 'cursos',
    rarity: 'plata',
    target: 12,
    xpReward: 200,
    metric: 'course_prefix',
    coursePrefix: 'fund-',
    colors: { c1: '#6366F1', c2: '#312E81', cHi: '#E0E7FF', coreBg: '#131230', glow: 'rgba(99,102,241,0.58)' },
  },
  {
    id: 'course_python',
    title: 'Maestro Python',
    shortTag: 'MAESTRO PYTHON',
    description: 'Completa las 12 lecciones de Python desde Cero.',
    category: 'cursos',
    rarity: 'oro',
    target: 12,
    xpReward: 300,
    metric: 'course_prefix',
    coursePrefix: 'py-',
    colors: { c1: '#F5B724', c2: '#B45309', cHi: '#FFF7C2', coreBg: '#1B1528', glow: 'rgba(245,183,36,0.65)' },
  },
  {
    id: 'course_js',
    title: 'Mago JavaScript',
    shortTag: 'JAVASCRIPT',
    description: 'Completa las 8 lecciones de JavaScript práctico.',
    category: 'cursos',
    rarity: 'oro',
    target: 8,
    xpReward: 250,
    metric: 'course_prefix',
    coursePrefix: 'js-',
    colors: { c1: '#FACC15', c2: '#A16207', cHi: '#FEF9C3', coreBg: '#1F1B0A', glow: 'rgba(250,204,21,0.6)' },
  },
  {
    id: 'course_html',
    title: 'Creador Web',
    shortTag: 'HTML Y CSS',
    description: 'Completa las 8 lecciones de HTML y CSS desde cero.',
    category: 'cursos',
    rarity: 'plata',
    target: 8,
    xpReward: 200,
    metric: 'course_prefix',
    coursePrefix: 'html-',
    colors: { c1: '#FF5A36', c2: '#991B1B', cHi: '#FED7AA', coreBg: '#241010', glow: 'rgba(255,90,54,0.58)' },
  },
  {
    id: 'course_sql',
    title: 'Maestro SQL',
    shortTag: 'MAESTRO SQL',
    description: 'Completa las 8 lecciones de Bases de datos SQL.',
    category: 'cursos',
    rarity: 'oro',
    target: 8,
    xpReward: 250,
    metric: 'course_prefix',
    coursePrefix: 'sql-',
    colors: { c1: '#2563EB', c2: '#1E3A8A', cHi: '#BFDBFE', coreBg: '#0E1933', glow: 'rgba(37,99,235,0.6)' },
  },
  {
    id: 'course_git',
    title: 'Viajero del tiempo',
    shortTag: 'TERMINAL Y GIT',
    description: 'Completa las 12 lecciones de Terminal y Git.',
    category: 'cursos',
    rarity: 'plata',
    target: 12,
    xpReward: 220,
    metric: 'course_prefix',
    coursePrefix: 'git-',
    colors: { c1: '#DC2626', c2: '#7F1D1D', cHi: '#FECACA', coreBg: '#260E10', glow: 'rgba(220,38,38,0.58)' },
  },
  {
    id: 'internet_navigator',
    title: 'Navegante de la red',
    shortTag: 'INTERNET',
    description: 'Completa las 12 lecciones de Cómo funciona internet.',
    category: 'cursos',
    rarity: 'plata',
    target: 12,
    xpReward: 220,
    metric: 'course_prefix',
    coursePrefix: 'net-',
    colors: { c1: '#0EA5E9', c2: '#075985', cHi: '#E0F2FE', coreBg: '#0A202E', glow: 'rgba(14,165,233,0.58)' },
  },
  {
    id: 'ia_thinker',
    title: 'Criterio en IA',
    shortTag: 'IA BASE',
    description: 'Completa las 12 lecciones de IA para principiantes.',
    category: 'cursos',
    rarity: 'plata',
    target: 12,
    xpReward: 220,
    metric: 'course_prefix',
    coursePrefix: 'ia-',
    colors: { c1: '#8B5CF6', c2: '#4C1D95', cHi: '#EDE9FE', coreBg: '#191030', glow: 'rgba(139,92,246,0.58)' },
  },
  {
    id: 'data_architect',
    title: 'Arquitecto de datos',
    shortTag: 'MODELADO BD',
    description: 'Completa las 12 lecciones de Modelado de bases de datos.',
    category: 'cursos',
    rarity: 'oro',
    target: 12,
    xpReward: 280,
    metric: 'course_prefix',
    coursePrefix: 'mod-',
    colors: { c1: '#16A34A', c2: '#14532D', cHi: '#DCFCE7', coreBg: '#0C2415', glow: 'rgba(22,163,74,0.6)' },
  },
  {
    id: 'prompt_crafter',
    title: 'Maestro de prompts',
    shortTag: 'PROMPTS',
    description: 'Completa las 12 lecciones de Prompts efectivos.',
    category: 'cursos',
    rarity: 'oro',
    target: 12,
    xpReward: 280,
    metric: 'course_prefix',
    coursePrefix: 'prm-',
    colors: { c1: '#EC4899', c2: '#831843', cHi: '#FCE7F3', coreBg: '#290E1D', glow: 'rgba(236,72,153,0.6)' },
  },
  {
    id: 'ia_guardian',
    title: 'Guardián ético de IA',
    shortTag: 'ÉTICA IA',
    description: 'Completa las 12 lecciones de Ética y límites de la IA.',
    category: 'cursos',
    rarity: 'oro',
    target: 12,
    xpReward: 280,
    metric: 'course_prefix',
    coursePrefix: 'eti-',
    colors: { c1: '#0D9488', c2: '#134E4A', cHi: '#CCFBF1', coreBg: '#092422', glow: 'rgba(13,148,136,0.6)' },
  },
  {
    id: 'ts_guardian',
    title: 'Escudo de tipos',
    shortTag: 'TYPESCRIPT',
    description: 'Completa las 12 lecciones de TypeScript Práctico.',
    category: 'cursos',
    rarity: 'diamante',
    target: 12,
    xpReward: 350,
    metric: 'course_prefix',
    coursePrefix: 'ts-',
    colors: { c1: '#2563EB', c2: '#1E3A8A', cHi: '#BAE6FD', coreBg: '#0C1A38', glow: 'rgba(37,99,235,0.65)' },
  },
  {
    id: 'api_architect',
    title: 'Conector de APIs',
    shortTag: 'APIS REST',
    description: 'Completa las 17 lecciones de APIs REST y HTTP.',
    category: 'cursos',
    rarity: 'diamante',
    target: 17,
    xpReward: 400,
    metric: 'course_prefix',
    coursePrefix: 'api-',
    colors: { c1: '#0284C7', c2: '#0C4A6E', cHi: '#BAE6FD', coreBg: '#082032', glow: 'rgba(2,132,199,0.65)' },
  },
  {
    id: 'nosql_builder',
    title: 'Maestro documental',
    shortTag: 'NOSQL',
    description: 'Completa las 12 lecciones de NoSQL y MongoDB.',
    category: 'cursos',
    rarity: 'diamante',
    target: 12,
    xpReward: 350,
    metric: 'course_prefix',
    coursePrefix: 'nosql-',
    colors: { c1: '#10B981', c2: '#064E3B', cHi: '#D1FAE5', coreBg: '#07221A', glow: 'rgba(16,185,129,0.65)' },
  },
  {
    id: 'express_host',
    title: 'Recepcionista Backend',
    shortTag: 'NODE Y EXPRESS',
    description: 'Completa las 12 lecciones de Node.js y Express.',
    category: 'cursos',
    rarity: 'diamante',
    target: 12,
    xpReward: 350,
    metric: 'course_prefix',
    coursePrefix: 'exp-',
    colors: { c1: '#65A30D', c2: '#365314', cHi: '#ECFCCB', coreBg: '#152208', glow: 'rgba(101,163,13,0.65)' },
  },
  {
    id: 'sec_guardian',
    title: 'Guardián de accesos',
    shortTag: 'SEGURIDAD WEB',
    description: 'Completa las 12 lecciones de Autenticación y seguridad básica.',
    category: 'cursos',
    rarity: 'mitico',
    target: 12,
    xpReward: 500,
    metric: 'course_prefix',
    coursePrefix: 'sec-',
    colors: { c1: '#E11D48', c2: '#881337', cHi: '#FFE4E6', coreBg: '#260A14', glow: 'rgba(225,29,72,0.68)' },
  },
];

export function getAchievementById(id: string): AchievementDef | undefined {
  return ACHIEVEMENTS_CATALOG.find((a) => a.id === id);
}

export function getAchievementVoiceUrl(id: BadgeArtworkId): string {
  return `./audio/achievements/${id}.mp3`;
}
