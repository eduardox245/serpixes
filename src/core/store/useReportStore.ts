import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BRAND } from '@/config/brand';
import { indexedDBStorage } from '@/core/storage/indexedDbStorage';

export interface ProblemReport {
  id: string;
  createdAt: string;
  lessonId: string;
  lessonTitle: string;
  exerciseId: string;
  exerciseIndex: number;
  message: string;
}

interface ReportState {
  reports: ProblemReport[];
  addReport: (params: {
    lessonId: string;
    lessonTitle: string;
    exerciseId: string;
    exerciseIndex: number;
    message: string;
  }) => ProblemReport;
  clearReports: () => void;
  exportReportsJson: () => string;
}

export const useReportStore = create<ReportState>()(
  persist(
    (set, get) => ({
      reports: [],

      addReport: ({ lessonId, lessonTitle, exerciseId, exerciseIndex, message }) => {
        const entry: ProblemReport = {
          id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          createdAt: new Date().toISOString(),
          lessonId,
          lessonTitle,
          exerciseId,
          exerciseIndex,
          message: message.trim(),
        };
        set((state) => ({
          reports: [entry, ...state.reports],
        }));
        return entry;
      },

      clearReports: () => set({ reports: [] }),

      exportReportsJson: () =>
        JSON.stringify(
          {
            app: BRAND.appName,
            version: BRAND.version,
            exportedAt: new Date().toISOString(),
            count: get().reports.length,
            reports: get().reports,
          },
          null,
          2
        ),
    }),
    {
      name: `${BRAND.storagePrefix}:reports`,
      storage: createJSONStorage(() => indexedDBStorage),
    }
  )
);

export function downloadReportsJsonFile(): void {
  const json = useReportStore.getState().exportReportsJson();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `serpixes-reportes-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
