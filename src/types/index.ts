// Design Tokens / Theme
export const theme = {
  colors: {
    bg: {
      primary: '#0a0a0f',
      secondary: '#12121a',
      tertiary: '#1a1a25',
      glass: 'rgba(20, 20, 30, 0.7)',
    },
    border: {
      default: 'rgba(0, 255, 200, 0.15)',
      hover: 'rgba(0, 255, 200, 0.4)',
    },
    accent: {
      primary: '#00ffc8',
      secondary: '#00d4ff',
      success: '#00ff88',
      warning: '#ffaa00',
      danger: '#ff4757',
    },
    text: {
      primary: '#e8e8e8',
      secondary: '#8888a0',
      muted: '#4a4a5a',
    },
  },
  fonts: {
    mono: "'JetBrains Mono', monospace",
    display: "'Orbitron', sans-serif",
  },
  shadows: {
    glowPrimary: '0 0 20px rgba(0, 255, 200, 0.3)',
    glowSecondary: '0 0 15px rgba(0, 212, 255, 0.3)',
  },
  borderRadius: {
    sm: '6px',
    md: '8px',
    lg: '10px',
    xl: '11px',
  },
} as const;

export type Theme = typeof theme;

// Settings
export interface Settings {
  theme: 'light' | 'dark';
  showBadge: boolean;
  autoGroupUpdates: boolean;
  notifications: boolean;
}

// Action Types for History
export enum ActionType {
  ENABLE = 'enable',
  DISABLE = 'disable',
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  MOVE = 'move',
}

// Target Types for History
export enum TargetType {
  EXTENSION = 'extension',
  GROUP = 'group',
  RULE = 'rule',
  SCHEDULE = 'schedule',
}

// Single History Entry
export interface HistoryEntry {
  id: string;
  timestamp: number;
  action: ActionType;
  targetType: TargetType;
  targetId: string;
  targetName: string;
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;
  description: string;
}

// Batch Operation Entry
export interface BatchEntry {
  id: string;
  name: string;
  entries: HistoryEntry[];
  timestamp: number;
}

// Extension Types
export interface ExtensionInfo {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  iconUrl?: string;
  version: string;
  permissions: string[];
  installTime: number;
  updateTime: number;
  homepageUrl?: string;
  manifest?: Record<string, unknown>;
  optionsUrl?: string;
  mayDisable?: boolean;
  mayEnable?: boolean;
}

export interface ExtensionGroup {
  id: string;
  name: string;
  description?: string;
  extensionIds: string[];
  icon?: string;
  color?: string;
  enabled?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface DomainRule {
  id: string;
  name: string;
  patterns: string[];
  groupId?: string;
  extensionIds?: string[];
  action: 'enable' | 'disable';
  priority: number;
  enabled: boolean;
  type: 'domain';
  createdAt: number;
  updatedAt: number;
}

export interface ScheduleRule {
  id: string;
  name: string;
  timeBegin?: string;
  timeEnd?: string;
  repeatDays: number[];
  groupId?: string;
  extensionIds?: string[];
  action: 'enable' | 'disable';
  enabled: boolean;
  type: 'schedule';
  createdAt: number;
  updatedAt: number;
}

export type Rule = DomainRule | ScheduleRule;

// Component Props Types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export interface ToggleSwitchProps {
  active?: boolean;
  disabled?: boolean;
  onChange?: (active: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

export interface StatusDotProps {
  enabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  error?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface FormSelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
}

export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  icon?: React.ReactNode;
}

export interface RadioOption {
  value: string;
  label: string;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
}

export interface DaySelectorProps {
  selectedDays?: number[];
  onChange?: (days: number[]) => void;
}

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  visible?: boolean;
  onClose?: () => void;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export interface StatsItemProps {
  value: number | string;
  label: string;
  enabled?: boolean;
  disabled?: boolean;
}

export interface FilterTabProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export interface ExtensionCardProps {
  extension: ExtensionInfo;
  onToggle?: (id: string, enabled: boolean) => void;
  onSettings?: (id: string) => void;
  onUninstall?: (id: string) => void;
}

export interface GroupCardProps {
  group: ExtensionGroup;
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
}

export interface RuleCardProps {
  rule: Rule;
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
}
