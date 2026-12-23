import { CourseSchema, UnitSchema, type Course, type Lesson, type Unit } from '@/features/exercises/schema';
import type { CourseConfig } from './courseConfig';

import { COURSE_CONFIG as FUNDAMENTOS_CFG } from './fundamentos/config';
import { COURSE_CONFIG as TERMINAL_GIT_CFG } from './terminal-git/config';
import { COURSE_CONFIG as INTERNET_CFG } from './como-funciona-internet/config';
import { COURSE_CONFIG as HTML_CSS_CFG } from './html-css/config';
import { COURSE_CONFIG as JS_CFG } from './javascript/config';
import { COURSE_CONFIG as TS_CFG } from './typescript/config';
import { COURSE_CONFIG as REACT_CFG } from './react/config';
import { COURSE_CONFIG as PYTHON_CFG } from './python/config';
import { COURSE_CONFIG as NODE_CFG } from './node-express/config';
import { COURSE_CONFIG as APIS_CFG } from './apis-rest/config';
import { COURSE_CONFIG as AUTH_CFG } from './auth-seguridad/config';
import { COURSE_CONFIG as SQL_CFG } from './sql/config';
import { COURSE_CONFIG as MODELADO_CFG } from './modelado-bd/config';
import { COURSE_CONFIG as NOSQL_CFG } from './nosql/config';
import { COURSE_CONFIG as IA_BASICA_CFG } from './ia-principiantes/config';
import { COURSE_CONFIG as PROMPTS_CFG } from './prompts-efectivos/config';
import { COURSE_CONFIG as APIS_IA_CFG } from './consumir-apis-ia/config';
import { COURSE_CONFIG as ETICA_IA_CFG } from './etica-ia/config';
import { COURSE_CONFIG as JAVA_CFG } from './java/config';
import { COURSE_CONFIG as CSHARP_CFG } from './csharp/config';
import { COURSE_CONFIG as CPP_CFG } from './cpp/config';
import { COURSE_CONFIG as PHP_CFG } from './php/config';
import { COURSE_CONFIG as GO_CFG } from './go/config';
import { COURSE_CONFIG as KOTLIN_CFG } from './kotlin/config';

import { FUNDAMENTOS_UNIT1_LESSONS } from './fundamentos/unidad-1/lecciones';
import { FUNDAMENTOS_UNIT2_LESSONS } from './fundamentos/unidad-2/lecciones';

export const COURSE_CONFIGS: CourseConfig[] = [
  FUNDAMENTOS_CFG,
  TERMINAL_GIT_CFG,
  INTERNET_CFG,
  HTML_CSS_CFG,
  JS_CFG,
  TS_CFG,
  REACT_CFG,
  PYTHON_CFG,
  NODE_CFG,
  APIS_CFG,
  AUTH_CFG,
  SQL_CFG,
  MODELADO_CFG,
  NOSQL_CFG,
  IA_BASICA_CFG,
  PROMPTS_CFG,
  APIS_IA_CFG,
  ETICA_IA_CFG,
  JAVA_CFG,
  CSHARP_CFG,
  CPP_CFG,
  PHP_CFG,
  GO_CFG,
  KOTLIN_CFG,
].sort((a, b) => a.order - b.order);

const FUNDAMENTOS_UNITS: Unit[] = [
  {
    id: 'fund-u1',
    courseId: 'fundamentos',
    order: 1,
    title: 'Pensar en pasos y guardar datos',
    description:
      'Algoritmos, variables como cajas con etiqueta, tipos de datos, cuentas simples y tu primer ticket.',
    accentHex: '#6A4FE8',
    chestRewardGems: 30,
    lessons: FUNDAMENTOS_UNIT1_LESSONS,
  },
  {
    id: 'fund-u2',
    courseId: 'fundamentos',
    order: 2,
    title: 'Decisiones, bucles y funciones',
    description:
      'Comparaciones, caminos con if/else/elif, repeticiones con for/while y tu primera función.',
    accentHex: '#2672F0',
    chestRewardGems: 40,
    lessons: FUNDAMENTOS_UNIT2_LESSONS,
  },
];

/** In-memory cache of lazily loaded course units */
const loadedUnitsCache = new Map<string, Unit[]>([['fundamentos', FUNDAMENTOS_UNITS]]);

