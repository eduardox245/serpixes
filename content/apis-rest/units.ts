import type { Unit } from '@/features/exercises/schema';
import { APIS_REST_UNIT1_LESSONS } from './unidad-1/lecciones';
import { APIS_REST_UNIT2_LESSONS } from './unidad-2/lecciones';

export const APIS_REST_UNITS: Unit[] = [
  {
    id: 'api-u1',
    courseId: 'apis-rest',
    order: 1,
    title: 'El mesero entre tu app y la cocina',
    description:
      'Qué es una API, comandas JSON, rutas en plural, verbo GET y filtros con parámetros de consulta.',
    accentHex: '#2C6BED',
    chestRewardGems: 35,
    lessons: APIS_REST_UNIT1_LESSONS,
  },
  {
    id: 'api-u2',
    courseId: 'apis-rest',
    order: 2,
    title: 'Crear, editar, códigos y pedidos reales',
    description:
      'POST, PUT, PATCH, DELETE, códigos 2xx/4xx/5xx (403, 409, 422, 429), cabeceras, paginación y CRUD de mototaxi.',
    accentHex: '#1C49A8',
    chestRewardGems: 45,
    lessons: APIS_REST_UNIT2_LESSONS,
  },
];
