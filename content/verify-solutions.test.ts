import { describe, expect, it } from 'vitest';
import { COURSES, getAllLessons } from './catalog';
import { runCode } from '@/core/runners';
import { validateLessonPedagogy } from '@/features/exercises/pedagogicalValidator';
import { CourseSchema } from '@/features/exercises/schema';
import { validateExercise, type ExerciseSubmission } from '@/features/exercises/validator';

const UPGRADED_UNITS = new Set(['fund-u1', 'fund-u2', 'py-u1', 'py-u2']);

describe('Curriculum Content Verification (npm run test:content)', () => {
  it('validates every course, unit, and lesson against Zod schemas', () => {
    for (const course of COURSES) {
      expect(() => CourseSchema.parse(course)).not.toThrow();
    }
  });

  it('enforces the 15-point pedagogical rubric on all upgraded units', () => {
    const allErrors: string[] = [];
    for (const course of COURSES) {
      const seenGlossary = new Set<string>();
      for (const unit of course.units) {
        for (const lesson of unit.lessons) {
          for (const g of lesson.terminosGlosario ?? []) {
            seenGlossary.add(g.term.toLowerCase());
          }
          if (UPGRADED_UNITS.has(unit.id)) {
            allErrors.push(...validateLessonPedagogy(lesson, seenGlossary));
          }
        }
      }
    }
    expect(allErrors, allErrors.join('\n')).toEqual([]);
  });

  it('executes ALL reference solutions against their validators and runners', async () => {
    const lessons = getAllLessons();
    expect(lessons.length).toBeGreaterThanOrEqual(10);

    for (const lesson of lessons) {
      for (const ex of lesson.exercises) {
        let submission: ExerciseSubmission;

        switch (ex.type) {
          case 'tap_fill':
            submission = {
              type: 'tap_fill',
              filled: Array.isArray(ex.answer) ? ex.answer : [ex.answer],
            };
            break;
          case 'multiple_choice':
            submission = {
              type: 'multiple_choice',
              selectedOptionId: ex.correctOptionId,
            };
            break;
          case 'reorder':
            submission = {
              type: 'reorder',
              order: ex.correctOrder,
            };
            break;
          case 'predict_output':
            submission = {
              type: 'predict_output',
              selectedOutput: ex.correctOutput,
            };
            break;
          case 'find_bug':
            submission = {
              type: 'find_bug',
              selectedLineIndex: ex.bugLineIndex,
            };
            break;
          case 'match_pairs':
            submission = {
              type: 'match_pairs',
              matchedPairs: Object.fromEntries(ex.pairs.map((p) => [p.id, p.right])),
            };
            break;
          case 'type_code': {
            const runRes = await runCode({
              language: ex.language,
              code: ex.solutionCode,
              tests: ex.tests,
            });
            expect(runRes.ok, `Runner failed for ${lesson.id}/${ex.id}: ${runRes.stderr}`).toBe(
              true
            );
            submission = {
              type: 'type_code',
              code: ex.solutionCode,
              runnerStdout: runRes.stdout,
            };
            break;
          }
          case 'mini_project': {
            const runRes = await runCode({
              language: ex.language,
              code: ex.solutionCode,
              tests: ex.tests,
            });
            expect(runRes.ok, `Runner failed for ${lesson.id}/${ex.id}: ${runRes.stderr}`).toBe(
              true
            );
            submission = {
              type: 'mini_project',
              code: ex.solutionCode,
              checkedItems: ex.checklist.map((_, i) => i),
              runnerStdout: runRes.stdout,
            };
            break;
          }
        }

        const result = validateExercise(ex, submission);
        expect(
          result.isCorrect,
          `Reference solution failed validation for ${lesson.id}/${ex.id}: ${result.message}`
        ).toBe(true);
      }
    }
  });
});
