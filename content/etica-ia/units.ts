import type { Unit } from '@/features/exercises/schema';
import { ETICA_UNIT1_LESSONS } from './unidad-1/lecciones';
import { ETICA_UNIT2_LESSONS } from './unidad-2/lecciones';

export const ETICA_IA_UNITS: Unit[] = [
  {
    id: 'eti-u1',
    courseId: 'etica-ia',
    order: 1,
    title: 'Privacidad, sesgos y riesgos reales',
    description:
      'Datos sensibles, anonimización, sesgos heredados, decisiones de alto riesgo y alertas ante contenido sintético.',
    accentHex: '#6B3FA0',
    chestRewardGems: 35,
    lessons: ETICA_UNIT1_LESSONS,
  },
  {
    id: 'eti-u2',
    courseId: 'etica-ia',
    order: 2,
    title: 'Uso honesto, autoría y supervisión humana',
    description:
      'Respeto al trabajo ajeno, transparencia, equilibrio entre aprender y delegar, supervisión real y guía ética de equipo.',
    accentHex: '#4A2675',
    chestRewardGems: 45,
    lessons: ETICA_UNIT2_LESSONS,
  },
];
