// Background service worker for Chrome Extension
// This file handles all Chrome management API calls

console.log('Chrome Extension Manager background service worker loaded');

chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Message types
const MESSAGE_TYPES = {
  GET_EXTENSIONS: 'GET_EXTENSIONS',
  GET_EXTENSION: 'GET_EXTENSION',
  TOGGLE_EXTENSION: 'TOGGLE_EXTENSION',
  UNINSTALL_EXTENSION: 'UNINSTALL_EXTENSION',
  GET_PERMISSION_WARNINGS: 'GET_PERMISSION_WARNINGS',
  LAUNCH_APP: 'LAUNCH_APP',
};

// Convert Chrome extension info to our format
function formatExtensionInfo(extension) {
  return {
    id: extension.id,
    name: extension.name,
    description: extension.description || '',
    enabled: extension.enabled,
    iconUrl: extension.icons?.[0]?.url || extension.iconUrl,
    version: extension.version,
    permissions: extension.permissions || [],
    installTime: extension.installTime || Date.now(),
    updateTime: extension.updateTime || Date.now(),
    homepageUrl: extension.homepageUrl,
    manifest: extension.manifest,
    type: extension.type,
    appLaunchUrl: extension.appLaunchUrl,
    mayDisable: extension.mayDisable,
    mayEnable: extension.mayEnable,
    offlineEnabled: extension.offlineEnabled,
    optionsUrl: extension.optionsUrl,
  };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const { type, id, enabled } = message;

  // GET_EXTENSIONS - Get all installed extensions and apps
  if (type === MESSAGE_TYPES.GET_EXTENSIONS) {
    chrome.management.getAll((extensions) => {
      // Filter out the extension itself and format the results
      const formattedExtensions = extensions
        .filter((ext) => ext.id !== chrome.runtime.id)
        .map(formatExtensionInfo);

      sendResponse({ success: true, data: formattedExtensions });
    });
    return true;
  }

  // GET_EXTENSION - Get a single extension by ID
  if (type === MESSAGE_TYPES.GET_EXTENSION && id) {
    chrome.management.get(id, (extension) => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse({ success: true, data: formatExtensionInfo(extension) });
      }
    });
    return true;
  }

  // TOGGLE_EXTENSION - Enable or disable an extension
  if (type === MESSAGE_TYPES.TOGGLE_EXTENSION && id && enabled !== undefined) {
    chrome.management.setEnabled(id, enabled, () => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse({ success: true });
      }
    });
    return true;
  }

  // UNINSTALL_EXTENSION - Uninstall an extension
  if (type === MESSAGE_TYPES.UNINSTALL_EXTENSION && id) {
    chrome.management.uninstall(id, { showConfirmDialog: true }, () => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse({ success: true });
      }
    });
    return true;
  }

  // GET_PERMISSION_WARNINGS - Get permission warnings for an extension
  if (type === MESSAGE_TYPES.GET_PERMISSION_WARNINGS && id) {
    chrome.management.getPermissionWarnings(id, (warnings) => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse({ success: true, data: warnings });
      }
    });
    return true;
  }

  // LAUNCH_APP - Launch an app
  if (type === MESSAGE_TYPES.LAUNCH_APP && id) {
    chrome.management.launchApp(id, () => {
      if (chrome.runtime.lastError) {
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        sendResponse({ success: true });
      }
    });
    return true;
  }

  // Unknown message type
  sendResponse({ success: false, error: 'Unknown message type' });
  return false;
});

// Listen for extension installation/uninstallation/updates
chrome.management.onInstalled.addListener((extension) => {
  console.log('Extension installed:', extension.name);
  // Could broadcast to popup here if needed
});

chrome.management.onUninstalled.addListener((id) => {
  console.log('Extension uninstalled:', id);
  // Could broadcast to popup here if needed
});

chrome.management.onEnabled.addListener((extension) => {
  console.log('Extension enabled:', extension.name);
});

chrome.management.onDisabled.addListener((extension) => {
  console.log('Extension disabled:', extension.name);
});
