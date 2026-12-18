import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';
import { useProgressStore } from '@/core/store/useProgressStore';
import type { ByteAccessory } from '@/shared/byte/types';

export interface ByteShopItem {
  id: ByteAccessory;
  name: string;
  description: string;
  costGems: number;
}

export const BYTE_SHOP_ITEMS: ByteShopItem[] = [
  {
    id: 'hat',
    name: 'Gorra Serpixes',
    description: 'Gorra violeta y naranja para programar con estilo.',
    costGems: 40,
  },
  {
    id: 'glasses',
    name: 'Gafas de código',
    description: 'Lentes modernos para encontrar errores al vuelo.',
    costGems: 60,
  },
  {
    id: 'headphones',
    name: 'Audífonos de estudio',
    description: 'Para concentrarse con buena vibra.',
    costGems: 80,
  },
  {
    id: 'cape',
    name: 'Capa de maestría',
    description: 'Capa violeta que ondea cuando celebras.',
    costGems: 120,
  },
];

export interface ByteEvolutionInfo {
  stage: 1 | 2 | 3 | 4;
  title: string;
  nextMilestone: string;
  progressPct: number;
}

export function getByteEvolution(xp: number, streakDays: number, completedLessonsCount: number): ByteEvolutionInfo {
  if (xp >= 1000 || streakDays >= 100 || completedLessonsCount >= 24) {
    return {
      stage: 4,
      title: 'Byte Maestra',
      nextMilestone: '¡Nivel máximo alcanzado!',
      progressPct: 100,
    };
  }
  if (xp >= 400 || streakDays >= 30 || completedLessonsCount >= 12) {
    return {
      stage: 3,
      title: 'Byte Programadora',
      nextMilestone: 'Siguiente hito: 1000 XP o 100 días de racha',
      progressPct: Math.min(99, Math.round(((xp - 400) / 600) * 100)),
    };
  }
  if (xp >= 150 || streakDays >= 7 || completedLessonsCount >= 5) {
    return {
      stage: 2,
      title: 'Byte Exploradora',
      nextMilestone: 'Siguiente hito: 400 XP o 30 días de racha',
      progressPct: Math.min(99, Math.round(((xp - 150) / 250) * 100)),
    };
  }
  return {
    stage: 1,
    title: 'Byte Aprendiz',
    nextMilestone: 'Siguiente hito: 150 XP o 7 días de racha',
    progressPct: Math.min(99, Math.round((xp / 150) * 100)),
  };
}

interface ByteCompanionState {
  ownedAccessories: ByteAccessory[];
  equippedAccessories: ByteAccessory[];
  miniGameBestScore: number;
  buyAccessory: (id: ByteAccessory) => { ok: boolean; reason?: string };
  toggleEquipAccessory: (id: ByteAccessory) => void;
  recordMiniGameScore: (score: number) => void;
  resetByteCompanion: () => void;
}

export const useByteStore = create<ByteCompanionState>()(
  persist(
    (set, get) => ({
      ownedAccessories: [],
      equippedAccessories: [],
      miniGameBestScore: 0,

      buyAccessory: (id) => {
        const state = get();
        if (state.ownedAccessories.includes(id)) {
          return { ok: false, reason: 'Ya tienes este accesorio.' };
        }
        const item = BYTE_SHOP_ITEMS.find((i) => i.id === id);
        if (!item) return { ok: false, reason: 'Accesorio no encontrado.' };

        const progress = useProgressStore.getState();
        if (progress.gems < item.costGems) {
          return {
            ok: false,
            reason: `Necesitas ${item.costGems} gemas (tienes ${progress.gems}).`,
          };
        }

        useProgressStore.setState({ gems: progress.gems - item.costGems });
        set({
          ownedAccessories: [...state.ownedAccessories, id],
          equippedAccessories: [...state.equippedAccessories, id],
        });
        return { ok: true };
      },

      toggleEquipAccessory: (id) => {
        const state = get();
        if (!state.ownedAccessories.includes(id)) return;
        const equipped = state.equippedAccessories.includes(id)
          ? state.equippedAccessories.filter((item) => item !== id)
          : [...state.equippedAccessories, id];
        set({ equippedAccessories: equipped });
      },

      recordMiniGameScore: (score) =>
        set((state) => ({
          miniGameBestScore: Math.max(state.miniGameBestScore, score),
        })),

      resetByteCompanion: () =>
        set({ ownedAccessories: [], equippedAccessories: [], miniGameBestScore: 0 }),
    }),
    {
      name: `${BRAND.storagePrefix}:byte-companion`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);
