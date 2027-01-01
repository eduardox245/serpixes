import React from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { ShieldCheck, Trophy, WifiOff, X } from 'lucide-react-native';
import { useSelvaTheme } from '../../shared/theme/ThemeProvider';
import { InteractiveByte } from '../../shared/components/InteractiveByte';
import { SpringPressable } from '../../shared/components/MotionPrimitives';
import { UI_COLORS } from '../../shared/theme/tokens';

interface AuthModalProps {
  visible: boolean;
  busy?: boolean;
  statusMsg?: string | null;
  onGoogleSignIn: () => void;
  onClose: () => void;
}

function GoogleLogoSvg({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={UI_COLORS.googleBlue}
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"
      />
      <Path
        fill={UI_COLORS.googleGreen}
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"
      />
      <Path
        fill={UI_COLORS.googleYellow}
        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1z"
      />
      <Path
        fill={UI_COLORS.googleRed}
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.61l4 3.1C6.23 6.88 8.88 4.77 12 4.77z"
      />
    </Svg>
  );
}

/**
 * Pantalla dedicada y moderna de Inicio de Sesión para Serpixes.
 * Respeta SafeArea en iPhone y ofrece acceso con Google o continuar 100 % offline.
 */
export function AuthModal({
  visible,
  busy = false,
  statusMsg,
  onGoogleSignIn,
  onClose,
}: AuthModalProps) {
  const { palette, mode } = useSelvaTheme();
  const insets = useSafeAreaInsets();
  const isDark = mode === 'dark';

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          {
            backgroundColor: palette.bg,
            paddingTop: Math.max(14, insets.top + 8),
            paddingBottom: Math.max(18, insets.bottom + 12),
          },
        ]}
      >
        {/* Barra superior limpia */}
        <View style={styles.topRow}>
          <View
            style={[
              styles.badge,
              { backgroundColor: isDark ? UI_COLORS.surfaceSlate : UI_COLORS.mintBg },
            ]}
          >
            <Text style={[styles.badgeText, { color: palette.primary }]}>
              SERPIXES · CUENTA GRATUITA
            </Text>
          </View>
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Cerrar inicio de sesión"
            style={[
              styles.closeBtn,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <X size={20} color={palette.textMuted} strokeWidth={2.5} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Protagonista Byte */}
          <View style={styles.heroCenter}>
            <View
              style={[
                styles.byteHalo,
                { backgroundColor: isDark ? 'rgba(46,224,134,0.14)' : UI_COLORS.mintBg },
              ]}
            >
              <InteractiveByte
                mood="feliz"
                size={108}
                phrases={[
                  'Guarda tu racha.',
                  'Tu progreso a salvo.',
                  'Empecemos a programar.',
                ]}
              />
            </View>

            <Text style={[styles.title, { color: palette.text }]}>
              Tu progreso, siempre a salvo
            </Text>
            <Text style={[styles.subtitle, { color: palette.textMuted }]}>
              Inicia sesión en un toque para sincronizar tus 24 cursos, tu racha y tus medallas en cualquier dispositivo.
            </Text>
          </View>

          {/* 3 beneficios claros en tarjeta táctil 3D */}
          <View
            style={[
              styles.benefitsCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
                borderBottomColor: palette.borderStrong,
              },
            ]}
          >
            <View style={styles.benefitRow}>
              <View
                style={[
                  styles.benefitIcon,
                  { backgroundColor: isDark ? UI_COLORS.surfaceSlate : UI_COLORS.mintBg },
                ]}
              >
                <ShieldCheck size={18} color={palette.primary} strokeWidth={2.4} />
              </View>
              <View style={styles.benefitTextCol}>
                <Text style={[styles.benefitTitle, { color: palette.text }]}>
                  Respaldo automático de racha y gemas
                </Text>
                <Text style={[styles.benefitSub, { color: palette.textMuted }]}>
                  No pierdes nada si cambias o formateas tu celular.
                </Text>
              </View>
            </View>

            <View style={[styles.benefitDivider, { backgroundColor: palette.border }]} />

            <View style={styles.benefitRow}>
              <View
                style={[
                  styles.benefitIcon,
                  { backgroundColor: isDark ? UI_COLORS.surfaceViolet : UI_COLORS.indigoBg },
                ]}
              >
                <Trophy size={18} color={palette.sky} strokeWidth={2.4} />
              </View>
              <View style={styles.benefitTextCol}>
                <Text style={[styles.benefitTitle, { color: palette.text }]}>
                  Ligas semanales y códigos de amigos
                </Text>
                <Text style={[styles.benefitSub, { color: palette.textMuted }]}>
                  Compite cada semana y celebra rachas con amigos.
                </Text>
              </View>
            </View>

            <View style={[styles.benefitDivider, { backgroundColor: palette.border }]} />

            <View style={styles.benefitRow}>
              <View
                style={[
                  styles.benefitIcon,
                  { backgroundColor: isDark ? UI_COLORS.bgWarmDark : UI_COLORS.orangeBg },
                ]}
              >
                <WifiOff size={18} color={UI_COLORS.amber} strokeWidth={2.4} />
              </View>
              <View style={styles.benefitTextCol}>
                <Text style={[styles.benefitTitle, { color: palette.text }]}>
                  Sigue funcionando 100 % sin internet
                </Text>
                <Text style={[styles.benefitSub, { color: palette.textMuted }]}>
                  Estudia en cualquier lugar y sincroniza cuando quieras.
                </Text>
              </View>
            </View>
          </View>

          {statusMsg && (
            <View
              style={[
                styles.statusBox,
                { backgroundColor: palette.surfaceAlt, borderColor: palette.border },
              ]}
            >
              <Text style={[styles.statusText, { color: palette.text }]}>{statusMsg}</Text>
            </View>
          )}
        </ScrollView>

        {/* Acciones inferiores */}
        <View style={styles.footer}>
          <SpringPressable
            disabled={busy}
            pressScale={0.96}
            onPress={onGoogleSignIn}
            style={[
              styles.googleBtn,
              {
                backgroundColor: UI_COLORS.white,
                borderColor: UI_COLORS.borderLight,
                borderBottomColor: UI_COLORS.inkOnDarkMuted,
                opacity: busy ? 0.7 : 1,
              },
            ]}
          >
            {busy ? (
              <ActivityIndicator size="small" color={UI_COLORS.inkDark} />
            ) : (
              <GoogleLogoSvg size={20} />
            )}
            <Text style={styles.googleBtnText}>
              {busy ? 'Conectando con Google...' : 'Continuar con Google'}
            </Text>
          </SpringPressable>

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            style={styles.skipBtn}
          >
            <Text style={[styles.skipText, { color: palette.textMuted }]}>
              Continuar sin cuenta por ahora
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: 20,
    paddingVertical: 10,
  },
  heroCenter: {
    alignItems: 'center',
    gap: 10,
  },
  byteHalo: {
    width: 132,
    height: 132,
    borderRadius: 66,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14.5,
    lineHeight: 21,
    textAlign: 'center',
    maxWidth: 300,
    fontWeight: '500',
  },
  benefitsCard: {
    borderRadius: 24,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    padding: 16,
    gap: 12,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitTextCol: {
    flex: 1,
    gap: 2,
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  benefitSub: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '500',
  },
  benefitDivider: {
    height: 1,
  },
  statusBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  statusText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    fontWeight: '600',
  },
  footer: {
    gap: 10,
    paddingTop: 10,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 15,
    borderRadius: 18,
    borderWidth: 1.5,
    borderBottomWidth: 5,
  },
  googleBtnText: {
    color: UI_COLORS.inkDark,
    fontSize: 15.5,
    fontWeight: '900',
  },
  skipBtn: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  skipText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
});
