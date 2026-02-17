# Chrome 扩展管理器 - 模块文档

## 模块概述

本项目采用模块化设计，主要分为以下核心模块：

1. **background 模块** - Service Worker，处理后台任务
2. **popup 模块** - 弹窗 UI，主交互界面
3. **options 模块** - 设置页面，高级配置
4. **content-script 模块** - 注入脚本，域名检测
5. **components 模块** - 共享组件库
6. **stores 模块** - 状态管理
7. **utils 模块** - 工具函数
8. **hooks 模块** - 自定义 Hooks

---

## 1. Background 模块

### 功能描述
- 处理定时任务调度
- 监听 Chrome 事件
- 执行域名规则匹配
- 管理扩展状态变更

### 目录结构
```
background/
├── index.ts           # 入口文件
├── alarm.ts          # 定时任务处理
├── events.ts         # 事件监听
└── rules.ts          # 规则执行
```

### 核心职责

#### 1.1 定时任务调度
- 使用 `chrome.alarms` API 创建定时任务
- 根据 ScheduleRule 生成定时器
- 定时触发扩展状态变更

#### 1.2 事件监听
- 监听扩展安装/卸载事件
- 监听扩展启用/禁用事件
- 监听标签页 URL 变化

#### 1.3 规则执行
- 执行定时规则
- 执行域名规则
- 处理规则冲突（优先级机制）

---

## 2. Popup 模块

### 功能描述
- 扩展列表主界面
- 快速搜索和筛选
- 分组切换
- 快捷操作入口

### 目录结构
```
popup/
├── index.tsx          # 入口组件
├── App.tsx           # 主应用组件
├── components/       # 弹窗专用组件
│   ├── Header.tsx    # 头部（搜索、设置入口）
│   ├── ExtensionList.tsx  # 扩展列表
│   ├── ExtensionCard.tsx  # 扩展卡片
│   └── Footer.tsx    # 底部统计
└── hooks/            # 弹窗专用 Hooks
```

### 组件说明

#### Header
- 搜索框组件
- 分组筛选下拉框
- 设置按钮入口
- 主题切换按钮

#### ExtensionList
- 扩展列表容器
- 支持网格/列表视图切换
- 按分组筛选
- 滚动加载更多

#### ExtensionCard
- 单个扩展信息展示
- 启用/禁用切换按钮
- 操作菜单（详情、卸载）
- 状态指示器

---

## 3. Options 模块

### 功能描述
- 全面的设置配置
- 分组管理（创建/编辑/删除）
- 域名规则管理
- 定时规则管理
- 导入/导出配置
- 键盘快捷键设置

### 目录结构
```
options/
├── index.tsx          # 入口组件
├── App.tsx           # 主应用组件
├── pages/            # 设置页面
│   ├── General.tsx   # 通用设置
│   ├── Groups.tsx    # 分组管理
│   ├── DomainRules.tsx  # 域名规则
│   ├── Schedule.tsx # 定时规则
│   └── Shortcuts.tsx # 快捷键设置
└── components/       # 设置页面专用组件
```

### 页面说明

#### Groups 页面
- 分组列表展示
- 新建分组表单
- 编辑分组对话框
- 拖拽排序
- 批量操作

#### DomainRules 页面
- 规则列表
- 新建规则表单
- 规则优先级调整
- 规则启用/禁用

#### Schedule 页面
- 定时规则列表
- 新建定时规则
- 时间选择器
- 重复日期选择
- 触发历史查看

---

## 4. Content Script 模块

### 功能描述
- 注入到用户网页
- 监听 URL 变化
- 向 background 发送消息
- 检测当前域名

### 目录结构
```
content-script/
├── index.ts           # 入口文件
├── observer.ts       # URL 变化观察者
└── messenger.ts      # 消息发送器
```

### 工作流程

1. 页面加载时获取当前 URL
2. 使用 MutationObserver 监听 URL 变化
3. 检测到 URL 变化后发送消息到 background
4. background 执行域名规则匹配
5. background 调整扩展状态

---

## 5. Components 模块

### 目录结构

