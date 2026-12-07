import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';

const require = createRequire(import.meta.url);
const { runCodePayload } = require('../electron/runner.cjs');

// Load TS curriculum files via lightweight regex/transpilation using TypeScript compiler API
const ts = require('typescript');

function loadTsModule(relPath) {
  const abs = path.resolve(process.cwd(), relPath);
  const src = fs.readFileSync(abs, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function('require', 'module', 'exports', transpiled);
  fn((id) => {
    if (id.startsWith('./')) {
      const target = path.join(path.dirname(relPath), id + '.ts');
      return loadTsModule(target);
    }
    return {};
  }, mod, mod.exports);
  return mod.exports;
}

const { WORLDS, ALL_PLAYABLE_LEVELS } = loadTsModule('src/data/curriculum/index.ts');

console.log(`\n🧪 NEONBYTE Automated Curriculum Test Suite`);
console.log(`   Mundos totales: ${WORLDS.length} | Niveles jugables: ${ALL_PLAYABLE_LEVELS.length}\n`);

let passedLevels = 0;
let failedLevels = 0;

for (const lvl of ALL_PLAYABLE_LEVELS) {
  // 1. Starter code MUST fail hidden tests
  const starterRes = await runCodePayload({
    language: lvl.language,
    code: lvl.starterCode,
    setupSql: lvl.setupSql,
    tests: lvl.tests,
  });

  // 2. Reference solution MUST pass ALL hidden tests
  const solRes = await runCodePayload({
    language: lvl.language,
    code: lvl.solutionCode,
    setupSql: lvl.setupSql,
    tests: lvl.tests,
  });

  const starterRejected = !starterRes.allPassed;
  const solutionAccepted = solRes.allPassed;

  if (starterRejected && solutionAccepted) {
    passedLevels++;
    console.log(`  ✔ [${lvl.id}] (${lvl.language.toUpperCase()}) ${lvl.title} — starter rechazado, solución 100% verde (+${lvl.xpReward} XP, +${lvl.coinReward} monedas)`);
  } else {
    failedLevels++;
    console.error(`  ✖ [${lvl.id}] ${lvl.title}`);
    if (!starterRejected) console.error('      -> ERROR: El código inicial pasó los tests sin resolverse!');
    if (!solutionAccepted) {
      console.error('      -> ERROR: La solución de referencia falló:', solRes.stderr, solRes.testResults.filter((t) => !t.passed));
    }
  }
}

console.log(`\nResultado: ${passedLevels}/${ALL_PLAYABLE_LEVELS.length} niveles verificados correctamente.`);
if (failedLevels > 0) process.exit(1);
