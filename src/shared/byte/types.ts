export type ByteAnimationCategory =
  | 'emociones'
  | 'pedagogicas'
  | 'eventos'
  | 'interaccion';

export type ByteBodyPose =
  | 'neutral'
  // 1-16: Emociones y reacciones
  | 'saludo'
  | 'reencuentro'
  | 'acierto'
  | 'acierto_combo'
  | 'acierto_perfecto'
  | 'error'
  | 'error_repetido'
  | 'pensando'
  | 'idea'
  | 'confusion'
  | 'sorpresa'
  | 'orgullo'
  | 'risa'
  | 'tristeza_leve'
  | 'dormido'
  | 'bostezo'
  // 17-27: Acciones con propósito pedagógico
  | 'senalando'
  | 'leyendo_lupa'
  | 'cartel_pista'
  | 'escribir_aire'
  | 'linterna_codigo'
  | 'aplaudir_cola'
  | 'contar_cola'
  | 'inflarse'
  | 'encogerse'
  | 'empujar_bloque'
  | 'asomarse_pista'
  // 28-39: Eventos de la app
  | 'pierde_corazon'
  | 'gana_corazon'
  | 'racha_aumenta'
  | 'racha_riesgo'
  | 'racha_rota'
  | 'sube_nivel'
  | 'abre_cofre'
  | 'gana_gemas'
  | 'logro_nuevo'
  | 'completa_unidad'
  | 'meta_diaria'
  | 'recordatorio'
  // 40-45: Interacción
  | 'tocado'
  | 'mantener_presionado'
  | 'arrastrar'
  | 'doble_toque'
  | 'inactivo_duerme'
  | 'cambio_tema';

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

export type ByteEventPriority = 1 | 2 | 3 | 4;

export interface ByteEvent {
  id: string;
  pose: ByteBodyPose;
  face?: ByteFaceExpression;
  priority: ByteEventPriority;
  durationMs?: number;
}

export interface AttentionPoint {
  x: number;
  y: number;
}

export interface ByteAnimationMeta {
  id: ByteBodyPose;
  number: number;
  label: string;
  category: ByteAnimationCategory;
  description: string;
}

