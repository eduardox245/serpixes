import type { Unit } from '@/features/exercises/schema';
import { HTML_CSS_UNIT1_LESSONS } from './unidad-1/lecciones';

export const HTML_CSS_UNITS: Unit[] = [
  {
    id: 'html-u1',
    courseId: 'html-css',
    order: 1,
    title: 'Estructura HTML y estilos CSS',
    description: 'Etiquetas, enlaces, listas, formularios, colores, Flexbox y tu primer tablero Grid.',
    accentHex: '#E86F0C',
    chestRewardGems: 35,
    lessons: HTML_CSS_UNIT1_LESSONS,
  },
];
