import { z } from 'zod';

export const SupportedLanguageSchema = z.enum([
  'pseudocode',
  'python',
  'javascript',
  'typescript',
  'html',
  'css',
  'sql',
  'nosql',
  'http',
  'express',
  'java',
  'csharp',
  'cpp',
  'php',
  'go',
  'kotlin',
  'swift',
  'rust',
]);

export type SupportedLanguage = z.infer<typeof SupportedLanguageSchema>;

export const GlossaryTermSchema = z.object({
  term: z.string().min(2),
  simpleDefinition: z.string().min(10),
  example: z.string().min(3),
});

export type GlossaryTerm = z.infer<typeof GlossaryTermSchema>;

export const CommentedCodeLineSchema = z.object({
  code: z.string().min(1),
  explanation: z.string().min(5),
});

export const CommentedExampleSchema = z.object({
  title: z.string().min(3),
  language: SupportedLanguageSchema,
  lines: z.array(CommentedCodeLineSchema).min(1).max(8),
});

export type CommentedExample = z.infer<typeof CommentedExampleSchema>;

export const LessonSummaryInfoSchema = z.object({
  learnedPoints: z.array(z.string().min(5)).min(2).max(4),
  nextLessonTeaser: z.string().min(8),
});

export type LessonSummaryInfo = z.infer<typeof LessonSummaryInfoSchema>;

const BaseExerciseSchema = z.object({
  id: z.string().min(3),
  prompt: z.string().min(5),
  analogy: z.string().min(10).optional(),
  hints: z.array(z.string().min(3)).min(1).max(3),
  feedbackCorrect: z.string().min(5),
  feedbackWrong: z.string().min(8),
  xp: z.number().int().min(5).max(100).default(10),
});

export const TapFillExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('tap_fill'),
  language: SupportedLanguageSchema,
  codeTemplate: z.string().includes('___'),
  options: z.array(z.string().min(1)).min(2).max(8),
  answer: z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]),
  expectedOutput: z.string().optional(),
});

export const MultipleChoiceExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('multiple_choice'),
  codeSnippet: z.string().optional(),
  language: SupportedLanguageSchema.optional(),
  options: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        explanation: z.string().min(5),
      })
    )
    .min(2)
    .max(5),
  correctOptionId: z.string().min(1),
});

export const ReorderExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('reorder'),
  language: SupportedLanguageSchema,
  items: z.array(z.string().min(1)).min(2).max(10),
  correctOrder: z.array(z.string().min(1)).min(2).max(10),
});

export const PredictOutputExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('predict_output'),
  language: SupportedLanguageSchema,
  code: z.string().min(1),
  options: z.array(z.string().min(1)).min(2).max(5),
  correctOutput: z.string().min(1),
});

export const FindBugExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('find_bug'),
  language: SupportedLanguageSchema,
  lines: z.array(z.string()).min(2).max(15),
  bugLineIndex: z.number().int().min(0),
  fixedLine: z.string().min(1),
});

const CodeTestCaseSchema = z.object({
  id: z.string().min(1),
  description: z.string().min(3),
  hidden: z.boolean().optional(),
  expectedStdout: z.string().optional(),
  assertionCode: z.string().optional(),
  domSelector: z.string().optional(),
});

export const TypeCodeExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('type_code'),
  language: z.enum(['python', 'javascript', 'typescript', 'html', 'css', 'sql']),
  starterCode: z.string(),
  solutionCode: z.string().min(1),
  tests: z.array(CodeTestCaseSchema).min(1),
});

export const MatchPairsExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('match_pairs'),
  pairs: z
    .array(
      z.object({
        id: z.string().min(1),
        left: z.string().min(1),
        right: z.string().min(1),
      })
    )
    .min(2)
    .max(6),
});

export const MiniProjectExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('mini_project'),
  language: SupportedLanguageSchema,
  title: z.string().min(3),
  brief: z.string().min(10),
  starterCode: z.string(),
  solutionCode: z.string().min(1),
  checklist: z.array(z.string().min(3)).min(2),
  tests: z.array(CodeTestCaseSchema).optional(),
});

export const HttpMethodSchema = z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);

