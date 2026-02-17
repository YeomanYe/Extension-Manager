# Store and Hook 测试实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 为项目的 5 个 Store 和 3 个 Hook 添加测试覆盖，包括功能测试和集成测试

**Architecture:** 使用 Vitest + @testing-library/react 测试 Zustand stores 和自定义 hooks。Store 测试使用 vitest 的 create() 方法创建独立测试实例。

**Tech Stack:** Vitest, @testing-library/react, @testing-library/jest-dom

---

## 文件结构

```
src/
├── stores/
│   ├── __tests__/
│   │   ├── useExtensionStore.test.ts
│   │   ├── useGroupStore.test.ts
│   │   ├── useHistoryStore.test.ts
│   │   ├── useRuleStore.test.ts
│   │   └── useSettingsStore.test.ts
├── hooks/
│   ├── __tests__/
│   │   ├── useClickOutside.test.ts
│   │   ├── useDebounce.test.ts
│   │   └── useKeyboard.test.ts
```

---

## Task 1: 创建测试目录结构

**Files:**
- Create: `src/stores/__tests__/.gitkeep`
- Create: `src/hooks/__tests__/.gitkeep`

**Step 1: 创建目录**

Run: `mkdir -p src/stores/__tests__ src/hooks/__tests__`

---

## Task 2: useSettingsStore 测试

**Files:**
- Test: `src/stores/__tests__/useSettingsStore.test.ts`

**Step 1: 编写测试文件**

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { useSettingsStore } from '../useSettingsStore';

