import fs from 'node:fs';
import path from 'node:path';

/**
 * Mide qué tan uniforme/repetitivo es el contenido de los cursos.
 * Uso (desde serpixes_mobile):  node scripts/audit-content.mjs
 * Vuelve a correrlo después de cada mejora para ver si los números bajan.
 */
const dir = path.join(process.cwd(), 'src', 'content', 'generated', 'courses');
let lessons = 0;
let exTotal = 0;
let paraQueEsto = 0;
let analogyPattern = 0;
const perLesson = {};
const types = {};
const fbC = {};
const fbW = {};

for (const f of fs.readdirSync(dir)) {
  const c = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const u of c.units) {
    for (const l of u.lessons) {
      lessons++;
      if (/^Esto sirve para/i.test(l.paraQue || '')) paraQueEsto++;
      if (/^[^.]{0,60} es (un|una|como|el|la) /i.test(l.conceptAnalogy || '')) analogyPattern++;
      const n = (l.exercises || []).length;
      perLesson[n] = (perLesson[n] || 0) + 1;
      for (const e of l.exercises || []) {
        exTotal++;
        types[e.type] = (types[e.type] || 0) + 1;
        fbC[e.feedbackCorrect] = (fbC[e.feedbackCorrect] || 0) + 1;
        fbW[e.feedbackWrong] = (fbW[e.feedbackWrong] || 0) + 1;
      }
    }
  }
}

const pct = (a, b) => `${Math.round((100 * a) / b)}%`;
const repeated = (o) => Object.values(o).filter((v) => v > 1).reduce((s, v) => s + v, 0);

console.log(`Lecciones: ${lessons} | Ejercicios: ${exTotal}`);
console.log(`Ejercicios por leccion (cantidad:lecciones): ${JSON.stringify(perLesson)}`);
console.log(`paraQue que empieza con "Esto sirve para": ${paraQueEsto} (${pct(paraQueEsto, lessons)})   META: < 15%`);
console.log(`Analogias con patron "X es un/una/como": ${analogyPattern} (${pct(analogyPattern, lessons)})   META: < 30%`);
console.log(`Feedback correcto repetido literalmente: ${repeated(fbC)} de ${exTotal} (${pct(repeated(fbC), exTotal)})   META: < 5%`);
console.log(`Feedback incorrecto repetido literalmente: ${repeated(fbW)} de ${exTotal} (${pct(repeated(fbW), exTotal)})   META: < 5%`);
const mc = types.multiple_choice || 0;
console.log(`Opcion multiple sobre el total: ${pct(mc, exTotal)}   META: < 20%`);
