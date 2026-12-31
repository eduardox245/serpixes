export interface GlossaryTerm {
  term: string;
  simpleDefinition: string;
  example: string;
}

export interface GlossaryCatalogEntry extends GlossaryTerm {
  id: string;
  courseId: string;
  courseTitle: string;
}

export interface CommentedExample {
  title: string;
  language: string;
  lines: Array<{ code: string; explanation: string }>;
}

export interface LessonSummaryInfo {
  learnedPoints: string[];
  nextLessonTeaser: string;
}

export interface BaseExercise {
  id: string;
  prompt: string;
  analogy?: string;
  hints: string[];
  feedbackCorrect: string;
  feedbackWrong: string;
  xp: number;
}

export interface TapFillExercise extends BaseExercise {
  type: 'tap_fill';
  language: string;
  codeTemplate: string;
  options: string[];
  answer: string | string[];
  expectedOutput?: string;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice';
  codeSnippet?: string;
  language?: string;
  options: Array<{ id: string; label: string; explanation: string }>;
  correctOptionId: string;
}

export interface ReorderExercise extends BaseExercise {
  type: 'reorder';
  language: string;
  items: string[];
  correctOrder: string[];
}

export interface PredictOutputExercise extends BaseExercise {
  type: 'predict_output';
  language: string;
  code: string;
  options: string[];
  correctOutput: string;
}

export interface FindBugExercise extends BaseExercise {
  type: 'find_bug';
  language: string;
  lines: string[];
  bugLineIndex: number;
  fixedLine: string;
}

export interface CodeTestCase {
  id: string;
  description: string;
  hidden?: boolean;
  expectedStdout?: string;
  assertionCode?: string;
  domSelector?: string;
}

export interface TypeCodeExercise extends BaseExercise {
  type: 'type_code';
  language: 'python' | 'javascript' | 'typescript' | 'html' | 'css' | 'sql';
  starterCode: string;
  solutionCode: string;
  tests: CodeTestCase[];
}

export interface MatchPairsExercise extends BaseExercise {
  type: 'match_pairs';
  pairs: Array<{ id: string; left: string; right: string }>;
}

export interface MiniProjectExercise extends BaseExercise {
  type: 'mini_project';
  language: string;
  title: string;
  brief: string;
  starterCode: string;
  solutionCode: string;
  checklist: string[];
  tests?: CodeTestCase[];
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface HttpRequestExercise extends BaseExercise {
  type: 'http_request';
  language: 'http';
  initialMethod: HttpMethod;
  initialPath: string;
  initialHeaders?: Record<string, string>;
  initialBody?: string;
  expectedMethod: HttpMethod;
  expectedPath: string;
  requiredHeaders?: Record<string, string>;
  requiredBodyFields?: string[];
  expectedStatus: number;
  expectedJsonIncludes?: string[];
  solutionRequest: {
    method: HttpMethod;
    path: string;
    headers?: Record<string, string>;
    body?: string;
  };
}

export interface NoSqlQueryExercise extends BaseExercise {
  type: 'nosql_query';
  language: 'nosql';
  initialQuery: string;
  requiredTokens?: string[];
  expectedResultIncludes?: string[];
  expectedArrayLength?: number;
  expectedExactNumber?: number;
  solutionQuery: string;
}

export interface ExpressTestCase {
  id: string;
  description: string;
  request: {
    method: HttpMethod;
    path: string;
    headers?: Record<string, string>;
    body?: string;
  };
  expectedStatus: number;
  expectedJsonIncludes?: string[];
}

export interface ExpressHandlerExercise extends BaseExercise {
  type: 'express_handler';
  language: 'express';
  starterCode: string;
  solutionCode: string;
  testCases: ExpressTestCase[];
  requiredTokens?: string[];
}

export type ExerciseData =
  | TapFillExercise
  | MultipleChoiceExercise
  | ReorderExercise
  | PredictOutputExercise
  | FindBugExercise
  | TypeCodeExercise
  | MatchPairsExercise
  | MiniProjectExercise
  | HttpRequestExercise
  | NoSqlQueryExercise
  | ExpressHandlerExercise;

export interface LessonData {
  id: string;
  courseId: string;
  unitId: string;
  order: number;
  title: string;
  subtitle: string;
  gancho?: string;
  paraQue?: string;
  conceptAnalogy: string;
  dondeDejaDeParecerse?: string;
  analogiaAlternativa?: string;
  ejemploComentado?: CommentedExample;
  erroresComunes?: string[];
  terminosGlosario?: GlossaryTerm[];
  resumen?: LessonSummaryInfo;
  estimatedMinutes: number;
  xpReward: number;
  isMiniProject?: boolean;
  exercises: ExerciseData[];
}

export interface UnitData {
  id: string;
  courseId: string;
  order: number;
  title: string;
  biome: string;
  description: string;
  chestRewardGems: number;
  lessons: LessonData[];
}

export interface CourseData {
  config: {
    id: string;
    title: string;
    shortTitle: string;
    description: string;
    category?: string;
  };
  units: UnitData[];
}

export interface CourseCatalogEntry {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  order: number;
  available: boolean;
  unitCount: number;
  lessonCount: number;
  exerciseCount: number;
}

export interface AchievementCatalogEntry {
  id: string;
  title: string;
  description: string;
  rank: 'bronce' | 'plata' | 'oro' | 'diamante' | 'mitico' | string;
  category: string;
  rewardGems: number;
}

export interface ShopCatalogEntry {
  id: string;
  name: string;
  description: string;
  category: 'potenciadores' | 'auras' | 'escenarios' | 'sonidos' | 'titulos' | string;
  priceGems: number;
  consumable?: boolean;
  badgeText?: string;
  accentHex: string;
  titleText?: string;
}

/**
 * Divide los ejercicios de una lección en bloques equilibrados de 4 a 5 ejercicios,
 * sin eliminar ni duplicar ningún ejercicio.
 */
export function splitExercisesIntoBlocks(exercises: ExerciseData[]): ExerciseData[][] {
  const total = exercises.length;
  if (total <= 5) return [exercises];

  const blockCount = Math.max(2, Math.round(total / 4));
  const baseSize = Math.floor(total / blockCount);
  const remainder = total % blockCount;

  const blocks: ExerciseData[][] = [];
  let cursor = 0;
  for (let i = 0; i < blockCount; i++) {
    const size = baseSize + (i < remainder ? 1 : 0);
    blocks.push(exercises.slice(cursor, cursor + size));
    cursor += size;
  }
  return blocks;
}
