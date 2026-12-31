import { NativeModules, Platform } from 'react-native';

interface SerpixesWidgetNative {
  updateWidget: (
    streakDays: number,
    dailyXp: number,
    dailyGoalXp: number,
    dailyXpDate: string,
    courseName: string
  ) => void;
  requestPinWidget: () => Promise<'requested' | 'manual'>;
}

const nativeWidget = NativeModules.SerpixesWidget as SerpixesWidgetNative | undefined;

export function syncStreakWidget(params: {
  streakDays: number;
  dailyXp: number;
  dailyGoalXp: number;
  dailyXpDate: string;
  courseName: string;
}): void {
  if (Platform.OS !== 'android' || !nativeWidget) return;
  try {
    nativeWidget.updateWidget(
      params.streakDays,
      params.dailyXp,
      params.dailyGoalXp,
      params.dailyXpDate,
      params.courseName
    );
  } catch {
    // No bloquear si el dispositivo no soporta widgets
  }
}

export async function requestPinStreakWidget(): Promise<'requested' | 'manual'> {
  if (Platform.OS !== 'android' || !nativeWidget) return 'manual';
  try {
    return await nativeWidget.requestPinWidget();
  } catch {
    return 'manual';
  }
}
