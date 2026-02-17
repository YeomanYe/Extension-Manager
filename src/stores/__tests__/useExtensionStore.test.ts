import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useExtensionStore, type ExtensionStore } from '../useExtensionStore';
import type { ExtensionInfo } from '../../types';

const createMockExtension = (overrides: Partial<ExtensionInfo> = {}): ExtensionInfo => ({
  id: 'ext-1',
  name: 'Test Extension',
  description: 'Test description',
  enabled: true,
  version: '1.0.0',
  permissions: [],
  installTime: Date.now(),
  updateTime: Date.now(),
  ...overrides,
});

describe('useExtensionStore', () => {
  beforeEach(() => {
    useExtensionStore.setState({
      extensions: [],
      isLoading: false,
      error: null,
    });
  });

  describe('Unit Tests', () => {
    it('normal: should have empty initial state', () => {
      const { extensions, isLoading, error } = useExtensionStore.getState();
      expect(extensions).toEqual([]);
      expect(isLoading).toBe(false);
      expect(error).toBeNull();
    });

    it('normal: should set extensions', () => {
      const mockExtensions = [createMockExtension(), createMockExtension({ id: 'ext-2' })];
      useExtensionStore.getState().setExtensions(mockExtensions);
      expect(useExtensionStore.getState().extensions).toHaveLength(2);
    });

    it('normal: should add extension', () => {
      const extension = createMockExtension();
      useExtensionStore.getState().addExtension(extension);
      expect(useExtensionStore.getState().extensions).toHaveLength(1);
      expect(useExtensionStore.getState().extensions[0]).toEqual(extension);
    });

    it('normal: should toggle extension', () => {
      const extension = createMockExtension({ enabled: true });
      useExtensionStore.setState({ extensions: [extension] });

      useExtensionStore.getState().toggleExtension('ext-1', false);
      expect(useExtensionStore.getState().extensions[0].enabled).toBe(false);

      useExtensionStore.getState().toggleExtension('ext-1', true);
      expect(useExtensionStore.getState().extensions[0].enabled).toBe(true);
    });

    it('normal: should update extension', () => {
      const extension = createMockExtension();
      useExtensionStore.setState({ extensions: [extension] });

      useExtensionStore.getState().updateExtension('ext-1', { name: 'Updated Name' });
      expect(useExtensionStore.getState().extensions[0].name).toBe('Updated Name');
    });

    it('normal: should uninstall extension', () => {
      const extension = createMockExtension();
      useExtensionStore.setState({ extensions: [extension] });

      useExtensionStore.getState().uninstallExtension('ext-1');
      expect(useExtensionStore.getState().extensions).toHaveLength(0);
    });

    it('edge: should handle bulk enable', () => {
      const extensions = [
        createMockExtension({ id: 'ext-1', enabled: false }),
        createMockExtension({ id: 'ext-2', enabled: false }),
        createMockExtension({ id: 'ext-3', enabled: true }),
      ];
      useExtensionStore.setState({ extensions });

      useExtensionStore.getState().bulkEnable(['ext-1', 'ext-2']);
      const result = useExtensionStore.getState().extensions;
      expect(result[0].enabled).toBe(true);
      expect(result[1].enabled).toBe(true);
      expect(result[2].enabled).toBe(true); // unchanged
    });

    it('edge: should handle bulk disable', () => {
      const extensions = [
        createMockExtension({ id: 'ext-1', enabled: true }),
        createMockExtension({ id: 'ext-2', enabled: true }),
      ];
      useExtensionStore.setState({ extensions });

      useExtensionStore.getState().bulkDisable(['ext-1']);
      const result = useExtensionStore.getState().extensions;
      expect(result[0].enabled).toBe(false);
      expect(result[1].enabled).toBe(true); // unchanged
    });

    it('abnormal: should handle toggle non-existent extension', () => {
      useExtensionStore.getState().toggleExtension('non-existent', false);
      expect(useExtensionStore.getState().extensions).toEqual([]);
    });
  });
});
