import type { Unit } from '@/features/exercises/schema';
import { PROMPTS_UNIT1_LESSONS } from './unidad-1/lecciones';
import { PROMPTS_UNIT2_LESSONS } from './unidad-2/lecciones';

export const PROMPTS_EFECTIVOS_UNITS: Unit[] = [
  {
    id: 'prm-u1',
    courseId: 'prompts-efectivos',
    order: 1,
    title: 'Los 4 bloques de un buen pedido',
    description:
      'Objetivo, contexto, formato de salida, límites, ejemplos few-shot e iteración en rondas cortas.',
    accentHex: '#A842C4',
    chestRewardGems: 35,
    lessons: PROMPTS_UNIT1_LESSONS,
  },
  {
    id: 'prm-u2',
    courseId: 'prompts-efectivos',
    order: 2,
    title: 'Prompts para estudiar y trabajar',
    description:
      'Aprendizaje activo sin copiar, depuración guiada, tablas/JSON, doble chequeo y plantillas reutilizables.',
    accentHex: '#7B2594',
    chestRewardGems: 45,
    lessons: PROMPTS_UNIT2_LESSONS,
  },
];
