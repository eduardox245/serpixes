import type { Unit } from '@/features/exercises/schema';
import { TYPESCRIPT_UNIT1_LESSONS } from './unidad-1/lecciones';
import { TYPESCRIPT_UNIT2_LESSONS } from './unidad-2/lecciones';

export const TYPESCRIPT_UNITS: Unit[] = [
  {
    id: 'ts-u1',
    courseId: 'typescript',
    order: 1,
    title: 'Tipos básicos, arreglos y funciones seguras',
    description:
      'Cajas etiquetadas, inferencia, const vs let, arreglos tipados y funciones con parámetros seguros.',
    accentHex: '#1E64B7',
    chestRewardGems: 35,
    lessons: TYPESCRIPT_UNIT1_LESSONS,
  },
  {
    id: 'ts-u2',
    courseId: 'typescript',
    order: 2,
    title: 'Interfaces, uniones, nulos seguros y genéricos',
    description:
      'Contratos de objetos, readonly, uniones literales, narrowing de null/undefined y moldes genéricos.',
    accentHex: '#134480',
    chestRewardGems: 45,
    lessons: TYPESCRIPT_UNIT2_LESSONS,
  },
];
