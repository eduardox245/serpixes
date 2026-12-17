import { CourseSchema, type Course, type Lesson } from '@/features/exercises/schema';
import { fundamentosU1L1 } from './fundamentos/unidad-1/leccion-1';

const rawCourses: Course[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos de Programación',
    shortTitle: 'Fundamentos',
    description:
      'Empieza desde cero absoluto: algoritmos, variables, decisiones, bucles y funciones con ejemplos cotidianos.',
    track: 'fundamentos',
    language: 'python',
    isPremium: false,
    available: true,
    units: [
      {
        id: 'fund-u1',
        courseId: 'fundamentos',
        order: 1,
        title: 'Pensar en pasos',
        description: 'Qué es programar, algoritmos, mensajes en pantalla y variables como cajas con etiqueta.',
        accentHex: '#2563EB',
        chestRewardGems: 25,
        lessons: [
          fundamentosU1L1,
          {
            id: 'fund-u1-l2',
            courseId: 'fundamentos',
            unitId: 'fund-u1',
            order: 2,
            title: 'Variables: cajas con etiqueta',
            subtitle: 'Guarda un dato con un nombre para volver a usarlo después.',
            conceptAnalogy:
              'Una variable es como una caja con una etiqueta pegada afuera: la etiqueta es el nombre y adentro guardas un valor.',
            estimatedMinutes: 4,
            xpReward: 25,
            isMiniProject: false,
            exercises: [
              {
                id: 'fund-u1-l2-ex1',
                type: 'tap_fill',
                language: 'python',
                prompt: 'Crea una variable llamada `nombre` y guarda el texto `"Ana"`.',
                codeTemplate: 'nombre ___ "Ana"',
                options: ['=', '==', '!=', ':'],
                answer: '=',
                hints: [
                  'En programación, un solo signo igual sirve para guardar un valor en una caja.',
                  'Asegúrate de elegir `=` (un solo igual).',
                ],
                feedbackCorrect: 'Correcto. El signo `=` guarda `"Ana"` dentro de la variable `nombre`.',
                feedbackWrong: 'Asegúrate de escribir `=`. Dos iguales (`==`) sirven para comparar, no para guardar.',
                xp: 10,
              },
            ],
          },
          {
            id: 'fund-u1-l3',
            courseId: 'fundamentos',
            unitId: 'fund-u1',
            order: 3,
            title: 'Tipos de datos: texto y números',
            subtitle: 'Distingue cuándo usar comillas y cuándo escribir números puros.',
            conceptAnalogy:
              'No guardas una sopa en un sobre ni una carta en una botella: cada tipo de dato tiene su formato.',
            estimatedMinutes: 4,
            xpReward: 25,
            isMiniProject: false,
            exercises: [
              {
                id: 'fund-u1-l3-ex1',
                type: 'match_pairs',
                prompt: 'Une cada valor con el tipo de dato que representa.',
                pairs: [
                  { id: 'p1', left: '"Hola"', right: 'Texto (string)' },
                  { id: 'p2', left: '42', right: 'Número entero (int)' },
                  { id: 'p3', left: 'True', right: 'Verdadero o falso (boolean)' },
                ],
                hints: ['El texto siempre va entre comillas.'],
                feedbackCorrect: 'Muy bien. Reconocer el tipo de dato evita errores al hacer cálculos.',
                feedbackWrong: 'Recuerda: el texto lleva comillas, los números no, y True/False son valores lógicos.',
                xp: 10,
              },
            ],
          },
        ],
      },
      {
        id: 'fund-u2',
        courseId: 'fundamentos',
        order: 2,
        title: 'Tomar decisiones y repetir',
        description: 'Condiciones con si/entonces, comparaciones y bucles para evitar trabajo repetitivo.',
        accentHex: '#0D9488',
        chestRewardGems: 35,
        lessons: [
          {
            id: 'fund-u2-l1',
            courseId: 'fundamentos',
            unitId: 'fund-u2',
            order: 1,
            title: 'Comparar valores',
            subtitle: 'Pregunta a la computadora si dos valores son iguales o distintos.',
            conceptAnalogy:
              'Es como comprobar si la contraseña que escribiste coincide con la que está guardada.',
            estimatedMinutes: 4,
            xpReward: 25,
            isMiniProject: false,
            exercises: [
              {
                id: 'fund-u2-l1-ex1',
                type: 'tap_fill',
                language: 'python',
                prompt: 'Comprueba si `puntos` es distinto de `0`.',
                codeTemplate: 'puntos ___ 0',
                options: ['!=', '==', '=', '<='],
                answer: '!=',
                hints: [
                  'El signo de exclamación delante del igual significa "distinto de".',
                  'Asegúrate de elegir `!=`.',
                ],
                feedbackCorrect: 'Exacto. `!=` pregunta si dos valores son diferentes.',
                feedbackWrong: 'Asegúrate de escribir `!=` para comprobar que dos valores son distintos.',
                xp: 10,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'python',
    title: 'Python desde Cero',
    shortTitle: 'Python',
    description: 'El lenguaje más amigable para empezar: variables, listas, funciones y automatización.',
    track: 'backend',
    language: 'python',
    isPremium: false,
    available: true,
    units: [],
  },
  {
    id: 'javascript',
    title: 'JavaScript Moderno',
    shortTitle: 'JavaScript',
    description: 'Da vida a las páginas web con lógica interactiva, listas, objetos y eventos.',
    track: 'frontend',
    language: 'javascript',
    isPremium: false,
    available: true,
    units: [],
  },
  {
    id: 'html-css',
    title: 'HTML y CSS',
    shortTitle: 'HTML/CSS',
    description: 'Construye la estructura y el diseño visual de sitios modernos adaptables a móvil.',
    track: 'frontend',
    language: 'html',
    isPremium: false,
    available: true,
    units: [],
  },
  {
    id: 'sql',
    title: 'Bases de Datos SQL',
    shortTitle: 'SQL',
    description: 'Consulta, filtra, ordena y combina tablas como un archivero digital ordenado.',
    track: 'bases_de_datos',
    language: 'sql',
    isPremium: false,
    available: true,
    units: [],
  },
  {
    id: 'apis-rest',
    title: 'APIs REST y HTTP',
    shortTitle: 'APIs REST',
    description: 'Entiende cómo conversan las apps con servidores usando peticiones, verbos y JSON.',
    track: 'apis_rest',
    language: 'http',
    isPremium: false,
    available: true,
    units: [],
  },
];

export const COURSES: Course[] = rawCourses.map((course) => CourseSchema.parse(course));

export function getCourseById(courseId: string): Course {
  return COURSES.find((c) => c.id === courseId) ?? COURSES[0];
}

export function getLessonById(lessonId: string): Lesson | undefined {
  for (const course of COURSES) {
    for (const unit of course.units) {
      const found = unit.lessons.find((l) => l.id === lessonId);
      if (found) return found;
    }
  }
  return undefined;
}
