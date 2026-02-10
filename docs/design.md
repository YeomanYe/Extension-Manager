# Chrome Extension Manager - Extension Manager Design Document

## Overview

A Chrome extension for managing other Chrome extensions with features including extension information viewing, enable/disable/uninstall, grouping, scheduled enable/disable, and domain-based enable/disable rules.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Styling**: Emotion (CSS-in-JS)
- **State Management**: Zustand
- **UI Components**: Radix UI / shadcn/ui
- **Date Handling**: date-fns
- **Chrome API**: Manifest V3

## Architecture

```
src/
├── background/              # Service Worker (定时任务、事件监听)
├── popup/                   # 弹窗 UI（主交互界面）
├── options/                 # 设置页面（高级配置）
├── content-script/          # 注入脚本（检测域名变化）
├── components/              # React 共享组件
│   ├── ui/                  # 基础 UI 组件
│   ├── extensions/          # 扩展管理相关组件
│   ├── groups/              # 分组管理相关组件
│   ├── rules/               # 规则管理相关组件
│   └── schedule/            # 定时任务相关组件
├── hooks/                   # 自定义 React Hooks
├── utils/                   # 工具函数
├── stores/                  # Zustand stores
├── types/                   # TypeScript 类型定义
├── constants/               # 常量定义
└── styles/                  # 全局样式
```

## Core Data Models

### ExtensionInfo

```typescript
interface ExtensionInfo {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  iconUrl: string;
  version: string;
  permissions: string[];
  installTime: number;
  updateTime: number;
  homepageUrl?: string;
  manifest?: chrome.Manifest;
}
```

### ExtensionGroup

```typescript
interface ExtensionGroup {
  id: string;
  name: string;
  description?: string;
  extensionIds: string[];
  icon?: string;
  color?: string;           // 组的自定义颜色
  createdAt: number;
  updatedAt: number;
}
```

### DomainRule

```typescript
interface DomainRule {
  id: string;
  name: string;
  patterns: string[];       // 域名模式数组，支持 * 通配符
  groupId?: string;          // 匹配的扩展组
  extensionIds?: string[];  // 或直接指定扩展列表
  action: 'enable' | 'disable';
  priority: number;         // 优先级，数字越大优先级越高
  enabled: boolean;
  createdAt: number;
  updatedAt: number;
}
```

### ScheduleRule

```typescript
interface ScheduleRule {
  id: string;
  name: string;
  cronExpression?: string;   // Cron 表达式
  timeBegin?: string;        // HH:mm 格式，开始时间
  timeEnd?: string;          // HH:mm 格式，结束时间
  repeatDays: number[];      // 0-6，星期几重复
  groupId?: string;
  extensionIds?: string[];
  action: 'enable' | 'disable';
  enabled: boolean;
  lastTriggered?: number;
  createdAt: number;
  updatedAt: number;
}
```

### Settings

```typescript
interface Settings {
  darkMode: 'system' | 'light' | 'dark';
  showBadgeCount: boolean;
  keyboardShortcuts: {
    togglePopup: string;
    quickEnable: string;
    quickDisable: string;
    quickToggleGroup: string;
  };
  notifications: {
    scheduleTriggered: boolean;
    domainMatch: boolean;
  };
  storageSync: boolean;
  popupView: 'grid' | 'list';
}
```

## Features

### 1. Extension Management

- List all installed extensions with icon, name, status
- Enable/disable individual extensions
- Uninstall extensions (with confirmation)
- View extension details (permissions, version, etc.)
- Search/filter extensions

### 2. Group Management

- Create custom groups
- Drag and drop extensions into groups
- Enable/disable entire group at once
- Delete groups
- Bulk operations on group members

### 3. Domain-Based Rules

- Define URL patterns (supports wildcards)
- Match extensions or groups to patterns
- Enable/disable based on current domain
- Priority system for conflicting rules
- Manual override option

### 4. Scheduled Rules

- Time-based scheduling with date picker
- Repeat by day of week
- Apply to extensions or groups
- Enable/disable schedule rules
- View trigger history

## Storage Strategy

