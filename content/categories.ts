import type { CourseCategory } from '@/features/exercises/schema';

export interface CategoryMeta {
  id: CourseCategory;
  name: string;
  description: string;
  color: string;
  depth: string;
  icon: string;
  regionName: string;
}

export const COURSE_CATEGORIES: CategoryMeta[] = [
  {
    id: 'base',
    name: 'Base',
    description: 'Empieza desde cero absoluto con lógica cotidiana antes del código.',
    color: '#6A4FE8',
    depth: '#4930B8',
    icon: 'sparkles',
    regionName: 'El Claro del Nido',
  },
  {
    id: 'herramientas',
    name: 'Herramientas',
    description: 'Domina la terminal, Git e internet: la mochila diaria de quien programa.',
    color: '#0E8A7D',
    depth: '#08635A',
    icon: 'wrench',
    regionName: 'El Archipiélago Mensajero',
  },
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'Diseña y da vida a páginas y aplicaciones web modernas.',
    color: '#D98A00',
    depth: '#9E6200',
    icon: 'layout',
    regionName: 'Las Dunas y La Villa',
  },
  {
    id: 'backend',
    name: 'Backend',
    description: 'Lógica de servidor, Python, Node.js, APIs y seguridad esencial.',
    color: '#129A67',
    depth: '#0A6E48',
    icon: 'terminal',
    regionName: 'La Selva del Templo',
  },
  {
    id: 'datos',
    name: 'Datos',
    description: 'Organiza, consulta y modela información en bases de datos SQL y NoSQL.',
    color: '#2672F0',
    depth: '#174EB0',
    icon: 'database',
    regionName: 'Las Bóvedas de Cristal',
  },
  {
    id: 'ia',
    name: 'IA',
    description: 'Entiende la inteligencia artificial con criterio práctico, honesto y sin mitos.',
    color: '#8B5CF6',
    depth: '#6238C7',
    icon: 'brain',
    regionName: 'El Observatorio de Cristal',
  },
  {
    id: 'lenguajes',
    name: 'Otros lenguajes',
    description: 'Explora Java, C#, C++, PHP, Go y Kotlin con práctica guiada paso a paso.',
    color: '#4B5BF0',
    depth: '#2F3DB5',
    icon: 'code',
    regionName: 'El Archipiélago Mensajero',
  },
];

export interface LearningRoute {
  id: string;
  title: string;
  description: string;
  color: string;
  courseIds: string[];
}

export const LEARNING_ROUTES: LearningRoute[] = [
  {
    id: 'web',
    title: 'Desarrollador web',
    description: 'De cero a crear sitios y aplicaciones interactivas.',
    color: '#E86F0C',
    courseIds: [
      'fundamentos',
      'como-funciona-internet',
      'terminal-git',
      'html-css',
      'javascript',
      'typescript',
      'react',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Construye servidores, APIs y lógica sólida paso a paso.',
    color: '#129A67',
    courseIds: [
      'fundamentos',
      'python',
      'terminal-git',
      'node-express',
      'apis-rest',
      'auth-seguridad',
    ],
  },
  {
    id: 'datos',
    title: 'Datos',
    description: 'Domina tablas, consultas y modelado de información real.',
    color: '#2672F0',
    courseIds: ['fundamentos', 'python', 'sql', 'modelado-bd', 'nosql'],
  },
  {
    id: 'ia',
    title: 'IA aplicada',
    description: 'Aprende a usar, verificar e integrar modelos de IA con criterio.',
    color: '#8B5CF6',
    courseIds: [
      'fundamentos',
      'python',
      'ia-principiantes',
      'prompts-efectivos',
      'consumir-apis-ia',
      'etica-ia',
    ],
  },
];

export function getCategoryMeta(categoryId: CourseCategory): CategoryMeta {
  return COURSE_CATEGORIES.find((c) => c.id === categoryId) ?? COURSE_CATEGORIES[0];
}
