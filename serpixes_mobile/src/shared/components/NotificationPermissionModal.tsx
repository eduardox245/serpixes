import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { BellRing } from 'lucide-react-native';
import { useSelvaTheme } from '../theme/ThemeProvider';
import { RADIUS, UI_COLORS } from '../theme/tokens';
import { ByteWidget } from './ByteWidget';
import { TactileButton } from './TactileButton';
import { SpringPressable } from './MotionPrimitives';
import {
  requestByteNotificationPermission,
  scheduleByteDailyReminder,
  sendByteTestNotification,
} from '../../core/notifications/byteNotificationsBridge';
import { playGameSfx } from '../../core/audio/sfxService';

const HOURS = [8, 13, 18, 20, 21];

interface NotificationPermissionModalProps {
  visible: boolean;
  defaultHour: number;
  onAllow: (hour: number) => void;
  onDismiss: () => void;
}

export function NotificationPermissionModal({
  visible,
  defaultHour,
  onAllow,
  onDismiss,
}: NotificationPermissionModalProps) {
  const { palette } = useSelvaTheme();
  const [selectedHour, setSelectedHour] = useState(defaultHour || 20);
  const [busy, setBusy] = useState(false);

  if (!visible) return null;

  const handleAllow = async () => {
    setBusy(true);
    try {
      const granted = await requestByteNotificationPermission();
      if (granted) {
        scheduleByteDailyReminder(selectedHour, 0);
        playGameSfx('chest');
        sendByteTestNotification();
        onAllow(selectedHour);
      } else {
        onDismiss();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.card,
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <ByteWidget mood="suplica" size={114} />

          <Text style={[styles.title, { color: palette.text }]}>
            ¿Activamos los avisos de Byte?
          </Text>
          <Text style={[styles.sub, { color: palette.textMuted }]}>
            Te enviaré 1 recordatorio personalizado al día solo si aún no cumples tu meta. Sin spam.
          </Text>

          <Text style={[styles.hourLabel, { color: palette.textMuted }]}>
            ¿A QUÉ HORA PREFIERES PRACTICAR?
          </Text>
          <View style={styles.hoursRow}>
            {HOURS.map((h) => {
              const active = selectedHour === h;
              return (
                <SpringPressable
                  key={h}
                  pressScale={0.93}
                  onPress={() => setSelectedHour(h)}
                  style={[
                    styles.hourPill,
                    {
                      backgroundColor: active ? palette.sky : palette.surfaceAlt,
                      borderColor: active ? palette.sky : palette.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.hourText,
                      { color: active ? UI_COLORS.white : palette.text },
                    ]}
                  >
                    {String(h).padStart(2, '0')}:00
                  </Text>
                </SpringPressable>
              );
            })}
          </View>

          <View style={styles.actions}>
            <TactileButton
              label={busy ? 'SOLICITANDO PERMISO...' : 'PERMITIR NOTIFICACIONES'}
              variant="sky"
              disabled={busy}
              icon={<BellRing size={17} color={palette.onSky} />}
              onPress={() => {
                void handleAllow();
              }}
            />
            <Pressable onPress={onDismiss} style={styles.laterBtn}>
              <Text style={[styles.laterText, { color: palette.textMuted }]}>
                Ahora no
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 17, 38, 0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
  },
  card: {
    width: '100%',
    borderRadius: 28,
    borderWidth: 1.5,
    padding: 22,
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  sub: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    fontWeight: '500',
  },
  hourLabel: {
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.7,
    marginTop: 6,
  },
  hoursRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 6,
  },
  hourPill: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
  },
  hourText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  actions: {
    width: '100%',
    gap: 8,
    marginTop: 4,
  },
  laterBtn: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  laterText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
});
