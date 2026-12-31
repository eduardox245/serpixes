import { NativeModules, PermissionsAndroid, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

interface SerpixesNotificationsNative {
  hasPermission: () => Promise<boolean>;
  scheduleDailyReminder: (hour: number, minute: number) => void;
  cancelDailyReminder: () => void;
  sendTestNotification: () => void;
}

const nativeNotif = NativeModules.SerpixesNotifications as
  | SerpixesNotificationsNative
  | undefined;

let iosHandlerSet = false;
function ensureIosNotificationHandler() {
  if (iosHandlerSet || Platform.OS !== 'ios') return;
  iosHandlerSet = true;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  } catch {
    // Ignorar si no está disponible
  }
}

export async function hasByteNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'ios') {
    try {
      const settings = await Notifications.getPermissionsAsync();
      return Boolean(settings.granted);
    } catch {
      return false;
    }
  }
  if (Platform.OS !== 'android' || !nativeNotif) return false;
  try {
    return await nativeNotif.hasPermission();
  } catch {
    return false;
  }
}

export async function requestByteNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'ios') {
    ensureIosNotificationHandler();
    try {
      const current = await Notifications.getPermissionsAsync();
      if (current.granted) return true;
      const req = await Notifications.requestPermissionsAsync({
        ios: {
          allowAlert: true,
          allowBadge: true,
          allowSound: true,
        },
      });
      return Boolean(req.granted);
    } catch {
      return false;
    }
  }
  if (Platform.OS !== 'android') return false;
  try {
    if (Number(Platform.Version) < 33) {
      return true;
    }
    const result = await PermissionsAndroid.request(
      'android.permission.POST_NOTIFICATIONS' as any
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  } catch {
    return false;
  }
}

export function scheduleByteDailyReminder(hour: number, minute = 0): void {
  if (Platform.OS === 'ios') {
    ensureIosNotificationHandler();
    void Notifications.cancelAllScheduledNotificationsAsync()
      .then(() =>
        Notifications.scheduleNotificationAsync({
          content: {
            title: 'Byte te espera para cuidar tu racha',
            body: 'Haz una lección rápida de 2 minutos en Serpixes hoy.',
            sound: true,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour,
            minute,
          },
        })
      )
      .catch(() => {});
    return;
  }
  if (Platform.OS !== 'android' || !nativeNotif) return;
  try {
    nativeNotif.scheduleDailyReminder(hour, minute);
  } catch {
    // Sin impacto si el módulo no está disponible
  }
}

export function cancelByteDailyReminder(): void {
  if (Platform.OS === 'ios') {
    void Notifications.cancelAllScheduledNotificationsAsync().catch(() => {});
    return;
  }
  if (Platform.OS !== 'android' || !nativeNotif) return;
  try {
    nativeNotif.cancelDailyReminder();
  } catch {
    // Sin impacto
  }
}

export function sendByteTestNotification(): void {
  if (Platform.OS === 'ios') {
    ensureIosNotificationHandler();
    void Notifications.scheduleNotificationAsync({
      content: {
        title: '¡Hola desde Serpixes!',
        body: 'Byte te avisará a tu hora elegida para que nunca pierdas tu racha.',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
      },
    }).catch(() => {});
    return;
  }
  if (Platform.OS !== 'android' || !nativeNotif) return;
  try {
    nativeNotif.sendTestNotification();
  } catch {
    // Sin impacto
  }
}
