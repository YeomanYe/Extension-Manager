import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { HistoryEntry, BatchEntry } from '../types';
import { STORAGE_KEYS, MAX_HISTORY_SIZE } from '../constants';
import { generateId } from '../utils';

export interface HistoryState {
  undoStack: (HistoryEntry | BatchEntry)[];
  redoStack: (HistoryEntry | BatchEntry)[];
  currentBatch: BatchEntry | null;

  // Recording
  record: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
  startBatch: (name: string) => void;
  endBatch: () => void;
  cancelBatch: () => void;

  // Actions
  undo: () => HistoryEntry | BatchEntry | null;
  redo: () => HistoryEntry | BatchEntry | null;
  clear: () => void;
  clearRedo: () => void;

  // Selectors
  canUndo: () => boolean;
  canRedo: () => boolean;
  getUndoStack: () => (HistoryEntry | BatchEntry)[];
  getRedoStack: () => (HistoryEntry | BatchEntry)[];
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      undoStack: [],
      redoStack: [],
      currentBatch: null,

      record: (entry) => {
        const newEntry: HistoryEntry = {
          ...entry,
          id: generateId('hist_'),
          timestamp: Date.now(),
        };

        set((state) => {
          const newUndoStack = [...state.undoStack, newEntry];

          // Trim if exceeding max size
          if (newUndoStack.length > MAX_HISTORY_SIZE) {
            newUndoStack.shift();
          }

          return {
            undoStack: newUndoStack,
            redoStack: [], // Clear redo stack on new action
            currentBatch: state.currentBatch
              ? {
                  ...state.currentBatch,
                  entries: [...state.currentBatch.entries, newEntry],
                }
              : null,
          };
        });
      },

      startBatch: (name) => {
        set({
          currentBatch: {
            id: generateId('batch_'),
            name,
            entries: [],
            timestamp: Date.now(),
          },
        });
      },

      endBatch: () => {
        const { currentBatch, undoStack } = get();
        if (!currentBatch) return;

        const newUndoStack = [...undoStack, currentBatch];

        // Trim if exceeding max size
        if (newUndoStack.length > MAX_HISTORY_SIZE) {
          newUndoStack.shift();
        }

        set({
          undoStack: newUndoStack,
          currentBatch: null,
        });
      },

      cancelBatch: () => {
        set({ currentBatch: null });
      },

      undo: () => {
        const { undoStack, redoStack } = get();
        if (undoStack.length === 0) return null;

        const entry = undoStack[undoStack.length - 1];
        set({
          undoStack: undoStack.slice(0, -1),
          redoStack: [...redoStack, entry],
        });
        return entry;
      },

      redo: () => {
        const { redoStack, undoStack } = get();
        if (redoStack.length === 0) return null;

        const entry = redoStack[redoStack.length - 1];
        set({
          redoStack: redoStack.slice(0, -1),
          undoStack: [...undoStack, entry],
        });
        return entry;
      },

      clear: () => {
        set({ undoStack: [], redoStack: [], currentBatch: null });
      },

      clearRedo: () => {
        set({ redoStack: [] });
      },

      canUndo: () => get().undoStack.length > 0,
      canRedo: () => get().redoStack.length > 0,

      getUndoStack: () => get().undoStack,
      getRedoStack: () => get().redoStack,
    }),
    {
      name: STORAGE_KEYS.HISTORY,
      partialize: (state) => ({
        undoStack: state.undoStack,
        redoStack: state.redoStack,
      }),
    }
  )
);

// Selectors
export const useUndoStack = () => useHistoryStore((state) => state.undoStack);
export const useRedoStack = () => useHistoryStore((state) => state.redoStack);
export const useCanUndo = () => useHistoryStore((state) => state.canUndo());
export const useCanRedo = () => useHistoryStore((state) => state.canRedo());
