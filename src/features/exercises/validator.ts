import type {
  Exercise,
  FindBugExercise,
  MatchPairsExercise,
  MiniProjectExercise,
  MultipleChoiceExercise,
  PredictOutputExercise,
  ReorderExercise,
  TapFillExercise,
  TypeCodeExercise,
} from './schema';

export type ExerciseSubmission =
  | { type: 'tap_fill'; filled: string[] }
  | { type: 'multiple_choice'; selectedOptionId: string }
  | { type: 'reorder'; order: string[] }
  | { type: 'predict_output'; selectedOutput: string }
  | { type: 'find_bug'; selectedLineIndex: number }
  | { type: 'type_code'; code: string; runnerStdout?: string }
  | { type: 'match_pairs'; matchedPairs: Record<string, string> }
  | { type: 'mini_project'; code: string; checkedItems: number[]; runnerStdout?: string };

export interface TestCheckResult {
  id: string;
  description: string;
  passed: boolean;
}

export interface ValidationResult {
  isCorrect: boolean;
  message: string;
  output?: string;
  passedTests?: TestCheckResult[];
}

export function normalizeToken(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function normalizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export function validateTapFill(
  exercise: TapFillExercise,
  filled: string[]
): ValidationResult {
  const expected = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
  const isCorrect =
    filled.length === expected.length &&
    expected.every((ans, idx) => normalizeToken(filled[idx] ?? '') === normalizeToken(ans));

  return {
    isCorrect,
    message: isCorrect ? exercise.feedbackCorrect : exercise.feedbackWrong,
    output: isCorrect ? exercise.expectedOutput : undefined,
  };
}

export function validateMultipleChoice(
  exercise: MultipleChoiceExercise,
  selectedOptionId: string
): ValidationResult {
  const isCorrect = selectedOptionId === exercise.correctOptionId;
  const option = exercise.options.find((o) => o.id === selectedOptionId);
  const message = isCorrect
    ? option?.explanation || exercise.feedbackCorrect
    : option?.explanation
    ? `${option.explanation} ${exercise.feedbackWrong}`
    : exercise.feedbackWrong;

  return { isCorrect, message };
}

export function validateReorder(
  exercise: ReorderExercise,
  order: string[]
): ValidationResult {
  const isCorrect =
    order.length === exercise.correctOrder.length &&
    exercise.correctOrder.every(
      (item, idx) => normalizeToken(order[idx] ?? '') === normalizeToken(item)
    );

  return {
    isCorrect,
    message: isCorrect ? exercise.feedbackCorrect : exercise.feedbackWrong,
  };
}

export function validatePredictOutput(
  exercise: PredictOutputExercise,
  selectedOutput: string
): ValidationResult {
  const isCorrect =
    normalizeMultiline(selectedOutput) === normalizeMultiline(exercise.correctOutput);

  return {
    isCorrect,
    message: isCorrect ? exercise.feedbackCorrect : exercise.feedbackWrong,
    output: exercise.correctOutput,
  };
}

export function validateFindBug(
  exercise: FindBugExercise,
  selectedLineIndex: number
): ValidationResult {
  const isCorrect = selectedLineIndex === exercise.bugLineIndex;
  return {
    isCorrect,
    message: isCorrect ? exercise.feedbackCorrect : exercise.feedbackWrong,
  };
}

export function validateMatchPairs(
  exercise: MatchPairsExercise,
  matchedPairs: Record<string, string>
): ValidationResult {
  const isCorrect =
    Object.keys(matchedPairs).length === exercise.pairs.length &&
    exercise.pairs.every((pair) => matchedPairs[pair.id] === pair.right);

  return {
    isCorrect,
    message: isCorrect ? exercise.feedbackCorrect : exercise.feedbackWrong,
  };
}

/**
 * Lightweight deterministic evaluator used in Phase 2 before Web Worker runners (Phase 3)
 * are connected. Safely simulates basic variable assignments and print()/console.log() calls.
 */
export function simulateBasicOutput(code: string): string {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  const vars: Record<string, string> = {};
  const outputs: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;

    // Simple variable assignment: nombre = "Ana" | let x = 5 | const x = 5
    const assignMatch = line.match(/^(?:let|const|var)?\s*([a-zA-Z_]\w*)\s*=\s*(.+?);?$/);
    if (assignMatch && !line.startsWith('if ') && !line.startsWith('for ')) {
      const [, varName, rawVal] = assignMatch;
      vars[varName] = evaluateSimpleExpr(rawVal.trim(), vars);
      continue;
    }

    // print(...) or console.log(...)
    const printMatch = line.match(/^(?:print|console\.log)\((.+)\);?$/);
    if (printMatch) {
      outputs.push(evaluateSimpleExpr(printMatch[1].trim(), vars));
    }
  }

  return outputs.join('\n');
}

