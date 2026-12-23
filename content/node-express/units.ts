import type { Unit } from '@/features/exercises/schema';
import { NODE_EXPRESS_UNIT1_LESSONS } from './unidad-1/lecciones';
import { NODE_EXPRESS_UNIT2_LESSONS } from './unidad-2/lecciones';

export const NODE_EXPRESS_UNITS: Unit[] = [
  {
    id: 'exp-u1',
    courseId: 'node-express',
    order: 1,
    title: 'La recepción del edificio',
    description:
      'Node.js y Express, primeras rutas GET, req.params y req.query, códigos HTTP, cabeceras, CORS y POST con express.json().',
    accentHex: '#15803D',
    chestRewardGems: 35,
    lessons: NODE_EXPRESS_UNIT1_LESSONS,
  },
  {
    id: 'exp-u2',
    courseId: 'node-express',
    order: 2,
    title: 'Controles, errores y orden en Express',
    description:
      'Middlewares y next(), validación de entradas, manejo de errores de 4 argumentos, PUT/PATCH/DELETE, express.Router() y mini proyecto.',
    accentHex: '#0F766E',
    chestRewardGems: 45,
    lessons: NODE_EXPRESS_UNIT2_LESSONS,
  },
];
