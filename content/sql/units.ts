import type { Unit } from '@/features/exercises/schema';
import { SQL_UNIT1_LESSONS } from './unidad-1/lecciones';
import { SQL_UNIT2_LESSONS } from './unidad-2/lecciones';

export const SQL_UNITS: Unit[] = [
  {
    id: 'sql-u1',
    courseId: 'sql',
    order: 1,
    title: 'Leer y filtrar tablas en SQL',
    description: 'SELECT *, elegir columnas específicas, filtrar con WHERE y tu primer reporte.',
    accentHex: '#2672F0',
    chestRewardGems: 35,
    lessons: SQL_UNIT1_LESSONS,
  },
  {
    id: 'sql-u2',
    courseId: 'sql',
    order: 2,
    title: 'Ordenar, contar y combinar filtros',
    description: 'ORDER BY, COUNT(*), combinar condiciones con AND/OR y reporte final ordenado.',
    accentHex: '#174EB0',
    chestRewardGems: 45,
    lessons: SQL_UNIT2_LESSONS,
  },
];
