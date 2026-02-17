// Chrome Extension API wrapper
// Communicates with background.js service worker

import type { ExtensionInfo } from '../types';

// Message types for Chrome API communication
export enum ChromeMessageType {
  GET_EXTENSIONS = 'GET_EXTENSIONS',
  GET_EXTENSION = 'GET_EXTENSION',
  TOGGLE_EXTENSION = 'TOGGLE_EXTENSION',
  UNINSTALL_EXTENSION = 'UNINSTALL_EXTENSION',
  GET_PERMISSION_WARNINGS = 'GET_PERMISSION_WARNINGS',
  LAUNCH_APP = 'LAUNCH_APP',
  GET_APP_INFO = 'GET_APP_INFO',
}

// Response type from Chrome API
export interface ChromeApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// Send message to background script and wait for response
const sendMessage = <T = unknown>(
  message: Record<string, unknown>
): Promise<ChromeApiResponse<T>> => {
  return new Promise((resolve) => {
    // Check if running in Chrome extension context
    if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
      resolve({
        success: false,
        error: 'Not running in Chrome extension context',
      });
      return;
    }

    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        resolve({
          success: false,
          error: chrome.runtime.lastError.message || 'Unknown error',
        });
        return;
      }
      resolve(response as ChromeApiResponse<T>);
    });
  });
};

/**
 * Get all installed extensions
 */
export const getExtensions = async (): Promise<ExtensionInfo[]> => {
  const response = await sendMessage<ExtensionInfo[]>({
    type: ChromeMessageType.GET_EXTENSIONS,
  });

  if (response.success && response.data) {
    return response.data;
  }
  console.error('Failed to get extensions:', response.error);
  return [];
};

/**
 * Get a single extension by ID
 */
export const getExtension = async (
  id: string
): Promise<ExtensionInfo | null> => {
  const response = await sendMessage<ExtensionInfo>({
    type: ChromeMessageType.GET_EXTENSION,
    id,
  });

  if (response.success && response.data) {
    return response.data;
  }
  console.error('Failed to get extension:', response.error);
  return null;
};

/**
 * Enable or disable an extension
 */
export const toggleExtension = async (
  id: string,
  enabled: boolean
): Promise<boolean> => {
  const response = await sendMessage({
    type: ChromeMessageType.TOGGLE_EXTENSION,
    id,
    enabled,
  });

  if (response.success) {
    return true;
  }
  console.error('Failed to toggle extension:', response.error);
  return false;
};

/**
 * Uninstall an extension
 */
export const uninstallExtension = async (
  id: string
): Promise<boolean> => {
  const response = await sendMessage({
    type: ChromeMessageType.UNINSTALL_EXTENSION,
    id,
  });

  if (response.success) {
    return true;
  }
  console.error('Failed to uninstall extension:', response.error);
  return false;
};

/**
 * Get permission warnings for an extension
 */
export const getPermissionWarnings = async (
  id: string
): Promise<string[]> => {
  const response = await sendMessage<string[]>({
    type: ChromeMessageType.GET_PERMISSION_WARNINGS,
    id,
  });

  if (response.success && response.data) {
    return response.data;
  }
  console.error('Failed to get permission warnings:', response.error);
  return [];
};

/**
 * Launch an app
 */
export const launchApp = async (id: string): Promise<boolean> => {
  const response = await sendMessage({
    type: ChromeMessageType.LAUNCH_APP,
    id,
  });

  if (response.success) {
    return true;
  }
  console.error('Failed to launch app:', response.error);
  return false;
};

/**
 * Check if running in Chrome extension context
 */
export const isChromeExtensionContext = (): boolean => {
  return typeof chrome !== 'undefined' && !!chrome.runtime?.sendMessage;
};

export default {
  getExtensions,
  getExtension,
  toggleExtension,
  uninstallExtension,
  getPermissionWarnings,
  launchApp,
  isChromeExtensionContext,
};
