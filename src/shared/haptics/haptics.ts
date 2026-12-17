import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Capacitor } from '@capacitor/core';
import { useSettingsStore } from '@/core/store/useSettingsStore';

function canVibrate(): boolean {
  return Capacitor.isNativePlatform() && useSettingsStore.getState().hapticsEnabled;
}

export const haptics = {
  light() {
    if (!canVibrate()) return;
    Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
  },
  success() {
    if (!canVibrate()) return;
    Haptics.notification({ type: NotificationType.Success }).catch(() => {});
  },
  error() {
    if (!canVibrate()) return;
    Haptics.notification({ type: NotificationType.Error }).catch(() => {});
  },
};
