import { useEffect, useRef, useCallback, useState } from 'react';

/**
 * Click outside hook - detects clicks outside of specified element
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  callback: (event: MouseEvent | TouchEvent) => void,
  enabled: boolean = true
): React.RefObject<T> {
  const ref = useRef<T>(null);
  const callbackRef = useRef(callback);

  // Update ref when callback changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const handleClick = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const element = ref.current;
      if (!element) return;

      // Check if click is outside the element
      if (!element.contains(event.target as Node)) {
        callbackRef.current(event);
      }
    },
    []
  );

  useEffect(() => {
    if (!enabled) return;

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('touchstart', handleClick);

    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('touchstart', handleClick);
    };
  }, [handleClick, enabled]);

  return ref;
}

/**
 * Click outside hook with toggle support
 */
export function useClickOutsideToggle<T extends HTMLElement = HTMLElement>(
  initialState: boolean = false
): [React.RefObject<T>, boolean, (value?: boolean) => void] {
  const [isOpen, setIsOpen] = useState(initialState);
  const ref = useClickOutside<T>(
    useCallback(() => {
      setIsOpen(false);
    }, []),
    isOpen
  );

  const toggle = useCallback((value?: boolean) => {
    setIsOpen((prev) => value ?? !prev);
  }, []);

  return [ref, isOpen, toggle];
}

export default useClickOutside;