export const HttpRequestSpecSchema = z.object({
  method: HttpMethodSchema,
  path: z.string().min(1),
  headers: z.record(z.string(), z.string()).optional(),
  body: z.string().optional(),
});

export const HttpRequestFeedbackMapSchema = z.object({
  wrongMethod: z.string().min(5).optional(),
  wrongPath: z.string().min(5).optional(),
  missingHeader: z.string().min(5).optional(),
  invalidJson: z.string().min(5).optional(),
  wrongResponse: z.string().min(5).optional(),
});

export const HttpRequestExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('http_request'),
  language: z.literal('http').default('http'),
  initialMethod: HttpMethodSchema.default('GET'),
  initialPath: z.string().default('/api/productos'),
  initialHeaders: z.record(z.string(), z.string()).optional(),
  initialBody: z.string().optional(),
  expectedMethod: HttpMethodSchema,
  expectedPath: z.string().min(1),
  requiredHeaders: z.record(z.string(), z.string()).optional(),
  requiredBodyFields: z.array(z.string().min(1)).optional(),
  expectedStatus: z.number().int().min(0).max(599),
  expectedJsonIncludes: z.array(z.string().min(1)).optional(),
  feedbackByFailure: HttpRequestFeedbackMapSchema.optional(),
  solutionRequest: HttpRequestSpecSchema,
});

export const NoSqlQueryFeedbackMapSchema = z.object({
  queryError: z.string().min(5).optional(),
  missingToken: z.string().min(5).optional(),
  wrongResult: z.string().min(5).optional(),
  wrongCollectionState: z.string().min(5).optional(),
});

export const NoSqlQueryExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('nosql_query'),
  language: z.literal('nosql').default('nosql'),
  initialQuery: z.string().default('db.productos.find({})'),
  requiredTokens: z.array(z.string().min(1)).optional(),
  expectedResultIncludes: z.array(z.string().min(1)).optional(),
  expectedArrayLength: z.number().int().min(0).optional(),
  expectedExactNumber: z.number().optional(),
  expectedCollectionName: z.string().min(1).optional(),
  expectedCollectionCount: z.number().int().min(0).optional(),
  expectedCollectionIncludes: z.array(z.string().min(1)).optional(),
  feedbackByFailure: NoSqlQueryFeedbackMapSchema.optional(),
  solutionQuery: z.string().min(5),
});

export const ExpressTestCaseSchema = z.object({
  id: z.string().min(1),
  description: z.string().min(3),
  request: HttpRequestSpecSchema,
  expectedStatus: z.number().int().min(100).max(599),
  expectedJsonIncludes: z.array(z.string().min(1)).optional(),
  expectedHeaderIncludes: z.record(z.string(), z.string()).optional(),
});

export const ExpressHandlerFeedbackMapSchema = z.object({
  runtimeError: z.string().min(5).optional(),
  missingToken: z.string().min(5).optional(),
  failedCases: z.string().min(5).optional(),
});

export const ExpressHandlerExerciseSchema = BaseExerciseSchema.extend({
  type: z.literal('express_handler'),
  language: z.literal('express').default('express'),
  starterCode: z.string(),
  solutionCode: z.string().min(5),
  testCases: z.array(ExpressTestCaseSchema).min(1),
  requiredTokens: z.array(z.string().min(1)).optional(),
  feedbackByFailure: ExpressHandlerFeedbackMapSchema.optional(),
});

export const ExerciseSchema = z.discriminatedUnion('type', [
  TapFillExerciseSchema,
  MultipleChoiceExerciseSchema,
  ReorderExerciseSchema,
  PredictOutputExerciseSchema,
  FindBugExerciseSchema,
  TypeCodeExerciseSchema,
  MatchPairsExerciseSchema,
  MiniProjectExerciseSchema,
  HttpRequestExerciseSchema,
  NoSqlQueryExerciseSchema,
  ExpressHandlerExerciseSchema,
]);

