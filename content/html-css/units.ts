import type { Unit } from '@/features/exercises/schema';
import { HTML_CSS_UNIT1_LESSONS } from './unidad-1/lecciones';
import { HTML_CSS_UNIT2_LESSONS } from './unidad-2/lecciones';

export const HTML_CSS_UNITS: Unit[] = [
  {
    id: 'html-u1',
    courseId: 'html-css',
    order: 1,
    title: 'Estructura de la página con HTML',
    description: 'Títulos, párrafos, enlaces, listas, botones y tu primer formulario de pedidos.',
    accentHex: '#E86F0C',
    chestRewardGems: 35,
    lessons: HTML_CSS_UNIT1_LESSONS,
  },
  {
    id: 'html-u2',
    courseId: 'html-css',
    order: 2,
    title: 'Pintura y diseño con CSS',
    description: 'Colores, fondos, padding, margin, Flexbox y una vitrina en cuadrícula Grid.',
    accentHex: '#C8550A',
    chestRewardGems: 45,
    lessons: HTML_CSS_UNIT2_LESSONS,
  },
];