describe('useSettingsStore', () => {
  beforeEach(() => {
    // Reset store to default state
    useSettingsStore.setState({ settings: useSettingsStore.getState().settings });
  });

  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should have default settings', () => {
      const { settings } = useSettingsStore.getState();
      expect(settings.theme).toBe('dark');
      expect(settings.showBadge).toBe(true);
      expect(settings.autoGroupUpdates).toBe(true);
      expect(settings.notifications).toBe(true);
    });

    it('normal: should update settings', () => {
      useSettingsStore.getState().updateSettings({ theme: 'light' });
      expect(useSettingsStore.getState().settings.theme).toBe('light');
    });

    it('normal: should update multiple settings at once', () => {
      useSettingsStore.getState().updateSettings({
        theme: 'light',
        showBadge: false,
      });
      const { settings } = useSettingsStore.getState();
      expect(settings.theme).toBe('light');
      expect(settings.showBadge).toBe(false);
    });

    it('edge: should reset settings to default', () => {
      useSettingsStore.getState().updateSettings({ theme: 'light' });
      useSettingsStore.getState().resetSettings();
      expect(useSettingsStore.getState().settings.theme).toBe('dark');
    });
  });
});
```

**Step 2: 运行测试验证**

Run: `pnpm test src/stores/__tests__/useSettingsStore.test.ts`
Expected: PASS

---

## Task 3: useExtensionStore 测试

**Files:**
- Test: `src/stores/__tests__/useExtensionStore.test.ts`

**Step 1: 编写测试文件**

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useExtensionStore, type ExtensionStore } from '../useExtensionStore';
import type { ExtensionInfo } from '../../types';

const createMockExtension = (overrides: Partial<ExtensionInfo> = {}): ExtensionInfo => ({
  id: 'ext-1',
  name: 'Test Extension',
  description: 'Test description',
  enabled: true,
  version: '1.0.0',
  permissions: [],
  installTime: Date.now(),
  updateTime: Date.now(),
  ...overrides,
});

describe('useExtensionStore', () => {
  beforeEach(() => {
    useExtensionStore.setState({
      extensions: [],
      isLoading: false,
      error: null,
    });
  });

  describe('Unit Tests', () => {
    it('normal: should have empty initial state', () => {
      const { extensions, isLoading, error } = useExtensionStore.getState();
      expect(extensions).toEqual([]);
      expect(isLoading).toBe(false);
      expect(error).toBeNull();
    });

    it('normal: should set extensions', () => {
      const mockExtensions = [createMockExtension(), createMockExtension({ id: 'ext-2' })];
      useExtensionStore.getState().setExtensions(mockExtensions);
      expect(useExtensionStore.getState().extensions).toHaveLength(2);
    });

    it('normal: should add extension', () => {
      const extension = createMockExtension();
      useExtensionStore.getState().addExtension(extension);
      expect(useExtensionStore.getState().extensions).toHaveLength(1);
      expect(useExtensionStore.getState().extensions[0]).toEqual(extension);
    });

    it('normal: should toggle extension', () => {
      const extension = createMockExtension({ enabled: true });
      useExtensionStore.setState({ extensions: [extension] });

      useExtensionStore.getState().toggleExtension('ext-1', false);
      expect(useExtensionStore.getState().extensions[0].enabled).toBe(false);

      useExtensionStore.getState().toggleExtension('ext-1', true);
      expect(useExtensionStore.getState().extensions[0].enabled).toBe(true);
    });

    it('normal: should update extension', () => {
      const extension = createMockExtension();
      useExtensionStore.setState({ extensions: [extension] });

      useExtensionStore.getState().updateExtension('ext-1', { name: 'Updated Name' });
      expect(useExtensionStore.getState().extensions[0].name).toBe('Updated Name');
    });

    it('normal: should uninstall extension', () => {
      const extension = createMockExtension();
      useExtensionStore.setState({ extensions: [extension] });

      useExtensionStore.getState().uninstallExtension('ext-1');
      expect(useExtensionStore.getState().extensions).toHaveLength(0);
    });

    it('edge: should handle bulk enable', () => {
      const extensions = [
        createMockExtension({ id: 'ext-1', enabled: false }),
        createMockExtension({ id: 'ext-2', enabled: false }),
        createMockExtension({ id: 'ext-3', enabled: true }),
      ];
      useExtensionStore.setState({ extensions });

      useExtensionStore.getState().bulkEnable(['ext-1', 'ext-2']);
      const result = useExtensionStore.getState().extensions;
      expect(result[0].enabled).toBe(true);
      expect(result[1].enabled).toBe(true);
      expect(result[2].enabled).toBe(true); // unchanged
    });

    it('edge: should handle bulk disable', () => {
      const extensions = [
        createMockExtension({ id: 'ext-1', enabled: true }),
        createMockExtension({ id: 'ext-2', enabled: true }),
      ];
      useExtensionStore.setState({ extensions });

      useExtensionStore.getState().bulkDisable(['ext-1']);
      const result = useExtensionStore.getState().extensions;
      expect(result[0].enabled).toBe(false);
      expect(result[1].enabled).toBe(true); // unchanged
    });

    it('abnormal: should handle toggle non-existent extension', () => {
      useExtensionStore.getState().toggleExtension('non-existent', false);
      expect(useExtensionStore.getState().extensions).toEqual([]);
    });
  });
});
```

**Step 2: 运行测试验证**

Run: `pnpm test src/stores/__tests__/useExtensionStore.test.ts`
Expected: PASS

---

## Task 4: useGroupStore 测试

**Files:**
- Test: `src/stores/__tests__/useGroupStore.test.ts`

**Step 1: 编写测试文件**

测试内容包括：
- addGroup: 添加分组
- updateGroup: 更新分组
- deleteGroup: 删除分组
- toggleGroup: 切换分组状态
- addExtensionToGroup: 添加扩展到分组
- removeExtensionFromGroup: 从分组移除扩展
- bulkEnable/bulkDisable: 批量操作

---

## Task 5: useRuleStore 测试

**Files:**
- Test: `src/stores/__tests__/useRuleStore.test.ts`

**Step 1: 编写测试文件**

测试内容包括：
- addDomainRule/updateDomainRule/deleteDomainRule/toggleDomainRule
- addScheduleRule/updateScheduleRule/deleteScheduleRule/toggleScheduleRule
- getAllRules: 获取所有规则
- toggleRule/deleteRule: 通用方法

