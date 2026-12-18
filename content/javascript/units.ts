import type { Unit } from '@/features/exercises/schema';
import { JAVASCRIPT_UNIT1_LESSONS } from './unidad-1/lecciones';

export const JAVASCRIPT_UNITS: Unit[] = [
  {
    id: 'js-u1',
    courseId: 'javascript',
    order: 1,
    title: 'Lógica interactiva con JavaScript',
    description: 'const y let, plantillas de texto, condiciones, arreglos, objetos, bucles y funciones flecha.',
    accentHex: '#D98A00',
    chestRewardGems: 35,
    lessons: JAVASCRIPT_UNIT1_LESSONS,
  },
];
