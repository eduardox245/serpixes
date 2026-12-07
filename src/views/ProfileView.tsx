import React from 'react';
import { ArrowLeft, Award, Palette, Check } from 'lucide-react';
import { PlayerState, ShopItem } from '../types/game';
import { BADGES, SHOP_ITEMS } from '../data/shop';
import { getPetEvolution, getPlayerRank } from '../data/characters';
import { ALL_PLAYABLE_LEVELS } from '../data/curriculum';

interface ProfileViewProps {
  player: PlayerState;
  onBack: () => void;
  onSelectTheme: (item: ShopItem) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  player,
  onBack,
  onSelectTheme,
}) => {
  const rank = getPlayerRank(player.level);
  const pet = getPetEvolution(player.level);
  const themes = SHOP_ITEMS.filter((i) => i.category === 'theme');

  return (
    <div className="view-scroll">
      <div className="map-screen">
        <div style={{ marginBottom: 22 }}>
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Volver a cursos
          </button>
        </div>

        {/* Profile Summary Card */}
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            borderRadius: 18,
            padding: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
            marginBottom: 32,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <img
              src="./characters/bitling_pet.jpg"
              alt="Bitling"
              style={{
                width: 76,
                height: 76,
                borderRadius: 16,
                objectFit: 'cover',
                imageRendering: 'pixelated',
                border: '1px solid var(--border-strong)',
              }}
            />
            <div>
              <div className="pixel-label" style={{ fontSize: 10, color: '#38bdf8', marginBottom: 6 }}>
                NIVEL {player.level} • {rank.toUpperCase()}
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#f8fafc', marginBottom: 4 }}>
                {player.name}
              </h1>
              <p style={{ fontSize: 15, color: '#94a3b8' }}>
                Compañero actual: <strong style={{ color: '#e2e8f0' }}>{pet.name}</strong> ({pet.perk})
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 24 }}>
            <div>
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Lecciones</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#34d399' }}>
                {player.completedLevels.length}/{ALL_PLAYABLE_LEVELS.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Experiencia</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#38bdf8' }}>{player.xp} XP</div>
            </div>
            <div>
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Racha</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#fbbf24' }}>{player.streakDays} días</div>
            </div>
          </div>
        </div>

        {/* Editor Themes */}
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 19, fontWeight: 700, color: '#f8fafc', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Palette size={19} color="#38bdf8" /> Tema del editor de código
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
            {themes.map((t) => {
              const active = player.equippedTheme === t.value;
              return (
                <button
                  key={t.id}
                  onClick={() => onSelectTheme(t)}
                  style={{
                    background: active ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                    border: active ? `1px solid ${t.previewColor}` : '1px solid var(--border-soft)',
                    borderRadius: 12,
                    padding: 16,
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>{t.name}</span>
                    {active ? (
                      <Check size={16} color="#34d399" />
                    ) : (
                      <span style={{ width: 12, height: 12, borderRadius: 4, background: t.previewColor }} />
                    )}
                  </div>
                  <p style={{ fontSize: 13.5, color: '#94a3b8', lineHeight: 1.45 }}>{t.description}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 style={{ fontSize: 19, fontWeight: 700, color: '#f8fafc', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={19} color="#34d399" /> Logros e insignias ({player.unlockedBadges.length}/{BADGES.length})
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
            {BADGES.map((b) => {
              const unlocked = player.unlockedBadges.includes(b.id);
              return (
                <div
                  key={b.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: unlocked ? '1px solid rgba(52, 211, 153, 0.35)' : '1px solid var(--border-soft)',
                    borderRadius: 12,
                    padding: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    opacity: unlocked ? 1 : 0.5,
                  }}
                >
                  <img src={b.icon} alt={b.name} style={{ width: 42, height: 42, imageRendering: 'pixelated' }} />
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>{b.name}</div>
                    <div style={{ fontSize: 13.5, color: '#94a3b8', lineHeight: 1.4 }}>{b.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
