import { describe, expect, it } from 'vitest';
import { loadAllCourses } from './catalog';
import { runCode } from '@/core/runners';
import { MockHttpRunner } from '@/core/runners/mockHttp/mockHttpRunner';
import { MockNoSqlRunner } from '@/core/runners/mockNoSql/mockNoSqlRunner';
import { MockExpressRunner } from '@/core/runners/mockExpress/mockExpressRunner';
import { checkAndTranspileTypeScript } from '@/core/runners/tsTypeChecker';
import {
  validateLessonClarity,
  validateLessonPedagogy,
} from '@/features/exercises/pedagogicalValidator';
import { CourseSchema } from '@/features/exercises/schema';
import { validateExercise, type ExerciseSubmission } from '@/features/exercises/validator';

const UPGRADED_UNITS = new Set([
  'fund-u1',
  'fund-u2',
  'py-u1',
  'py-u2',
  'git-u1',
  'git-u2',
  'js-u1',
  'js-u2',
  'html-u1',
  'html-u2',
  'sql-u1',
  'sql-u2',
  'net-u1',
  'net-u2',
  'ia-u1',
  'ia-u2',
  'mod-u1',
  'mod-u2',
  'prm-u1',
  'prm-u2',
  'eti-u1',
  'eti-u2',
  'ts-u1',
  'ts-u2',
  'api-u1',
  'api-u2',
  'api-u3',
  'nosql-u1',
  'nosql-u2',
  'exp-u1',
  'exp-u2',
  'sec-u1',
  'sec-u2',
]);
const CLARITY_UPGRADED_LESSONS = new Set([
  'fund-u1-l1',
  'fund-u1-l2',
  'fund-u1-l3',
  'fund-u1-l4',
  'fund-u1-l5',
  'fund-u1-l6',
  'fund-u2-l1',
  'fund-u2-l2',
  'fund-u2-l3',
  'fund-u2-l4',
  'fund-u2-l5',
  'fund-u2-l6',
  'py-u1-l1',
  'py-u1-l2',
  'py-u1-l3',
  'py-u1-l4',
  'py-u1-l5',
  'py-u1-l6',
  'py-u2-l1',
  'py-u2-l2',
  'py-u2-l3',
  'py-u2-l4',
  'py-u2-l5',
  'py-u2-l6',
  'js-u1-l1',
  'js-u1-l2',
  'js-u1-l3',
  'js-u1-l4',
  'js-u2-l1',
  'js-u2-l2',
  'js-u2-l3',
  'js-u2-l4',
  'html-u1-l1',
  'html-u1-l2',
  'html-u1-l3',
  'html-u1-l4',
  'html-u2-l1',
  'html-u2-l2',
  'html-u2-l3',
  'html-u2-l4',
  'sql-u1-l1',
  'sql-u1-l2',
  'sql-u1-l3',
  'sql-u1-l4',
  'sql-u2-l1',
  'sql-u2-l2',
  'sql-u2-l3',
  'sql-u2-l4',
  'git-u1-l1',
  'git-u1-l2',
  'git-u1-l3',
  'git-u1-l4',
  'git-u1-l5',
  'git-u1-l6',
  'git-u2-l1',
  'git-u2-l2',
  'git-u2-l3',
  'git-u2-l4',
  'git-u2-l5',
  'git-u2-l6',
  'net-u1-l1',
  'net-u1-l2',
  'net-u1-l3',
  'net-u1-l4',
  'net-u1-l5',
  'net-u1-l6',
  'net-u2-l1',
  'net-u2-l2',
  'net-u2-l3',
  'net-u2-l4',
  'net-u2-l5',
  'net-u2-l6',
  'ia-u1-l1',
  'ia-u1-l2',
  'ia-u1-l3',
  'ia-u1-l4',
  'ia-u1-l5',
  'ia-u1-l6',
  'ia-u2-l1',
  'ia-u2-l2',
  'ia-u2-l3',
  'ia-u2-l4',
  'ia-u2-l5',
  'ia-u2-l6',
  'mod-u1-l1',
  'mod-u1-l2',
  'mod-u1-l3',
  'mod-u1-l4',
  'mod-u1-l5',
  'mod-u1-l6',
  'mod-u2-l1',
  'mod-u2-l2',
  'mod-u2-l3',
  'mod-u2-l4',
  'mod-u2-l5',
  'mod-u2-l6',
  'prm-u1-l1',
  'prm-u1-l2',
  'prm-u1-l3',
  'prm-u1-l4',
  'prm-u1-l5',
  'prm-u1-l6',
  'prm-u2-l1',
  'prm-u2-l2',
  'prm-u2-l3',
  'prm-u2-l4',
  'prm-u2-l5',
  'prm-u2-l6',
  'eti-u1-l1',
  'eti-u1-l2',
  'eti-u1-l3',
  'eti-u1-l4',
  'eti-u1-l5',
  'eti-u1-l6',
  'eti-u2-l1',
  'eti-u2-l2',
  'eti-u2-l3',
  'eti-u2-l4',
  'eti-u2-l5',
  'eti-u2-l6',
  'ts-u1-l1',
  'ts-u1-l2',
  'ts-u1-l3',
  'ts-u1-l4',
  'ts-u1-l5',
  'ts-u1-l6',
  'ts-u2-l1',
  'ts-u2-l2',
  'ts-u2-l3',
  'ts-u2-l4',
  'ts-u2-l5',
  'ts-u2-l6',
  'api-u1-l1',
  'api-u1-l2',
  'api-u1-l3',
  'api-u1-l4',
  'api-u1-l5',
  'api-u1-l6',
  'api-u2-l1',
  'api-u2-l2',
  'api-u2-l3',
  'api-u2-l4',
  'api-u3-l1',
  'api-u3-l2',
  'api-u3-l3',
  'api-u3-l4',
  'api-u3-l5',
  'api-u3-l6',
  'api-u3-l7',
  'nosql-u1-l1',
  'nosql-u1-l2',
  'nosql-u1-l3',
  'nosql-u1-l4',
  'nosql-u1-l5',
  'nosql-u1-l6',
  'nosql-u2-l1',
  'nosql-u2-l2',
  'nosql-u2-l3',
  'nosql-u2-l4',
  'nosql-u2-l5',
  'nosql-u2-l6',
  'exp-u1-l1',
  'exp-u1-l2',
  'exp-u1-l3',
  'exp-u1-l4',
  'exp-u1-l5',
  'exp-u1-l6',
  'exp-u2-l1',
  'exp-u2-l2',
  'exp-u2-l3',
  'exp-u2-l4',
  'exp-u2-l5',
  'exp-u2-l6',
  'sec-u1-l1',
  'sec-u1-l2',
  'sec-u1-l3',
  'sec-u1-l4',
  'sec-u1-l5',
  'sec-u1-l6',
  'sec-u2-l1',
  'sec-u2-l2',
  'sec-u2-l3',
  'sec-u2-l4',
  'sec-u2-l5',
  'sec-u2-l6',
]);

