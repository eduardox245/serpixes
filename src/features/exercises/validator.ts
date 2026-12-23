import type {
  MockHttpRequest,
  MockHttpResponse,
} from '@/core/runners/mockHttp/mockHttpTypes';
import type { NoSqlQueryResult } from '@/core/runners/mockNoSql/mockNoSqlTypes';
import type { MockExpressRunResult } from '@/core/runners/mockExpress/mockExpressTypes';
import type {
  Exercise,
  ExpressHandlerExercise,
  FindBugExercise,
  HttpRequestExercise,
  MatchPairsExercise,
  MiniProjectExercise,
  MultipleChoiceExercise,
  NoSqlQueryExercise,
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
  | { type: 'mini_project'; code: string; checkedItems: number[]; runnerStdout?: string }
  | { type: 'http_request'; request: MockHttpRequest; response: MockHttpResponse }
  | { type: 'nosql_query'; query: string; result: NoSqlQueryResult }
  | { type: 'express_handler'; code: string; runResult: MockExpressRunResult };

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

function normalizeHttpPath(raw: string): string {
  const trimmed = raw.trim().replace(/^https?:\/\/[^/]+/i, '');
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const [p, q] = withSlash.split('?');
  const cleanPath = p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
  if (!q) return cleanPath;
  const sortedQuery = q
    .split('&')
    .filter(Boolean)
    .sort()
    .join('&');
  return `${cleanPath}?${sortedQuery}`;
}

export function validateHttpRequest(
  exercise: HttpRequestExercise,
  request: MockHttpRequest,
  response: MockHttpResponse
): ValidationResult {
  const fb = exercise.feedbackByFailure;
  const actualMethod = String(request.method ?? '').trim().toUpperCase();

  // 1. Check HTTP method
  if (actualMethod !== exercise.expectedMethod) {
    return {
      isCorrect: false,
      message:
        fb?.wrongMethod ??
        `Le diste al mesero el verbo ${actualMethod || '(vacío)'}, pero este pedido requiere ${exercise.expectedMethod}.`,
    };
  }

  // 2. Check path + query
  if (normalizeHttpPath(request.path) !== normalizeHttpPath(exercise.expectedPath)) {
    return {
      isCorrect: false,
      message:
        fb?.wrongPath ??
        `El mesero llevó el pedido a "${request.path}", pero la ruta esperada en el menú es "${exercise.expectedPath}".`,
    };
  }

  // 3. Check required headers (case-insensitive)
  if (exercise.requiredHeaders) {
    const normalizedActual: Record<string, string> = {};
    for (const [k, v] of Object.entries(request.headers ?? {})) {
      normalizedActual[k.trim().toLowerCase()] = v.trim();
    }
    for (const [reqKey, reqVal] of Object.entries(exercise.requiredHeaders)) {
      const actualVal = normalizedActual[reqKey.toLowerCase()];
      if (
        !actualVal ||
        !actualVal.toLowerCase().includes(reqVal.trim().toLowerCase())
      ) {
        return {
          isCorrect: false,
          message:
            fb?.missingHeader ??
            `El mesero necesita la cabecera "${reqKey}: ${reqVal}" para que la cocina acepte el pedido.`,
        };
      }
    }
  }

  // 4. Check JSON body fields if required
  if (exercise.requiredBodyFields && exercise.requiredBodyFields.length > 0) {
    let parsedBody: Record<string, unknown> | null = null;
    try {
      const parsed = JSON.parse(request.body ?? '');
      if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
        parsedBody = parsed as Record<string, unknown>;
      }
    } catch {
      return {
        isCorrect: false,
        message:
          fb?.invalidJson ??
          'La comanda JSON tiene un error de escritura. Revisa comillas dobles (" "), llaves y comas.',
      };
    }

    if (!parsedBody) {
      return {
        isCorrect: false,
        message:
          fb?.invalidJson ??
          'Envía un objeto JSON válido entre llaves { ... } en el panel Cuerpo.',
      };
    }

    const missing = exercise.requiredBodyFields.filter((field) => !(field in parsedBody!));
    if (missing.length > 0) {
      return {
        isCorrect: false,
        message:
          fb?.invalidJson ??
          `A tu comanda JSON le falta(n) el campo obligatorio: ${missing.join(', ')}.`,
      };
    }
  }

  // 5. Check response status and expected JSON traits
  if (response.status !== exercise.expectedStatus) {
    return {
      isCorrect: false,
      message:
        fb?.wrongResponse ??
        `La cocina devolvió ${response.status} ${response.statusText}, pero se esperaba ${exercise.expectedStatus}. ${response.friendlyError ?? exercise.feedbackWrong}`,
    };
  }

  if (exercise.expectedJsonIncludes && exercise.expectedJsonIncludes.length > 0) {
    const raw = response.rawBody.toLowerCase();
    const missingTrait = exercise.expectedJsonIncludes.find(
      (needle) => !raw.includes(needle.toLowerCase())
    );
    if (missingTrait) {
      return {
        isCorrect: false,
        message:
          fb?.wrongResponse ??
          `La respuesta llegó con código ${response.status}, pero no contiene "${missingTrait}". ${exercise.feedbackWrong}`,
      };
    }
  }

  return {
    isCorrect: true,
    message: exercise.feedbackCorrect,
  };
}