- `chrome.storage.sync` - User configuration (groups, rules, schedules)
- `chrome.storage.local` - Cached extension list, statistics
- `chrome.alarms` - Timer-based tasks for scheduling

## Key Technical Implementations

### Domain Detection

```typescript
// content-script.ts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'URL_CHANGED') {
    // Send current URL to background
    chrome.runtime.sendMessage({
      type: 'CHECK_DOMAIN_RULES',
      url: message.url
    });
  }
});
```

### Schedule Execution (Background)

```typescript
// background/alarm.ts
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name.startsWith('schedule_')) {
    const ruleId = alarm.name.replace('schedule_', '');
    executeScheduleRule(ruleId);
  }
});
```

### Storage Keys

```typescript
const STORAGE_KEYS = {
  GROUPS: 'extension_manager_groups',
  DOMAIN_RULES: 'extension_manager_domain_rules',
  SCHEDULE_RULES: 'extension_manager_schedule_rules',
  SETTINGS: 'extension_manager_settings',
  EXTENSION_CACHE: 'extension_manager_extension_cache'
};
```

## UI Components

### Popup (Main View)

- Extension list (grid/list toggle)
- Quick search bar
- Group filter dropdown
- Settings quick access
- Group management button
- Rules management button

### Options Page

- Full settings configuration
- Group management (create/edit/delete)
- Domain rules management
- Schedule rules management
- Import/Export configuration
- Keyboard shortcuts setup

## Development Commands

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev

# Build for production
pnpm build

# Lint
pnpm lint

# Type check
pnpm type-check

