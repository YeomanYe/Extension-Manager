import { describe, it, expect, beforeEach } from 'vitest';
import { useSettingsStore } from '../useSettingsStore';

describe('useSettingsStore', () => {
  beforeEach(() => {
    // Reset store to default state
    useSettingsStore.setState({ settings: useSettingsStore.getState().settings });
  });

  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should have default settings', () => {
      const { settings } = useSettingsStore.getState();
      expect(settings.theme).toBe('dark');
      expect(settings.showBadge).toBe(true);
      expect(settings.autoGroupUpdates).toBe(true);
      expect(settings.notifications).toBe(true);
    });

    it('normal: should update settings', () => {
      useSettingsStore.getState().updateSettings({ theme: 'light' });
      expect(useSettingsStore.getState().settings.theme).toBe('light');
    });

    it('normal: should update multiple settings at once', () => {
      useSettingsStore.getState().updateSettings({
        theme: 'light',
        showBadge: false,
      });
      const { settings } = useSettingsStore.getState();
      expect(settings.theme).toBe('light');
      expect(settings.showBadge).toBe(false);
    });

    it('edge: should reset settings to default', () => {
      useSettingsStore.getState().updateSettings({ theme: 'light' });
      useSettingsStore.getState().resetSettings();
      expect(useSettingsStore.getState().settings.theme).toBe('dark');
    });
  });
});
