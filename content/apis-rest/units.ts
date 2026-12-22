import type { Unit } from '@/features/exercises/schema';
import { APIS_REST_UNIT1_LESSONS } from './unidad-1/lecciones';
import { APIS_REST_UNIT2_LESSONS } from './unidad-2/lecciones';
import { APIS_REST_UNIT3_LESSONS } from './unidad-3/lecciones';

export const APIS_REST_UNITS: Unit[] = [
  {
    id: 'api-u1',
    courseId: 'apis-rest',
    order: 1,
    title: 'El mesero entre tu app y la cocina',
    description:
      'Qué es una API, comandas JSON, rutas en plural, verbo GET, filtros y mini proyecto de consulta.',
    accentHex: '#2C6BED',
    chestRewardGems: 35,
    lessons: APIS_REST_UNIT1_LESSONS,
  },
  {
    id: 'api-u2',
    courseId: 'apis-rest',
    order: 2,
    title: 'Escribir datos',
    description:
      'POST, PUT, PATCH, DELETE y mini proyecto CRUD completo de un pedido de mototaxi.',
    accentHex: '#1F56C7',
    chestRewardGems: 40,
    lessons: APIS_REST_UNIT2_LESSONS,
  },
  {
    id: 'api-u3',
    courseId: 'apis-rest',
    order: 3,
    title: 'Leer las respuestas',
    description:
      'Códigos 2xx/4xx/5xx, 401 vs 403, 409/422/429, timeouts, paginación, fetch y mini proyecto de diagnóstico.',
    accentHex: '#1C49A8',
    chestRewardGems: 50,
    lessons: APIS_REST_UNIT3_LESSONS,
  },
];
