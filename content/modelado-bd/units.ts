import type { Unit } from '@/features/exercises/schema';
import { MODELADO_UNIT1_LESSONS } from './unidad-1/lecciones';
import { MODELADO_UNIT2_LESSONS } from './unidad-2/lecciones';

export const MODELADO_BD_UNITS: Unit[] = [
  {
    id: 'mod-u1',
    courseId: 'modelado-bd',
    order: 1,
    title: 'Diseñar tablas limpias',
    description:
      'Entidades, claves primarias, restricciones NOT NULL/UNIQUE/CHECK, normalización práctica y CREATE TABLE en SQL real.',
    accentHex: '#3B5BDB',
    chestRewardGems: 35,
    lessons: MODELADO_UNIT1_LESSONS,
  },
  {
    id: 'mod-u2',
    courseId: 'modelado-bd',
    order: 2,
    title: 'Conectar tablas con sentido',
    description:
      'Claves foráneas, relaciones 1:N, tablas puente N:M, integridad referencial, índices y esquema real de delivery.',
    accentHex: '#253D9E',
    chestRewardGems: 50,
    lessons: MODELADO_UNIT2_LESSONS,
  },
];