function evaluateSimpleExpr(expr: string, vars: Record<string, string>): string {
  // Python f-string: f"Hola {nombre}" or f'Hola {nombre}'
  const fStrMatch = expr.match(/^f(["'])(.*)\1$/);
  if (fStrMatch) {
    return fStrMatch[2].replace(/\{([^}]+)\}/g, (_m, inner: string) => {
      const key = inner.trim();
      return vars[key] ?? evaluateSimpleExpr(key, vars);
    });
  }

  // Plain quoted string
  const strMatch = expr.match(/^(["'`])(.*)\1$/);
  if (strMatch) {
    return strMatch[2];
  }

  // Known variable
  if (expr in vars) {
    return vars[expr];
  }

  // Simple binary arithmetic: a + b, a * b, a - b, a / b
  const arithMatch = expr.match(/^([a-zA-Z_]\w*|\d+(?:\.\d+)?)\s*([+\-*/])\s*([a-zA-Z_]\w*|\d+(?:\.\d+)?)$/);
  if (arithMatch) {
    const [, leftRaw, op, rightRaw] = arithMatch;
    const leftVal = leftRaw in vars ? vars[leftRaw] : leftRaw;
    const rightVal = rightRaw in vars ? vars[rightRaw] : rightRaw;
    const a = Number(leftVal);
    const b = Number(rightVal);
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
      if (op === '+') return String(a + b);
      if (op === '-') return String(a - b);
      if (op === '*') return String(a * b);
      if (op === '/' && b !== 0) return String(a / b);
    }
  }

  return expr;
}

export function validateTypeCode(
  exercise: TypeCodeExercise,
  code: string,
  runnerStdout?: string
): ValidationResult {
  const trimmedCode = code.trim();
  if (!trimmedCode) {
    return {
      isCorrect: false,
      message: exercise.feedbackWrong,
      output: '',
      passedTests: exercise.tests.map((t) => ({
        id: t.id,
        description: t.description,
        passed: false,
      })),
    };
  }

  const output = runnerStdout ?? simulateBasicOutput(trimmedCode);
  const normalizedCode = trimmedCode.replace(/\s+/g, ' ');
  const normalizedSolution = exercise.solutionCode.trim().replace(/\s+/g, ' ');

  const passedTests: TestCheckResult[] = exercise.tests.map((t) => {
    if (t.expectedStdout !== undefined) {
      const expected = normalizeMultiline(t.expectedStdout);
      const actual = normalizeMultiline(output);
      return {
        id: t.id,
        description: t.description,
        passed: actual === expected || actual.includes(expected),
      };
    }
    if (t.assertionCode) {
      const token = t.assertionCode.trim();
      return {
        id: t.id,
        description: t.description,
        passed: normalizedCode.includes(token),
      };
    }
    return {
      id: t.id,
      description: t.description,
      passed: normalizedCode === normalizedSolution,
    };
  });

  const isCorrect = passedTests.every((t) => t.passed);
  return {
    isCorrect,
    message: isCorrect ? exercise.feedbackCorrect : exercise.feedbackWrong,
    output,
    passedTests,
  };
}

export function validateMiniProject(
  exercise: MiniProjectExercise,
  code: string,
  checkedItems: number[],
  runnerStdout?: string
): ValidationResult {
  const trimmedCode = code.trim();
  const output = runnerStdout ?? simulateBasicOutput(trimmedCode);

  const hasEnoughCode =
    trimmedCode.length >= Math.min(12, exercise.solutionCode.trim().length);
  const allChecklistChecked = checkedItems.length >= exercise.checklist.length;

  let testsPassed = true;
  let passedTests: TestCheckResult[] | undefined;

  if (exercise.tests && exercise.tests.length > 0) {
    const normalizedCode = trimmedCode.replace(/\s+/g, ' ');
    passedTests = exercise.tests.map((t) => {
      if (t.expectedStdout !== undefined) {
        const expected = normalizeMultiline(t.expectedStdout);
        const actual = normalizeMultiline(output);
        return {
          id: t.id,
          description: t.description,
          passed: actual.includes(expected),
        };
      }
      if (t.assertionCode) {
        return {
          id: t.id,
          description: t.description,
          passed: normalizedCode.includes(t.assertionCode.trim()),
        };
      }
      return {
        id: t.id,
        description: t.description,
        passed: hasEnoughCode,
      };
    });
    testsPassed = passedTests.every((t) => t.passed);
  }

  const isCorrect = hasEnoughCode && allChecklistChecked && testsPassed;
  return {
    isCorrect,
    message: isCorrect
      ? exercise.feedbackCorrect
      : !allChecklistChecked
      ? 'Marca todos los puntos de la lista de verificación antes de comprobar.'
      : exercise.feedbackWrong,
    output,
    passedTests,
  };
}

export function validateExercise(
  exercise: Exercise,
  submission: ExerciseSubmission
): ValidationResult {
  switch (exercise.type) {
    case 'tap_fill':
      return submission.type === 'tap_fill'
        ? validateTapFill(exercise, submission.filled)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'multiple_choice':
      return submission.type === 'multiple_choice'
        ? validateMultipleChoice(exercise, submission.selectedOptionId)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'reorder':
      return submission.type === 'reorder'
        ? validateReorder(exercise, submission.order)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'predict_output':
      return submission.type === 'predict_output'
        ? validatePredictOutput(exercise, submission.selectedOutput)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'find_bug':
      return submission.type === 'find_bug'
        ? validateFindBug(exercise, submission.selectedLineIndex)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'type_code':
      return submission.type === 'type_code'
        ? validateTypeCode(exercise, submission.code, submission.runnerStdout)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'match_pairs':
      return submission.type === 'match_pairs'
        ? validateMatchPairs(exercise, submission.matchedPairs)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'mini_project':
      return submission.type === 'mini_project'
        ? validateMiniProject(
            exercise,
            submission.code,
            submission.checkedItems,
            submission.runnerStdout
          )
        : { isCorrect: false, message: exercise.feedbackWrong };
  }
}
