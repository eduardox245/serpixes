import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { BRAND } from '@/config/brand';

const REMINDER_NOTIFICATION_ID = 1001;

export async function scheduleDailyReminder(
  enabled: boolean,
  hour: number,
  minute: number
): Promise<{ scheduled: boolean; platform: 'native' | 'web' }> {
  if (!Capacitor.isNativePlatform()) {
    return { scheduled: enabled, platform: 'web' };
  }

  try {
    await LocalNotifications.cancel({
      notifications: [{ id: REMINDER_NOTIFICATION_ID }],
    });

    if (!enabled) {
      return { scheduled: false, platform: 'native' };
    }

    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== 'granted') {
      return { scheduled: false, platform: 'native' };
    }

    await LocalNotifications.schedule({
      notifications: [
        {
          id: REMINDER_NOTIFICATION_ID,
          title: `Hora de practicar en ${BRAND.appName}`,
          body: 'Dedica 5 minutos hoy para mantener viva tu racha de programación.',
          schedule: {
            on: { hour, minute },
            repeats: true,
          },
        },
      ],
    });

    return { scheduled: true, platform: 'native' };
  } catch {
    return { scheduled: false, platform: 'native' };
  }
}