```
components/
├── ui/                    # 基础 UI 组件
│   ├── Button.tsx         # 按钮
│   ├── Input.tsx         # 输入框
│   ├── Select.tsx        # 下拉选择
│   ├── Modal.tsx         # 模态框
│   ├── Switch.tsx        # 开关
│   ├── Checkbox.tsx      # 复选框
│   ├── Badge.tsx         # 徽章
│   ├── Tooltip.tsx       # 提示
│   └── Dropdown.tsx      # 下拉菜单
├── extensions/            # 扩展管理组件
│   ├── ExtensionCard.tsx
│   ├── ExtensionList.tsx
│   ├── ExtensionDetails.tsx
│   └── ExtensionActions.tsx
├── groups/                # 分组管理组件
│   ├── GroupCard.tsx
│   ├── GroupList.tsx
│   ├── GroupForm.tsx
│   └── GroupMemberSelect.tsx
├── rules/                 # 规则管理组件
│   ├── DomainRuleCard.tsx
│   ├── DomainRuleForm.tsx
│   ├── RulePriority.tsx
│   └── RuleEnabledToggle.tsx
└── schedule/             # 定时任务组件
    ├── ScheduleCard.tsx
    ├── ScheduleForm.tsx
    ├── TimePicker.tsx
    ├── DaySelector.tsx
    └── TriggerHistory.tsx
```

### UI 组件规范

所有基础 UI 组件遵循以下规范：

```typescript
// 组件Props 接口示例
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

// 样式使用 Emotion CSS-in-JS
const StyledButton = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.2s ease;
  /* ... 更多样式 */
`;
```

---

## 6. Stores 模块

### 目录结构

```
stores/
├── index.ts              # store 入口
├── useExtensionStore.ts  # 扩展状态
├── useGroupStore.ts     # 分组状态
├── useRuleStore.ts      # 规则状态
├── useSettingsStore.ts  # 设置状态
├── useScheduleStore.ts # 定时状态
└── useHistoryStore.ts  # 历史记录（撤销/反撤销）
```

### Store 设计模式

采用 Zustand 进行状态管理，每个模块对应一个 store：

```typescript
// useExtensionStore.ts 示例
import { create } from 'zustand';
import { ExtensionInfo } from '@/types';

interface ExtensionStore {
  extensions: ExtensionInfo[];
  isLoading: boolean;
  error: string | null;
  fetchExtensions: () => Promise<void>;
  toggleExtension: (id: string, enabled: boolean) => Promise<void>;
  uninstallExtension: (id: string) => Promise<void>;
}

export const useExtensionStore = create<ExtensionStore>((set, get) => ({
  extensions: [],
  isLoading: false,
  error: null,

  fetchExtensions: async () => {
    set({ isLoading: true });
    try {
      const extensions = await chrome.management.getAll();
      set({ extensions, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  toggleExtension: async (id, enabled) => {
    await chrome.management.setEnabled(id, enabled);
    // 更新本地状态
    set((state) => ({
      extensions: state.extensions.map((ext) =>
        ext.id === id ? { ...ext, enabled } : ext
      ),
    }));
  },

  uninstallExtension: async (id) => {
    await chrome.management.uninstall(id);
    // 从本地状态移除
    set((state) => ({
      extensions: state.extensions.filter((ext) => ext.id !== id),
    }));
  },
}));
```

---

## 7. Utils 模块

### 目录结构

```
utils/
├── index.ts              # 工具入口
├── generateId.ts         # ID 生成
└── formatRelativeTime.ts # 相对时间格式化
```

### 核心工具函数

#### ID 生成

```typescript
// generateId.ts
export const generateId = (prefix?: string): string => {
  const id = Math.random().toString(36).substr(2, 9);
  return prefix ? `${prefix}${id}` : id;
};
```

#### 相对时间格式化

```typescript
// formatRelativeTime.ts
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
```

---

## 8. Hooks 模块

### 目录结构

```
hooks/
├── index.ts              # Hooks 入口
├── useExtensions.ts      # 扩展相关 Hook
├── useGroups.ts          # 分组相关 Hook
├── useRules.ts           # 规则相关 Hook
├── useDebounce.ts        # 防抖 Hook
├── useLocalStorage.ts    # 本地存储 Hook
└── useKeyboard.ts        # 键盘快捷键 Hook
```

### 自定义 Hook 示例

```typescript
// useDebounce.ts
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// useKeyboard.ts
export function useKeyboardShortcut(
  key: string,
  callback: () => void,
  modifiers: { ctrl?: boolean; shift?: boolean; alt?: boolean } = {}
) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === key.toLowerCase()) {
        if (modifiers.ctrl && !e.ctrlKey) return;
        if (modifiers.shift && !e.shiftKey) return;
        if (modifiers.alt && !e.altKey) return;

        e.preventDefault();
        callback();
      }
    };

    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [key, callback, modifiers]);
}
```

---

## 9. History Store（历史记录）

### 功能描述
- 管理撤销（Undo）与反撤销（Redo）操作
- 支持单个扩展的禁用/启用撤销
- 支持组别的批量撤销/反撤销
- 持久化历史记录到 Chrome Storage

### 目录结构

```
stores/
└── useHistoryStore.ts   # 历史记录状态管理
```

### 类型定义

```typescript
// src/types/history.ts