export function validateNoSqlQuery(
  exercise: NoSqlQueryExercise,
  query: string,
  result: NoSqlQueryResult
): ValidationResult {
  const fb = exercise.feedbackByFailure;

  if (!result.ok) {
    return {
      isCorrect: false,
      message:
        fb?.queryError ??
        result.friendlyError ??
        'Tu consulta no pudo abrir el archivero. Revisa que empiece con db., las llaves { } y las comillas.',
    };
  }

  if (exercise.requiredTokens && exercise.requiredTokens.length > 0) {
    const compactQuery = query.replace(/\s+/g, '');
    const missing = exercise.requiredTokens.find(
      (token) => !compactQuery.includes(token.replace(/\s+/g, ''))
    );
    if (missing) {
      return {
        isCorrect: false,
        message:
          fb?.missingToken ??
          `Tu consulta corrió, pero le faltó usar "${missing}" para pedirle lo correcto al archivero. ${exercise.feedbackWrong}`,
      };
    }
  }

  if (exercise.expectedExactNumber !== undefined) {
    if (result.data !== exercise.expectedExactNumber) {
      return {
        isCorrect: false,
        message:
          fb?.wrongResult ??
          `El conteo devolvió ${String(result.data)}, pero se esperaba ${exercise.expectedExactNumber}. ${exercise.feedbackWrong}`,
      };
    }
  }

  if (exercise.expectedArrayLength !== undefined) {
    if (!Array.isArray(result.data) || result.data.length !== exercise.expectedArrayLength) {
      const actualLen = Array.isArray(result.data) ? result.data.length : 0;
      return {
        isCorrect: false,
        message:
          fb?.wrongResult ??
          `Sacaste ${actualLen} ficha(s) del archivero, pero este ejercicio espera exactamente ${exercise.expectedArrayLength}. ${exercise.feedbackWrong}`,
      };
    }
  }

  if (exercise.expectedResultIncludes && exercise.expectedResultIncludes.length > 0) {
    const rawLower = (result.rawJson || '').toLowerCase();
    const missing = exercise.expectedResultIncludes.find(
      (needle) => !rawLower.includes(needle.toLowerCase())
    );
    if (missing) {
      return {
        isCorrect: false,
        message:
          fb?.wrongResult ??
          `El resultado no contiene "${missing}". Revisa tu filtro o proyección en el archivero. ${exercise.feedbackWrong}`,
      };
    }
  }

  if (exercise.expectedCollectionName) {
    const colDocs = result.collectionsSnapshot?.[exercise.expectedCollectionName] ?? [];
    if (
      exercise.expectedCollectionCount !== undefined &&
      colDocs.length !== exercise.expectedCollectionCount
    ) {
      return {
        isCorrect: false,
        message:
          fb?.wrongCollectionState ??
          `La carpeta "${exercise.expectedCollectionName}" quedó con ${colDocs.length} ficha(s), pero se esperaban ${exercise.expectedCollectionCount}. ${exercise.feedbackWrong}`,
      };
    }
    if (exercise.expectedCollectionIncludes && exercise.expectedCollectionIncludes.length > 0) {
      const colJson = JSON.stringify(colDocs).toLowerCase();
      const missing = exercise.expectedCollectionIncludes.find(
        (needle) => !colJson.includes(needle.toLowerCase())
      );
      if (missing) {
        return {
          isCorrect: false,
          message:
            fb?.wrongCollectionState ??
            `En la carpeta "${exercise.expectedCollectionName}" falta el dato esperado "${missing}". ${exercise.feedbackWrong}`,
        };
      }
    }
  }

  return {
    isCorrect: true,
    message: exercise.feedbackCorrect,
  };
}

