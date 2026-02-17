import { describe, it, expect, beforeEach } from 'vitest';
import { useHistoryStore } from '../useHistoryStore';
import { ActionType, TargetType } from '../../types';

describe('useHistoryStore', () => {
  beforeEach(() => {
    useHistoryStore.getState().clear();
  });

  describe('Unit Tests', () => {
    it('normal: should have empty initial state', () => {
      const { undoStack, redoStack, currentBatch } = useHistoryStore.getState();
      expect(undoStack).toEqual([]);
      expect(redoStack).toEqual([]);
      expect(currentBatch).toBeNull();
    });

    it('normal: should record entry', () => {
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test Extension',
        description: 'Created extension',
      });

      const { undoStack, redoStack } = useHistoryStore.getState();
      expect(undoStack).toHaveLength(1);
      expect(redoStack).toHaveLength(0);
    });

    it('normal: should clear redo stack on new action', () => {
      // Record and undo
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });
      useHistoryStore.getState().undo();

      // Record new action
      useHistoryStore.getState().record({
        action: ActionType.UPDATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-2',
        targetName: 'Test2',
        description: 'Updated',
      });

      expect(useHistoryStore.getState().redoStack).toHaveLength(0);
    });

    it('normal: should undo', () => {
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });

      const entry = useHistoryStore.getState().undo();
      expect(entry).not.toBeNull();
      expect(useHistoryStore.getState().undoStack).toHaveLength(0);
      expect(useHistoryStore.getState().redoStack).toHaveLength(1);
    });

    it('normal: should redo', () => {
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });
      useHistoryStore.getState().undo();

      const entry = useHistoryStore.getState().redo();
      expect(entry).not.toBeNull();
      expect(useHistoryStore.getState().redoStack).toHaveLength(0);
      expect(useHistoryStore.getState().undoStack).toHaveLength(1);
    });

    it('normal: should return null when undo stack is empty', () => {
      const entry = useHistoryStore.getState().undo();
      expect(entry).toBeNull();
    });

    it('normal: should return null when redo stack is empty', () => {
      const entry = useHistoryStore.getState().redo();
      expect(entry).toBeNull();
    });

    it('normal: should clear history', () => {
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });
      useHistoryStore.getState().undo();

      useHistoryStore.getState().clear();

      const { undoStack, redoStack } = useHistoryStore.getState();
      expect(undoStack).toHaveLength(0);
      expect(redoStack).toHaveLength(0);
    });

    it('normal: should clear redo stack', () => {
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });
      useHistoryStore.getState().undo();

      useHistoryStore.getState().clearRedo();

      expect(useHistoryStore.getState().redoStack).toHaveLength(0);
    });

    it('edge: should check canUndo', () => {
      expect(useHistoryStore.getState().canUndo()).toBe(false);

      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });

      expect(useHistoryStore.getState().canUndo()).toBe(true);
    });

    it('edge: should check canRedo', () => {
      expect(useHistoryStore.getState().canRedo()).toBe(false);

      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });
      useHistoryStore.getState().undo();

      expect(useHistoryStore.getState().canRedo()).toBe(true);
    });

    // Batch Operations Tests
    it('normal: should start batch', () => {
      useHistoryStore.getState().startBatch('Test Batch');
      expect(useHistoryStore.getState().currentBatch).not.toBeNull();
      expect(useHistoryStore.getState().currentBatch?.name).toBe('Test Batch');
    });

    it('normal: should end batch', () => {
      useHistoryStore.getState().startBatch('Test Batch');
      // Record adds to both undoStack and currentBatch.entries
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });

      useHistoryStore.getState().endBatch();

      expect(useHistoryStore.getState().currentBatch).toBeNull();
      // undoStack has the record entry + the batch entry
      expect(useHistoryStore.getState().undoStack).toHaveLength(2);
    });

    it('normal: should cancel batch', () => {
      useHistoryStore.getState().startBatch('Test Batch');
      // Record adds to undoStack even when batch is active
      useHistoryStore.getState().record({
        action: ActionType.CREATE,
        targetType: TargetType.EXTENSION,
        targetId: 'ext-1',
        targetName: 'Test',
        description: 'Created',
      });

      useHistoryStore.getState().cancelBatch();

      expect(useHistoryStore.getState().currentBatch).toBeNull();
      // record still added to undoStack even though batch was cancelled
      expect(useHistoryStore.getState().undoStack).toHaveLength(1);
    });
  });
});
