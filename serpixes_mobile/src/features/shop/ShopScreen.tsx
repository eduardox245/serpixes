import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Polygon, RadialGradient, Rect, Stop } from 'react-native-svg';
import {
  Check,
  Shield,
  Zap,
} from 'lucide-react-native';
import { SHOP_CATALOG } from '../../content/catalogLoader';
import { MONETIZATION_ENABLED } from '../../core/entitlements/entitlements';
import { playGameSfx } from '../../core/audio/sfxService';
import { useAppProgress } from '../../core/storage/useAppProgress';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS, THEME_SKIN_CATALOG, type ThemeSkinDef } from '../../shared/theme/tokens';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import { GemCrystalSprite } from '../../shared/components/GameHudSprites';
import { AccessorySprite, ShopItemSprite } from '../../shared/components/ShopSprites';
import { PopOnChange, SpringPressable } from '../../shared/components/MotionPrimitives';

type ShopTab = 'vestidor' | 'potenciadores' | 'extras';

interface AccessoryItem {
  id: string;
  name: string;
  shortDesc: string;
  priceGems: number;
  accentHex: string;
  free?: boolean;
  badgeText?: string;
}

const BYTE_ACCESSORIES: AccessoryItem[] = [
  {
    id: 'acc_none',
    name: 'Clásico',
    shortDesc: 'Su gorrito original',
    priceGems: 0,
    accentHex: '#8B5CF6',
    free: true,
    badgeText: 'BASE',
  },
  {
    id: 'acc_shades',
    name: 'Lentes Pro',
    shortDesc: 'Estilo modo ninja',
    priceGems: 45,
    accentHex: '#00E5FF',
    badgeText: 'RARO',
  },
  {
    id: 'acc_scarf',
    name: 'Bufanda Dev',
    shortDesc: 'Rayas menta y violeta',
    priceGems: 55,
    accentHex: '#00E676',
    badgeText: 'RARO',
  },
  {
    id: 'acc_headphones',
    name: 'Audífonos',
    shortDesc: 'Concentración total',
    priceGems: 65,
    accentHex: '#C084FC',
    badgeText: 'ÉPICO',
  },
  {
    id: 'acc_monocle',
    name: 'Monóculo',
    shortDesc: 'Cazador de bugs',
    priceGems: 80,
    accentHex: '#FFE600',
    badgeText: 'ÉPICO',
  },
  {
    id: 'acc_crown',
    name: 'Corona Real',
    shortDesc: 'Maestría absoluta',
    priceGems: 110,
    accentHex: '#FFE600',
    badgeText: 'LEGENDARIO',
  },
];

const AURA_CARD_META: Record<
  string,
  { subtitle: string; bgGlow: string; core: string; ring: string }
> = {
  aura_streak_fire: {
    subtitle: 'Llamas y chispas',
    bgGlow: 'rgba(255, 138, 0, 0.22)',
    core: '#FDE047',
    ring: '#FF8A00',
  },
  aura_emerald_code: {
    subtitle: 'Circuito neón',
    bgGlow: 'rgba(25, 227, 160, 0.20)',
    core: '#38BDF8',
    ring: '#19E3A0',
  },
  aura_galaxy_neon: {
    subtitle: 'Órbita cósmica',
    bgGlow: 'rgba(232, 121, 249, 0.22)',
    core: '#F5D0FE',
    ring: '#E879F9',
  },
  aura_gold_crown: {
    subtitle: 'Destellos reales',
    bgGlow: 'rgba(251, 191, 36, 0.22)',
    core: '#FFFFFF',
    ring: '#FBBF24',
  },
};

