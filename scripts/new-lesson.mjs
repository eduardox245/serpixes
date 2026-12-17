import fs from 'fs';
import path from 'path';

function parseArgs(argv) {
  const args = {};
  for (const raw of argv) {
    if (raw.startsWith('--')) {
      const [key, ...rest] = raw.slice(2).split('=');
      args[key] = rest.join('=') || 'true';
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const course = (args.course || 'nuevo-curso').toLowerCase().replace(/[^a-z0-9-]/g, '-');
const unit = Number(args.unit || 1);
const lesson = Number(args.lesson || 1);
const title = args.title || `Lección ${lesson}`;
const language = args.language || 'python';

const targetDir = path.resolve(process.cwd(), 'content', course, `unidad-${unit}`);
const targetFile = path.join(targetDir, `leccion-${lesson}.ts`);

if (fs.existsSync(targetFile)) {
  console.error(`Ya existe el archivo: ${targetFile}`);
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });

const exportName = `${course.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}U${unit}L${lesson}`;
const lessonId = `${course}-u${unit}-l${lesson}`;
const unitId = `${course}-u${unit}`;

const template = `import { LessonSchema, type Lesson } from '@/features/exercises/schema';

export const ${exportName}: Lesson = LessonSchema.parse({
  id: '${lessonId}',
  courseId: '${course}',
  unitId: '${unitId}',
  order: ${lesson},
  title: '${title.replace(/'/g, "\\'")}',
  subtitle: 'Describe en una frase clara qué aprenderá la persona hoy.',
  conceptAnalogy:
    'Introduce el concepto con una analogía cotidiana antes de mostrar cualquier código.',
  estimatedMinutes: 4,
  xpReward: 25,
  isMiniProject: false,
  exercises: [
    {
      id: '${lessonId}-ex1',
      type: 'multiple_choice',
      prompt: 'Pregunta inicial para confirmar la idea clave.',
      options: [
        {
          id: 'a',
          label: 'Opción correcta',
          explanation: 'Explica brevemente por qué esta opción es correcta.',
        },
        {
          id: 'b',
          label: 'Opción distractora',
          explanation: 'Explica con amabilidad por qué esta opción no aplica.',
        },
      ],
      correctOptionId: 'a',
      hints: ['Pista suave nivel 1.', 'Pista más concreta nivel 2.'],
      feedbackCorrect: '¡Muy bien! Has captado la idea principal.',
      feedbackWrong: 'Revisa la analogía inicial e inténtalo de nuevo.',
      xp: 10,
    },
    {
      id: '${lessonId}-ex2',
      type: 'tap_fill',
      language: '${language}',
      prompt: 'Completa el fragmento de código.',
      codeTemplate: '___("Hola")',
      options: ['print', 'show', 'echo'],
      answer: 'print',
      expectedOutput: 'Hola',
      hints: ['Elige la palabra clave correcta antes de los paréntesis.'],
      feedbackCorrect: 'Excelente.',
      feedbackWrong: 'Asegúrate de elegir \`print\`.',
      xp: 10,
    },
  ],
});
`;

fs.writeFileSync(targetFile, template, 'utf8');
console.log(`Esqueleto generado en: ${targetFile}`);
console.log('Recuerda registrarlo en content/catalog.ts y ejecutar: npm run test:content');
