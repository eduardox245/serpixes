import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, useColorScheme } from 'react-native';
import {
  getDarkPaletteForSkin,
  LIGHT_PALETTE,
  type SelvaPalette,
  type ThemeMode,
  type ThemeSkinId,
} from './tokens';

interface ThemeContextValue {
  palette: SelvaPalette;
  mode: ThemeMode;
  skinId: ThemeSkinId;
  setMode: (mode: ThemeMode) => void;
  setSkinId: (skin: ThemeSkinId) => void;
  toggleMode: () => void;
  reducedMotion: boolean;
  setReducedMotionOverride: (value: boolean | null) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useColorScheme();
  // Modo Día Nube & Menta por defecto (cambiable con un toque a Noche Kawaii o temas)
  const [mode, setMode] = useState<ThemeMode>('light');
  const [skinId, setSkinId] = useState<ThemeSkinId>('obsidian');
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [reducedMotionOverride, setReducedMotionOverride] = useState<boolean | null>(null);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (mounted) setSystemReducedMotion(enabled);
      })
      .catch(() => {});

    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      setSystemReducedMotion(enabled);
    });
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      palette: mode === 'dark' ? getDarkPaletteForSkin(skinId) : LIGHT_PALETTE,
      mode,
      skinId,
      setMode,
      setSkinId: (nextSkin) => {
        setSkinId(nextSkin);
        setMode('dark');
      },
      toggleMode: () => setMode((prev) => (prev === 'light' ? 'dark' : 'light')),
      reducedMotion: reducedMotionOverride ?? systemReducedMotion,
      setReducedMotionOverride,
    }),
    [mode, skinId, reducedMotionOverride, systemReducedMotion]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useSelvaTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useSelvaTheme debe usarse dentro de ThemeProvider.');
  }
  return ctx;
}
