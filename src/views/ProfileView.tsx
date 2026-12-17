import React from 'react';
import { ArrowLeft, Award, Cpu, Check, Lock, ShoppingBag, Coins } from 'lucide-react';
import { PlayerState, ShopItem } from '../types/game';
import { BADGES, SHOP_ITEMS } from '../data/shop';
import { getPetEvolution, getPlayerRank } from '../data/characters';
import { ALL_PLAYABLE_LEVELS } from '../data/curriculum';

interface ProfileViewProps {
  player: PlayerState;
  onBack: () => void;
  onSelectTheme: (item: ShopItem) => void;
  onShopAction: (item: ShopItem) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  player,
  onBack,
  onSelectTheme,
  onShopAction,
}) => {
  const rank = getPlayerRank(player.level);
  const pet = getPetEvolution(player.level);
  const themes = SHOP_ITEMS.filter((i) => i.category === 'theme');
  const rpgShopItems = SHOP_ITEMS.filter((i) => i.category !== 'theme');

  const frameBorderColor =
    player.equippedFrame === 'gold'
      ? '#FFB800'
      : player.equippedFrame === 'crimson'
      ? '#FF2A85'
      : '#00F0FF';

  return (
    <div className="view-scroll">
      <div className="map-screen">
        <div style={{ marginBottom: 22 }}>
          <button className="btn btn-outline" onClick={onBack}>
            <ArrowLeft size={16} /> Volver al Lobby
          </button>
        </div>

        {/* RPG Character Codex Card with Animated SparkBit Pedestal Visor */}
        <div
          className="rpg-panel"
          style={{
            padding: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
            marginBottom: 32,
            borderColor: '#5A4FCF',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {/* Illuminated SparkBit Pedestal Visor */}
            <div
              style={{
                width: 92,
                height: 92,
                background: 'radial-gradient(circle at 50% 60%, #1f193d 0%, #08070e 78%)',
                border: `2px solid ${frameBorderColor}`,
                borderRadius: 6,
                boxShadow: `4px 4px 0 #05040a, inset 0 0 18px ${frameBorderColor}38`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <img
                src="./sprites/sparkbit_idle.svg"
                alt={pet.name}
                style={{
                  width: 62,
                  height: 62,
                  imageRendering: 'pixelated',
                  animation: 'sparkFloat 2.6s ease-in-out infinite',
                }}
              />
              <span
                style={{
                  width: 48,
                  height: 4,
                  background: frameBorderColor,
                  opacity: 0.5,
                  borderRadius: 99,
                  boxShadow: `0 0 10px ${frameBorderColor}`,
                }}
              />
            </div>

            <div>
              <div className="pixel-label" style={{ fontSize: 10, color: '#00F0FF', marginBottom: 8 }}>
                CÓDICE CODERUNNER • NV.{player.level} • {rank.toUpperCase()}
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#f4f2ff', marginBottom: 6 }}>
                {player.name}
              </h1>
              <p style={{ fontSize: 14.5, color: 'var(--text-muted)' }}>
                Compañero en pedestal: <strong style={{ color: '#FFB800' }}>{pet.name}</strong> ({pet.perk})
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { label: 'SALAS', value: `${player.completedLevels.length}/${ALL_PLAYABLE_LEVELS.length}`, color: '#00E676' },
              { label: 'EXPERIENCIA', value: `${player.xp} XP`, color: '#00F0FF' },
              { label: 'MONEDAS', value: `${player.coins}`, color: '#FFB800' },
              { label: 'RACHA', value: `${player.streakDays} DÍAS`, color: '#FF2A85' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: '#090812',
                  border: '2px solid #2d284b',
                  borderRadius: 5,
                  padding: '10px 14px',
                  boxShadow: '3px 3px 0 #05040a',
                  minWidth: 102,
                }}
              >
                <div className="pixel-label" style={{ fontSize: 8, color: 'var(--text-muted)', marginBottom: 6 }}>
                  {stat.label}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 19, fontWeight: 800, color: stat.color }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Cartridges (Editor Themes) */}
        <section style={{ marginBottom: 36 }}>
          <h2
            className="pixel-label"
            style={{ fontSize: 13, color: '#f4f2ff', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <Cpu size={18} color="#00F0FF" /> CARTUCHOS DE SISTEMA (TEMAS DEL EDITOR)
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 16 }}>
            {themes.map((t) => {
              const active = player.equippedTheme === t.value;
              return (
                <button
                  key={t.id}
                  onClick={() => onSelectTheme(t)}
                  style={{
                    background: active ? '#1b1730' : 'var(--bg-surface)',
                    border: `2px solid ${active ? t.previewColor : '#2d284b'}`,
                    borderTopWidth: 6,
                    borderTopColor: t.previewColor,
                    borderRadius: 6,
                    padding: 16,
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    boxShadow: active ? `4px 4px 0 #05040a, 0 0 16px ${t.previewColor}33` : '4px 4px 0 #05040a',
                    transition: 'transform 0.1s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14.5, fontWeight: 700, color: '#f4f2ff' }}>
                      {t.name}
                    </span>
                    {active ? (
                      <span
                        className="pixel-label"
                        style={{
                          fontSize: 8,
                          color: '#041c13',
                          background: '#00E676',
                          padding: '3px 6px',
                          borderRadius: 3,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 3,
                        }}
                      >
                        <Check size={10} /> ACTIVO
                      </span>
                    ) : (
                      <span
                        style={{
                          width: 12,
                          height: 12,
                          background: t.previewColor,
                          border: '2px solid #05040a',
                        }}
                      />
                    )}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.45 }}>{t.description}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Integrated RPG Shop (Tienda RPG) */}
        <section style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
            <h2
              className="pixel-label"
              style={{ fontSize: 13, color: '#f4f2ff', display: 'flex', alignItems: 'center', gap: 10 }}
            >
              <ShoppingBag size={18} color="#FF2A85" /> TIENDA RPG (EQUIPO Y MEJORAS)
            </h2>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: '#090812',
                border: '2px solid #FFB800',
                borderRadius: 5,
                padding: '4px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                fontWeight: 800,
                color: '#FFB800',
                boxShadow: '2px 2px 0 #05040a',
              }}
            >
              <Coins size={14} /> {player.coins} MONEDAS
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16 }}>
            {rpgShopItems.map((item) => {
              const owned = item.category !== 'consumable' && player.ownedItems.includes(item.id);
              const equipped =
                (item.category === 'pet-skin' && player.equippedPetSkin === item.value) ||
                (item.category === 'frame' && player.equippedFrame === item.value);
              const canAfford = player.coins >= item.priceCoins;
              const categoryTag =
                item.category === 'pet-skin'
                  ? 'SPARKBIT'
                  : item.category === 'frame'
                  ? 'MARCO'
                  : 'CONSUMIBLE';

              return (
                <div
                  key={item.id}
                  className="rpg-panel"
                  style={{
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                    borderColor: equipped ? item.previewColor : '#2d284b',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span className="pixel-label" style={{ fontSize: 8, color: item.previewColor }}>
                        {categoryTag}
                      </span>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          background: item.previewColor,
                          border: '1px solid #05040a',
                        }}
                      />
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14.5, fontWeight: 700, color: '#f4f2ff', marginBottom: 4 }}>
                      {item.name}
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.45 }}>
                      {item.description}
                    </p>
                  </div>

                  <button
                    className={`btn ${equipped ? 'btn-success' : owned ? 'btn-outline' : 'btn-primary'}`}
                    style={{ width: '100%', padding: '7px 12px', fontSize: 12.5 }}
                    disabled={!owned && !canAfford}
                    onClick={() => onShopAction(item)}
                  >
                    {equipped
                      ? 'Equipado'
                      : owned
                      ? 'Equipar'
                      : `Comprar (${item.priceCoins} monedas)`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Unlockable Neon/Metallic Medals (Clean SVG Icons inside container!) */}
        <section>
          <h2
            className="pixel-label"
            style={{ fontSize: 13, color: '#f4f2ff', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}
          >
            <Award size={18} color="#FFB800" /> MEDALLAS E INSIGNIAS ({player.unlockedBadges.length}/{BADGES.length})
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))', gap: 16 }}>
            {BADGES.map((b) => {
              const unlocked = player.unlockedBadges.includes(b.id);
              return (
                <div
                  key={b.id}
                  style={{
                    background: unlocked ? 'linear-gradient(180deg, #1a1630 0%, #110f1d 100%)' : '#0c0a16',
                    border: `2px solid ${unlocked ? '#FFB800' : '#24203d'}`,
                    borderRadius: 6,
                    padding: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    boxShadow: unlocked ? '4px 4px 0 #05040a, 0 0 14px rgba(255, 184, 0, 0.16)' : '3px 3px 0 #05040a',
                    opacity: unlocked ? 1 : 0.68,
                  }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      background: unlocked ? '#241b0a' : '#141122',
                      border: `2px solid ${unlocked ? '#FFB800' : '#2d284b'}`,
                      borderRadius: 5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      flexShrink: 0,
                    }}
                  >
                    {unlocked ? (
                      <img
                        src={b.icon}
                        alt={b.name}
                        style={{ width: 34, height: 34, objectFit: 'contain', display: 'block' }}
                      />
                    ) : (
                      <Lock size={18} color="#645c85" />
                    )}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: unlocked ? '#FFB800' : '#d0cbe6', marginBottom: 3 }}>
                      {b.name}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.4 }}>{b.description}</div>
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
