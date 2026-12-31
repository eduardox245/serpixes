import { NativeModules, PermissionsAndroid, Platform } from 'react-native';

interface SerpixesNotificationsNative {
  hasPermission: () => Promise<boolean>;
  scheduleDailyReminder: (hour: number, minute: number) => void;
  cancelDailyReminder: () => void;
  sendTestNotification: () => void;
}

const nativeNotif = NativeModules.SerpixesNotifications as
  | SerpixesNotificationsNative
  | undefined;

export async function hasByteNotificationPermission(): Promise<boolean> {
  if (Platform.OS !== 'android' || !nativeNotif) return false;
  try {
    return await nativeNotif.hasPermission();
  } catch {
    return false;
  }
}

export async function requestByteNotificationPermission(): Promise<boolean> {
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
  if (Platform.OS !== 'android' || !nativeNotif) return;
  try {
    nativeNotif.scheduleDailyReminder(hour, minute);
  } catch {
    // Sin impacto si el módulo no está disponible
  }
}

export function cancelByteDailyReminder(): void {
  if (Platform.OS !== 'android' || !nativeNotif) return;
  try {
    nativeNotif.cancelDailyReminder();
  } catch {
    // Sin impacto
  }
}

export function sendByteTestNotification(): void {
  if (Platform.OS !== 'android' || !nativeNotif) return;
  try {
    nativeNotif.sendTestNotification();
  } catch {
    // Sin impacto
  }
}
