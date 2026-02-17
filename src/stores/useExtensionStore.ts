import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExtensionInfo } from '../types';
import { STORAGE_KEYS } from '../constants';

export interface ExtensionStore {
  extensions: ExtensionInfo[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchExtensions: () => Promise<void>;
  setExtensions: (extensions: ExtensionInfo[]) => void;
  toggleExtension: (id: string, enabled: boolean) => void;
  updateExtension: (id: string, updates: Partial<ExtensionInfo>) => void;
  uninstallExtension: (id: string) => void;
  addExtension: (extension: ExtensionInfo) => void;

  // Bulk operations
  bulkEnable: (ids: string[]) => void;
  bulkDisable: (ids: string[]) => void;
}

export const useExtensionStore = create<ExtensionStore>()(
  persist(
    (set) => ({
      extensions: [],
      isLoading: false,
      error: null,

      fetchExtensions: async () => {
        set({ isLoading: true, error: null });
        try {
          // Simulate API call - in real implementation, use chrome.management API
          await new Promise(resolve => setTimeout(resolve, 500));
          // Extensions would be loaded from chrome.management.getAll()
          set({ isLoading: false });
        } catch {
          set({ error: 'Failed to load extensions', isLoading: false });
        }
      },

      setExtensions: (extensions) => {
        set({ extensions });
      },

      toggleExtension: (id, enabled) => {
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ext.id === id ? { ...ext, enabled } : ext
          ),
        }));
      },

      updateExtension: (id, updates) => {
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ext.id === id ? { ...ext, ...updates } : ext
          ),
        }));
      },

      uninstallExtension: (id) => {
        set((state) => ({
          extensions: state.extensions.filter((ext) => ext.id !== id),
        }));
      },

      addExtension: (extension) => {
        set((state) => ({
          extensions: [...state.extensions, extension],
        }));
      },

      bulkEnable: (ids) => {
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ids.includes(ext.id) ? { ...ext, enabled: true } : ext
          ),
        }));
      },

      bulkDisable: (ids) => {
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ids.includes(ext.id) ? { ...ext, enabled: false } : ext
          ),
        }));
      },
    }),
    {
      name: STORAGE_KEYS.EXTENSIONS,
      partialize: (state) => ({ extensions: state.extensions }),
    }
  )
);

// Selectors
export const useExtensions = () => useExtensionStore((state) => state.extensions);
export const useExtensionById = (id: string) =>
  useExtensionStore((state) => state.extensions.find((ext) => ext.id === id));
export const useEnabledExtensions = () =>
  useExtensionStore((state) => state.extensions.filter((ext) => ext.enabled));
export const useDisabledExtensions = () =>
  useExtensionStore((state) => state.extensions.filter((ext) => !ext.enabled));
