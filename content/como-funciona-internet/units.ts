import type { Unit } from '@/features/exercises/schema';
import { INTERNET_UNIT1_LESSONS } from './unidad-1/lecciones';
import { INTERNET_UNIT2_LESSONS } from './unidad-2/lecciones';

export const INTERNET_UNITS: Unit[] = [
  {
    id: 'net-u1',
    courseId: 'como-funciona-internet',
    order: 1,
    title: 'Cómo viaja un mensaje',
    description:
      'Descubre qué es internet realmente, direcciones IP, agenda DNS, paquetes numerados y el diálogo cliente-servidor.',
    accentHex: '#0E8BB0',
    chestRewardGems: 35,
    lessons: INTERNET_UNIT1_LESSONS,
  },
  {
    id: 'net-u2',
    courseId: 'como-funciona-internet',
    order: 2,
    title: 'Navegadores, rutas y candados',
    description:
      'Aprende a leer URLs, verbos HTTP, códigos 200/404/500, seguridad HTTPS, caché y cookies en casos cotidianos.',
    accentHex: '#2672F0',
    chestRewardGems: 45,
    lessons: INTERNET_UNIT2_LESSONS,
  },
];
