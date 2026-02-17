// Extension management utilities
export * from './chromeApi';

/**
 * Generate unique ID
 */
export const generateId = (prefix?: string): string => {
  const id = Math.random().toString(36).substr(2, 9);
  return prefix ? `${prefix}${id}` : id;
};

/**
 * Format date to relative time
 */
export const formatRelativeTime = (date: number): string => {
  const now = Date.now();
  const diff = now - date;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 7) {
    return new Date(date).toLocaleDateString();
  } else if (days > 0) {
    return `${days}d ago`;
  } else if (hours > 0) {
    return `${hours}h ago`;
  } else if (minutes > 0) {
    return `${minutes}m ago`;
  } else {
    return 'Just now';
  }
};

/**
 * Format version string
 */
export const formatVersion = (version: string): string => {
  return `v${version}`;
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Throttle function
 */
export const throttle = <T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Clamp number between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Deep clone object
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if value is empty
 */
export const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};

/**
 * Group array by key
 */
export const groupBy = <T, K extends keyof T>(
  array: T[],
  key: K
): Record<string, T[]> => {
  return array.reduce((groups, item) => {
    const groupKey = String(item[key]);
    return {
      ...groups,
      [groupKey]: [...(groups[groupKey] || []), item],
    };
  }, {} as Record<string, T[]>);
};

/**
 * Sort array by multiple keys
 */
export const sortBy = <T>(
  array: T[],
  ...keys: Array<keyof T | ((item: T) => ComparableValue)>
): T[] => {
  return [...array].sort((a, b) => {
    for (const key of keys) {
      const aValue = typeof key === 'function' ? key(a) : a[key as keyof T];
      const bValue = typeof key === 'function' ? key(b) : b[key as keyof T];

      if (aValue === null || aValue === undefined) return 1;
      if (bValue === null || bValue === undefined) return -1;

      if (aValue < bValue) return -1;
      if (aValue > bValue) return 1;
    }
    return 0;
  });
};

type ComparableValue = string | number | boolean | null | undefined;

/**
 * Check if extension matches search query
 */
export const matchesSearchQuery = (
  extension: { name: string; description?: string },
  query: string
): boolean => {
  const searchTerms = query.toLowerCase().split(' ').filter(Boolean);

  return searchTerms.every((term) =>
    extension.name.toLowerCase().includes(term) ||
    extension.description?.toLowerCase().includes(term)
  );
};

/**
 * Get emoji for extension name
 */
export const getExtensionEmoji = (name: string): string => {
  const nameLower = name.toLowerCase();

  if (nameLower.includes('react')) return '⚛️';
  if (nameLower.includes('vue')) return '💚';
  if (nameLower.includes('angular')) return '🅰️';
  if (nameLower.includes('copilot') || nameLower.includes('ai')) return '🤖';
  if (nameLower.includes('dark')) return '🌙';
  if (nameLower.includes('block')) return '🛡️';
  if (nameLower.includes('github')) return '🐙';
  if (nameLower.includes('json')) return '📋';
  if (nameLower.includes('color')) return '🎨';
  if (nameLower.includes('developer') || nameLower.includes('dev')) return '👨‍💻';
  if (nameLower.includes('privacy') || nameLower.includes('security')) return '🔒';

  return '⚡';
};
