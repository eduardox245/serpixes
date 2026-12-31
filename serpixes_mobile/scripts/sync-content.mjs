import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mobileRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(mobileRoot, '..');
const require = createRequire(path.join(repoRoot, 'package.json'));
const esbuild = require('esbuild');

const outDir = path.resolve(mobileRoot, 'src/content/generated');
fs.mkdirSync(outDir, { recursive: true });

const entrySource = `
import { COURSE_CONFIGS } from './content/catalog';
import { FUNDAMENTOS_UNIT1_LESSONS } from './content/fundamentos/unidad-1/lecciones';
import { FUNDAMENTOS_UNIT2_LESSONS } from './content/fundamentos/unidad-2/lecciones';
import { PYTHON_UNITS } from './content/python/units';
import { TERMINAL_GIT_UNITS } from './content/terminal-git/units';
import { INTERNET_UNITS } from './content/como-funciona-internet/units';
import { HTML_CSS_UNITS } from './content/html-css/units';
import { JAVASCRIPT_UNITS } from './content/javascript/units';
import { TYPESCRIPT_UNITS } from './content/typescript/units';
import { NODE_EXPRESS_UNITS } from './content/node-express/units';
import { APIS_REST_UNITS } from './content/apis-rest/units';
import { AUTH_SEGURIDAD_UNITS } from './content/auth-seguridad/units';
import { SQL_UNITS } from './content/sql/units';
import { MODELADO_BD_UNITS } from './content/modelado-bd/units';
import { NOSQL_UNITS } from './content/nosql/units';
import { IA_PRINCIPIANTES_UNITS } from './content/ia-principiantes/units';
import { PROMPTS_EFECTIVOS_UNITS } from './content/prompts-efectivos/units';
import { ETICA_IA_UNITS } from './content/etica-ia/units';
import { ACHIEVEMENTS_CATALOG } from './src/features/achievements/achievementsCatalog';
import { SHOP_CATALOG } from './src/features/shop/shopCatalog';

const FUNDAMENTOS_UNITS = [
  {
    id: 'fund-u1',
    courseId: 'fundamentos',
    order: 1,
    title: 'Pensar en pasos y guardar datos',
    description: 'Algoritmos, variables como cajas con etiqueta, tipos de datos, cuentas simples y tu primer ticket.',
    accentHex: '#6A4FE8',
    chestRewardGems: 30,
    lessons: FUNDAMENTOS_UNIT1_LESSONS,
  },
  {
    id: 'fund-u2',
    courseId: 'fundamentos',
    order: 2,
    title: 'Decisiones, bucles y funciones',
    description: 'Comparaciones, caminos con if/else/elif, repeticiones con for/while y tu primera función.',
    accentHex: '#2672F0',
    chestRewardGems: 40,
    lessons: FUNDAMENTOS_UNIT2_LESSONS,
  },
];

export const ALL_UNITS_BY_COURSE = {
  fundamentos: FUNDAMENTOS_UNITS,
  python: PYTHON_UNITS,
  'terminal-git': TERMINAL_GIT_UNITS,
  'como-funciona-internet': INTERNET_UNITS,
  'html-css': HTML_CSS_UNITS,
  javascript: JAVASCRIPT_UNITS,
  typescript: TYPESCRIPT_UNITS,
  'node-express': NODE_EXPRESS_UNITS,
  'apis-rest': APIS_REST_UNITS,
  'auth-seguridad': AUTH_SEGURIDAD_UNITS,
  sql: SQL_UNITS,
  'modelado-bd': MODELADO_BD_UNITS,
  nosql: NOSQL_UNITS,
  'ia-principiantes': IA_PRINCIPIANTES_UNITS,
  'prompts-efectivos': PROMPTS_EFECTIVOS_UNITS,
  'etica-ia': ETICA_IA_UNITS,
};

export const ALL_COURSE_CONFIGS = COURSE_CONFIGS;
export const ALL_ACHIEVEMENTS = ACHIEVEMENTS_CATALOG;
export const ALL_SHOP_ITEMS = SHOP_CATALOG;
`;