describe('Curriculum Content Verification (npm run test:content)', () => {
  it('validates every course, unit, and lesson against Zod schemas', async () => {
    const courses = await loadAllCourses();
    for (const course of courses) {
      expect(() => CourseSchema.parse(course)).not.toThrow();
    }
  });

  it('enforces the 15-point pedagogical rubric on all upgraded units', async () => {
    const courses = await loadAllCourses();
    const allErrors: string[] = [];
    for (const course of courses) {
      const seenGlossary = new Set<string>();
      for (const unit of course.units) {
        for (const lesson of unit.lessons) {
          for (const g of lesson.terminosGlosario ?? []) {
            seenGlossary.add(g.term.toLowerCase());
          }
          if (CLARITY_UPGRADED_LESSONS.has(lesson.id)) {
            allErrors.push(...validateLessonClarity(lesson, seenGlossary));
          } else if (UPGRADED_UNITS.has(unit.id)) {
            allErrors.push(...validateLessonPedagogy(lesson, seenGlossary));
          }
        }
      }
    }
    expect(allErrors, allErrors.join('\n')).toEqual([]);
  });

  it('executes ALL reference solutions against their validators and runners', async () => {
    const courses = await loadAllCourses();
    const lessons = courses.flatMap((c) => c.units.flatMap((u) => u.lessons));
    expect(lessons.length).toBeGreaterThanOrEqual(36);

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
          case 'http_request': {
            const mockRunner = new MockHttpRunner();
            await mockRunner.reset();
            const response = await mockRunner.send(ex.solutionRequest);
            expect(
              response.status,
              `MockHttpRunner status mismatch for ${lesson.id}/${ex.id}: got ${response.status} (${response.rawBody})`
            ).toBe(ex.expectedStatus);
            submission = {
              type: 'http_request',
              request: ex.solutionRequest,
              response,
            };
            mockRunner.dispose();
            break;
          }
          case 'nosql_query': {
            const nosqlRunner = new MockNoSqlRunner();
            await nosqlRunner.reset();
            const res = await nosqlRunner.execute(ex.solutionQuery);
            expect(
              res.ok,
              `MockNoSqlRunner failed for ${lesson.id}/${ex.id}: ${res.friendlyError}`
            ).toBe(true);
            submission = {
              type: 'nosql_query',
              query: ex.solutionQuery,
              result: res,
            };
            nosqlRunner.dispose();
            break;
          }
          case 'express_handler': {
            const expressRunner = new MockExpressRunner();
            const reqs = ex.testCases.map((tc) => ({
              method: tc.request.method,
              path: tc.request.path,
              headers: tc.request.headers,
              body: tc.request.body,
            }));
            const runResult = await expressRunner.run(ex.solutionCode, reqs);
            expect(
              runResult.ok,
              `MockExpressRunner failed for ${lesson.id}/${ex.id}: ${runResult.friendlyError}`
            ).toBe(true);
            submission = {
              type: 'express_handler',
              code: ex.solutionCode,
              runResult,
            };
            expressRunner.dispose();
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

  it('verifies every TypeScript find_bug exercise fails on buggy code and compiles cleanly with fixedLine', async () => {
    const courses = await loadAllCourses();
    const tsCourse = courses.find((c) => c.id === 'typescript');
    expect(tsCourse).toBeDefined();

    const findBugExercises = (tsCourse?.units ?? []).flatMap((u) =>
      u.lessons.flatMap((l) =>
        l.exercises
          .filter((ex) => ex.type === 'find_bug')
          .map((ex) => ({ lessonId: l.id, ex }))
      )
    );
    expect(findBugExercises.length).toBeGreaterThanOrEqual(10);

    for (const { lessonId, ex } of findBugExercises) {
      if (ex.type !== 'find_bug') continue;
      const buggyCode = ex.lines.join('\n');
      const buggyCheck = await checkAndTranspileTypeScript(buggyCode);
      expect(
        buggyCheck.ok,
        `Expected real TS compiler error for buggy code in ${lessonId}/${ex.id}, but it compiled cleanly!`
      ).toBe(false);

      const fixedLines = [...ex.lines];
      fixedLines[ex.bugLineIndex] = ex.fixedLine;
      const fixedCode = fixedLines.join('\n');
      const fixedCheck = await checkAndTranspileTypeScript(fixedCode);
      expect(
        fixedCheck.ok,
        `Expected fixedLine to compile cleanly in ${lessonId}/${ex.id}, got: ${fixedCheck.rawError}`
      ).toBe(true);
    }
  });
});
