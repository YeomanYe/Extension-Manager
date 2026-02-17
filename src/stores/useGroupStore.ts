import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExtensionGroup } from '../types';
import { STORAGE_KEYS } from '../constants';
import { generateId } from '../utils';

export interface GroupStore {
  groups: ExtensionGroup[];
  isLoading: boolean;
  error: string | null;

  // CRUD Operations
  fetchGroups: () => Promise<void>;
  addGroup: (group: Omit<ExtensionGroup, 'id' | 'createdAt' | 'updatedAt'>) => ExtensionGroup;
  updateGroup: (id: string, updates: Partial<ExtensionGroup>) => void;
  deleteGroup: (id: string) => void;
  toggleGroup: (id: string, enabled: boolean) => void;

  // Extension management
  addExtensionToGroup: (groupId: string, extensionId: string) => void;
  removeExtensionFromGroup: (groupId: string, extensionId: string) => void;

  // Bulk operations
  bulkEnable: (ids: string[]) => void;
  bulkDisable: (ids: string[]) => void;
}

export const useGroupStore = create<GroupStore>()(
  persist(
    (set) => ({
      groups: [],
      isLoading: false,
      error: null,

      fetchGroups: async () => {
        set({ isLoading: true, error: null });
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          // Would load from storage in real implementation
          set({ isLoading: false });
        } catch {
          set({ error: 'Failed to load groups', isLoading: false });
        }
      },

      addGroup: (groupData) => {
        const now = Date.now();
        const group: ExtensionGroup = {
          ...groupData,
          id: generateId('group_'),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          groups: [...state.groups, group],
        }));
        return group;
      },

      updateGroup: (id, updates) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === id
              ? { ...group, ...updates, updatedAt: Date.now() }
              : group
          ),
        }));
      },

      deleteGroup: (id) => {
        set((state) => ({
          groups: state.groups.filter((group) => group.id !== id),
        }));
      },

      toggleGroup: (id, enabled) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === id
              ? { ...group, enabled, updatedAt: Date.now() }
              : group
          ),
        }));
      },

      addExtensionToGroup: (groupId, extensionId) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === groupId && !group.extensionIds.includes(extensionId)
              ? {
                  ...group,
                  extensionIds: [...group.extensionIds, extensionId],
                  updatedAt: Date.now(),
                }
              : group
          ),
        }));
      },

      removeExtensionFromGroup: (groupId, extensionId) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === groupId
              ? {
                  ...group,
                  extensionIds: group.extensionIds.filter((id) => id !== extensionId),
                  updatedAt: Date.now(),
                }
              : group
          ),
        }));
      },

      bulkEnable: (ids) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            ids.includes(group.id)
              ? { ...group, enabled: true, updatedAt: Date.now() }
              : group
          ),
        }));
      },

      bulkDisable: (ids) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            ids.includes(group.id)
              ? { ...group, enabled: false, updatedAt: Date.now() }
              : group
          ),
        }));
      },
    }),
    {
      name: STORAGE_KEYS.GROUPS,
      partialize: (state) => ({ groups: state.groups }),
    }
  )
);

// Selectors
export const useGroups = () => useGroupStore((state) => state.groups);
export const useGroupById = (id: string) =>
  useGroupStore((state) => state.groups.find((group) => group.id === id));
export const useEnabledGroups = () =>
  useGroupStore((state) => state.groups.filter((group) => group.enabled));
