import { useEffect, useRef } from 'react';

export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
  description?: string;
}

export interface UseKeyboardOptions {
  enabled?: boolean;
  preventDefault?: boolean;
}

/**
 * Keyboard hook - handles keyboard shortcuts
 */
export function useKeyboard(
  shortcuts: KeyboardShortcut[],
  callback: (shortcut: KeyboardShortcut) => void,
  options: UseKeyboardOptions = {}
): void {
  const { enabled = true, preventDefault = true } = options;
  const callbackRef = useRef(callback);

  // Update ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const matchingShortcut = shortcuts.find((shortcut) => {
        const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase() ||
          event.code.toLowerCase() === shortcut.key.toLowerCase();
        const ctrlMatch = shortcut.ctrl ? (event.ctrlKey || event.metaKey) : !(event.ctrlKey || event.metaKey);
        const shiftMatch = shortcut.shift ? event.shiftKey : !event.shiftKey;
        const altMatch = shortcut.alt ? event.altKey : !event.altKey;

        return keyMatch && ctrlMatch && shiftMatch && altMatch;
      });

      if (matchingShortcut) {
        if (preventDefault) {
          event.preventDefault();
        }
        callbackRef.current(matchingShortcut);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shortcuts, enabled, preventDefault]);
}

/**
 * Common keyboard shortcuts
 */
export const COMMON_SHORTCUTS = {
  UNDO: { key: 'z', ctrl: true, description: 'Undo' },
  REDO: { key: 'z', ctrl: true, shift: true, description: 'Redo' },
  REDO_ALT: { key: 'y', ctrl: true, description: 'Redo (Alt)' },
  SAVE: { key: 's', ctrl: true, description: 'Save' },
  ESCAPE: { key: 'Escape', description: 'Cancel/Close' },
  DELETE: { key: 'Delete', description: 'Delete' },
  SEARCH: { key: 'f', ctrl: true, description: 'Search' },
} as const;

export default useKeyboard;
