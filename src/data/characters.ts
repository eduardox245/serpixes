import { CharacterId, CharacterMood } from '../types/game';

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  role: string;
  title: string;
  accent: string;
  portrait: string;
  bio: string;
  moodBadges: Record<CharacterMood, { emoji: string; label: string; filter: string }>;
  greetings: Record<CharacterMood, string>;
}

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  kael: {
    id: 'kael',
    name: 'Kael "Byte" Vance',
    role: 'El Mentor',
    title: 'Arquitecto Veterano de Aethelgard',
    accent: '#22d3ee',
    portrait: './characters/kael_mentor.jpg',
    bio: 'Sobrevivió al Gran Desbordamiento de Pila del 2150. Explica la teoría con precisión quirúrgica, café eterno y sarcasmo afectuoso.',
    moodBadges: {
      normal: { emoji: '☕', label: 'Analizando', filter: 'none' },
      happy: { emoji: '✨', label: 'Aprobado', filter: 'brightness(1.12) saturate(1.15)' },
      surprised: { emoji: '⚡', label: '¡Impresionado!', filter: 'contrast(1.12) saturate(1.25)' },
      thinking: { emoji: '🧠', label: 'Pista lista', filter: 'hue-rotate(-10deg) brightness(0.95)' },
    },
    greetings: {
      normal: 'Respira hondo, CodeRunner. Lee el objetivo y escribe código limpio.',
      happy: '¡Excelente ejecución! Ni un solo byte fuera de lugar.',
      surprised: 'Vaya... ¡eso compiló más limpio que mi propia arquitectura!',
      thinking: '¿Atascado? Pulsa Ctrl+H y revisemos el problema paso a paso.',
    },
  },
  nova: {
    id: 'nova',
    name: 'Nova "Syntax" Lin',
    role: 'La Rival Amistosa',
    title: 'Speedrunner de Código #1',
    accent: '#ec4899',
    portrait: './characters/nova_rival.jpg',
    bio: 'Rápida, brillante y obsesionada con la elegancia algorítmica. Aparece en retos extra y duelos para empujarte a escribir mejor código.',
    moodBadges: {
      normal: { emoji: '🎧', label: 'En guardia', filter: 'none' },
      happy: { emoji: '🔥', label: '¡Buen duelo!', filter: 'brightness(1.1) saturate(1.2)' },
      surprised: { emoji: '😮', label: '¡Me ganaste!', filter: 'contrast(1.15)' },
      thinking: { emoji: '⏱️', label: 'Midiendo', filter: 'brightness(0.95)' },
    },
    greetings: {
      normal: 'Yo ya resolví este sector en 4 líneas. ¿Puedes igualarlo?',
      happy: '¡Nada mal! Empiezas a programar como un verdadero CodeRunner.',
      surprised: '¿En serio pasaste todos los casos borde al primer intento?',
      thinking: 'Un bug tonto te cuesta segundos. Revisa tus condiciones.',
    },
  },
  bitling: {
    id: 'bitling',
    name: 'Bitling',
    role: 'Mascota Evolutiva',
    title: 'Compañero Digital Simbiótico',
    accent: '#facc15',
    portrait: './characters/bitling_pet.jpg',
    bio: 'Criatura nacida de un fragmento puro del núcleo. Evoluciona contigo de SparkBit a VoltFox y CyberDraco conforme subes de nivel.',
    moodBadges: {
      normal: { emoji: '🦊', label: 'Atento', filter: 'none' },
      happy: { emoji: '⚡', label: '¡Celebrando!', filter: 'brightness(1.15) saturate(1.2)' },
      surprised: { emoji: '🌟', label: '¡Evolución!', filter: 'brightness(1.2)' },
      thinking: { emoji: '💫', label: 'Mareado', filter: 'hue-rotate(35deg) saturate(0.8)' },
    },
    greetings: {
      normal: '¡Bip-bup! Listo para compilar contigo.',
      happy: '¡YAY! ¡Todos los tests en verde! ⚡',
      surprised: '¡BIP! ¡Siento energía de subida de nivel!',
      thinking: 'Ufff... ese error me dio vueltas en la RAM...',
    },
  },
  nullvex: {
    id: 'nullvex',
    name: 'NullVex',
    role: 'Guardián de Errores',
    title: 'Devorador de Memoria',
    accent: '#ef4444',
    portrait: './characters/nullvex_boss.jpg',
    bio: 'Manifestación corrupta de excepciones no capturadas, bucles infinitos y deuda técnica. Solo un código robusto y probado puede derrotarlo.',
    moodBadges: {
      normal: { emoji: '👾', label: 'Corrompiendo', filter: 'none' },
      happy: { emoji: '💀', label: 'Se ríe de tu bug', filter: 'contrast(1.2) saturate(1.3)' },
      surprised: { emoji: '💥', label: '¡Derrotado!', filter: 'brightness(0.85) hue-rotate(-30deg)' },
      thinking: { emoji: '🩸', label: 'Buscando fallos', filter: 'contrast(1.1)' },
    },
    greetings: {
      normal: 'Tus variables caerán ante el caos del NullPointer...',
      happy: '¡JAJAJA! Un caso borde oculto acaba de romper tu lógica.',
      surprised: '¡IMPOSIBLE! ¡Tu código resistió todas mis anomalías!',
      thinking: 'Veremos si tu solución sobrevive a mis pruebas ocultas.',
    },
  },
};

export function getPetEvolution(level: number): { stage: 1 | 2 | 3; name: string; perk: string } {
  if (level >= 8) {
    return { stage: 3, name: 'CyberDraco', perk: 'Forma Apex — Rayo Cuántico' };
  }
  if (level >= 4) {
    return { stage: 2, name: 'VoltFox', perk: 'Forma Evolucionada — Chispas Dobles' };
  }
  return { stage: 1, name: 'SparkBit', perk: 'Forma Inicial — Compañero Leal' };
}

export function getPlayerRank(level: number): string {
  if (level >= 12) return 'Arquitecto Leyenda';
  if (level >= 8) return 'Ingeniero Cyber-Core';
  if (level >= 5) return 'CodeRunner Élite';
  if (level >= 3) return 'Depurador de Campo';
  return 'Aprendiz CodeRunner';
}
