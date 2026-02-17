import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Settings } from '../types';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from '../constants';

export interface SettingsStore {
  settings: Settings;

  // Actions
  updateSettings: (updates: Partial<Settings>) => void;
  resetSettings: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: DEFAULT_SETTINGS,

      updateSettings: (updates) => {
        set((state) => ({
          settings: { ...state.settings, ...updates },
        }));
      },

      resetSettings: () => {
        set({ settings: DEFAULT_SETTINGS });
      },
    }),
    {
      name: STORAGE_KEYS.SETTINGS,
      partialize: (state) => ({ settings: state.settings }),
    }
  )
);

// Selectors
export const useSettings = () => useSettingsStore((state) => state.settings);
export const useTheme = () =>
  useSettingsStore((state) => state.settings.theme);
export const useShowBadge = () =>
  useSettingsStore((state) => state.settings.showBadge);
