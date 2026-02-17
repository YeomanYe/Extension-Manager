import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExtensionInfo } from '../types';
import { STORAGE_KEYS } from '../constants';
import {
  getExtensions,
  toggleExtension as apiToggleExtension,
  uninstallExtension as apiUninstallExtension,
  isChromeExtensionContext,
} from '../utils/chromeApi';
import { mockExtensions } from '../utils/mockData';

export interface ExtensionStore {
  extensions: ExtensionInfo[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchExtensions: () => Promise<void>;
  setExtensions: (extensions: ExtensionInfo[]) => void;
  toggleExtension: (id: string, enabled: boolean) => Promise<boolean>;
  updateExtension: (id: string, updates: Partial<ExtensionInfo>) => void;
  uninstallExtension: (id: string) => Promise<boolean>;
  addExtension: (extension: ExtensionInfo) => void;

  // Bulk operations
  bulkEnable: (ids: string[]) => Promise<void>;
  bulkDisable: (ids: string[]) => Promise<void>;

  // Utility
  isChromeContext: boolean;
}

export const useExtensionStore = create<ExtensionStore>()(
  persist(
    (set, get) => ({
      extensions: [],
      isLoading: false,
      error: null,
      isChromeContext: isChromeExtensionContext(),

      fetchExtensions: async () => {
        set({ isLoading: true, error: null });
        try {
          // Call real Chrome API if in extension context
          if (isChromeExtensionContext()) {
            const extensions = await getExtensions();
            set({ extensions, isLoading: false });
          } else {
            // Fallback for development/testing without Chrome - use mock data
            console.warn('Not in Chrome extension context, using mock data');
            // Add small delay to simulate API call
            await new Promise(resolve => setTimeout(resolve, 300));
            set({ extensions: mockExtensions, isLoading: false });
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Failed to load extensions',
            isLoading: false,
          });
        }
      },

      setExtensions: (extensions) => {
        set({ extensions });
      },

      toggleExtension: async (id, enabled) => {
        // Optimistic update
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ext.id === id ? { ...ext, enabled } : ext
          ),
        }));

        try {
          if (isChromeExtensionContext()) {
            const success = await apiToggleExtension(id, enabled);
            if (!success) {
              // Rollback on failure
              set((state) => ({
                extensions: state.extensions.map((ext) =>
                  ext.id === id ? { ...ext, enabled: !enabled } : ext
                ),
                error: 'Failed to toggle extension',
              }));
              return false;
            }
          }
          return true;
        } catch (error) {
          // Rollback on error
          set((state) => ({
            extensions: state.extensions.map((ext) =>
              ext.id === id ? { ...ext, enabled: !enabled } : ext
            ),
            error: error instanceof Error ? error.message : 'Failed to toggle extension',
          }));
          return false;
        }
      },

      updateExtension: (id, updates) => {
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ext.id === id ? { ...ext, ...updates } : ext
          ),
        }));
      },

      uninstallExtension: async (id) => {
        // Store reference for potential rollback
        const currentExtensions = get().extensions;

        // Optimistic update
        set((state) => ({
          extensions: state.extensions.filter((ext) => ext.id !== id),
        }));

        try {
          if (isChromeExtensionContext()) {
            const success = await apiUninstallExtension(id);
            if (!success) {
              // Rollback on failure
              set({ extensions: currentExtensions });
              return false;
            }
          }
          return true;
        } catch (error) {
          // Rollback on error
          set({ extensions: currentExtensions });
          set({
            error: error instanceof Error ? error.message : 'Failed to uninstall extension',
          });
          return false;
        }
      },

      addExtension: (extension) => {
        set((state) => ({
          extensions: [...state.extensions, extension],
        }));
      },

      bulkEnable: async (ids) => {
        // Store reference for potential rollback
        const previousExtensions = get().extensions;

        // Optimistic update
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ids.includes(ext.id) ? { ...ext, enabled: true } : ext
          ),
        }));

        try {
          if (isChromeExtensionContext()) {
            // Process each extension
            for (const id of ids) {
              const success = await apiToggleExtension(id, true);
              if (!success) {
                // Rollback on failure
                set({ extensions: previousExtensions });
                set({ error: 'Failed to enable some extensions' });
                return;
              }
            }
          }
        } catch (error) {
          // Rollback on error
          set({ extensions: previousExtensions });
          set({
            error: error instanceof Error ? error.message : 'Failed to enable extensions',
          });
        }
      },

      bulkDisable: async (ids) => {
        // Store reference for potential rollback
        const previousExtensions = get().extensions;

        // Optimistic update
        set((state) => ({
          extensions: state.extensions.map((ext) =>
            ids.includes(ext.id) ? { ...ext, enabled: false } : ext
          ),
        }));

        try {
          if (isChromeExtensionContext()) {
            // Process each extension
            for (const id of ids) {
              const success = await apiToggleExtension(id, false);
              if (!success) {
                // Rollback on failure
                set({ extensions: previousExtensions });
                set({ error: 'Failed to disable some extensions' });
                return;
              }
            }
          }
        } catch (error) {
          // Rollback on error
          set({ extensions: previousExtensions });
          set({
            error: error instanceof Error ? error.message : 'Failed to disable extensions',
          });
        }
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
