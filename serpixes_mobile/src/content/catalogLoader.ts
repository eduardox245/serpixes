import rawCatalog from './generated/catalog.json';
import rawAchievements from './generated/achievements.json';
import rawShop from './generated/shop.json';
import rawGlossary from './generated/glossary.json';
import type {
  AchievementCatalogEntry,
  CourseCatalogEntry,
  CourseData,
  GlossaryCatalogEntry,
  ShopCatalogEntry,
} from './types';

export const COURSE_CATALOG = rawCatalog as CourseCatalogEntry[];
export const ACHIEVEMENTS_CATALOG = rawAchievements as AchievementCatalogEntry[];
export const SHOP_CATALOG = rawShop as ShopCatalogEntry[];
export const GLOSSARY_CATALOG = rawGlossary as GlossaryCatalogEntry[];

const COURSE_LOADERS: Record<string, () => CourseData> = {
  fundamentos: () => require('./generated/courses/fundamentos.json') as CourseData,
  'terminal-git': () => require('./generated/courses/terminal-git.json') as CourseData,
  'como-funciona-internet': () =>
    require('./generated/courses/como-funciona-internet.json') as CourseData,
  'html-css': () => require('./generated/courses/html-css.json') as CourseData,
  javascript: () => require('./generated/courses/javascript.json') as CourseData,
  typescript: () => require('./generated/courses/typescript.json') as CourseData,
  react: () => require('./generated/courses/react.json') as CourseData,
  python: () => require('./generated/courses/python.json') as CourseData,
  'node-express': () => require('./generated/courses/node-express.json') as CourseData,
  'apis-rest': () => require('./generated/courses/apis-rest.json') as CourseData,
  'auth-seguridad': () => require('./generated/courses/auth-seguridad.json') as CourseData,
  sql: () => require('./generated/courses/sql.json') as CourseData,
  'modelado-bd': () => require('./generated/courses/modelado-bd.json') as CourseData,
  nosql: () => require('./generated/courses/nosql.json') as CourseData,
  'ia-principiantes': () => require('./generated/courses/ia-principiantes.json') as CourseData,
  'prompts-efectivos': () => require('./generated/courses/prompts-efectivos.json') as CourseData,
  'consumir-apis-ia': () => require('./generated/courses/consumir-apis-ia.json') as CourseData,
  'etica-ia': () => require('./generated/courses/etica-ia.json') as CourseData,
  java: () => require('./generated/courses/java.json') as CourseData,
  csharp: () => require('./generated/courses/csharp.json') as CourseData,
  cpp: () => require('./generated/courses/cpp.json') as CourseData,
  php: () => require('./generated/courses/php.json') as CourseData,
  go: () => require('./generated/courses/go.json') as CourseData,
  kotlin: () => require('./generated/courses/kotlin.json') as CourseData,
};

const courseCache = new Map<string, CourseData>();

export function getCourseById(courseId: string): CourseData {
  const cached = courseCache.get(courseId);
  if (cached) return cached;
  const loader = COURSE_LOADERS[courseId] ?? COURSE_LOADERS.fundamentos;
  const loaded = loader();
  courseCache.set(courseId, loaded);
  return loaded;
}

export function getAvailableCourseIds(): string[] {
  return Object.keys(COURSE_LOADERS);
}
