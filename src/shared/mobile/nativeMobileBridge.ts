import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { Keyboard } from '@capacitor/keyboard';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export async function syncNativeStatusBar(resolvedTheme: 'light' | 'dark'): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await StatusBar.setStyle({
      style: resolvedTheme === 'dark' ? Style.Dark : Style.Light,
    });
    if (Capacitor.getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({
        color: resolvedTheme === 'dark' ? '#0D191B' : '#F3FBF7',
      });
    }
  } catch {
    // Ignore on platforms where StatusBar is unavailable
  }
}

export async function hideNativeSplash(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await SplashScreen.hide();
  } catch {
    // Ignore
  }
}

export function registerNativeKeyboardListeners(): () => void {
  if (!Capacitor.isNativePlatform()) return () => {};

  const handles: Array<{ remove: () => Promise<void> }> = [];
  let disposed = false;

  void Keyboard.addListener('keyboardWillShow', (info) => {
    if (disposed) return;
    document.documentElement.setAttribute('data-keyboard-open', 'true');
    document.documentElement.style.setProperty(
      '--keyboard-height',
      `${Math.max(0, info.keyboardHeight)}px`
    );
  }).then((h) => {
    if (disposed) void h.remove();
    else handles.push(h);
  });

  void Keyboard.addListener('keyboardWillHide', () => {
    if (disposed) return;
    document.documentElement.setAttribute('data-keyboard-open', 'false');
    document.documentElement.style.setProperty('--keyboard-height', '0px');
  }).then((h) => {
    if (disposed) void h.remove();
    else handles.push(h);
  });

  return () => {
    disposed = true;
    for (const h of handles) {
      void h.remove();
    }
  };
}

export function registerAndroidBackHandler(onBack: () => boolean): () => void {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') {
    return () => {};
  }

  let handle: { remove: () => Promise<void> } | null = null;
  let disposed = false;

  void CapApp.addListener('backButton', () => {
    const handled = onBack();
    if (!handled) {
      void CapApp.minimizeApp();
    }
  }).then((h) => {
    if (disposed) void h.remove();
    else handle = h;
  });

  return () => {
    disposed = true;
    if (handle) void handle.remove();
  };
}
