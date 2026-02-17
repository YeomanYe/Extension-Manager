// Chrome Extension API type declarations
// This file provides type definitions for Chrome extension APIs

interface ChromeRuntime {
  id: string;
  lastError?: { message: string };
  sendMessage: (
    message: Record<string, unknown>,
    callback?: (response: unknown) => void
  ) => void;
  onMessage: {
    addListener: (callback: (message: unknown, sender: unknown, sendResponse: (response: unknown) => void) => void) => void;
  };
  onInstalled: {
    addListener: (callback: (details: { reason: string }) => void) => void;
  };
}

interface ChromeManagement {
  getAll: (callback: (extensions: ChromeExtensionInfo[]) => void) => void;
  get: (id: string, callback: (extension: ChromeExtensionInfo) => void) => void;
  setEnabled: (id: string, enabled: boolean, callback: () => void) => void;
  uninstall: (id: string, options: { showConfirmDialog: boolean }, callback: () => void) => void;
  getPermissionWarnings: (id: string, callback: (warnings: string[]) => void) => void;
  launchApp: (id: string, callback: () => void) => void;
  onInstalled: {
    addListener: (callback: (extension: ChromeExtensionInfo) => void) => void;
  };
  onUninstalled: {
    addListener: (callback: (id: string) => void) => void;
  };
  onEnabled: {
    addListener: (callback: (extension: ChromeExtensionInfo) => void) => void;
  };
  onDisabled: {
    addListener: (callback: (extension: ChromeExtensionInfo) => void) => void;
  };
}

interface ChromeExtensionInfo {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  icons?: Array<{ url: string; size: number }>;
  iconUrl?: string;
  version: string;
  permissions: string[];
  installTime?: number;
  updateTime?: number;
  homepageUrl?: string;
  manifest?: Record<string, unknown>;
  type?: string;
  appLaunchUrl?: string;
  mayDisable?: boolean;
  mayEnable?: boolean;
  offlineEnabled?: boolean;
  optionsUrl?: string;
}

interface Chrome {
  runtime: ChromeRuntime;
  management: ChromeManagement;
}

declare global {
  const chrome: Chrome;
}

export {};