function AuraMiniEmblem({ auraId }: { auraId: string }) {
  const meta = AURA_CARD_META[auraId] ?? AURA_CARD_META.aura_streak_fire;
  return (
    <Svg width={56} height={56} viewBox="0 0 64 64" fill="none">
      <Defs>
        <RadialGradient id={`mini_${auraId}`} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor={meta.core} stopOpacity="0.85" />
          <Stop offset="55%" stopColor={meta.ring} stopOpacity="0.45" />
          <Stop offset="100%" stopColor={meta.ring} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx="32" cy="32" r="30" fill={`url(#mini_${auraId})`} />
      {auraId === 'aura_streak_fire' && (
        <G>
          <Circle cx="32" cy="32" r="20" stroke="#FF8A00" strokeWidth="2.4" strokeDasharray="10 5" />
          <Circle cx="32" cy="12" r="3" fill="#FDE047" />
          <Circle cx="52" cy="32" r="2.5" fill="#FF8A00" />
          <Circle cx="32" cy="32" r="9" fill="#FF8A00" opacity={0.9} />
          <Circle cx="32" cy="30" r="4.5" fill="#FEF08A" />
        </G>
      )}
      {auraId === 'aura_emerald_code' && (
        <G>
          <Polygon
            points="32,10 51,21 51,43 32,54 13,43 13,21"
            stroke="#19E3A0"
            strokeWidth="2.4"
            fill="rgba(25,227,160,0.16)"
          />
          <Circle cx="32" cy="32" r="10" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
          <Circle cx="32" cy="10" r="2.8" fill="#C9FFEA" />
          <Circle cx="51" cy="43" r="2.8" fill="#38BDF8" />
          <Circle cx="13" cy="43" r="2.8" fill="#19E3A0" />
        </G>
      )}
      {auraId === 'aura_galaxy_neon' && (
        <G>
          <Ellipse cx="32" cy="32" rx="23" ry="13" stroke="#E879F9" strokeWidth="2.2" />
          <Ellipse cx="32" cy="32" rx="13" ry="23" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 4" />
          <Polygon points="32,18 35,28 45,32 35,36 32,46 29,36 19,32 29,28" fill="#FFFFFF" />
        </G>
      )}
      {auraId === 'aura_gold_crown' && (
        <G>
          <Circle cx="32" cy="32" r="20" stroke="#FBBF24" strokeWidth="2.4" />
          <Polygon points="32,11 35,25 49,32 35,39 32,53 29,39 15,32 29,25" fill="#FEF08A" />
          <Circle cx="32" cy="32" r="5" fill="#FFFFFF" />
        </G>
      )}
    </Svg>
  );
}

