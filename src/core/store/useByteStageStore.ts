import { create } from 'zustand';

export type ByteStageEventType =
  | 'correct_pop'
  | 'combo_flyby'
  | 'wrong_recoil'
  | 'hint_peek'
  | 'lesson_complete'
  | 'chest_celebrate';

export interface ByteStageEvent {
  id: number;
  type: ByteStageEventType;
  label?: string;
  lostHeart?: boolean;
  comboCount?: number;
}

interface ByteStageState {
  activeEvent: ByteStageEvent | null;
  trigger: (
    type: ByteStageEventType,
    options?: { label?: string; lostHeart?: boolean; comboCount?: number }
  ) => void;
  clear: (id?: number) => void;
}

let nextEventId = 1;

export const useByteStageStore = create<ByteStageState>((set) => ({
  activeEvent: null,
  trigger: (type, options) => {
    const id = nextEventId++;
    set({
      activeEvent: {
        id,
        type,
        label: options?.label,
        lostHeart: options?.lostHeart,
        comboCount: options?.comboCount,
      },
    });
  },
  clear: (id) => {
    set((state) => {
      if (id !== undefined && state.activeEvent?.id !== id) {
        return state;
      }
      return { activeEvent: null };
    });
  },
}));