export type Exercise = z.infer<typeof ExerciseSchema>;
export type TapFillExercise = z.infer<typeof TapFillExerciseSchema>;
export type MultipleChoiceExercise = z.infer<typeof MultipleChoiceExerciseSchema>;
export type ReorderExercise = z.infer<typeof ReorderExerciseSchema>;
export type PredictOutputExercise = z.infer<typeof PredictOutputExerciseSchema>;
export type FindBugExercise = z.infer<typeof FindBugExerciseSchema>;
export type TypeCodeExercise = z.infer<typeof TypeCodeExerciseSchema>;
export type MatchPairsExercise = z.infer<typeof MatchPairsExerciseSchema>;
export type MiniProjectExercise = z.infer<typeof MiniProjectExerciseSchema>;
export type HttpRequestExercise = z.infer<typeof HttpRequestExerciseSchema>;
export type NoSqlQueryExercise = z.infer<typeof NoSqlQueryExerciseSchema>;
export type ExpressHandlerExercise = z.infer<typeof ExpressHandlerExerciseSchema>;

export const SlowMoStepSchema = z.object({
  lineIndex: z.number().int().min(0),
  explanation: z.string().min(6),
  variables: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
  output: z.string().optional(),
});

export type SlowMoStep = z.infer<typeof SlowMoStepSchema>;

export const InteractiveDemoIdSchema = z.enum([
  'internet_packets',
  'internet_dns',
  'internet_https',
]);

export type InteractiveDemoId = z.infer<typeof InteractiveDemoIdSchema>;

export const LessonSchema = z.object({
  id: z.string().min(3),
  courseId: z.string().min(2),
  unitId: z.string().min(2),
  order: z.number().int().min(1),
  title: z.string().min(3),
  subtitle: z.string().min(5),
  gancho: z.string().min(10).optional(),
  paraQue: z.string().min(10).optional(),
  conceptAnalogy: z.string().min(10),
  dondeDejaDeParecerse: z.string().min(10).optional(),
  analogiaAlternativa: z.string().min(10).optional(),
  contextoLocal: z.string().min(5).optional(),
  ejemploComentado: CommentedExampleSchema.optional(),
  camaraLenta: z.array(SlowMoStepSchema).optional(),
  interactiveDemo: InteractiveDemoIdSchema.optional(),
  erroresComunes: z.array(z.string().min(5)).optional(),
  terminosGlosario: z.array(GlossaryTermSchema).optional(),
  resumen: LessonSummaryInfoSchema.optional(),
  estimatedMinutes: z.number().int().min(1).max(20).default(4),
  xpReward: z.number().int().min(10).max(150).default(25),
  isMiniProject: z.boolean().default(false),
  exercises: z.array(ExerciseSchema).min(1).max(12),
});

export type Lesson = z.infer<typeof LessonSchema>;

export const UnitSchema = z.object({
  id: z.string().min(2),
  courseId: z.string().min(2),
  order: z.number().int().min(1),
  title: z.string().min(3),
  description: z.string().min(5),
  accentHex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  chestRewardGems: z.number().int().min(5).max(200).default(25),
  lessons: z.array(LessonSchema),
});

export type Unit = z.infer<typeof UnitSchema>;

export const CourseCategorySchema = z.enum([
  'base',
  'frontend',
  'backend',
  'datos',
  'ia',
  'herramientas',
  'lenguajes',
]);

export type CourseCategory = z.infer<typeof CourseCategorySchema>;

export const CourseSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(2),
  shortTitle: z.string().min(2),
  description: z.string().min(8),
  category: CourseCategorySchema.default('base'),
  color: z.string().default('#6A4FE8'),
  depth: z.string().default('#4930B8'),
  icon: z.string().default('sparkles'),
  regionId: z.string().default('el-nido'),
  order: z.number().int().min(1).default(1),
  status: z.enum(['disponible', 'en_mejora', 'proximamente']).default('disponible'),
  prerequisites: z.array(z.string()).default([]),
  isGuidedOnly: z.boolean().default(false),
  track: z.enum([
    'fundamentos',
    'frontend',
    'backend',
    'bases_de_datos',
    'apis_rest',
    'ia',
    'herramientas',
    'lenguajes',
  ]),
  language: SupportedLanguageSchema,
  plan: z.enum(['free', 'pro']).default('free'),
  isPremium: z.boolean().default(false),
  available: z.boolean().default(true),
  units: z.array(UnitSchema),
});

export type Course = z.infer<typeof CourseSchema>;