# Test
pnpm test
```

## Chrome Permissions Required

```json
{
  "permissions": [
    "management",
    "storage",
    "alarms",
    "notifications"
  ],
  "host_permissions": [
    "<all_urls>"
  ],
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content-script.js"],
      "run_at": "document_idle"
    }
  ]
}
```

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | - | Initial design |

## Future Enhancements

- Extension recommendation based on usage patterns
- Cloud sync configuration across devices
- Extension usage statistics
- Import/Export configurations
- Keyboard shortcuts for quick actions

---

## UI Mockups

### 1. Popup Main View (Extension List)

```
┌─────────────────────────────────────────────┐
│ Extension Manager                    ⚙️ 🔍 │
├─────────────────────────────────────────────┤
│ [Search extensions...]                    │
│ [All Groups ▼]  [Enable All] [Disable All]│
├─────────────────────────────────────────────┤
│ ┌──┐ React Developer          [⚙️] [🗑️]  │
│ │icon│ v2.14.0                    ✓        │
│ └──┘ Enabled · Permissions: 3              │
│                                              │
│ ┌──┐ Vue.js Snippets          [⚙️] [🗑️]   │
│ │icon│ v1.8.2                    ✓        │
│ └──┘ Enabled · Permissions: 1              │
│                                              │
│ ┌──┐ Dark Reader              [⚙️] [🗑️]    │
│ │icon│ v2024.1.0                 ✗        │
│ └──┘ Disabled · Permissions: 5             │
│                                              │
│ ┌──┐ Tab Group Helper          [⚙️] [🗑️]  │
│ │icon│ v3.2.1                    ✓        │
│ └──┘ Enabled · Permissions: 2              │
├─────────────────────────────────────────────┤
│ 12 extensions · 8 enabled · 4 disabled     │
└─────────────────────────────────────────────┘
```

### 2. Extension Details Modal

```
┌─────────────────────────────────────────────┐
│ Extension Details                    ✕     │
├─────────────────────────────────────────────┤
│ ┌─────┐                                    │
│ │icon │ React Developer                    │
│ └─────┘ v2.14.0 · By React Team           │
├─────────────────────────────────────────────┤
│ ID: aomjjhlgjpmk...                       │
│ Permissions:                               │
│ • tabs - Access to browser tabs           │
│ • activeTab - Access to active tab         │
│ • storage - Store data                    │
│ Homepage: https://react.dev               │
├─────────────────────────────────────────────┤
│             [Enable] [Disable] [Uninstall]  │
└─────────────────────────────────────────────┘
```

### 3. Group Management

```
┌─────────────────────────────────────────────┐
│ Group Management                    ✕     │
├─────────────────────────────────────────────┤
│ [+ New Group]                              │
│                                              │
│ 📁 Development (3 extensions)    [Edit]     │
│   ├─ React Developer                      │
│   ├─ Vue.js Snippets                      │
│   └─ GitHub Copilot                       │
│                                              │
│ 📁 Design (2 extensions)        [Edit]      │
│   ├─ ColorZilla                           │
│   └─ WhatFont                             │
│                                              │
│ 📁 Privacy (4 extensions)       [Edit]      │
│   ├─ uBlock Origin                        │
│   ├─ HTTPS Everywhere                     │
│   └─ ...                                  │
├─────────────────────────────────────────────┤
│             [Save Changes]                  │
└─────────────────────────────────────────────┘
```

### 4. Domain Rules

```
┌─────────────────────────────────────────────┐
│ Domain Rules                        ✕     │
├─────────────────────────────────────────────┤
│ [+ New Rule]                                 │
│                                              │
│ 📋 GitHub Rules                      [Edit] │
│   Pattern: github.com/*                     │
│   Action: Enable "Development" group        │
│   Priority: 1                              │
│   [✓ Enabled]                               │
│                                              │
│ 📋 Google Docs Rules                [Edit]  │
│   Pattern: docs.google.com/*                │
│   Action: Disable "Development" group       │
│   Priority: 1                               │
│   [✓ Enabled]                               │
│                                              │
│ 📋 YouTube Rules                    [Edit]  │
│   Pattern: youtube.com/*                    │
│   Action: Enable "Entertainment" group     │
│   Priority: 0                               │
│   [✓ Enabled]                               │
├─────────────────────────────────────────────┤
│ Priority: Higher rules override lower ones  │
└─────────────────────────────────────────────┘
```

### 5. Schedule Rules

```
┌─────────────────────────────────────────────┐
│ Schedule Rules                       ✕     │
├─────────────────────────────────────────────┤
│ [+ New Schedule]                             │
│                                              │
│ ⏰ Work Hours                        [Edit] │
│   Time: 09:00 - 18:00                       │
│   Repeat: Mon Tue Wed Thu Fri              │
│   Action: Enable "Development" group       │
│   Last: Today 09:00                        │
│   [✓ Enabled]                               │
│                                              │
│ ⏰ Night Mode                        [Edit] │
│   Time: 22:00 - 07:00                      │
│   Repeat: Daily                            │
│   Action: Disable all except "Privacy"     │
│   Last: Yesterday 22:00                     │
│   [✓ Enabled]                               │
│                                              │
│ ⏰ Weekend                          [Edit]  │
│   Time: 00:00 - 23:59                       │
│   Repeat: Sat Sun                          │
│   Action: Disable "Work" group              │
│   [✓ Enabled]                               │
├─────────────────────────────────────────────┤
│              [Save Changes]                  │
└─────────────────────────────────────────────┘
```

---

## Test Cases

### Unit Tests

#### Extension Management

```typescript
// src/components/extensions/__tests__/ExtensionCard.test.tsx

describe('ExtensionCard', () => {
  const mockExtension: ExtensionInfo = {
    id: 'test-id',
    name: 'Test Extension',
    description: 'A test extension',
    enabled: true,
    iconUrl: 'test-icon.png',
    version: '1.0.0',
    permissions: ['tabs', 'storage'],
    installTime: Date.now(),
    updateTime: Date.now(),
  };

  // normal: should render extension with correct icon and name
  it('normal: should render extension with correct icon and name', () => {
    render(<ExtensionCard extension={mockExtension} onToggle={mockOnToggle} />);
    expect(screen.getByText('Test Extension')).toBeInTheDocument();
    expect(screen.getByAltText('Test Extension icon')).toHaveAttribute('src', 'test-icon.png');
  });

  // normal: should show enabled status indicator
  it('normal: should show enabled status indicator', () => {
    render(<ExtensionCard extension={mockExtension} onToggle={mockOnToggle} />);
    expect(screen.getByTestId('status-indicator')).toHaveClass('enabled');
  });

  // edge: should handle disabled extension status
  it('edge: should handle disabled extension status', () => {
    const disabledExtension = { ...mockExtension, enabled: false };
    render(<ExtensionCard extension={disabledExtension} onToggle={mockOnToggle} />);
    expect(screen.getByTestId('status-indicator')).toHaveClass('disabled');
  });

  // edge: should handle missing icon gracefully
  it('edge: should handle missing icon gracefully', () => {
    const noIconExtension = { ...mockExtension, iconUrl: '' };
    render(<ExtensionCard extension={noIconExtension} onToggle={mockOnToggle} />);
    expect(screen.getByTestId('default-icon')).toBeInTheDocument();
  });

  // abnormal: should call onToggle when toggle button clicked
  it('abnormal: should call onToggle when toggle button clicked', () => {
    render(<ExtensionCard extension={mockExtension} onToggle={mockOnToggle} />);
    fireEvent.click(screen.getByRole('button', { name: /toggle/i }));
    expect(mockOnToggle).toHaveBeenCalledWith('test-id');
  });

  // abnormal: should show error state on toggle failure
  it('abnormal: should show error state on toggle failure', async () => {
    (chrome.management.setEnabled as jest.Mock).mockRejectedValue(new Error('Failed'));
    render(<ExtensionCard extension={mockExtension} onToggle={mockOnToggle} />);
    fireEvent.click(screen.getByRole('button', { name: /toggle/i }));
    await waitFor(() => {
      expect(screen.getByText('Failed to toggle')).toBeInTheDocument();
    });
  });
});
```

#### Group Management

```typescript
// src/components/groups/__tests__/GroupManager.test.tsx

describe('GroupManager', () => {
  const mockGroups: ExtensionGroup[] = [
    {
      id: 'group-1',
      name: 'Development',
      description: 'Dev tools',
      extensionIds: ['ext-1', 'ext-2'],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: 'group-2',
      name: 'Privacy',
      extensionIds: ['ext-3'],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ];

  // normal: should display all groups
  it('normal: should display all groups', () => {
    render(<GroupManager groups={mockGroups} onUpdate={mockOnUpdate} />);
    expect(screen.getByText('Development')).toBeInTheDocument();
    expect(screen.getByText('Privacy')).toBeInTheDocument();
  });

  // normal: should create new group
  it('normal: should create new group', () => {
    render(<GroupManager groups={mockGroups} onUpdate={mockOnUpdate} />);
    fireEvent.click(screen.getByText('New Group'));
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'New Group' } });
    fireEvent.click(screen.getByText('Save'));
    expect(mockOnUpdate).toHaveBeenCalled();
  });

  // edge: should handle empty groups list
  it('edge: should handle empty groups list', () => {
    render(<GroupManager groups={[]} onUpdate={mockOnUpdate} />);
    expect(screen.getByText('No groups yet')).toBeInTheDocument();
  });

  // edge: should validate group name not empty
  it('edge: should validate group name not empty', () => {
    render(<GroupManager groups={mockGroups} onUpdate={mockOnUpdate} />);
    fireEvent.click(screen.getByText('New Group'));
    fireEvent.click(screen.getByText('Save'));
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });

  // abnormal: should prevent duplicate group names
  it('abnormal: should prevent duplicate group names', () => {
    render(<GroupManager groups={mockGroups} onUpdate={mockOnUpdate} />);
    fireEvent.click(screen.getByText('New Group'));
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Development' } });
    fireEvent.click(screen.getByText('Save'));
    expect(screen.getByText('Group name already exists')).toBeInTheDocument();
  });

  // abnormal: should delete group with confirmation
  it('abnormal: should delete group with confirmation', () => {
    render(<GroupManager groups={mockGroups} onUpdate={mockOnUpdate} />);
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(screen.getByText('Delete group?')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Confirm'));
    expect(mockOnUpdate).toHaveBeenCalledWith([]);
  });
});
```

#### Domain Rule Matching

```typescript
// src/utils/__tests__/domainMatching.test.ts

describe('Domain Matching', () => {
  // normal: should match exact domain
  it('normal: should match exact domain', () => {
    const pattern = 'github.com';
    expect(matchDomain('github.com', pattern)).toBe(true);
  });

  // normal: should match subdomain
  it('normal: should match subdomain', () => {
    const pattern = 'github.com';
    expect(matchDomain('docs.github.com', pattern)).toBe(true);
    expect(matchDomain('user.github.io', pattern)).toBe(false);
  });

  // normal: should match wildcard pattern
  it('normal: should match wildcard pattern', () => {
    expect(matchDomain('github.com', '*.github.com')).toBe(true);
    expect(matchDomain('api.github.com', '*.github.com')).toBe(true);
    expect(matchDomain('github.com', '*.github.com')).toBe(false);
  });

  // normal: should handle path patterns
  it('normal: should handle path patterns', () => {
    expect(matchDomain('github.com/user/repo', 'github.com/*')).toBe(true);
    expect(matchDomain('github.com/user/repo', 'github.com/user/*')).toBe(true);
    expect(matchDomain('github.com/other/repo', 'github.com/user/*')).toBe(false);
  });

  // edge: should handle empty pattern
  it('edge: should handle empty pattern', () => {
    expect(matchDomain('github.com', '')).toBe(false);
  });

  // edge: should handle empty URL
  it('edge: should handle empty URL', () => {
    expect(matchDomain('', 'github.com')).toBe(false);
  });

  // edge: should handle special characters
  it('edge: should handle special characters in URL', () => {
    expect(matchDomain('site.com/path?query=123', 'site.com/*')).toBe(true);
  });

  // abnormal: should prioritize higher priority rules
  it('abnormal: should prioritize higher priority rules', () => {
    const rules: DomainRule[] = [
      { id: '1', name: 'Low', patterns: ['*'], priority: 1, action: 'enable', enabled: true, createdAt: 0, updatedAt: 0 },
      { id: '2', name: 'High', patterns: ['*'], priority: 10, action: 'disable', enabled: true, createdAt: 0, updatedAt: 0 },
    ];
    const result = findMatchingRule('any.com', rules);
    expect(result?.id).toBe('2');
  });

  // abnormal: should skip disabled rules
  it('abnormal: should skip disabled rules', () => {
    const rules: DomainRule[] = [
      { id: '1', name: 'Disabled', patterns: ['*'], priority: 10, action: 'enable', enabled: false, createdAt: 0, updatedAt: 0 },
    ];
    const result = findMatchingRule('any.com', rules);
    expect(result).toBeUndefined();
  });
});
```

#### Schedule Rule Execution

```typescript
// src/utils/__tests__/scheduleMatching.test.ts

describe('Schedule Matching', () => {
  // normal: should match current time within schedule
  it('normal: should match current time within schedule', () => {
    const schedule: ScheduleRule = {
      id: '1',
      name: 'Work Hours',
      timeBegin: '09:00',
      timeEnd: '18:00',
      repeatDays: [1, 2, 3, 4, 5], // Mon-Fri
      action: 'enable',
      enabled: true,
      createdAt: 0,
      updatedAt: 0,
    };
    // Test with a Wednesday at 12:00
    const mockDate = new Date('2024-01-10T12:00:00');
    expect(isTimeInSchedule(mockDate, schedule)).toBe(true);
  });

  // normal: should not match outside time range
  it('normal: should not match outside time range', () => {
    const schedule: ScheduleRule = {
      id: '1',
      name: 'Work Hours',
      timeBegin: '09:00',
      timeEnd: '18:00',
      repeatDays: [1, 2, 3, 4, 5],
      action: 'enable',
      enabled: true,
      createdAt: 0,
      updatedAt: 0,
    };
    // Test with a Wednesday at 20:00
    const mockDate = new Date('2024-01-10T20:00:00');
    expect(isTimeInSchedule(mockDate, schedule)).toBe(false);
  });

  // normal: should match specific day of week
  it('normal: should match specific day of week', () => {
    const schedule: ScheduleRule = {
      id: '1',
      name: 'Weekend',
      timeBegin: '00:00',
      timeEnd: '23:59',
      repeatDays: [0, 6], // Sun, Sat
      action: 'disable',
      enabled: true,
      createdAt: 0,
      updatedAt: 0,
    };
    // Saturday
    expect(isDayInSchedule(new Date('2024-01-06T12:00:00'), schedule)).toBe(true);
    // Wednesday
    expect(isDayInSchedule(new Date('2024-01-10T12:00:00'), schedule)).toBe(false);
  });

  // edge: should handle 24-hour schedule (all day)
  it('edge: should handle 24-hour schedule', () => {
    const schedule: ScheduleRule = {
      id: '1',
      name: 'All Day',
      timeBegin: '00:00',
      timeEnd: '23:59',
      repeatDays: [0, 1, 2, 3, 4, 5, 6],
      action: 'enable',
      enabled: true,
      createdAt: 0,
      updatedAt: 0,
    };
    expect(isTimeInSchedule(new Date('2024-01-10T03:30:00'), schedule)).toBe(true);
    expect(isTimeInSchedule(new Date('2024-01-10T23:59:59'), schedule)).toBe(true);
  });

  // edge: should handle midnight crossover
  it('edge: should handle midnight crossover', () => {
    const schedule: ScheduleRule = {
      id: '1',
      name: 'Night Mode',
      timeBegin: '22:00',
      timeEnd: '07:00',
      repeatDays: [0, 1, 2, 3, 4, 5, 6],
      action: 'disable',
      enabled: true,
      createdAt: 0,
      updatedAt: 0,
    };
    // 23:00 - should match
    expect(isTimeInSchedule(new Date('2024-01-10T23:00:00'), schedule)).toBe(true);
    // 03:00 - should match
    expect(isTimeInSchedule(new Date('2024-01-11T03:00:00'), schedule)).toBe(true);
    // 12:00 - should not match
    expect(isTimeInSchedule(new Date('2024-01-10T12:00:00'), schedule)).toBe(false);
  });

  // abnormal: should skip disabled schedules
  it('abnormal: should skip disabled schedules', () => {
    const schedule: ScheduleRule = {
      id: '1',
      name: 'Disabled',
      timeBegin: '09:00',
      timeEnd: '18:00',
      repeatDays: [1, 2, 3, 4, 5],
      action: 'enable',
      enabled: false,
      createdAt: 0,
      updatedAt: 0,
    };
    expect(isScheduleActive(schedule, new Date())).toBe(false);
  });
});
```

#### Storage Operations

```typescript
// src/stores/__tests__/storage.test.ts

describe('Storage Operations', () => {
  // normal: should save and retrieve groups
  it('normal: should save and retrieve groups', async () => {
    const groups: ExtensionGroup[] = [
      { id: '1', name: 'Test', extensionIds: [], createdAt: 0, updatedAt: 0 },
    ];
    await saveGroups(groups);
    const retrieved = await getGroups();
    expect(retrieved).toEqual(groups);
  });

  // normal: should merge with existing storage
  it('normal: should merge with existing storage', async () => {
    await saveGroups([{ id: '1', name: 'Group 1', extensionIds: [], createdAt: 0, updatedAt: 0 }]);
    await saveGroups([{ id: '2', name: 'Group 2', extensionIds: [], createdAt: 0, updatedAt: 0 }], { merge: false });
    const groups = await getGroups();
    expect(groups).toHaveLength(1);
    expect(groups[0].name).toBe('Group 2');
  });

  // edge: should handle empty storage
  it('edge: should handle empty storage', async () => {
    (chrome.storage.sync.get as jest.Mock).mockResolvedValue({});
    const groups = await getGroups();
    expect(groups).toEqual([]);
  });

  // edge: should handle corrupted data gracefully
  it('edge: should handle corrupted data gracefully', async () => {
    (chrome.storage.sync.get as jest.Mock).mockResolvedValue({ invalid: 'data' });
    const groups = await getGroups();
    expect(groups).toEqual([]);
  });

  // abnormal: should throw on storage error
  it('abnormal: should throw on storage error', async () => {
    (chrome.storage.sync.set as jest.Mock).mockRejectedValue(new Error('Quota exceeded'));
    await expect(saveGroups([])).rejects.toThrow('Quota exceeded');
  });
});
```

### Integration Tests

```typescript
// src/__tests__/extensionManager.test.tsx

describe('Extension Manager Integration', () => {
  // integration: should load extensions and apply domain rules
  it('integration: should load extensions and apply domain rules', async () => {
    const mockExtensions: ExtensionInfo[] = [
      { id: 'ext-1', name: 'Dev Tool', enabled: false, ... },
      { id: 'ext-2', name: 'Privacy Tool', enabled: true, ... },
    ];
    const mockRules: DomainRule[] = [
      { id: 'rule-1', patterns: ['github.com/*'], action: 'enable', priority: 1, enabled: true, createdAt: 0, updatedAt: 0 },
    ];

    (chrome.management.getAll as jest.Mock).mockResolvedValue(mockExtensions);
    (chrome.storage.sync.get as jest.Mock).mockImplementation((keys, callback) => {
      callback({ extension_manager_domain_rules: mockRules });
    });

    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('Dev Tool')).toBeInTheDocument();
    });
  });

  // integration: should apply schedule rules on time change
  it('integration: should apply schedule rules on time change', async () => {
    const mockSchedule: ScheduleRule = {
      id: 'schedule-1',
      name: 'Work Start',
      timeBegin: '09:00',
      timeEnd: '09:05',
      repeatDays: [1],
      action: 'enable',
      enabled: true,
      createdAt: 0,
      updatedAt: 0,
    };

    // Mock time
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-01-08T09:00:00'));

    (chrome.management.getAll as jest.Mock).mockResolvedValue([]);
    (chrome.storage.sync.get as jest.Mock).mockResolvedValue({});

    render(<App />);

    // Advance time past schedule
    jest.setSystemTime(new Date('2024-01-08T09:10:00'));

    await waitFor(() => {
      expect(chrome.management.setEnabled).toHaveBeenCalled();
    });

    jest.useRealTimers();
  });
});
```

### E2E Tests (Playwright)

```typescript
// e2e/popup.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Extension Manager Popup', () => {
  test.beforeEach(async ({ extensionId }) => {
    await context.route('chrome-extension://**/*', async (route) => {
      await route.continue();
    });
  });

  // e2e: should display all installed extensions
  test('e2e: should display all installed extensions', async ({ page }) => {
    await page.goto(`chrome-extension://${extensionId}/popup.html`);
    await expect(page.locator('.extension-card')).toHaveCount(5);
  });

  // e2e: should toggle extension on click
  test('e2e: should toggle extension on click', async ({ page }) => {
    await page.goto(`chrome-extension://${extensionId}/popup.html`);
    await page.click('.extension-card:first-child .toggle-button');
    await expect(page.locator('.extension-card:first-child')).toHaveClass(/enabled/);
  });

  // e2e: should open group management modal
  test('e2e: should open group management modal', async ({ page }) => {
    await page.goto(`chrome-extension://${extensionId}/popup.html`);
    await page.click('button:has-text("Manage Groups")');
    await expect(page.locator('.modal:has-text("Group Management")')).toBeVisible();
  });

  // e2e: should search extensions
  test('e2e: should search extensions', async ({ page }) => {
    await page.goto(`chrome-extension://${extensionId}/popup.html`);
    await page.fill('input[placeholder="Search extensions"]', 'React');
    await expect(page.locator('.extension-card')).toHaveCount(1);
    await expect(page.locator('.extension-card').first()).toContainText('React');
  });
});
```

---

## Error Handling Strategy

### Error Categories

| Category | Handler | Fallback |
|----------|---------|----------|
| Chrome API errors | `chrome.runtime.lastError` | Show toast notification |
| Storage quota exceeded | QuotaExceededError | Notify user, skip save |
| Extension not found | ID validation | Remove from cache |
| Rule pattern invalid | Regex validation | Show error, don't save |
| Network (if applicable) | Online status check | Queue actions |

### Error Boundaries

```typescript
// src/components/ErrorBoundary.tsx

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Extension Manager Error:', error, errorInfo);
    // Report to analytics if available
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <DefaultErrorView />;
    }
    return this.props.children;
  }
}
```

---

## Performance Considerations

1. **Lazy Loading**: Load heavy components on demand
2. **Debounced Search**: 300ms debounce for search input
3. **Virtual List**: For extensions > 100 items
4. **Cache Management**: Refresh extension list on focus
5. **Background Optimization**: Use chrome.idle API
