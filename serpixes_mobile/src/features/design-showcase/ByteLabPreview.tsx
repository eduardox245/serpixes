import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { RADIUS } from '../../shared/theme/tokens';
import { ByteWidget, type ByteMood } from '../../shared/components/ByteWidget';
import { TactileButton } from '../../shared/components/TactileButton';

const MOODS: Array<{ id: ByteMood; label: string; desc: string }> = [
  { id: 'idle', label: 'Idle', desc: 'Acompañando en el sendero o esperando tu respuesta.' },
  { id: 'feliz', label: 'Feliz', desc: 'Animando cuando llevas buena racha o entras a clase.' },
  { id: 'pensando', label: 'Pensando', desc: 'Cuando eliges una opción o necesitas una pista.' },
  { id: 'celebrando', label: 'Celebrando', desc: 'Más grande al acertar o completar un bloque.' },
];

export function ByteLabPreview() {
  const { palette, mode, toggleMode, reducedMotion, setReducedMotionOverride } = useSelvaTheme();
  const [mood, setMood] = useState<ByteMood>('idle');
  const active = MOODS.find((m) => m.id === mood)!;

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: palette.bg }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.title, { color: palette.text }]}>ByteWidget — Estados</Text>
      <Text style={[styles.subtitle, { color: palette.textMuted }]}>
        Reutiliza copias intactas de los sprites originales y está listo para cambiar a Rive más adelante.
      </Text>

      <View
        style={[
          styles.stage,
          { backgroundColor: palette.surface, borderColor: palette.border },
        ]}
      >
        <ByteWidget mood={mood} size={mood === 'celebrando' ? 156 : 128} />
        <Text style={[styles.moodTitle, { color: palette.primary }]}>{active.label}</Text>
        <Text style={[styles.moodDesc, { color: palette.textMuted }]}>{active.desc}</Text>
      </View>

      <View style={styles.moodGrid}>
        {MOODS.map((m) => (
          <View key={m.id} style={styles.moodBtn}>
            <TactileButton
              label={m.label}
              variant={mood === m.id ? 'primary' : 'surface'}
              onPress={() => setMood(m.id)}
            />
          </View>
        ))}
      </View>

      <View style={styles.controls}>
        <TactileButton
          label={mode === 'dark' ? 'Probar Modo Claro' : 'Probar Modo Oscuro'}
          variant="sky"
          onPress={toggleMode}
        />
        <TactileButton
          label={reducedMotion ? 'Reducir movimiento: ACTIVADO' : 'Reducir movimiento: desactivado'}
          variant="surface"
          onPress={() => setReducedMotionOverride(!reducedMotion)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 28 },
  title: { fontSize: 22, fontWeight: '900' },
  subtitle: { fontSize: 14, lineHeight: 20 },
  stage: {
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  moodTitle: { fontSize: 18, fontWeight: '800', marginTop: 4 },
  moodDesc: { fontSize: 13, textAlign: 'center' },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  moodBtn: {
    width: '48%',
  },
  controls: {
    gap: 10,
    marginTop: 6,
  },
});