const tmpBundle = path.resolve(outDir, '_tmp_all_catalog.cjs');
await esbuild.build({
  stdin: {
    contents: entrySource,
    resolveDir: repoRoot,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: tmpBundle,
  alias: {
    '@': path.resolve(repoRoot, 'src'),
  },
});

const loaded = require(tmpBundle);
fs.unlinkSync(tmpBundle);

const BIOMES = [
  'Claro del Bosque',
  'Arroyo de Datos',
  'Cumbre de Cristal',
  'Sendero del Sol',
];

const coursesDir = path.resolve(outDir, 'courses');
fs.mkdirSync(coursesDir, { recursive: true });

let totalAvailable = 0;
let totalComingSoon = 0;
let totalLessons = 0;
let totalExercises = 0;
const exerciseTypes = {};
const glossaryMap = new Map();

const catalogSummary = [];

for (const cfg of loaded.ALL_COURSE_CONFIGS) {
  const unitsRaw = loaded.ALL_UNITS_BY_COURSE[cfg.id];
  const isAvailable = Array.isArray(unitsRaw) && unitsRaw.length > 0;

  if (isAvailable) {
    totalAvailable++;
    const units = unitsRaw.map((u, idx) => ({
      ...u,
      biome: BIOMES[idx % BIOMES.length],
    }));

    let courseLessons = 0;
    let courseExercises = 0;
    for (const u of units) {
      for (const l of u.lessons) {
        courseLessons++;
        totalLessons++;
        courseExercises += l.exercises.length;
        totalExercises += l.exercises.length;
        for (const ex of l.exercises) {
          exerciseTypes[ex.type] = (exerciseTypes[ex.type] || 0) + 1;
        }
        if (Array.isArray(l.terminosGlosario)) {
          for (const g of l.terminosGlosario) {
            const key = `${cfg.id}::${g.term.toLowerCase()}`;
            if (!glossaryMap.has(key)) {
              glossaryMap.set(key, {
                id: key,
                courseId: cfg.id,
                courseTitle: cfg.shortTitle || cfg.title,
                term: g.term,
                simpleDefinition: g.simpleDefinition,
                example: g.example,
              });
            }
          }
        }
      }
    }

    const coursePayload = { config: cfg, units };
    fs.writeFileSync(
      path.resolve(coursesDir, `${cfg.id}.json`),
      JSON.stringify(coursePayload),
      'utf8'
    );

    catalogSummary.push({
      id: cfg.id,
      title: cfg.title,
      shortTitle: cfg.shortTitle || cfg.title,
      description: cfg.description,
      category: cfg.category,
      order: cfg.order,
      available: true,
      unitCount: units.length,
      lessonCount: courseLessons,
      exerciseCount: courseExercises,
    });
  } else {
    totalComingSoon++;
    catalogSummary.push({
      id: cfg.id,
      title: cfg.title,
      shortTitle: cfg.shortTitle || cfg.title,
      description: cfg.description,
      category: cfg.category,
      order: cfg.order,
      available: false,
      unitCount: 0,
      lessonCount: 0,
      exerciseCount: 0,
    });
  }
}

// Validación estricta de paridad (cero pérdidas)
if (totalAvailable !== 16 || totalLessons !== 185 || totalExercises !== 1480) {
  throw new Error(
    `FALLO DE PARIDAD: cursos=${totalAvailable} (esp. 16), lecciones=${totalLessons} (esp. 185), ejercicios=${totalExercises} (esp. 1480)`
  );
}

// Exportar catálogo resumido, logros, tienda y glosario
fs.writeFileSync(
  path.resolve(outDir, 'catalog.json'),
  JSON.stringify(catalogSummary, null, 2),
  'utf8'
);

const cleanAchievements = loaded.ALL_ACHIEVEMENTS.map((a) => ({
  id: a.id,
  title: a.title,
  description: a.description,
  rank: a.rank,
  category: a.category,
  rewardGems: a.rewardGems ?? 15,
}));
fs.writeFileSync(
  path.resolve(outDir, 'achievements.json'),
  JSON.stringify(cleanAchievements, null, 2),
  'utf8'
);

fs.writeFileSync(
  path.resolve(outDir, 'shop.json'),
  JSON.stringify(loaded.ALL_SHOP_ITEMS, null, 2),
  'utf8'
);

fs.writeFileSync(
  path.resolve(outDir, 'glossary.json'),
  JSON.stringify(Array.from(glossaryMap.values()), null, 2),
  'utf8'
);

console.log('=== VALIDACIÓN DE PARIDAD COMPLETA ===');
console.log(`Cursos disponibles: ${totalAvailable} | Próximamente: ${totalComingSoon}`);
console.log(`Lecciones totales: ${totalLessons} | Ejercicios totales: ${totalExercises}`);
console.log(`Tipos de ejercicio (${Object.keys(exerciseTypes).length}/11):`, exerciseTypes);
console.log(`Logros exportados: ${cleanAchievements.length} | Tienda: ${loaded.ALL_SHOP_ITEMS.length} | Glosario: ${glossaryMap.size}`);