---

## Task 6: useHistoryStore 测试

**Files:**
- Test: `src/stores/__tests__/useHistoryStore.test.ts`

**Step 1: 编写测试文件**

测试内容包括：
- record: 记录操作
- startBatch/endBatch/cancelBatch: 批量操作
- undo/redo: 撤销重做
- clear: 清除历史
- canUndo/canRedo: 状态检查

---

## Task 7: 集成测试 - Store 交互

**Files:**
- Test: `src/stores/__tests__/integration.test.ts`

**Step 1: 编写集成测试**

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { useExtensionStore } from '../useExtensionStore';
import { useGroupStore } from '../useGroupStore';
import { useHistoryStore } from '../useHistoryStore';

describe('Store Integration Tests', () => {
  beforeEach(() => {
    useExtensionStore.setState({ extensions: [], isLoading: false, error: null });
    useGroupStore.setState({ groups: [], isLoading: false, error: null });
    useHistoryStore.getState().clear();
  });

  it('normal: GroupStore should sync with ExtensionStore', () => {
    // Add extension
    useExtensionStore.getState().addExtension({
      id: 'ext-1',
      name: 'Test',
      description: '',
      enabled: true,
      version: '1.0.0',
      permissions: [],
      installTime: Date.now(),
      updateTime: Date.now(),
    });

    // Add group with extension
    const group = useGroupStore.getState().addGroup({
      name: 'Test Group',
      extensionIds: ['ext-1'],
    });

    expect(group.extensionIds).toContain('ext-1');
  });
});
```

---

## Task 8: useDebounce Hook 测试

**Files:**
- Test: `src/hooks/__tests__/useDebounce.test.ts`

**Step 1: 编写测试文件**

```typescript
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Unit Tests', () => {
    it('normal: should return initial value immediately', () => {
      const { result } = renderHook(() => useDebounce('initial', 500));
      expect(result.current).toBe('initial');
    });

    it('normal: should update value after delay', () => {
      const { result, rerender } = renderHook(
        ({ value, delay }) => useDebounce(value, delay),
        { initialProps: { value: 'initial', delay: 500 } }
      );

      expect(result.current).toBe('initial');

      rerender({ value: 'updated', delay: 500 });
      expect(result.current).toBe('initial');

      vi.advanceTimersByTime(500);
      expect(result.current).toBe('updated');
    });

    it('edge: should handle delay of 0', () => {
      const { result, rerender } = renderHook(
        ({ value, delay }) => useDebounce(value, delay),
        { initialProps: { value: 'initial', delay: 0 } }
      );

      expect(result.current).toBe('initial');

      rerender({ value: 'updated', delay: 0 });
      expect(result.current).toBe('updated');
    });
  });
});
```

---

## Task 9: useClickOutside Hook 测试

**Files:**
- Test: `src/hooks/__tests__/useClickOutside.test.ts`

**Step 1: 编写测试文件**

测试内容包括：
- 正常点击外部触发回调
- 点击内部不触发回调
- enabled=true/false 状态
- useClickOutsideToggle 组件的 toggle 功能

---

## Task 10: useKeyboard Hook 测试

**Files:**
- Test: `src/hooks/__tests__/useKeyboard.test.ts`

**Step 1: 编写测试文件**

测试内容包括：
- 简单按键匹配
- 组合键 (ctrl+key, shift+key)
- enabled 状态控制
- preventDefault 选项

---

## Task 11: 运行所有测试并验证

**Step 1: 运行完整测试套件**

Run: `pnpm test`
Expected: All tests pass (~190 tests total)

---

## Task 12: 提交更改

**Step 1: 提交**

```bash
git add src/stores/__tests__/ src/hooks/__tests__/
git commit -m "test: add Store and Hook tests

- Add tests for 5 stores (Extension, Group, History, Rule, Settings)
- Add tests for 3 hooks (useClickOutside, useDebounce, useKeyboard)
- Add integration tests for store interactions
- Total: ~190 tests"
```