export function ShopScreen() {
  const { palette, mode, skinId, setSkinId } = useSelvaTheme();
  const { progress, buyItem, equipItem } = useAppProgress();

  const [tab, setTab] = useState<ShopTab>('vestidor');
  const [previewAccessory, setPreviewAccessory] = useState<string | null>(
    progress.equippedAccessory
  );
  const [previewAura, setPreviewAura] = useState<string | null>(progress.equippedAura);
  const [notice, setNotice] = useState<string | null>(null);

  const auras = useMemo(
    () => SHOP_CATALOG.filter((i) => i.category === 'auras'),
    []
  );
  const boosts = useMemo(
    () => SHOP_CATALOG.filter((i) => i.category === 'potenciadores'),
    []
  );
  const extras = useMemo(
    () =>
      SHOP_CATALOG.filter(
        (i) => i.category === 'titulos' || i.category === 'sonidos' || i.category === 'escenarios'
      ),
    []
  );

  const doubleXpActive = progress.doubleXpUntil > Date.now();

  const isAccOwned = (acc: AccessoryItem) =>
    Boolean(acc.free) || progress.ownedItems.includes(acc.id);
  const isAccEquipped = (acc: AccessoryItem) =>
    acc.id === 'acc_none'
      ? !progress.equippedAccessory
      : progress.equippedAccessory === acc.id;

  const activePreviewAcc =
    BYTE_ACCESSORIES.find((a) => a.id === (previewAccessory ?? 'acc_none')) ??
    BYTE_ACCESSORIES[0];
  const activePreviewAura = auras.find((a) => a.id === previewAura) ?? null;

  const previewAccNeedsBuy = !isAccOwned(activePreviewAcc);
  const previewAuraNeedsBuy =
    Boolean(activePreviewAura) && !progress.ownedItems.includes(activePreviewAura!.id);

  const handleSelectAccessory = (acc: AccessoryItem) => {
    setPreviewAccessory(acc.id === 'acc_none' ? null : acc.id);
    if (isAccOwned(acc)) {
      equipItem(acc.id, 'accesorios');
      playGameSfx('correct');
      setNotice(null);
    } else {
      setNotice(null);
    }
  };

  const handleBuyAccessory = (acc: AccessoryItem) => {
    const res = buyItem({
      itemId: acc.id,
      priceGems: acc.priceGems,
      category: 'accesorios',
      consumable: false,
    });
    if (res.ok) {
      playGameSfx('chest');
      setPreviewAccessory(acc.id);
      setNotice(`¡${acc.name} desbloqueado y equipado en Byte!`);
    } else {
      playGameSfx('wrong');
      setNotice(res.message);
    }
  };

  const handleCatalogAction = (item: (typeof SHOP_CATALOG)[number]) => {
    const owned = !item.consumable && progress.ownedItems.includes(item.id);
    if (item.category === 'auras') {
      setPreviewAura(item.id);
    }
    if (owned) {
      equipItem(item.id, item.category);
      playGameSfx('correct');
      setNotice(`"${item.name}" equipado.`);
      return;
    }
    const res = buyItem({
      itemId: item.id,
      priceGems: item.priceGems,
      category: item.category,
      consumable: item.consumable,
    });
    if (res.ok) {
      playGameSfx('chest');
      if (item.category === 'auras') setPreviewAura(item.id);
    } else {
      playGameSfx('wrong');
    }
    setNotice(res.message);
  };

  const stageBg = mode === 'dark' ? '#181C2C' : '#EFEAFF';
  const stageSpotColor = activePreviewAura?.accentHex ?? '#6366F1';

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabecera limpia */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.title, { color: palette.text }]}>Tienda</Text>
          </View>
          <View
            style={[
              styles.gemsPill,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
                borderBottomWidth: 3,
                borderBottomColor: palette.borderStrong,
              },
            ]}
          >
            <GemCrystalSprite size={21} />
            <PopOnChange value={progress.gems}>
              <Text style={[styles.gemsText, { color: palette.text }]}>{progress.gems}</Text>
            </PopOnChange>
          </View>
        </View>

        {/* Escenario interactivo del Vestidor con iluminación suave de estudio */}
        <View
          style={[
            styles.stageCard,
            {
              backgroundColor: stageBg,
              borderColor: palette.border,
              borderBottomWidth: 4,
              borderBottomColor: palette.borderStrong,
            },
          ]}
        >
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <Svg width="100%" height="100%" viewBox="0 0 360 240" preserveAspectRatio="none">
              <Defs>
                <RadialGradient id="wardrobeSpot" cx="50%" cy="46%" rx="52%" ry="52%">
                  <Stop
                    offset="0%"
                    stopColor={stageSpotColor}
                    stopOpacity={mode === 'dark' ? '0.32' : '0.20'}
                  />
                  <Stop offset="100%" stopColor={stageBg} stopOpacity="0" />
                </RadialGradient>
              </Defs>
              <Rect x="0" y="0" width="360" height="240" fill="url(#wardrobeSpot)" />
              <Ellipse cx="180" cy="186" rx="74" ry="12" fill="#000000" opacity={mode === 'dark' ? 0.28 : 0.10} />
            </Svg>
          </View>

          <View style={styles.stageTopPills}>
            <View style={styles.stageChip}>
              <Shield size={12} color="#38BDF8" />
              <Text style={[styles.stageChipText, { color: palette.text }]}>
                {progress.streakFreezes}/3
              </Text>
            </View>
            {doubleXpActive && (
              <View style={[styles.stageChip, { backgroundColor: 'rgba(245,158,11,0.2)' }]}>
                <Zap size={12} color="#FBBF24" />
                <Text style={[styles.stageChipText, { color: '#FBBF24' }]}>×2 XP</Text>
              </View>
            )}
          </View>

          <InteractiveByte
            mood={previewAccNeedsBuy || previewAuraNeedsBuy ? 'feliz' : 'celebrando'}
            size={132}
            auraId={previewAura}
            accessoryId={previewAccessory}
            phrases={[
              '¡Me queda genial!',
              '¿Probamos otro look?',
              '¡Qué estilo pro!',
              '¡A coleccionar gemas!',
            ]}
          />

          <View style={styles.stageFooter}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.stageLabel, { color: palette.textMuted }]}>
                {previewAccNeedsBuy
                  ? 'PROBANDO ACCESORIO'
                  : previewAuraNeedsBuy
                  ? 'PROBANDO AURA'
                  : 'LOOK EQUIPADO'}
              </Text>
              <Text style={[styles.stageLookName, { color: palette.text }]} numberOfLines={1}>
                {activePreviewAcc.name}
                {activePreviewAura ? ` · ${activePreviewAura.name.replace('Aura ', '')}` : ''}
              </Text>
            </View>

            {previewAccNeedsBuy ? (
              <SpringPressable
                pressScale={0.94}
                onPress={() => handleBuyAccessory(activePreviewAcc)}
                style={[
                  styles.stageBuyBtn,
                  {
                    backgroundColor:
                      progress.gems >= activePreviewAcc.priceGems ? '#7E4BDB' : palette.surfaceAlt,
                  },
                ]}
              >
                <GemCrystalSprite size={15} />
                <Text
                  style={[
                    styles.stageBuyText,
                    {
                      color:
                        progress.gems >= activePreviewAcc.priceGems
                          ? '#FFFFFF'
                          : palette.textMuted,
                    },
                  ]}
                >
                  {activePreviewAcc.priceGems}
                </Text>
              </SpringPressable>
            ) : previewAuraNeedsBuy && activePreviewAura ? (
              <SpringPressable
                pressScale={0.94}
                onPress={() => handleCatalogAction(activePreviewAura)}
                style={[
                  styles.stageBuyBtn,
                  {
                    backgroundColor:
                      progress.gems >= activePreviewAura.priceGems ? '#7E4BDB' : palette.surfaceAlt,
                  },
                ]}
              >
                <GemCrystalSprite size={15} />
                <Text
                  style={[
                    styles.stageBuyText,
                    {
                      color:
                        progress.gems >= activePreviewAura.priceGems
                          ? '#FFFFFF'
                          : palette.textMuted,
                    },
                  ]}
                >
                  {activePreviewAura.priceGems}
                </Text>
              </SpringPressable>
            ) : (
              <View style={styles.equippedStagePill}>
                <Check size={14} color="#19E3A0" strokeWidth={3} />
                <Text style={styles.equippedStageText}>Puesto</Text>
              </View>
            )}
          </View>
        </View>

        {notice && (
          <View
            style={[
              styles.noticeBox,
              { backgroundColor: palette.skyBg, borderColor: palette.sky },
            ]}
          >
            <Text style={[styles.noticeText, { color: palette.text }]}>{notice}</Text>
          </View>
        )}

        {/* Segmentador estilo iOS / Mimo */}
        <View
          style={[
            styles.segmentWrap,
            { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
          ]}
        >
          {(
            [
              { id: 'vestidor', label: 'Vestidor' },
              { id: 'potenciadores', label: 'Potenciadores' },
              { id: 'extras', label: 'Extras' },
            ] as const
          ).map((seg) => {
            const active = tab === seg.id;
            return (
              <View key={seg.id} style={styles.segmentSlot}>
                <SpringPressable
                  pressScale={0.96}
                  onPress={() => setTab(seg.id)}
                  style={[
                    styles.segmentBtn,
                    active && { backgroundColor: palette.sky },
                  ]}
                >
                  <Text
                    style={[
                      styles.segmentText,
                      { color: active ? '#FFFFFF' : palette.textMuted },
                    ]}
                  >
                    {seg.label}
                  </Text>
                </SpringPressable>
              </View>
            );
          })}
        </View>

        {/* PESTAÑA 1: VESTIDOR (Accesorios + Auras en cuadrícula de 2 columnas) */}
        {tab === 'vestidor' && (
          <View style={styles.sectionBlock}>
            <Text style={[styles.sectionTitle, { color: palette.textMuted }]}>
              ACCESORIOS PARA BYTE · TOCA PARA PROBAR
            </Text>
            <View style={styles.grid}>
              {BYTE_ACCESSORIES.map((acc) => {
                const owned = isAccOwned(acc);
                const equipped = isAccEquipped(acc);
                const previewing =
                  (acc.id === 'acc_none' && !previewAccessory) ||
                  previewAccessory === acc.id;

                return (
                  <View key={acc.id} style={styles.gridSlot}>
                    <SpringPressable
                      pressScale={0.95}
                      onPress={() => handleSelectAccessory(acc)}
                      style={[
                        styles.wardrobeCard,
                        {
                          backgroundColor: mode === 'dark' ? '#2B2E56' : palette.surface,
                          borderColor: equipped
                            ? '#19E3A0'
                            : previewing
                            ? acc.accentHex
                            : `${acc.accentHex}45`,
                          overflow: 'hidden',
                        },
                      ]}
                    >
                      <View
                        pointerEvents="none"
                        style={[
                          styles.auraCardWash,
                          { backgroundColor: `${acc.accentHex}22` },
                        ]}
                      />

                      {acc.badgeText && !owned && (
                        <View
                          style={[
                            styles.cornerTag,
                            { backgroundColor: `${acc.accentHex}34` },
                          ]}
                        >
                          <Text style={[styles.cornerTagText, { color: '#FFFFFF' }]}>
                            {acc.badgeText}
                          </Text>
                        </View>
                      )}

                      <AccessorySprite id={acc.id} size={60} />

                      <Text style={[styles.gridName, { color: palette.text }]} numberOfLines={1}>
                        {acc.name}
                      </Text>
                      <Text
                        style={[styles.gridDesc, { color: palette.textMuted }]}
                        numberOfLines={1}
                      >
                        {acc.shortDesc}
                      </Text>

                      <View style={styles.gridFoot}>
                        {equipped ? (
                          <View style={styles.miniEquipped}>
                            <Check size={12} color="#19E3A0" strokeWidth={3} />
                            <Text style={styles.miniEquippedText}>Equipado</Text>
                          </View>
                        ) : owned ? (
                          <View style={[styles.miniOwned, { backgroundColor: palette.surfaceAlt }]}>
                            <Text style={[styles.miniOwnedText, { color: palette.text }]}>
                              Usar
                            </Text>
                          </View>
                        ) : (
                          <View style={[styles.miniPrice, { backgroundColor: palette.surfaceAlt }]}>
                            <GemCrystalSprite size={14} />
                            <Text style={[styles.miniPriceText, { color: palette.text }]}>
                              {acc.priceGems}
                            </Text>
                          </View>
                        )}
                      </View>
                    </SpringPressable>
                  </View>
                );
              })}
            </View>

            <Text style={[styles.sectionTitle, { color: palette.textMuted, marginTop: 8 }]}>
              AURAS ANIMADAS · TOCA PARA PROBAR
            </Text>
            <View style={styles.grid}>
              {auras.map((item) => {
                const owned = progress.ownedItems.includes(item.id);
                const equipped = progress.equippedAura === item.id;
                const previewing = previewAura === item.id;
                const meta = AURA_CARD_META[item.id] ?? AURA_CARD_META.aura_streak_fire;

                return (
                  <View key={item.id} style={styles.gridSlot}>
                    <SpringPressable
                      pressScale={0.95}
                      onPress={() => {
                        setPreviewAura(item.id);
                        if (owned) {
                          equipItem(item.id, 'auras');
                          playGameSfx('correct');
                          setNotice(null);
                        } else {
                          setNotice(null);
                        }
                      }}
                      style={[
                        styles.wardrobeCard,
                        {
                          backgroundColor: mode === 'dark' ? '#2B2E56' : palette.surface,
                          borderColor: equipped
                            ? '#19E3A0'
                            : previewing
                            ? item.accentHex
                            : `${item.accentHex}55`,
                          overflow: 'hidden',
                        },
                      ]}
                    >
                      <View
                        pointerEvents="none"
                        style={[
                          styles.auraCardWash,
                          { backgroundColor: meta.bgGlow },
                        ]}
                      />

                      {item.badgeText && !owned && (
                        <View
                          style={[
                            styles.cornerTag,
                            { backgroundColor: `${item.accentHex}38` },
                          ]}
                        >
                          <Text style={[styles.cornerTagText, { color: meta.core }]}>
                            {item.badgeText}
                          </Text>
                        </View>
                      )}

                      <AuraMiniEmblem auraId={item.id} />

                      <Text style={[styles.gridName, { color: palette.text }]} numberOfLines={1}>
                        {item.name.replace('Aura ', '')}
                      </Text>
                      <Text
                        style={[styles.gridDesc, { color: meta.core, opacity: 0.9 }]}
                        numberOfLines={1}
                      >
                        {meta.subtitle}
                      </Text>
                      <View style={styles.gridFoot}>
                        {equipped ? (
                          <View style={styles.miniEquipped}>
                            <Check size={12} color="#19E3A0" strokeWidth={3} />
                            <Text style={styles.miniEquippedText}>Activa</Text>
                          </View>
                        ) : owned ? (
                          <View style={[styles.miniOwned, { backgroundColor: palette.surfaceAlt }]}>
                            <Text style={[styles.miniOwnedText, { color: palette.text }]}>
                              Activar
                            </Text>
                          </View>
                        ) : (
                          <View
                            style={[
                              styles.miniPrice,
                              { backgroundColor: 'rgba(15, 17, 36, 0.55)' },
                            ]}
                          >
                            <GemCrystalSprite size={14} />
                            <Text style={[styles.miniPriceText, { color: '#FFFFFF' }]}>
                              {item.priceGems}
                            </Text>
                          </View>
                        )}
                      </View>
                    </SpringPressable>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* PESTAÑA 2: POTENCIADORES (Filas limpias con precio compacto a la derecha) */}
        {tab === 'potenciadores' && (
          <View style={styles.sectionBlock}>
            <Text style={[styles.sectionTitle, { color: palette.textMuted }]}>
              AYUDAS PARA TU RACHA Y XP
            </Text>
            {boosts.map((item) => {
              const canAfford = progress.gems >= item.priceGems;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.rowCard,
                    { backgroundColor: palette.surface, borderColor: palette.border },
                  ]}
                >
                  <View
                    style={[
                      styles.rowIconBox,
                      { backgroundColor: `${item.accentHex}18` },
                    ]}
                  >
                    <ShopItemSprite id={item.id} category={item.category} size={46} />
                  </View>
                  <View style={styles.rowInfo}>
                    <Text style={[styles.rowName, { color: palette.text }]}>{item.name}</Text>
                    <Text style={[styles.rowDesc, { color: palette.textMuted }]}>
                      {item.description}
                    </Text>
                  </View>
                  <SpringPressable
                    disabled={!canAfford}
                    pressScale={0.92}
                    onPress={() => handleCatalogAction(item)}
                    style={[
                      styles.compactBuyBtn,
                      {
                        backgroundColor: canAfford ? '#7E4BDB' : palette.surfaceAlt,
                        opacity: canAfford ? 1 : 0.6,
                      },
                    ]}
                  >
                    <GemCrystalSprite size={15} />
                    <Text
                      style={[
                        styles.compactBuyText,
                        { color: canAfford ? '#FFFFFF' : palette.textMuted },
                      ]}
                    >
                      {item.priceGems}
                    </Text>
                  </SpringPressable>
                </View>
              );
            })}
          </View>
        )}

        {/* PESTAÑA 3: EXTRAS (Temas de la App + Títulos, Sonidos, Escenarios) */}
        {tab === 'extras' && (
          <View style={styles.sectionBlock}>
            <Text style={[styles.sectionTitle, { color: palette.textMuted }]}>
              TEMAS VISUALES DE TODA LA APP
            </Text>
            {THEME_SKIN_CATALOG.map((skin: ThemeSkinDef) => {
              const itemKey = `skin_${skin.id}`;
              const owned =
                skin.priceGems === 0 ||
                !MONETIZATION_ENABLED ||
                progress.proPlanActive ||
                progress.ownedItems.includes(itemKey);
              const active = skinId === skin.id && mode === 'dark';
              const canAfford = progress.gems >= skin.priceGems;

              return (
                <View
                  key={skin.id}
                  style={[
                    styles.rowCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: active ? skin.previewAccent : palette.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.rowIconBox,
                      {
                        backgroundColor: skin.previewBg,
                        borderWidth: 2,
                        borderColor: skin.previewAccent,
                      },
                    ]}
                  >
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        backgroundColor: skin.previewAccent,
                      }}
                    />
                  </View>
                  <View style={styles.rowInfo}>
                    <Text style={[styles.rowName, { color: palette.text }]}>{skin.name}</Text>
                    <Text style={[styles.rowDesc, { color: palette.textMuted }]}>
                      {skin.subtitle}
                    </Text>
                  </View>
                  <SpringPressable
                    disabled={active || (!owned && !canAfford)}
                    pressScale={0.92}
                    onPress={() => {
                      if (owned) {
                        setSkinId(skin.id);
                        playGameSfx('correct');
                        setNotice(`Tema "${skin.name}" aplicado en toda la app.`);
                      } else {
                        const res = buyItem({
                          itemId: itemKey,
                          priceGems: skin.priceGems,
                          category: 'escenarios',
                          consumable: false,
                        });
                        if (res.ok) {
                          setSkinId(skin.id);
                          playGameSfx('chest');
                          setNotice(`¡Tema "${skin.name}" desbloqueado y aplicado!`);
                        } else {
                          playGameSfx('wrong');
                          setNotice(res.message);
                        }
                      }
                    }}
                    style={[
                      styles.compactBuyBtn,
                      {
                        backgroundColor: active
                          ? `${skin.previewAccent}26`
                          : owned
                          ? palette.surfaceAlt
                          : canAfford
                          ? skin.previewAccent
                          : palette.surfaceAlt,
                      },
                    ]}
                  >
                    {active ? (
                      <Check size={15} color={skin.previewAccent} strokeWidth={3} />
                    ) : owned ? (
                      <Text style={[styles.compactBuyText, { color: palette.text }]}>Usar</Text>
                    ) : (
                      <>
                        <GemCrystalSprite size={15} />
                        <Text
                          style={[
                            styles.compactBuyText,
                            { color: canAfford ? '#0A0B10' : palette.textMuted },
                          ]}
                        >
                          {skin.priceGems}
                        </Text>
                      </>
                    )}
                  </SpringPressable>
                </View>
              );
            })}

            <Text style={[styles.sectionTitle, { color: palette.textMuted, marginTop: 10 }]}>
              TÍTULOS, SONIDOS Y ESCENARIOS
            </Text>
            {extras.map((item) => {
              const owned = progress.ownedItems.includes(item.id);
              const equipped = progress.equippedTitle === item.id;
              const canAfford = progress.gems >= item.priceGems;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.rowCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: equipped ? '#19E3A0' : palette.border,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.rowIconBox,
                      { backgroundColor: `${item.accentHex}18` },
                    ]}
                  >
                    <ShopItemSprite id={item.id} category={item.category} size={44} />
                  </View>
                  <View style={styles.rowInfo}>
                    <Text style={[styles.rowName, { color: palette.text }]}>{item.name}</Text>
                    <Text style={[styles.rowDesc, { color: palette.textMuted }]}>
                      {item.description}
                    </Text>
                  </View>
                  <SpringPressable
                    disabled={equipped || (!owned && !canAfford)}
                    pressScale={0.92}
                    onPress={() => handleCatalogAction(item)}
                    style={[
                      styles.compactBuyBtn,
                      {
                        backgroundColor: equipped
                          ? 'rgba(25,227,160,0.16)'
                          : owned
                          ? palette.surfaceAlt
                          : canAfford
                          ? '#7E4BDB'
                          : palette.surfaceAlt,
                      },
                    ]}
                  >
                    {equipped ? (
                      <Check size={15} color="#19E3A0" strokeWidth={3} />
                    ) : owned ? (
                      <Text style={[styles.compactBuyText, { color: palette.text }]}>Usar</Text>
                    ) : (
                      <>
                        <GemCrystalSprite size={15} />
                        <Text
                          style={[
                            styles.compactBuyText,
                            { color: canAfford ? '#FFFFFF' : palette.textMuted },
                          ]}
                        >
                          {item.priceGems}
                        </Text>
                      </>
                    )}
                  </SpringPressable>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 18, gap: 14, paddingBottom: 34 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
  },
  kicker: { fontSize: 11, fontWeight: '900', letterSpacing: 0.9 },
  title: { fontSize: 27, fontWeight: '900', letterSpacing: -0.6 },
  gemsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  gemsText: { fontSize: 15, fontWeight: '900' },
  stageCard: {
    borderRadius: 24,
    borderWidth: 1.5,
    paddingTop: 14,
    paddingBottom: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    overflow: 'hidden',
    gap: 6,
  },
  stageTopPills: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stageChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  stageChipText: { fontSize: 11.5, fontWeight: '800' },
  stageFooter: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  stageLabel: { fontSize: 10, fontWeight: '900', letterSpacing: 0.7 },
  stageLookName: { fontSize: 15, fontWeight: '800', marginTop: 1 },
  stageBuyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
  },
  stageBuyText: { fontSize: 13.5, fontWeight: '900' },
  equippedStagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(25, 227, 160, 0.16)',
  },
  equippedStageText: { color: '#19E3A0', fontSize: 12.5, fontWeight: '900' },
  noticeBox: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  noticeText: { fontSize: 12.5, fontWeight: '700' },
  segmentWrap: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
  },
  segmentSlot: { flex: 1 },
  segmentBtn: {
    width: '100%',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: { fontSize: 12.5, fontWeight: '800' },
  sectionBlock: { gap: 10 },
  sectionTitle: { fontSize: 11, fontWeight: '900', letterSpacing: 0.8 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
  },
  gridSlot: { width: '48%' },
  wardrobeCard: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 14,
    alignItems: 'center',
    gap: 6,
    position: 'relative',
  },
  auraCardWash: {
    position: 'absolute',
    top: -24,
    left: -16,
    right: -16,
    height: 92,
    borderRadius: 80,
  },
  cornerTag: {
    position: 'absolute',
    top: 9,
    right: 9,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 99,
  },
  cornerTagText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.4 },
  iconHalo: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  gridName: { fontSize: 14.5, fontWeight: '800', marginTop: 2 },
  gridDesc: { fontSize: 11.5, fontWeight: '600' },
  gridFoot: { marginTop: 4 },
  miniEquipped: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(25, 227, 160, 0.16)',
  },
  miniEquippedText: { color: '#19E3A0', fontSize: 11.5, fontWeight: '900' },
  miniOwned: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 99,
  },
  miniOwnedText: { fontSize: 11.5, fontWeight: '800' },
  miniPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 99,
  },
  miniPriceText: { fontSize: 12, fontWeight: '900' },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 20,
    borderWidth: 1,
    padding: 13,
  },
  rowIconBox: {
    width: 56,
    height: 56,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowInfo: { flex: 1, gap: 2 },
  rowName: { fontSize: 14.5, fontWeight: '800' },
  rowDesc: { fontSize: 12, lineHeight: 16.5, fontWeight: '500' },
  compactBuyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minWidth: 66,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
  },
  compactBuyText: { fontSize: 13, fontWeight: '900' },
});
