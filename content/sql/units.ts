import type { Unit } from '@/features/exercises/schema';
import { SQL_UNIT1_LESSONS } from './unidad-1/lecciones';

export const SQL_UNITS: Unit[] = [
  {
    id: 'sql-u1',
    courseId: 'sql',
    order: 1,
    title: 'Consultas esenciales en SQL',
    description: 'SELECT, columnas específicas, filtros WHERE, orden ORDER BY, COUNT y reportes.',
    accentHex: '#2672F0',
    chestRewardGems: 35,
    lessons: SQL_UNIT1_LESSONS,
  },
];