/** Per-course dynamic loaders so startup bundle only ships Fundamentos eagerly */
const UNIT_LOADERS: Record<string, () => Promise<Unit[]>> = {
  python: async () => (await import('./python/units')).PYTHON_UNITS,
  'terminal-git': async () => (await import('./terminal-git/units')).TERMINAL_GIT_UNITS,
  'como-funciona-internet': async () =>
    (await import('./como-funciona-internet/units')).INTERNET_UNITS,
  'html-css': async () => (await import('./html-css/units')).HTML_CSS_UNITS,
  javascript: async () => (await import('./javascript/units')).JAVASCRIPT_UNITS,
  typescript: async () => (await import('./typescript/units')).TYPESCRIPT_UNITS,
  'node-express': async () => (await import('./node-express/units')).NODE_EXPRESS_UNITS,
  'apis-rest': async () => (await import('./apis-rest/units')).APIS_REST_UNITS,
  'auth-seguridad': async () =>
    (await import('./auth-seguridad/units')).AUTH_SEGURIDAD_UNITS,
  sql: async () => (await import('./sql/units')).SQL_UNITS,
  nosql: async () => (await import('./nosql/units')).NOSQL_UNITS,
  'ia-principiantes': async () =>
    (await import('./ia-principiantes/units')).IA_PRINCIPIANTES_UNITS,
  'modelado-bd': async () => (await import('./modelado-bd/units')).MODELADO_BD_UNITS,
  'prompts-efectivos': async () =>
    (await import('./prompts-efectivos/units')).PROMPTS_EFECTIVOS_UNITS,
  'etica-ia': async () => (await import('./etica-ia/units')).ETICA_IA_UNITS,
};

function buildCourseFromConfig(cfg: CourseConfig, units: Unit[]): Course {
  return CourseSchema.parse({
    id: cfg.id,
    title: cfg.title,
    shortTitle: cfg.shortTitle,
    description: cfg.description,
    category: cfg.category,
    color: cfg.color,
    depth: cfg.depth,
    icon: cfg.icon,
    regionId: cfg.regionId,
    order: cfg.order,
    status: cfg.status,
    prerequisites: cfg.prerequisites,
    isGuidedOnly: cfg.isGuidedOnly,
    track: cfg.track,
    language: cfg.language,
    plan: cfg.plan,
    isPremium: false,
    available: cfg.status !== 'proximamente',
    units,
  });
}

export const COURSES: Course[] = COURSE_CONFIGS.map((cfg) =>
  buildCourseFromConfig(cfg, loadedUnitsCache.get(cfg.id) ?? [])
);

export function getCourseConfigById(courseId: string): CourseConfig {
  return COURSE_CONFIGS.find((c) => c.id === courseId) ?? COURSE_CONFIGS[0];
}

export function getCourseById(courseId: string): Course {
  const cfg = getCourseConfigById(courseId);
  return buildCourseFromConfig(cfg, loadedUnitsCache.get(cfg.id) ?? []);
}

export function hasLoadedUnits(courseId: string): boolean {
  return loadedUnitsCache.has(courseId) || !(courseId in UNIT_LOADERS);
}

export async function loadCourseUnits(courseId: string): Promise<Unit[]> {
  if (loadedUnitsCache.has(courseId)) {
    return loadedUnitsCache.get(courseId)!;
  }
  const loader = UNIT_LOADERS[courseId];
  if (!loader) {
    loadedUnitsCache.set(courseId, []);
    return [];
  }
  const rawUnits = await loader();
  const parsed = rawUnits.map((u) => UnitSchema.parse(u));
  loadedUnitsCache.set(courseId, parsed);
  return parsed;
}

export async function loadAllCourses(): Promise<Course[]> {
  await Promise.all(Object.keys(UNIT_LOADERS).map((id) => loadCourseUnits(id)));
  return COURSE_CONFIGS.map((cfg) =>
    buildCourseFromConfig(cfg, loadedUnitsCache.get(cfg.id) ?? [])
  );
}

export function getAllLessons(): Lesson[] {
  const list: Lesson[] = [];
  for (const units of loadedUnitsCache.values()) {
    for (const u of units) {
      list.push(...u.lessons);
    }
  }
  return list;
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return getAllLessons().find((l) => l.id === lessonId);
}
