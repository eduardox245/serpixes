import type { Unit } from '@/features/exercises/schema';
import { NOSQL_UNIT1_LESSONS } from './unidad-1/lecciones';
import { NOSQL_UNIT2_LESSONS } from './unidad-2/lecciones';

export const NOSQL_UNITS: Unit[] = [
  {
    id: 'nosql-u1',
    courseId: 'nosql',
    order: 1,
    title: 'El archivero de fichas flexibles',
    description:
      'SQL frente a NoSQL, documentos, colecciones, _id, insertOne/insertMany, find(), operadores $gt/$lt/$in y proyecciones.',
    accentHex: '#059669',
    chestRewardGems: 35,
    lessons: NOSQL_UNIT1_LESSONS,
  },
  {
    id: 'nosql-u2',
    courseId: 'nosql',
    order: 2,
    title: 'Actualizar, ordenar y modelar fichas',
    description:
      'updateOne con $set y $inc, deleteOne seguro, documentos anidados y arreglos, sort/limit/countDocuments y mini proyecto de delivery.',
    accentHex: '#0D9488',
    chestRewardGems: 45,
    lessons: NOSQL_UNIT2_LESSONS,
  },
];
