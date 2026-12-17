import { del, get, set } from 'idb-keyval';
import type { StateStorage } from 'zustand/middleware';

interface DesktopBridge {
  isDesktop: boolean;
  platform: string;
  windowControl: (action: 'minimize' | 'maximize' | 'close') => Promise<void>;
  storageGet?: (key: string) => Promise<string | null>;
  storageSet?: (key: string, value: string) => Promise<boolean>;
  storageRemove?: (key: string) => Promise<boolean>;
  readLegacySave?: () => Promise<Record<string, unknown> | null>;
  getUserDataPath?: () => Promise<string>;
}

declare global {
  interface Window {
    desktopBridge?: DesktopBridge;
  }
}

const memoryFallback = new Map<string, string>();

function getDesktopBridge(): DesktopBridge | undefined {
  return typeof window !== 'undefined' ? window.desktopBridge : undefined;
}

function hasIndexedDB(): boolean {
  return typeof indexedDB !== 'undefined';
}

/**
 * Offline-first persistence adapter for Zustand:
 * - On Electron desktop: persists directly to app.getPath('userData')/serpixes-state.json
 *   (survives app updates and uninstalls) and mirrors to IndexedDB.
 * - On Web/Mobile (Capacitor): persists to IndexedDB via idb-keyval.
 */
export const indexedDBStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    const bridge = getDesktopBridge();
    if (bridge?.storageGet) {
      try {
        const diskVal = await bridge.storageGet(name);
        if (diskVal !== null) return diskVal;
      } catch {
        // Fall through to IndexedDB
      }
    }

    if (!hasIndexedDB()) {
      return memoryFallback.get(name) ?? null;
    }
    try {
      const value = await get<string>(name);
      return value ?? null;
    } catch {
      return memoryFallback.get(name) ?? null;
    }
  },

  setItem: async (name: string, value: string): Promise<void> => {
    const bridge = getDesktopBridge();
    if (bridge?.storageSet) {
      try {
        await bridge.storageSet(name, value);
      } catch {
        // Continue to IndexedDB mirror
      }
    }

    if (!hasIndexedDB()) {
      memoryFallback.set(name, value);
      return;
    }
    try {
      await set(name, value);
    } catch {
      memoryFallback.set(name, value);
    }
  },

  removeItem: async (name: string): Promise<void> => {
    const bridge = getDesktopBridge();
    if (bridge?.storageRemove) {
      try {
        await bridge.storageRemove(name);
      } catch {
        // Continue to IndexedDB
      }
    }

    if (!hasIndexedDB()) {
      memoryFallback.delete(name);
      return;
    }
    try {
      await del(name);
    } catch {
      memoryFallback.delete(name);
    }
  },
};
