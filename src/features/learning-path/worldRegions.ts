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
  dayGround: string;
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
      dayGround: 'linear-gradient(180deg, #C7DFAC 0%, #B4D39D 48%, #9EC48F 100%)',
      nightGround: 'linear-gradient(180deg, #1A2832 0%, #162133 45%, #141B2E 100%)',
      dayBlend: '#C7DFAC',
      nightBlend: '#1A2832',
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
      dayGround: 'linear-gradient(180deg, #C0DFB9 0%, #B4D7C8 48%, #A3CBBF 100%)',
      nightGround: 'linear-gradient(180deg, #162336 0%, #141E33 45%, #12182B 100%)',
      dayBlend: '#C0DFB9',
      nightBlend: '#162336',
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
      dayGround: 'linear-gradient(180deg, #B5D9A8 0%, #9CC995 50%, #86B884 100%)',
      nightGround: 'linear-gradient(180deg, #122629 0%, #102026 50%, #0D1A22 100%)',
      dayBlend: '#B5D9A8',
      nightBlend: '#122629',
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
      dayGround: 'linear-gradient(180deg, #D9CE9E 0%, #C7BA87 50%, #B4A876 100%)',
      nightGround: 'linear-gradient(180deg, #19252B 0%, #141E28 50%, #111824 100%)',
      dayBlend: '#D9CE9E',
      nightBlend: '#19252B',
      moteDayColor: '#FFE8A3',
      moteNightColor: '#FF8A24',
    };
  }

  if (courseId === 'javascript') {
    return {
      regionBadge: 'Región 3 · Las Dunas del Rayo',
      landmarkTitle: 'La Pirámide del Relámpago',
      chestTitle: 'Cofre de las Dunas',
      nextRegionLabel: 'Siguiente región · La Villa de los Colores (HTML/CSS)',
      accentDepth: '#9E6200',
      trailKind: 'sand_tracks',
      dayImage: '/scenes/dunas/dunas-day.webp',
      nightImage: '/scenes/dunas/dunas-night.webp',
      dayGround: 'linear-gradient(180deg, #F0D28E 0%, #E5BE6E 50%, #D9AB56 100%)',
      nightGround: 'linear-gradient(180deg, #281E3B 0%, #201833 50%, #19132B 100%)',
      dayBlend: '#F0D28E',
      nightBlend: '#281E3B',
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
      dayGround: 'linear-gradient(180deg, #EED5C4 0%, #E2C3B2 50%, #D6B3A2 100%)',
      nightGround: 'linear-gradient(180deg, #271B36 0%, #20162E 50%, #191226 100%)',
      dayBlend: '#EED5C4',
      nightBlend: '#271B36',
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
      dayGround: 'linear-gradient(180deg, #C7DAF2 0%, #B4CCE8 50%, #9FBCE0 100%)',
      nightGround: 'linear-gradient(180deg, #131C36 0%, #10172E 50%, #0D1326 100%)',
      dayBlend: '#C7DAF2',
      nightBlend: '#131C36',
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
    dayGround: 'linear-gradient(180deg, #B8D9F2 0%, #9EC9EB 50%, #86B9E3 100%)',
    nightGround: 'linear-gradient(180deg, #151E3B 0%, #121A33 50%, #0F162B 100%)',
    dayBlend: '#B8D9F2',
    nightBlend: '#151E3B',
    moteDayColor: '#FFFFFF',
    moteNightColor: '#FF8A24',
  };
}
