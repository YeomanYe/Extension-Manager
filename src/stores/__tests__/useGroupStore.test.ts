import { describe, it, expect, beforeEach } from 'vitest';
import { useGroupStore } from '../useGroupStore';
import type { ExtensionGroup } from '../../types';

describe('useGroupStore', () => {
  beforeEach(() => {
    useGroupStore.setState({
      groups: [],
      isLoading: false,
      error: null,
    });
  });

  describe('Unit Tests', () => {
    it('normal: should have empty initial state', () => {
      const { groups, isLoading, error } = useGroupStore.getState();
      expect(groups).toEqual([]);
      expect(isLoading).toBe(false);
      expect(error).toBeNull();
    });

    it('normal: should add group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        description: 'Test description',
        extensionIds: [],
      });

      expect(group).toHaveProperty('id');
      expect(group.name).toBe('Test Group');
      expect(group.description).toBe('Test description');
      expect(useGroupStore.getState().groups).toHaveLength(1);
    });

    it('normal: should update group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        extensionIds: [],
      });

      useGroupStore.getState().updateGroup(group.id, { name: 'Updated Group' });
      expect(useGroupStore.getState().groups[0].name).toBe('Updated Group');
    });

    it('normal: should delete group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        extensionIds: [],
      });

      useGroupStore.getState().deleteGroup(group.id);
      expect(useGroupStore.getState().groups).toHaveLength(0);
    });

    it('normal: should toggle group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        extensionIds: [],
        enabled: true,
      });

      useGroupStore.getState().toggleGroup(group.id, false);
      expect(useGroupStore.getState().groups[0].enabled).toBe(false);

      useGroupStore.getState().toggleGroup(group.id, true);
      expect(useGroupStore.getState().groups[0].enabled).toBe(true);
    });

    it('normal: should add extension to group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        extensionIds: [],
      });

      useGroupStore.getState().addExtensionToGroup(group.id, 'ext-1');
      expect(useGroupStore.getState().groups[0].extensionIds).toContain('ext-1');
    });

    it('normal: should remove extension from group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        extensionIds: ['ext-1', 'ext-2'],
      });

      useGroupStore.getState().removeExtensionFromGroup(group.id, 'ext-1');
      expect(useGroupStore.getState().groups[0].extensionIds).not.toContain('ext-1');
      expect(useGroupStore.getState().groups[0].extensionIds).toContain('ext-2');
    });

    it('edge: should not add duplicate extension to group', () => {
      const group = useGroupStore.getState().addGroup({
        name: 'Test Group',
        extensionIds: ['ext-1'],
      });

      useGroupStore.getState().addExtensionToGroup(group.id, 'ext-1');
      const result = useGroupStore.getState().groups[0].extensionIds;
      expect(result.filter(id => id === 'ext-1')).toHaveLength(1);
    });

    it('edge: should handle bulk enable', () => {
      const group1 = useGroupStore.getState().addGroup({
        name: 'Group 1',
        extensionIds: [],
        enabled: false,
      });
      const group2 = useGroupStore.getState().addGroup({
        name: 'Group 2',
        extensionIds: [],
        enabled: false,
      });

      useGroupStore.getState().bulkEnable([group1.id]);

      const groups = useGroupStore.getState().groups;
      expect(groups[0].enabled).toBe(true);
      expect(groups[1].enabled).toBe(false);
    });

    it('edge: should handle bulk disable', () => {
      const group1 = useGroupStore.getState().addGroup({
        name: 'Group 1',
        extensionIds: [],
        enabled: true,
      });
      const group2 = useGroupStore.getState().addGroup({
        name: 'Group 2',
        extensionIds: [],
        enabled: true,
      });

      useGroupStore.getState().bulkDisable([group1.id, group2.id]);

      const groups = useGroupStore.getState().groups;
      expect(groups[0].enabled).toBe(false);
      expect(groups[1].enabled).toBe(false);
    });
  });
});
