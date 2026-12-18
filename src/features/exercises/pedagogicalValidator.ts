import type { Lesson } from './schema';

const MAX_THEORY_WORDS = 60;

/**
 * Technical terms that must NEVER appear in an upgraded lesson without an entry
 * in the cumulative glossary (either in this lesson or an earlier lesson in the unit).
 */
const TRACKED_TECHNICAL_TERMS: { canonical: string; regex: RegExp }[] = [
  { canonical: 'algoritmo', regex: /\balgoritmos?\b/i },
  { canonical: 'variable', regex: /\bvariables?\b/i },
  { canonical: 'string', regex: /\bstrings?\b/i },
  { canonical: 'booleano', regex: /\bbooleanos?\b/i },
  { canonical: 'sintaxis', regex: /\bsintaxis\b/i },
  { canonical: 'consola', regex: /\bconsola\b/i },
  { canonical: 'operador', regex: /\boperador(?:es)?\b/i },
  { canonical: 'sangría', regex: /\bsangr[ií]a\b/i },
  { canonical: 'condicional', regex: /\bcondicional(?:es)?\b/i },
  { canonical: 'bucle', regex: /\bbucles?\b/i },
  { canonical: 'función', regex: /\bfunci[oó]n(?:es)?\b/i },
  { canonical: 'parámetro', regex: /\bpar[aá]metros?\b/i },
  { canonical: 'lista', regex: /\blistas?\b/i },
  { canonical: 'f-string', regex: /\bf-strings?\b/i },
];

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function validateLessonPedagogy(
  lesson: Lesson,
  knownGlossaryTerms: Set<string> = new Set()
): string[] {
  const errors: string[] = [];

  // 1. Hook & Analogies (<= 60 words each)
  if (!lesson.gancho) {
    errors.push(`${lesson.id}: falta el campo "gancho" cotidiano.`);
  } else if (countWords(lesson.gancho) > MAX_THEORY_WORDS) {
    errors.push(`${lesson.id}: "gancho" excede ${MAX_THEORY_WORDS} palabras.`);
  }

  if (!lesson.conceptAnalogy || lesson.conceptAnalogy.trim().length < 10) {
    errors.push(`${lesson.id}: falta analogía principal ("conceptAnalogy").`);
  } else if (countWords(lesson.conceptAnalogy) > MAX_THEORY_WORDS) {
    errors.push(`${lesson.id}: "conceptAnalogy" excede ${MAX_THEORY_WORDS} palabras.`);
  }

  if (!lesson.analogiaAlternativa) {
    errors.push(`${lesson.id}: falta "analogiaAlternativa" para "Explícamelo de otra forma".`);
  } else if (countWords(lesson.analogiaAlternativa) > MAX_THEORY_WORDS) {
    errors.push(`${lesson.id}: "analogiaAlternativa" excede ${MAX_THEORY_WORDS} palabras.`);
  }

  // 2. Contexto local, ejemplo comentado, errores comunes y resumen
  if (!lesson.contextoLocal) {
    errors.push(`${lesson.id}: falta "contextoLocal".`);
  }
  if (!lesson.ejemploComentado || lesson.ejemploComentado.lines.length === 0) {
    errors.push(`${lesson.id}: falta "ejemploComentado" (código explicado línea por línea).`);
  }
  if (!lesson.erroresComunes || lesson.erroresComunes.length === 0) {
    errors.push(`${lesson.id}: falta "erroresComunes".`);
  }
  if (!lesson.resumen || lesson.resumen.learnedPoints.length < 2) {
    errors.push(`${lesson.id}: falta "resumen" con al menos 2 puntos en "Lo que aprendiste".`);
  }

  // 3. Exercise count & variety (>= 8 exercises, >= 3 distinct types)
  if (lesson.exercises.length < 8) {
    errors.push(`${lesson.id}: tiene ${lesson.exercises.length} ejercicios (mínimo 8).`);
  }
  const distinctTypes = new Set(lesson.exercises.map((e) => e.type));
  if (distinctTypes.size < 3) {
    errors.push(`${lesson.id}: tiene solo ${distinctTypes.size} tipos de ejercicio (mínimo 3).`);
  }

  // 4. Per-exercise checks: 3 progressive hints + specific feedback
  for (const ex of lesson.exercises) {
    if (ex.hints.length < 3) {
      errors.push(`${lesson.id}/${ex.id}: tiene ${ex.hints.length} pistas (se requieren 3 niveles).`);
    }
    if (/^incorrecto\.?$/i.test(ex.feedbackWrong.trim()) || ex.feedbackWrong.trim().length < 15) {
      errors.push(`${lesson.id}/${ex.id}: feedbackWrong demasiado corto o genérico.`);
    }
    if (ex.feedbackCorrect.trim().length < 12) {
      errors.push(`${lesson.id}/${ex.id}: feedbackCorrect demasiado corto.`);
    }
  }

  // 5. Technical terms must exist in cumulative glossary
  const lessonTerms = new Set(
    [
      ...knownGlossaryTerms,
      ...(lesson.terminosGlosario ?? []).map((g) => g.term.toLowerCase()),
    ]
  );

  const combinedProse = [
    lesson.title,
    lesson.subtitle,
    lesson.gancho ?? '',
    lesson.conceptAnalogy,
    lesson.analogiaAlternativa ?? '',
    ...lesson.exercises.map((e) => e.prompt),
  ].join(' ');

  for (const tracked of TRACKED_TECHNICAL_TERMS) {
    if (tracked.regex.test(combinedProse)) {
      const covered = Array.from(lessonTerms).some(
        (t) => t.includes(tracked.canonical) || tracked.regex.test(t)
      );
      if (!covered) {
        errors.push(
          `${lesson.id}: usa el término técnico "${tracked.canonical}" sin entrada en terminosGlosario.`
        );
      }
    }
  }

  return errors;
}
