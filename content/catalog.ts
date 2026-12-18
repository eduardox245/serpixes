import { CourseSchema, type Course, type Lesson } from '@/features/exercises/schema';
import { FUNDAMENTOS_UNIT1_LESSONS } from './fundamentos/unidad-1/lecciones';
import { FUNDAMENTOS_UNIT2_LESSONS } from './fundamentos/unidad-2/lecciones';
import { PYTHON_UNIT1_LESSONS } from './python/unidad-1/lecciones';
import { PYTHON_UNIT2_LESSONS } from './python/unidad-2/lecciones';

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
        title: 'Pensar en pasos y guardar datos',
        description:
          'Algoritmos, variables como cajas con etiqueta, tipos de datos, cuentas simples y tu primer ticket.',
        accentHex: '#2563EB',
        chestRewardGems: 30,
        lessons: FUNDAMENTOS_UNIT1_LESSONS,
      },
      {
        id: 'fund-u2',
        courseId: 'fundamentos',
        order: 2,
        title: 'Decisiones, bucles y funciones',
        description:
          'Comparaciones, caminos con if/else/elif, repeticiones con for/while y tu primera función.',
        accentHex: '#0284C7',
        chestRewardGems: 40,
        lessons: FUNDAMENTOS_UNIT2_LESSONS,
      },
    ],
  },
  {
    id: 'python',
    title: 'Python desde Cero',
    shortTitle: 'Python',
    description:
      'El lenguaje más amigable para empezar: print(), f-strings, condicionales, listas, bucles y mini proyectos.',
    track: 'backend',
    language: 'python',
    isPremium: false,
    available: true,
    units: [
      {
        id: 'py-u1',
        courseId: 'python',
        order: 1,
        title: 'Primeros pasos en Python',
        description:
          'Domina print(), variables, f-strings, decisiones con if/else, listas y construye un recibo de bodega en soles.',
        accentHex: '#0D9488',
        chestRewardGems: 35,
        lessons: PYTHON_UNIT1_LESSONS,
      },
      {
        id: 'py-u2',
        courseId: 'python',
        order: 2,
        title: 'Bucles y funciones en Python',
        description:
          'Aprende elif, bucles for y while, funciones con def, parámetros, return y arma tu presupuesto en soles.',
        accentHex: '#7C3AED',
        chestRewardGems: 45,
        lessons: PYTHON_UNIT2_LESSONS,
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript Moderno',
    shortTitle: 'JavaScript',
    description:
      'Da vida a las páginas web con lógica interactiva, listas, objetos y eventos.',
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
    description:
      'Construye la estructura y el diseño visual de sitios modernos adaptables a móvil.',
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
    description:
      'Consulta, filtra, ordena y combina tablas como un archivero digital ordenado.',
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
    description:
      'Entiende cómo conversan las apps con servidores usando peticiones, verbos y JSON.',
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

export function getAllLessons(): Lesson[] {
  return COURSES.flatMap((c) => c.units.flatMap((u) => u.lessons));
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return getAllLessons().find((l) => l.id === lessonId);
}
