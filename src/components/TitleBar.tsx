import React from 'react';
import { Minus, Square, X, Volume2, VolumeX, Music, BookOpen, Code2, User } from 'lucide-react';

export type ScreenId = 'home' | 'map' | 'lesson' | 'sandbox' | 'profile';

interface TitleBarProps {
  screen: ScreenId;
  playerLevel?: number;
  playerXp?: number;
  sfxMuted: boolean;
  sfxVolume: number;
  bgmEnabled: boolean;
  bgmVolume: number;
  onNavigate: (screen: 'home' | 'sandbox' | 'profile') => void;
  onToggleSfxMute: () => void;
  onSfxVolumeChange: (volume: number) => void;
  onToggleBgm: () => void;
  onBgmVolumeChange: (volume: number) => void;
}

export const TitleBar: React.FC<TitleBarProps> = ({
  screen,
  playerLevel = 1,
  playerXp = 0,
  sfxMuted,
  sfxVolume,
  bgmEnabled,
  bgmVolume,
  onNavigate,
  onToggleSfxMute,
  onSfxVolumeChange,
  onToggleBgm,
  onBgmVolumeChange,
}) => {
  const control = (action: 'minimize' | 'maximize' | 'close') => {
    window.neonbyte?.windowControl(action);
  };

  // Segmented Arcade XP bar (8 segments per 200 XP level)
  const xpIntoLevel = playerXp % 200;
  const filledSegments = Math.max(playerXp > 0 ? 1 : 0, Math.min(8, Math.round((xpIntoLevel / 200) * 8)));

  return (
    <header className="app-topbar">
      {/* Stylized NEONBYTE Emblem + Arcade Level/XP HUD */}
      <div className="nodrag" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          onClick={() => onNavigate('home')}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 9,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              background: 'linear-gradient(135deg, #00F0FF 0%, #FF2A85 100%)',
              border: '2px solid #f4f2ff',
              boxShadow: '2px 2px 0 #05040a, 0 0 10px rgba(0, 240, 255, 0.55)',
              display: 'inline-block',
            }}
          />
          <span className="brand-title">NEONBYTE</span>
        </button>

        {/* Segmented Arcade XP Bar */}
        <div
          title={`Nivel ${playerLevel} • ${playerXp} XP`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 10px',
            background: '#0b0914',
            border: '2px solid #2d284b',
            borderRadius: 5,
            boxShadow: '2px 2px 0 #05040a',
          }}
        >
          <span className="pixel-label" style={{ fontSize: 9, color: '#FFB800' }}>
            NV.{playerLevel}
          </span>
          <div style={{ display: 'flex', gap: 2 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                style={{
                  width: 6,
                  height: 9,
                  background: i < filledSegments ? '#00F0FF' : '#1b1730',
                  border: '1px solid #05040a',
                  boxShadow: i < filledSegments ? '0 0 6px rgba(0, 240, 255, 0.65)' : 'none',
                }}
              />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: '#938bb5' }}>
            {playerXp} XP
          </span>
        </div>
      </div>

      {/* Cartridge / Module Navigation Tabs */}
      <nav className="nodrag" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          className={`nav-link ${screen === 'home' || screen === 'map' || screen === 'lesson' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          <BookOpen size={14} /> Cursos
        </button>
        <button
          className={`nav-link ${screen === 'sandbox' ? 'active' : ''}`}
          onClick={() => onNavigate('sandbox')}
        >
          <Code2 size={14} /> Práctica libre
        </button>
        <button
          className={`nav-link ${screen === 'profile' ? 'active' : ''}`}
          onClick={() => onNavigate('profile')}
        >
          <User size={14} /> Perfil y logros
        </button>
      </nav>

      {/* Retro Hardware Audio Switches + Native Window Controls */}
      <div className="nodrag" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {/* BGM Switch */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '3px 8px',
            borderRadius: 5,
            background: '#0d0b18',
            border: '2px solid #2d284b',
            boxShadow: '2px 2px 0 #05040a',
          }}
        >
          <button
            className="window-btn"
            onClick={onToggleBgm}
            title={bgmEnabled ? 'Pausar música ambiental' : 'Activar música ambiental'}
            aria-label={bgmEnabled ? 'Pausar música' : 'Activar música'}
            style={{
              padding: 3,
              color: bgmEnabled && bgmVolume > 0 ? '#FF2A85' : '#645c85',
            }}
          >
            <Music size={14} />
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={bgmEnabled ? bgmVolume : 0}
            onChange={(e) => onBgmVolumeChange(parseFloat(e.target.value))}
            title={`Música: ${Math.round((bgmEnabled ? bgmVolume : 0) * 100)}%`}
            aria-label="Volumen de música"
            style={{
              width: 48,
              height: 4,
              accentColor: '#FF2A85',
              cursor: 'pointer',
            }}
          />
        </div>

        {/* SFX Switch */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            marginRight: 6,
            padding: '3px 8px',
            borderRadius: 5,
            background: '#0d0b18',
            border: '2px solid #2d284b',
            boxShadow: '2px 2px 0 #05040a',
          }}
        >
          <button
            className="window-btn"
            onClick={onToggleSfxMute}
            title={sfxMuted ? 'Activar efectos de sonido' : 'Silenciar efectos de sonido'}
            aria-label={sfxMuted ? 'Activar sonidos' : 'Silenciar sonidos'}
            style={{ padding: 3, color: sfxMuted ? '#645c85' : '#00F0FF' }}
          >
            {sfxMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={sfxMuted ? 0 : sfxVolume}
            onChange={(e) => onSfxVolumeChange(parseFloat(e.target.value))}
            title={`Efectos: ${Math.round((sfxMuted ? 0 : sfxVolume) * 100)}%`}
            aria-label="Volumen de sonido"
            style={{
              width: 48,
              height: 4,
              accentColor: '#00F0FF',
              cursor: 'pointer',
            }}
          />
        </div>

        <button className="window-btn" onClick={() => control('minimize')} title="Minimizar">
          <Minus size={15} />
        </button>
        <button className="window-btn" onClick={() => control('maximize')} title="Maximizar">
          <Square size={13} />
        </button>
        <button className="window-btn close" onClick={() => control('close')} title="Cerrar">
          <X size={15} />
        </button>
      </div>
    </header>
  );
};
