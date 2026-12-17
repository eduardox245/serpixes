import { HeroId } from '../types/game';

export interface PlayableHero {
  id: HeroId;
  name: string;
  role: string;
  style: string;
  accent: string;
  sprite: string;
  // Exact % hotspot coordinates around the central table in assets/lobby/lobby_room.jpg
  lobbyX: number;
  lobbyY: number;
}

export const PLAYABLE_HEROES: PlayableHero[] = [
  {
    id: 'knight',
    name: 'Caballero Byte',
    role: 'Guardián de la Lógica',
    style: 'Firme, ordenado y valiente. Ideal para dominar fundamentos paso a paso.',
    accent: '#38bdf8',
    sprite: './heroes/hero_knight.svg',
    lobbyX: 43.8,
    lobbyY: 47.5,
  },
  {
    id: 'ranger',
    name: 'Arquera Syntax',
    role: 'Exploradora de Python',
    style: 'Ágil y curiosa. Ama las soluciones cortas, claras y naturales.',
    accent: '#34d399',
    sprite: './heroes/hero_ranger.svg',
    lobbyX: 56.5,
    lobbyY: 49.0,
  },
  {
    id: 'mage',
    name: 'Maga Pixel',
    role: 'Hechicera de Diseño Web',
    style: 'Creativa y visual. Transforma líneas de código en interfaces brillantes.',
    accent: '#c084fc',
    sprite: './heroes/hero_mage.svg',
    lobbyX: 43.6,
    lobbyY: 63.5,
  },
  {
    id: 'engineer',
    name: 'Ingeniero Chip',
    role: 'Constructor de Sistemas',
    style: 'Práctico e ingenioso. Le encanta experimentar y construir proyectos reales.',
    accent: '#fbbf24',
    sprite: './heroes/hero_engineer.svg',
    lobbyX: 57.6,
    lobbyY: 65.5,
  },
];

export function getHeroById(id?: HeroId): PlayableHero {
  return PLAYABLE_HEROES.find((h) => h.id === id) || PLAYABLE_HEROES[0];
}
