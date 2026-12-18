export type WorldTrailKind =
  | 'moss_stones'
  | 'plank_bridge'
  | 'temple_flagstones'
  | 'sand_tracks'
  | 'color_cobbles'
  | 'crystal_walkway'
  | 'harbor_boardwalk';

export interface WorldRegionConfig {
  regionBadge: string;
  landmarkTitle: string;
  chestTitle: string;
  nextRegionLabel: string;
  accentDepth: string;
  trailKind: WorldTrailKind;
  dayImage: string;
  nightImage: string;
  /** Exact sampled bottom-edge color of dayImage -> smooth vertical progression */
  dayGround: string;
  /** Exact sampled bottom-edge color of nightImage -> smooth vertical progression */
  nightGround: string;
  dayBlend: string;
  nightBlend: string;
  moteDayColor: string;
  moteNightColor: string;
}

export function getWorldRegionConfig(unitId: string, courseId: string): WorldRegionConfig {
  if (unitId === 'fund-u1') {
    return {
      regionBadge: 'Región 1 · El Claro del Nido',
      landmarkTitle: 'Hito del Claro',
      chestTitle: 'Cofre del Claro del Nido',
      nextRegionLabel: 'Siguiente tramo · El Puente del Arroyo (Unidad 2)',
      accentDepth: '#4930B8',
      trailKind: 'moss_stones',
      dayImage: '/scenes/el-nido/nido-day.webp',
      nightImage: '/scenes/el-nido/nido-night.webp',
      dayGround: 'linear-gradient(180deg, #778A3E 0%, #6A7E3A 45%, #5B7036 100%)',
      nightGround: 'linear-gradient(180deg, #3E5139 0%, #2D3E31 45%, #202E2B 100%)',
      dayBlend: '#778A3E',
      nightBlend: '#3E5139',
      moteDayColor: '#FFF7C2',
      moteNightColor: '#FFC93C',
    };
  }

  if (unitId === 'fund-u2') {
    return {
      regionBadge: 'Región 1 · El Puente del Arroyo',
      landmarkTitle: 'Santuario del Bosque',
      chestTitle: 'Cofre del Santuario del Bosque',
      nextRegionLabel: 'Siguiente región · La Selva del Templo (Python)',
      accentDepth: '#174EB0',
      trailKind: 'plank_bridge',
      dayImage: '/scenes/el-nido/arroyo-day.webp',
      nightImage: '/scenes/el-nido/arroyo-night.webp',
      dayGround: 'linear-gradient(180deg, #7D694C 0%, #6E6A4A 48%, #5D6446 100%)',
      nightGround: 'linear-gradient(180deg, #45443C 0%, #313536 48%, #22272F 100%)',
      dayBlend: '#7D694C',
      nightBlend: '#45443C',
      moteDayColor: '#FFF7C2',
      moteNightColor: '#FFC93C',
    };
  }

  if (unitId === 'py-u1') {
    return {
      regionBadge: 'Región 2 · Sendero de las Lianas',
      landmarkTitle: 'Portal de la Selva',
      chestTitle: 'Cofre de las Ruinas Musgosas',
      nextRegionLabel: 'Siguiente tramo · El Templo de la Serpiente Sabia (Unidad 2)',
      accentDepth: '#0A6E48',
      trailKind: 'temple_flagstones',
      dayImage: '/scenes/selva/selva-day.webp',
      nightImage: '/scenes/selva/selva-night.webp',
      dayGround: 'linear-gradient(180deg, #5D6653 0%, #505C49 50%, #435040 100%)',
      nightGround: 'linear-gradient(180deg, #464D3E 0%, #303B34 50%, #202B2A 100%)',
      dayBlend: '#5D6653',
      nightBlend: '#464D3E',
      moteDayColor: '#E5FFCC',
      moteNightColor: '#3DDC97',
    };
  }

  if (unitId === 'py-u2') {
    return {
      regionBadge: 'Región 2 · El Templo de la Serpiente Sabia',
      landmarkTitle: 'Templo de la Serpiente Sabia',
      chestTitle: 'Tesoro del Templo Antiguo',
      nextRegionLabel: 'Siguiente región · Las Dunas del Rayo (JavaScript)',
      accentDepth: '#9C4400',
      trailKind: 'temple_flagstones',
      dayImage: '/scenes/selva/templo-day.webp',
      nightImage: '/scenes/selva/templo-night.webp',
      dayGround: 'linear-gradient(180deg, #9B7857 0%, #8A6A4C 50%, #775B43 100%)',
      nightGround: 'linear-gradient(180deg, #38403C 0%, #283133 50%, #1C242A 100%)',
      dayBlend: '#9B7857',
      nightBlend: '#38403C',
      moteDayColor: '#FFE8A3',
      moteNightColor: '#FF8A24',
    };
  }

  if (unitId === 'git-u1') {
    return {
      regionBadge: 'Herramientas · Puerto de la Terminal',
      landmarkTitle: 'Muelle de las Carpetas',
      chestTitle: 'Cofre de la Terminal',
      nextRegionLabel: 'Siguiente tramo · Faro de Versiones Git (Unidad 2)',
      accentDepth: '#08635A',
      trailKind: 'harbor_boardwalk',
      dayImage: '/scenes/puertos/puertos-day.webp',
      nightImage: '/scenes/puertos/puertos-night.webp',
      dayGround: 'linear-gradient(180deg, #A37553 0%, #8C664C 50%, #765845 100%)',
      nightGround: 'linear-gradient(180deg, #5B483F 0%, #423637 50%, #2D2630 100%)',
      dayBlend: '#A37553',
      nightBlend: '#5B483F',
      moteDayColor: '#FFFFFF',
      moteNightColor: '#FF8A24',
    };
  }

  if (unitId === 'git-u2') {
    return {
      regionBadge: 'Herramientas · El Faro de Versiones Git',
      landmarkTitle: 'El Faro de los Puertos',
      chestTitle: 'Tesoro del Control de Versiones',
      nextRegionLabel: '¡Curso completado! Explora más cursos en el selector',
      accentDepth: '#174EB0',
      trailKind: 'harbor_boardwalk',
      dayImage: '/scenes/puertos/puertos-day.webp',
      nightImage: '/scenes/puertos/puertos-night.webp',
      dayGround: 'linear-gradient(180deg, #A37553 0%, #8C664C 50%, #765845 100%)',
      nightGround: 'linear-gradient(180deg, #5B483F 0%, #423637 50%, #2D2630 100%)',
      dayBlend: '#A37553',
      nightBlend: '#5B483F',
      moteDayColor: '#FFFFFF',
      moteNightColor: '#FF8A24',
    };
  }

  if (courseId === 'javascript' || courseId === 'typescript') {
    return {
      regionBadge: 'Región 3 · Las Dunas del Rayo',
      landmarkTitle: 'La Pirámide del Relámpago',
      chestTitle: 'Cofre de las Dunas',
      nextRegionLabel: 'Siguiente región · La Villa de los Colores (HTML/CSS)',
      accentDepth: '#9E6200',
      trailKind: 'sand_tracks',
      dayImage: '/scenes/dunas/dunas-day.webp',
      nightImage: '/scenes/dunas/dunas-night.webp',
      dayGround: 'linear-gradient(180deg, #E9B575 0%, #DAA261 50%, #C99151 100%)',
      nightGround: 'linear-gradient(180deg, #594793 0%, #433475 50%, #2F2459 100%)',
      dayBlend: '#E9B575',
      nightBlend: '#594793',
      moteDayColor: '#FFF5C2',
      moteNightColor: '#FFC93C',
    };
  }

  if (courseId === 'html-css') {
    return {
      regionBadge: 'Región 4 · La Villa de los Colores',
      landmarkTitle: 'El Taller del Mirador',
      chestTitle: 'Cofre de la Villa',
      nextRegionLabel: 'Siguiente región · Las Bóvedas de Cristal (SQL)',
      accentDepth: '#A84B00',
      trailKind: 'color_cobbles',
      dayImage: '/scenes/villa/villa-day.webp',
      nightImage: '/scenes/villa/villa-night.webp',
      dayGround: 'linear-gradient(180deg, #C7AF91 0%, #B79D80 50%, #A68C70 100%)',
      nightGround: 'linear-gradient(180deg, #8B705E 0%, #68524A 50%, #4C3B3D 100%)',
      dayBlend: '#C7AF91',
      nightBlend: '#8B705E',
      moteDayColor: '#FFF4D6',
      moteNightColor: '#FFC93C',
    };
  }

  if (courseId === 'sql') {
    return {
      regionBadge: 'Región 5 · Las Bóvedas de Cristal',
      landmarkTitle: 'La Gran Bóveda de los Archivos',
      chestTitle: 'Cofre de los Cristales',
      nextRegionLabel: 'Siguiente región · El Archipiélago Mensajero (APIs REST)',
      accentDepth: '#174EB0',
      trailKind: 'crystal_walkway',
      dayImage: '/scenes/bovedas/bovedas-day.webp',
      nightImage: '/scenes/bovedas/bovedas-night.webp',
      dayGround: 'linear-gradient(180deg, #98816B 0%, #85715F 50%, #736254 100%)',
      nightGround: 'linear-gradient(180deg, #2A3B7B 0%, #1F2D60 50%, #162047 100%)',
      dayBlend: '#98816B',
      nightBlend: '#2A3B7B',
      moteDayColor: '#E0F2FF',
      moteNightColor: '#3DDC97',
    };
  }

  return {
    regionBadge: 'Región 6 · El Archipiélago Mensajero',
    landmarkTitle: 'El Faro de los Puertos',
    chestTitle: 'Cofre del Faro',
    nextRegionLabel: '¡Fin de la travesía por El Mundo de Byte!',
    accentDepth: '#2F3DB5',
    trailKind: 'harbor_boardwalk',
    dayImage: '/scenes/puertos/puertos-day.webp',
    nightImage: '/scenes/puertos/puertos-night.webp',
    dayGround: 'linear-gradient(180deg, #A37553 0%, #8C664C 50%, #765845 100%)',
    nightGround: 'linear-gradient(180deg, #5B483F 0%, #423637 50%, #2D2630 100%)',
    dayBlend: '#A37553',
    nightBlend: '#5B483F',
    moteDayColor: '#FFFFFF',
    moteNightColor: '#FF8A24',
  };
}
