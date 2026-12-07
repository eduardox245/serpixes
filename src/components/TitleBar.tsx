import React from 'react';
import { Minus, Square, X, Volume2, VolumeX, Music, BookOpen, Code2, User } from 'lucide-react';

export type ScreenId = 'home' | 'map' | 'lesson' | 'sandbox' | 'profile';

interface TitleBarProps {
  screen: ScreenId;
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

  return (
    <header className="app-topbar">
      {/* Brand */}
      <button
        className="nodrag"
        onClick={() => onNavigate('home')}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 3,
            background: '#38bdf8',
          }}
        />
        <span className="brand-title">NEONBYTE</span>
      </button>

      {/* Calm Minimal View Navigation */}
      <nav className="nodrag" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button
          className={`nav-link ${screen === 'home' || screen === 'map' || screen === 'lesson' ? 'active' : ''}`}
          onClick={() => onNavigate('home')}
        >
          <BookOpen size={15} /> Cursos
        </button>
        <button
          className={`nav-link ${screen === 'sandbox' ? 'active' : ''}`}
          onClick={() => onNavigate('sandbox')}
        >
          <Code2 size={15} /> Práctica libre
        </button>
        <button
          className={`nav-link ${screen === 'profile' ? 'active' : ''}`}
          onClick={() => onNavigate('profile')}
        >
          <User size={15} /> Perfil y logros
        </button>
      </nav>

      {/* Discreet Music + SFX Controls + Native Window Controls */}
      <div className="nodrag" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {/* Background Music Control */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '3px 8px',
            borderRadius: 8,
            background: 'rgba(148, 163, 184, 0.06)',
            border: '1px solid var(--border-soft)',
          }}
        >
          <button
            className="window-btn"
            onClick={onToggleBgm}
            title={bgmEnabled ? 'Pausar música ambiental' : 'Activar música ambiental'}
            aria-label={bgmEnabled ? 'Pausar música' : 'Activar música'}
            style={{
              padding: 3,
              color: bgmEnabled && bgmVolume > 0 ? '#a78bfa' : '#64748b',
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
              width: 52,
              height: 4,
              accentColor: '#a78bfa',
              cursor: 'pointer',
            }}
          />
        </div>

        {/* SFX Control */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            marginRight: 6,
            padding: '3px 8px',
            borderRadius: 8,
            background: 'rgba(148, 163, 184, 0.06)',
            border: '1px solid var(--border-soft)',
          }}
        >
          <button
            className="window-btn"
            onClick={onToggleSfxMute}
            title={sfxMuted ? 'Activar efectos de sonido' : 'Silenciar efectos de sonido'}
            aria-label={sfxMuted ? 'Activar sonidos' : 'Silenciar sonidos'}
            style={{ padding: 3, color: sfxMuted ? '#64748b' : '#38bdf8' }}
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
              width: 52,
              height: 4,
              accentColor: '#38bdf8',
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
