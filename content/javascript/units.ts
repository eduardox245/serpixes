import type { Unit } from '@/features/exercises/schema';
import { JAVASCRIPT_UNIT1_LESSONS } from './unidad-1/lecciones';
import { JAVASCRIPT_UNIT2_LESSONS } from './unidad-2/lecciones';

export const JAVASCRIPT_UNITS: Unit[] = [
  {
    id: 'js-u1',
    courseId: 'javascript',
    order: 1,
    title: 'Datos, mensajes y decisiones en JavaScript',
    description:
      'Domina const y let, plantillas de texto, condiciones con && y || y listas con .push().',
    accentHex: '#D98A00',
    chestRewardGems: 35,
    lessons: JAVASCRIPT_UNIT1_LESSONS,
  },
  {
    id: 'js-u2',
    courseId: 'javascript',
    order: 2,
    title: 'Objetos, bucles y funciones modernas',
    description:
      'Crea fichas con objetos { }, recorre listas con for...of, escribe funciones flecha y filtra con .filter().',
    accentHex: '#E86F0C',
    chestRewardGems: 45,
    lessons: JAVASCRIPT_UNIT2_LESSONS,
  },
];
