/**
 * Storage Keys
 */
export const STORAGE_KEYS = {
  EXTENSIONS: 'extmgr_extensions',
  GROUPS: 'extmgr_groups',
  DOMAIN_RULES: 'extmgr_domain_rules',
  SCHEDULE_RULES: 'extmgr_schedule_rules',
  SETTINGS: 'extmgr_settings',
  HISTORY: 'extmgr_history',
} as const;

/**
 * Default Settings
 */
export const DEFAULT_SETTINGS = {
  theme: 'dark' as const,
  showBadge: true,
  autoGroupUpdates: true,
  notifications: true,
};

/**
 * Filter Tab Definitions
 */
export const FILTER_TABS = [
  { label: 'All', value: 'all' },
  { label: 'Enabled', value: 'enabled' },
  { label: 'Disabled', value: 'disabled' },
  { label: 'Groups', value: 'groups' },
  { label: 'Rules', value: 'rules' },
] as const;

/**
 * Day Labels
 */
export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Short Day Labels (for compact displays)
 */
export const DAY_SHORT_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/**
 * Group Color Presets
 */
export const GROUP_COLORS = [
  { name: 'Neon Green', value: '#00ffc8' },
  { name: 'Cyan', value: '#00d4ff' },
  { name: 'Purple', value: '#a855f7' },
  { name: 'Orange', value: '#ffaa00' },
  { name: 'Pink', value: '#ff4757' },
  { name: 'Yellow', value: '#ffd700' },
] as const;

/**
 * View Modes
 */
export const VIEW_MODES = {
  GRID: 'grid',
  LIST: 'list',
} as const;

/**
 * Maximum History Entries
 */
export const MAX_HISTORY_SIZE = 50;

/**
 * Debounce Delay (ms)
 */
export const SEARCH_DEBOUNCE_MS = 300;
