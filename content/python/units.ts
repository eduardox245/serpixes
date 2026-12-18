import type { Unit } from '@/features/exercises/schema';
import { PYTHON_UNIT1_LESSONS } from './unidad-1/lecciones';
import { PYTHON_UNIT2_LESSONS } from './unidad-2/lecciones';

export const PYTHON_UNITS: Unit[] = [
  {
    id: 'py-u1',
    courseId: 'python',
    order: 1,
    title: 'Primeros pasos en Python',
    description:
      'Domina print(), variables, f-strings, decisiones con if/else, listas y construye un recibo de bodega en soles.',
    accentHex: '#15935F',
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
    accentHex: '#D9640A',
    chestRewardGems: 45,
    lessons: PYTHON_UNIT2_LESSONS,
  },
];
