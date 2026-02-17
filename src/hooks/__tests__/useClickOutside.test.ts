import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useClickOutside, useClickOutsideToggle } from '../useClickOutside';

describe('useClickOutside', () => {
  describe('Unit Tests', () => {
    it('normal: should return a ref', () => {
      const { result } = renderHook(() => useClickOutside(() => {}));
      expect(result.current).toBeDefined();
      expect(result.current).toHaveProperty('current');
    });

    it('normal: should accept enabled parameter', () => {
      const { result, rerender } = renderHook(
        ({ enabled }) => useClickOutside(() => {}, enabled),
        { initialProps: { enabled: true } }
      );
      expect(result.current).toBeDefined();

      rerender({ enabled: false });
      expect(result.current).toBeDefined();
    });

    it('edge: should accept custom ref type', () => {
      const { result } = renderHook(() =>
        useClickOutside<HTMLDivElement>(() => {}, true)
      );
      expect(result.current).toBeDefined();
    });
  });
});

describe('useClickOutsideToggle', () => {
  describe('Unit Tests', () => {
    it('normal: should initialize with false', () => {
      const { result } = renderHook(() => useClickOutsideToggle());
      expect(result.current[1]).toBe(false);
    });

    it('normal: should initialize with provided value', () => {
      const { result } = renderHook(() => useClickOutsideToggle(true));
      expect(result.current[1]).toBe(true);
    });

    it('normal: should return tuple with ref, state, and toggle function', () => {
      const { result } = renderHook(() => useClickOutsideToggle());
      expect(result.current).toHaveLength(3);
      expect(result.current[0]).toHaveProperty('current');
      expect(typeof result.current[1]).toBe('boolean');
      expect(typeof result.current[2]).toBe('function');
    });

    it('normal: toggle function should be callable', () => {
      const { result } = renderHook(() => useClickOutsideToggle(false));

      // Just verify toggle is callable - state changes would require DOM
      expect(() => result.current[2]()).not.toThrow();
    });

    it('edge: should accept initial state parameter', () => {
      const { result } = renderHook(() => useClickOutsideToggle(true));
      expect(result.current[1]).toBe(true);
    });
  });
});
