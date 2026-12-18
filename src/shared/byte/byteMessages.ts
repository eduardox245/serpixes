import type { ByteBodyPose } from './types';

export interface ByteContextParams {
  hour?: number;
  streakDays?: number;
  daysAway?: number;
  userName?: string;
}

const MORNING_LINES = [
  '¡Buenos días! Un cafecito y una lección corta.',
  '¡Arriba! Cinco minutos hoy hacen gran diferencia.',
  'Mañana fresca, mente lista para aprender paso a paso.',
];

const AFTERNOON_LINES = [
  '¡Buenas tardes! ¿Practicamos un ratito juntos?',
  'Buena hora para sumar unos puntos sin apuro.',
  '¡Hola! Tengo una lección corta lista para ti.',
];

const NIGHT_LINES = [
  '¡Buenas noches! Una lección suave antes de descansar.',
  'Aún llegas a tiempo para cuidar tu racha hoy.',
  'Un pasito nocturno y mañana amaneces imparable.',
];

const RETURN_LINES = [
  '¡Qué alegría verte de vuelta! Retomemos con calma.',
  '¡Volviste! Aquí guardé tu lugar calentito.',
  'Nunca es tarde para seguir. ¡Vamos paso a paso!',
];

const STREAK_LINES = [
  '¡Llevas una racha genial! No la dejes enfriar.',
  '¡Qué constancia! Hoy sumamos un día más.',
  'Tu racha brilla fuerte. ¡Seguimos!',
];

const POSE_MESSAGES: Partial<Record<ByteBodyPose, string[]>> = {
  acierto: ['¡Esa es! Lo captaste al vuelo.', '¡Bien hecho! Así se piensa en código.'],
  acierto_combo: ['¡Racha encendida! Vas con todo.', '¡Imparable! Qué buen ritmo llevas.'],
  acierto_perfecto: ['¡Sin un solo fallo! Maestría pura.', '¡Perfecto! Mi cola no deja de aplaudir.'],
  error: ['No pasa nada, así se aprende. ¡Intenta otra vez!', 'Casi lo tenías. Fíjate bien en el detalle.'],
  error_repetido: ['Tranquilo, vamos despacio. ¿Quieres una pista?', 'Aquí estoy contigo. Probemos juntos con calma.'],
  pensando: ['Hmm... analicemos esto paso por paso.', 'Buena pregunta. Tómate tu tiempo.'],
  idea: ['¡Ajá! Ya veo por dónde va esto.', '¡Eureka! Esa es la clave del ejercicio.'],
  cartel_pista: ['Te traigo una pista pequeña para destrabarte.', 'Mira este detalle, te va a ayudar.'],
  racha_riesgo: ['¡Ojo con el reloj! Una lección salva tu racha.', 'Falta poco para medianoche. ¡Vamos!'],
  sube_nivel: ['¡Subiste de nivel! Tu progreso se nota muchísimo.', '¡Nuevo nivel desbloqueado! Qué orgullo.'],
  tocado: ['¡Jaja, eso da cosquillas!', '¡Ey! Estoy lista para seguir aprendiendo.'],
  cambio_tema: ['¡Qué buen cambio de ambiente!', 'Listo, ojos cómodos para estudiar.'],
};

let lastMessage = '';

function pickNonRepeating(pool: string[]): string {
  if (pool.length === 0) return '¡Vamos paso a paso!';
  const filtered = pool.filter((line) => line !== lastMessage);
  const source = filtered.length > 0 ? filtered : pool;
  const chosen = source[Math.floor(Math.random() * source.length)];
  lastMessage = chosen;
  return chosen;
}

/**
 * Returns a short contextual Byte message (<= 12 words, warm neutral Spanish,
 * never repeats consecutively).
 */
export function getContextualByteMessage(params: ByteContextParams = {}): string {
  const hour = params.hour ?? new Date().getHours();
  const streakDays = params.streakDays ?? 0;
  const daysAway = params.daysAway ?? 0;

  if (daysAway >= 3) {
    return pickNonRepeating(RETURN_LINES);
  }
  if (streakDays >= 3 && Math.random() < 0.45) {
    return pickNonRepeating(STREAK_LINES);
  }
  if (hour >= 5 && hour < 12) return pickNonRepeating(MORNING_LINES);
  if (hour >= 12 && hour < 19) return pickNonRepeating(AFTERNOON_LINES);
  return pickNonRepeating(NIGHT_LINES);
}

export function getByteMessageForPose(pose: ByteBodyPose): string {
  const pool = POSE_MESSAGES[pose];
  if (pool && pool.length > 0) return pickNonRepeating(pool);
  return getContextualByteMessage();
}
