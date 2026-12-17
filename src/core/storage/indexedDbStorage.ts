import { del, get, set } from 'idb-keyval';
import type { StateStorage } from 'zustand/middleware';

/**
 * IndexedDB-backed StateStorage for Zustand persist middleware.
 * Falls back to an in-memory Map in environments where IndexedDB is unavailable (e.g. unit tests).
 */
const memoryFallback = new Map<string, string>();

function hasIndexedDB(): boolean {
  return typeof indexedDB !== 'undefined';
}

export const indexedDBStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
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
