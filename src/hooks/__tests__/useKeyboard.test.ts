import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useKeyboard, KeyboardShortcut, COMMON_SHORTCUTS } from '../useKeyboard';

describe('useKeyboard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Unit Tests', () => {
    it('normal: should accept shortcuts and callback', () => {
      const shortcuts: KeyboardShortcut[] = [{ key: 'a' }];
      const callback = vi.fn();

      const { result } = renderHook(() => useKeyboard(shortcuts, callback));
      expect(result.current).toBeUndefined();
    });

    it('normal: should accept options parameter', () => {
      const shortcuts: KeyboardShortcut[] = [{ key: 'a' }];
      const callback = vi.fn();

      const { result } = renderHook(() =>
        useKeyboard(shortcuts, callback, { enabled: true, preventDefault: true })
      );
      expect(result.current).toBeUndefined();
    });

    it('edge: should accept empty shortcuts array', () => {
      const callback = vi.fn();

      const { result } = renderHook(() => useKeyboard([], callback));
      expect(result.current).toBeUndefined();
    });

    it('edge: should accept shortcuts with ctrl modifier', () => {
      const shortcuts: KeyboardShortcut[] = [{ key: 's', ctrl: true }];
      const callback = vi.fn();

      const { result } = renderHook(() => useKeyboard(shortcuts, callback));
      expect(result.current).toBeUndefined();
    });

    it('edge: should accept shortcuts with shift modifier', () => {
      const shortcuts: KeyboardShortcut[] = [{ key: 'z', ctrl: true, shift: true }];
      const callback = vi.fn();

      const { result } = renderHook(() => useKeyboard(shortcuts, callback));
      expect(result.current).toBeUndefined();
    });

    it('edge: should accept shortcuts with alt modifier', () => {
      const shortcuts: KeyboardShortcut[] = [{ key: 'a', alt: true }];
      const callback = vi.fn();

      const { result } = renderHook(() => useKeyboard(shortcuts, callback));
      expect(result.current).toBeUndefined();
    });
  });
});

describe('COMMON_SHORTCUTS', () => {
  it('normal: should have UNDO shortcut', () => {
    expect(COMMON_SHORTCUTS.UNDO).toBeDefined();
    expect(COMMON_SHORTCUTS.UNDO.key).toBe('z');
    expect(COMMON_SHORTCUTS.UNDO.ctrl).toBe(true);
  });

  it('normal: should have REDO shortcut', () => {
    expect(COMMON_SHORTCUTS.REDO).toBeDefined();
    expect(COMMON_SHORTCUTS.REDO.key).toBe('z');
    expect(COMMON_SHORTCUTS.REDO.ctrl).toBe(true);
    expect(COMMON_SHORTCUTS.REDO.shift).toBe(true);
  });

  it('normal: should have SAVE shortcut', () => {
    expect(COMMON_SHORTCUTS.SAVE).toBeDefined();
    expect(COMMON_SHORTCUTS.SAVE.key).toBe('s');
    expect(COMMON_SHORTCUTS.SAVE.ctrl).toBe(true);
  });

  it('normal: should have ESCAPE shortcut', () => {
    expect(COMMON_SHORTCUTS.ESCAPE).toBeDefined();
    expect(COMMON_SHORTCUTS.ESCAPE.key).toBe('Escape');
  });

  it('normal: should have DELETE shortcut', () => {
    expect(COMMON_SHORTCUTS.DELETE).toBeDefined();
    expect(COMMON_SHORTCUTS.DELETE.key).toBe('Delete');
  });

  it('normal: should have SEARCH shortcut', () => {
    expect(COMMON_SHORTCUTS.SEARCH).toBeDefined();
    expect(COMMON_SHORTCUTS.SEARCH.key).toBe('f');
    expect(COMMON_SHORTCUTS.SEARCH.ctrl).toBe(true);
  });
});
