# Store and Hook 测试设计文档

## 概述

为 extension-manager 项目添加 Store 和 Hook 的测试覆盖，包括功能测试和集成测试。

## 测试范围

### Stores (5个)

| Store | 文件 | 用途 |
|-------|------|------|
| useExtensionStore | src/stores/useExtensionStore.ts | 扩展的 CRUD、启用/禁用状态 |
| useGroupStore | src/stores/useGroupStore.ts | 分组的 CRUD、成员管理 |
| useHistoryStore | src/stores/useHistoryStore.ts | Undo/Redo 状态管理 |
| useRuleStore | src/stores/useRuleStore.ts | 规则的 CRUD、优先级排序 |
| useSettingsStore | src/stores/useSettingsStore.ts | 设置项的读写 |

### Hooks (3个)

| Hook | 文件 | 用途 |
|------|------|------|
| useClickOutside | src/hooks/useClickOutside.ts | 点击外部检测 |
| useDebounce | src/hooks/useDebounce.ts | 防抖值计算 |
| useKeyboard | src/hooks/useKeyboard.ts | 键盘事件处理 |

## 测试策略

### 功能正确性测试

每个 Store/Hook 包含：
- 基本 CRUD 操作测试
- 状态初始化测试
- 边界条件测试（空数据、重复数据）
- 错误处理测试

### 集成测试

- RuleStore 与 ExtensionStore 的联动
- GroupStore 与 ExtensionStore 的联动
- HistoryStore 与其他 Store 的 Undo/Redo 联动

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

## 预估测试数量

| 类型 | 数量 |
|------|------|
| Store 单元测试 | ~50 个 |
| Hook 测试 | ~25 个 |
| 集成测试 | ~5 个 |
| **总计** | **~80 个** |

## 测试方法

- 使用 Vitest + @testing-library/react
- 使用 vitest 提供的 create() 方法测试 Zustand stores
- Hook 测试使用 @testing-library/react-hooks 或自定义 render
- 不需要快照测试（纯逻辑测试）
