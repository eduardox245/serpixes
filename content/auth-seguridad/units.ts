import type { Unit } from '@/features/exercises/schema';
import { AUTH_SEGURIDAD_UNIT1_LESSONS } from './unidad-1/lecciones';
import { AUTH_SEGURIDAD_UNIT2_LESSONS } from './unidad-2/lecciones';

export const AUTH_SEGURIDAD_UNITS: Unit[] = [
  {
    id: 'sec-u1',
    courseId: 'auth-seguridad',
    order: 1,
    title: 'Identidad, contraseñas y sesiones',
    description:
      'Enfoque defensivo, 401 frente a 403, hash y sal con Argon2/bcrypt, sesiones y cookies seguras, tokens firmados y límite 429.',
    accentHex: '#DC2626',
    chestRewardGems: 35,
    lessons: AUTH_SEGURIDAD_UNIT1_LESSONS,
  },
  {
    id: 'sec-u2',
    courseId: 'auth-seguridad',
    order: 2,
    title: 'Defender entradas, datos y secretos',
    description:
      'Inyección SQL y consultas parametrizadas, XSS y escape HTML, secretos en .env y rotación, control IDOR y defensa en capas.',
    accentHex: '#B91C1C',
    chestRewardGems: 45,
    lessons: AUTH_SEGURIDAD_UNIT2_LESSONS,
  },
];
