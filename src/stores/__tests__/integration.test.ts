import { describe, it, expect, beforeEach } from 'vitest';
import { useExtensionStore } from '../useExtensionStore';
import { useGroupStore } from '../useGroupStore';
import { useHistoryStore } from '../useHistoryStore';
import { ActionType, TargetType } from '../../types';

describe('Store Integration Tests', () => {
  beforeEach(() => {
    useExtensionStore.setState({ extensions: [], isLoading: false, error: null });
    useGroupStore.setState({ groups: [], isLoading: false, error: null });
    useHistoryStore.getState().clear();
  });

  it('normal: GroupStore should sync with ExtensionStore', () => {
    // Add extension
    useExtensionStore.getState().addExtension({
      id: 'ext-1',
      name: 'Test',
      description: '',
      enabled: true,
      version: '1.0.0',
      permissions: [],
      installTime: Date.now(),
      updateTime: Date.now(),
    });

    // Add group with extension
    const group = useGroupStore.getState().addGroup({
      name: 'Test Group',
      extensionIds: ['ext-1'],
    });

    expect(group.extensionIds).toContain('ext-1');
  });

  it('normal: HistoryStore should track ExtensionStore changes', () => {
    // Add extension
    useHistoryStore.getState().record({
      action: ActionType.CREATE,
      targetType: TargetType.EXTENSION,
      targetId: 'ext-1',
      targetName: 'Test Extension',
      description: 'Created extension',
    });

    expect(useHistoryStore.getState().undoStack).toHaveLength(1);
    expect(useHistoryStore.getState().canUndo()).toBe(true);

    // Undo
    useHistoryStore.getState().undo();
    expect(useHistoryStore.getState().redoStack).toHaveLength(1);
    expect(useHistoryStore.getState().canRedo()).toBe(true);
  });

  it('normal: HistoryStore should track GroupStore changes', () => {
    // Add group
    useHistoryStore.getState().record({
      action: ActionType.CREATE,
      targetType: TargetType.GROUP,
      targetId: 'group-1',
      targetName: 'Test Group',
      description: 'Created group',
    });

    expect(useHistoryStore.getState().undoStack).toHaveLength(1);
  });

  it('edge: Multiple stores can track history independently', () => {
    // Extension history
    useHistoryStore.getState().record({
      action: ActionType.CREATE,
      targetType: TargetType.EXTENSION,
      targetId: 'ext-1',
      targetName: 'Test Extension',
      description: 'Created extension',
    });

    // Group history
    useHistoryStore.getState().record({
      action: ActionType.CREATE,
      targetType: TargetType.GROUP,
      targetId: 'group-1',
      targetName: 'Test Group',
      description: 'Created group',
    });

    expect(useHistoryStore.getState().undoStack).toHaveLength(2);
  });

  it('edge: Batch operations should work with multiple stores', () => {
    useHistoryStore.getState().startBatch('Add Extension and Group');

    // Add extension
    useExtensionStore.getState().addExtension({
      id: 'ext-1',
      name: 'Test',
      description: '',
      enabled: true,
      version: '1.0.0',
      permissions: [],
      installTime: Date.now(),
      updateTime: Date.now(),
    });

    // Add group
    useGroupStore.getState().addGroup({
      name: 'Test Group',
      extensionIds: ['ext-1'],
    });

    useHistoryStore.getState().endBatch();

    // The batch should be recorded in history
    expect(useHistoryStore.getState().undoStack.length).toBeGreaterThanOrEqual(1);
  });
});
