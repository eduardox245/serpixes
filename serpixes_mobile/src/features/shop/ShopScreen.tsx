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
import { RADIUS, THEME_SKIN_CATALOG, type ThemeSkinDef, UI_COLORS } from '../../shared/theme/tokens';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import { GemCrystalSprite } from '../../shared/components/GameHudSprites';
import { AccessorySprite, ShopItemSprite } from '../../shared/components/ShopSprites';
import { PopOnChange, SpringPressable } from '../../shared/components/MotionPrimitives';
import {
  AURA_CARD_META,
  AuraMiniEmblem,
  BYTE_ACCESSORIES,
  type AccessoryItem,
} from './shopCatalogData';
import { styles } from './shopStyles';

type ShopTab = 'vestidor' | 'potenciadores' | 'extras';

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
      setNotice(`${acc.name} conseguido y equipado en Byte.`);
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

  const stageBg = mode === 'dark' ? UI_COLORS.bgNavyDeep : UI_COLORS.violetBg;
  const stageSpotColor = activePreviewAura?.accentHex ?? UI_COLORS.violet;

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
              <Ellipse cx="180" cy="186" rx="74" ry="12" fill={UI_COLORS.black} opacity={mode === 'dark' ? 0.28 : 0.10} />
            </Svg>
          </View>

          <View style={styles.stageTopPills}>
            <View style={styles.stageChip}>
              <Shield size={12} color={UI_COLORS.sky} />
              <Text style={[styles.stageChipText, { color: palette.text }]}>
                {progress.streakFreezes}/3
              </Text>
            </View>
            {doubleXpActive && (
              <View style={[styles.stageChip, { backgroundColor: 'rgba(245,158,11,0.2)' }]}>
                <Zap size={12} color={UI_COLORS.gold} />
                <Text style={[styles.stageChipText, { color: UI_COLORS.gold }]}>×2 XP</Text>
              </View>
            )}
          </View>

          <InteractiveByte
            mood={previewAccNeedsBuy || previewAuraNeedsBuy ? 'feliz' : 'celebrando'}
            size={132}
            auraId={previewAura}
            accessoryId={previewAccessory}
            phrases={[
              'Me queda bien ahí.',
              '¿Probamos otro look?',
              'Buen estilo.',
              'A juntar gemas.',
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
                      progress.gems >= activePreviewAcc.priceGems ? UI_COLORS.violetRoyal : palette.surfaceAlt,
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
                          ? UI_COLORS.white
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
                      progress.gems >= activePreviewAura.priceGems ? UI_COLORS.violetRoyal : palette.surfaceAlt,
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
                          ? UI_COLORS.white
                          : palette.textMuted,
                    },
                  ]}
                >
                  {activePreviewAura.priceGems}
                </Text>
              </SpringPressable>
            ) : (
              <View style={styles.equippedStagePill}>
                <Check size={14} color={UI_COLORS.mint} strokeWidth={3} />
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

        {/* Selector segmentado para alternar entre categorías de la tienda */}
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
                      { color: active ? UI_COLORS.white : palette.textMuted },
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
                          backgroundColor: mode === 'dark' ? UI_COLORS.surfaceViolet : palette.surface,
                          borderColor: equipped
                            ? UI_COLORS.mint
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
                          <Text style={[styles.cornerTagText, { color: UI_COLORS.white }]}>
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
                            <Check size={12} color={UI_COLORS.mint} strokeWidth={3} />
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
                          backgroundColor: mode === 'dark' ? UI_COLORS.surfaceViolet : palette.surface,
                          borderColor: equipped
                            ? UI_COLORS.mint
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
                            <Check size={12} color={UI_COLORS.mint} strokeWidth={3} />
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
                            <Text style={[styles.miniPriceText, { color: UI_COLORS.white }]}>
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
                        backgroundColor: canAfford ? UI_COLORS.violetRoyal : palette.surfaceAlt,
                        opacity: canAfford ? 1 : 0.6,
                      },
                    ]}
                  >
                    <GemCrystalSprite size={15} />
                    <Text
                      style={[
                        styles.compactBuyText,
                        { color: canAfford ? UI_COLORS.white : palette.textMuted },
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
                          setNotice(`Tema "${skin.name}" activado.`);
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
                            { color: canAfford ? UI_COLORS.bgObsidian : palette.textMuted },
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
                      borderColor: equipped ? UI_COLORS.mint : palette.border,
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
                          ? UI_COLORS.violetRoyal
                          : palette.surfaceAlt,
                      },
                    ]}
                  >
                    {equipped ? (
                      <Check size={15} color={UI_COLORS.mint} strokeWidth={3} />
                    ) : owned ? (
                      <Text style={[styles.compactBuyText, { color: palette.text }]}>Usar</Text>
                    ) : (
                      <>
                        <GemCrystalSprite size={15} />
                        <Text
                          style={[
                            styles.compactBuyText,
                            { color: canAfford ? UI_COLORS.white : palette.textMuted },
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

