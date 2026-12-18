import type { Unit } from '@/features/exercises/schema';
import { TERMINAL_GIT_UNIT1_LESSONS } from './unidad-1/lecciones';
import { TERMINAL_GIT_UNIT2_LESSONS } from './unidad-2/lecciones';

export const TERMINAL_GIT_UNITS: Unit[] = [
  {
    id: 'git-u1',
    courseId: 'terminal-git',
    order: 1,
    title: 'Moverse por la computadora con la Terminal',
    description:
      'Usa pwd, ls, cd, mkdir, touch, cp y mv para orientarte y ordenar carpetas sin miedo.',
    accentHex: '#0E8A7D',
    chestRewardGems: 35,
    lessons: TERMINAL_GIT_UNIT1_LESSONS,
  },
  {
    id: 'git-u2',
    courseId: 'terminal-git',
    order: 2,
    title: 'Guardar versiones seguras con Git',
    description:
      'Domina git init, status, add, commit, log y ramas para cuidar cualquier proyecto paso a paso.',
    accentHex: '#2672F0',
    chestRewardGems: 45,
    lessons: TERMINAL_GIT_UNIT2_LESSONS,
  },
];
