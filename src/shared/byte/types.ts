export type ByteBodyPose =
  | 'neutral'
  | 'saludo'
  | 'pensando'
  | 'acierto'
  | 'error'
  | 'animo'
  | 'dormido'
  | 'senalando';

export type ByteFaceExpression =
  | 'auto'
  | 'neutral'
  | 'smile'
  | 'open_smile'
  | 'o'
  | 'sad'
  | 'focused'
  | 'laugh'
  | 'grimace'
  | 'yawn'
  | 'sleep';

export type ByteAccessory = 'hat' | 'headphones' | 'glasses' | 'cape';

export type ByteIdleBehavior =
  | 'breathe'
  | 'look_around'
  | 'scratch_head'
  | 'yawn'
  | 'play_tail'
  | 'coil_settle'
  | 'hum_bob'
  | 'stretch'
  | 'watch_fly';

export type ByteEventPriority = 1 | 2 | 3 | 4; // 1=low, 2=normal, 3=high, 4=critical

export interface ByteEvent {
  id: string;
  pose: ByteBodyPose;
  face?: ByteFaceExpression;
  priority: ByteEventPriority;
  durationMs?: number;
}

export interface AttentionPoint {
  /** Normalized -1 (left) to +1 (right) */
  x: number;
  /** Normalized -1 (up) to +1 (down) */
  y: number;
}

export const STAGE1_BYTE_STATES: { id: ByteBodyPose; label: string; description: string }[] = [
  { id: 'neutral', label: 'Neutral', description: 'Reposo vivo con comportamientos aleatorios' },
  { id: 'saludo', label: 'Saludo', description: 'Mueve la cabeza y levanta la cola con entusiasmo' },
  { id: 'pensando', label: 'Pensando', description: 'Cabeza inclinada, mirada arriba y burbuja "..."' },
  { id: 'acierto', label: 'Acierto', description: 'Anticipación, salto con squash-stretch y destello' },
  { id: 'error', label: 'Error', description: 'Se encoge preocupada y enseguida se anima' },
  { id: 'animo', label: 'Ánimo', description: 'Se acerca a la cámara con sonrisa cálida' },
  { id: 'dormido', label: 'Dormido', description: 'Enroscada, respiración lenta y "z Z" flotando' },
  { id: 'senalando', label: 'Señalando', description: 'Estira la cola hacia la derecha guiando la mirada' },
];

export const BYTE_FACE_OPTIONS: { id: ByteFaceExpression; label: string }[] = [
  { id: 'auto', label: 'Auto (según estado)' },
  { id: 'smile', label: 'Sonrisa' },
  { id: 'open_smile', label: 'Sonrisa abierta' },
  { id: 'laugh', label: 'Risa' },
  { id: 'o', label: 'Sorpresa ("o")' },
  { id: 'focused', label: 'Concentrada' },
  { id: 'sad', label: 'Triste' },
  { id: 'grimace', label: 'Mueca' },
  { id: 'yawn', label: 'Bostezo' },
  { id: 'sleep', label: 'Dormida' },
];

export const BYTE_ACCESSORY_OPTIONS: { id: ByteAccessory; label: string }[] = [
  { id: 'hat', label: 'Sombrero' },
  { id: 'headphones', label: 'Audífonos' },
  { id: 'glasses', label: 'Gafas' },
  { id: 'cape', label: 'Capa' },
];

export const BYTE_IDLE_OPTIONS: { id: ByteIdleBehavior; label: string }[] = [
  { id: 'breathe', label: 'Respirar' },
  { id: 'look_around', label: 'Mirar alrededor' },
  { id: 'scratch_head', label: 'Rascarse con la cola' },
  { id: 'yawn', label: 'Bostezar' },
  { id: 'play_tail', label: 'Jugar con su cola' },
  { id: 'coil_settle', label: 'Enroscarse y acomodarse' },
  { id: 'hum_bob', label: 'Tararear al ritmo' },
  { id: 'stretch', label: 'Estirarse' },
  { id: 'watch_fly', label: 'Seguir mosca imaginaria' },
];
