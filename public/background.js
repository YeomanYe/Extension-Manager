// Background service worker for Chrome Extension
// This file is a placeholder - extend with actual functionality as needed

console.log('Chrome Extension Manager background service worker loaded');

chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_EXTENSIONS') {
    // Get list of installed extensions
    chrome.management.getAll((extensions) => {
      sendResponse({ extensions });
    });
    return true;
  }

  if (message.type === 'TOGGLE_EXTENSION') {
    chrome.management.setEnabled(message.id, message.enabled, () => {
      sendResponse({ success: true });
    });
    return true;
  }
});