export function validateExpressHandler(
  exercise: ExpressHandlerExercise,
  code: string,
  runResult: MockExpressRunResult
): ValidationResult {
  const fb = exercise.feedbackByFailure;

  if (!runResult.ok) {
    return {
      isCorrect: false,
      message:
        fb?.runtimeError ??
        runResult.friendlyError ??
        'Tu recepción de Express tuvo un error al arrancar. Revisa llaves, paréntesis y rutas.',
      passedTests: exercise.testCases.map((tc) => ({
        id: tc.id,
        description: tc.description,
        passed: false,
      })),
    };
  }

  if (exercise.requiredTokens && exercise.requiredTokens.length > 0) {
    const compact = code.replace(/\s+/g, '');
    const missing = exercise.requiredTokens.find(
      (token) => !compact.includes(token.replace(/\s+/g, ''))
    );
    if (missing) {
      return {
        isCorrect: false,
        message:
          fb?.missingToken ??
          `Tu código corrió, pero le faltó usar "${missing}" en la recepción de Express. ${exercise.feedbackWrong}`,
      };
    }
  }

  const passedTests: TestCheckResult[] = exercise.testCases.map((tc, index) => {
    const res = runResult.responses[index];
    if (!res) {
      return { id: tc.id, description: tc.description, passed: false };
    }
    if (res.status !== tc.expectedStatus) {
      return { id: tc.id, description: tc.description, passed: false };
    }
    if (tc.expectedJsonIncludes && tc.expectedJsonIncludes.length > 0) {
      const rawLower = (res.rawBody || '').toLowerCase();
      const allFound = tc.expectedJsonIncludes.every((needle) =>
        rawLower.includes(needle.toLowerCase())
      );
      if (!allFound) {
        return { id: tc.id, description: tc.description, passed: false };
      }
    }
    if (tc.expectedHeaderIncludes) {
      for (const [hk, hv] of Object.entries(tc.expectedHeaderIncludes)) {
        const actual = (res.headers[hk.toLowerCase()] ?? '').toLowerCase();
        if (!actual.includes(hv.toLowerCase())) {
          return { id: tc.id, description: tc.description, passed: false };
        }
      }
    }
    return { id: tc.id, description: tc.description, passed: true };
  });

  const failedIndex = passedTests.findIndex((t) => !t.passed);
  if (failedIndex !== -1) {
    const tc = exercise.testCases[failedIndex];
    const got = runResult.responses[failedIndex];
    const detail = got
      ? `En "${tc.request.method} ${tc.request.path}" la recepción respondió ${got.status} (${got.rawBody.slice(0, 80)}) en vez de ${tc.expectedStatus}.`
      : `No hubo respuesta para "${tc.request.method} ${tc.request.path}".`;
    return {
      isCorrect: false,
      message: fb?.failedCases ?? `${detail} ${exercise.feedbackWrong}`,
      passedTests,
    };
  }

  return {
    isCorrect: true,
    message: exercise.feedbackCorrect,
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
    case 'http_request':
      return submission.type === 'http_request'
        ? validateHttpRequest(exercise, submission.request, submission.response)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'nosql_query':
      return submission.type === 'nosql_query'
        ? validateNoSqlQuery(exercise, submission.query, submission.result)
        : { isCorrect: false, message: exercise.feedbackWrong };
    case 'express_handler':
      return submission.type === 'express_handler'
        ? validateExpressHandler(exercise, submission.code, submission.runResult)
        : { isCorrect: false, message: exercise.feedbackWrong };
  }
}