export enum ActionType {
  ENABLE_EXTENSION = 'enable_extension',
  DISABLE_EXTENSION = 'disable_extension',
  ENABLE_GROUP = 'enable_group',
  DISABLE_GROUP = 'disable_group',
  BATCH = 'batch',
}

export enum TargetType {
  EXTENSION = 'extension',
  GROUP = 'group',
}

export interface HistoryEntry {
  id: string;
  type: ActionType;
  targetType: TargetType;
  targetId: string;
  previousState: boolean;
  newState: boolean;
  timestamp: number;
  affectedExtensionIds?: string[];
  description?: string;
}

export interface BatchEntry {
  id: string;
  name: string;
  entries: HistoryEntry[];
  startTime: number;
  endTime: number;
}
```

### Store API

```typescript
interface HistoryStore {
  // 核心操作
  record: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => HistoryEntry;
  startBatch: (name: string) => string;
  endBatch: () => BatchEntry | null;
  undo: (request?: UndoRequest) => BatchEntry[];
  redo: (request?: RedoRequest) => BatchEntry[];
  clear: () => void;

  // 状态查询
  canUndo: boolean;
  canRedo: boolean;
  undoStack: BatchEntry[];
  redoStack: BatchEntry[];
}
```

### 使用示例

```typescript
// 单个扩展操作记录
const entry = useHistoryStore.getState().recordExtensionChange(
  'ext-123',
  true,  // previous
  false  // new
);

// 组别批量操作
useHistoryStore.getState().startBatch('禁用社交媒体组');
// ... 执行多个操作
useHistoryStore.getState().endBatch();

// 撤销
const { undo } = useHistoryStore.getState();
undo();
```

详细设计请参考 [撤销与反撤销功能设计](../undo-redo.md) 文档。

---

## 模块间依赖关系

```
┌─────────────────────────────────────────────────────┐
│                    Popup                            │
│              (用户主交互界面)                         │
└──────────────┬──────────────┬──────────────────────┘
               │              │
     ┌─────────▼─────────┐    │
     │   Components      │    │
     │   (UI 组件库)      │    │
     └─────────┬─────────┘    │
               │              │
     ┌─────────▼─────────┐    │
     │     Stores         │◄───┤
     │   (状态管理)        │    │
     └─────────┬─────────┘    │
               │              │
┌──────────────┼──────────────┼──────────────┐
│              │              │              │
│  Background  │   Options    │ Content Script
│ (后台服务)    │  (设置页面)   │ (注入脚本)    │
└──────────────┴──────────────┴──────────────┘
               │
               ▼
         ┌──────────┐
         │  Utils   │
         │ (工具函数) │
         └──────────┘
```

---

## 开发命令

```bash
# 安装依赖
pnpm install

# 开发服务器
pnpm dev

# 生产构建
pnpm build

# 代码检查
pnpm lint

# 类型检查
pnpm type-check

# 运行测试
pnpm test
```
