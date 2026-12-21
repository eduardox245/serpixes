import type { Unit } from '@/features/exercises/schema';
import { IA_UNIT1_LESSONS } from './unidad-1/lecciones';
import { IA_UNIT2_LESSONS } from './unidad-2/lecciones';

export const IA_PRINCIPIANTES_UNITS: Unit[] = [
  {
    id: 'ia-u1',
    courseId: 'ia-principiantes',
    order: 1,
    title: 'Qué es y cómo aprende una IA',
    description:
      'Patrones, reglas fijas vs aprendizaje automático, datos de entrenamiento, clasificación, predicción y modelos de lenguaje.',
    accentHex: '#7C4DFF',
    chestRewardGems: 35,
    lessons: IA_UNIT1_LESSONS,
  },
  {
    id: 'ia-u2',
    courseId: 'ia-principiantes',
    order: 2,
    title: 'Capacidades, límites y criterio humano',
    description:
      'Ventana de contexto, alucinaciones, temperatura, IA multimodal y auditoría humana paso a paso.',
    accentHex: '#9333EA',
    chestRewardGems: 45,
    lessons: IA_UNIT2_LESSONS,
  },
];