export const BYTE_ANIMATION_CATALOG: ByteAnimationMeta[] = [
  // Emociones y reacciones (1-16)
  { id: 'saludo', number: 1, label: 'Saludo', category: 'emociones', description: 'Saluda moviendo la cabeza y levantando la cola' },
  { id: 'reencuentro', number: 2, label: 'Reencuentro', category: 'emociones', description: 'Emoción grande al volver tras varios días' },
  { id: 'acierto', number: 3, label: 'Acierto', category: 'emociones', description: 'Asiente con sonrisa y destello en los ojos' },
  { id: 'acierto_combo', number: 4, label: 'Acierto combo', category: 'emociones', description: 'Salta con anticipación y giro alegre' },
  { id: 'acierto_perfecto', number: 5, label: 'Acierto perfecto', category: 'emociones', description: 'Baile corto y rítmico con la cola' },
  { id: 'error', number: 6, label: 'Error', category: 'emociones', description: 'Se encoge preocupada y enseguida se anima' },
  { id: 'error_repetido', number: 7, label: 'Error repetido', category: 'emociones', description: 'Se acerca con ternura ofreciendo ayuda' },
  { id: 'pensando', number: 8, label: 'Pensando', category: 'emociones', description: 'Mira arriba, cabeza inclinada y burbuja "..."' },
  { id: 'idea', number: 9, label: 'Idea', category: 'emociones', description: 'Destello y bombilla encendida' },
  { id: 'confusion', number: 10, label: 'Confusión', category: 'emociones', description: 'Cabeza ladeada y signo de interrogación' },
  { id: 'sorpresa', number: 11, label: 'Sorpresa', category: 'emociones', description: 'Se echa hacia atrás con ojos enormes' },
  { id: 'orgullo', number: 12, label: 'Orgullo', category: 'emociones', description: 'Pecho hacia afuera y postura segura' },
  { id: 'risa', number: 13, label: 'Risa', category: 'emociones', description: 'Se sacude riendo con ojos en arco' },
  { id: 'tristeza_leve', number: 14, label: 'Tristeza leve', category: 'emociones', description: 'Baja la cabeza con expresión suave' },
  { id: 'dormido', number: 15, label: 'Sueño', category: 'emociones', description: 'Cabeceo lento y "z Z" flotando' },
  { id: 'bostezo', number: 16, label: 'Bostezo', category: 'emociones', description: 'Se estira y bosteza abriendo bien la boca' },

  // Acciones pedagógicas (17-27)
  { id: 'senalando', number: 17, label: 'Señalando', category: 'pedagogicas', description: 'Señala un elemento con la cola y la mirada' },
  { id: 'leyendo_lupa', number: 18, label: 'Leyendo con lupa', category: 'pedagogicas', description: 'Inspecciona código de cerca con su lupa' },
  { id: 'cartel_pista', number: 19, label: 'Cartel de pista', category: 'pedagogicas', description: 'Sostiene un cartel luminoso con pista' },
  { id: 'escribir_aire', number: 20, label: 'Escribir en el aire', category: 'pedagogicas', description: 'Traza trazos de código en el aire con la cola' },
  { id: 'linterna_codigo', number: 21, label: 'Linterna en código', category: 'pedagogicas', description: 'Ilumina una línea sospechosa con linterna' },
  { id: 'aplaudir_cola', number: 22, label: 'Aplaudir con cola', category: 'pedagogicas', description: 'Da palmas rápidas con la punta de la cola' },
  { id: 'contar_cola', number: 23, label: 'Contar 1, 2, 3', category: 'pedagogicas', description: 'Marca 1, 2, 3 con ritmo al explicar números' },
  { id: 'inflarse', number: 24, label: 'Inflarse (>)', category: 'pedagogicas', description: 'Se infla para explicar tamaño o mayor que' },
  { id: 'encogerse', number: 25, label: 'Encogerse (<)', category: 'pedagogicas', description: 'Se hace pequeñita para explicar menor que' },
  { id: 'empujar_bloque', number: 26, label: 'Empujar bloque', category: 'pedagogicas', description: 'Empuja un bloque para explicar ordenar' },
  { id: 'asomarse_pista', number: 27, label: 'Asomarse (pista)', category: 'pedagogicas', description: 'Se asoma desde un lado para ofrecer ayuda' },

  // Eventos de la app (28-39)
  { id: 'pierde_corazon', number: 28, label: 'Pierde corazón', category: 'eventos', description: 'Sacudida y corazón que se rompe en partículas' },
  { id: 'gana_corazon', number: 29, label: 'Gana corazón', category: 'eventos', description: 'Atrapa un corazón brillante que sube' },
  { id: 'racha_aumenta', number: 30, label: 'Racha aumenta', category: 'eventos', description: 'Se enciende una llama cálida detrás' },
  { id: 'racha_riesgo', number: 31, label: 'Racha en riesgo', category: 'eventos', description: 'Preocupada mirando un reloj en marcha' },
  { id: 'racha_rota', number: 32, label: 'Racha rota', category: 'eventos', description: 'Triste un instante y luego te da ánimo' },
  { id: 'sube_nivel', number: 33, label: 'Sube de nivel', category: 'eventos', description: 'Crece con aura dorada y bufanda ondeando' },
  { id: 'abre_cofre', number: 34, label: 'Abre cofre', category: 'eventos', description: 'Se asoma al cofre mientras salen destellos' },
  { id: 'gana_gemas', number: 35, label: 'Gana gemas', category: 'eventos', description: 'Atrapa gemas brillantes con la cola' },
  { id: 'logro_nuevo', number: 36, label: 'Logro nuevo', category: 'eventos', description: 'Levanta una medalla dorada con orgullo' },
  { id: 'completa_unidad', number: 37, label: 'Completa unidad', category: 'eventos', description: 'Gran salto con giro y confeti de colores' },
  { id: 'meta_diaria', number: 38, label: 'Meta diaria', category: 'eventos', description: 'Celebra con estrella de meta cumplida' },
  { id: 'recordatorio', number: 39, label: 'Recordatorio', category: 'eventos', description: 'Sale de la esquina y golpea suave el cristal' },

  // Interacción (40-45)
  { id: 'tocado', number: 40, label: 'Tocado (6 var.)', category: 'interaccion', description: 'Risa, sorpresa o cosquillas con 6 variaciones' },
  { id: 'mantener_presionado', number: 41, label: 'Mantener pulsado', category: 'interaccion', description: 'Se infla de risa mientras mantienes pulsado' },
  { id: 'arrastrar', number: 42, label: 'Arrastrar', category: 'interaccion', description: 'Estira su cuerpo siguiendo tu dedo o cursor' },
  { id: 'doble_toque', number: 43, label: 'Doble toque', category: 'interaccion', description: 'Hace un truco: salto con giro o enroscado' },
  { id: 'inactivo_duerme', number: 44, label: 'Inactivo → duerme', category: 'interaccion', description: 'Cabecea y se duerme al dejarla quieta' },
  { id: 'cambio_tema', number: 45, label: 'Cambio de tema', category: 'interaccion', description: 'Gafas de sol en claro / gorro de dormir en oscuro' },
];

export const STAGE1_BYTE_STATES = BYTE_ANIMATION_CATALOG.filter((item) =>
  ['saludo', 'pensando', 'acierto', 'error', 'dormido', 'senalando'].includes(item.id)
);

export const BYTE_CATEGORY_LABELS: Record<ByteAnimationCategory, string> = {
  emociones: 'Emociones y reacciones (1–16)',
  pedagogicas: 'Acciones pedagógicas (17–27)',
  eventos: 'Eventos de la app (28–39)',
  interaccion: 'Interacción directa (40–45)',
};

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
