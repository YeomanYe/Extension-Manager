# 撤销与反撤销功能设计

## 1. 概述

本文档描述 Chrome 扩展管理器中撤销（Undo）与反撤销（Redo）功能的设计方案，支持对扩展的禁用/启用操作进行撤销和反撤销，并支持基于组别的批量操作。

### 1.1 功能目标

- 单个扩展的禁用/启用撤销
- 组别的批量禁用/启用撤销
- 键盘快捷键支持（Ctrl+Z / Ctrl+Shift+Z）
- 界面撤销/反撤销入口
- 历史记录持久化

### 1.2 核心概念

| 概念 | 说明 |
|------|------|
| **undoStack** | 已执行操作的记录栈，用于撤销 |
| **redoStack** | 已撤销操作的记录栈，用于反撤销 |
| **Batch** | 将多个相关操作组合为一个撤销单元 |
| **HistoryEntry** | 单个操作记录，包含前后状态 |

---

## 2. 类型定义

### 2.1 操作类型与目标

```typescript
// 操作类型
enum ActionType {
  ENABLE_EXTENSION, DISABLE_EXTENSION,
  ENABLE_GROUP, DISABLE_GROUP
}

// 操作目标
enum TargetType { EXTENSION, GROUP }
```

### 2.2 历史记录结构

```
HistoryEntry
├── id              // 唯一标识
├── type            // 操作类型
├── targetType      // 扩展或组别
├── targetId        // 目标ID
├── previousState   // 操作前状态
├── newState        // 操作后状态
├── timestamp       // 时间戳
└── affectedExtensionIds?  // 组操作时受影响的扩展列表

BatchEntry
├── id              // 批次ID
├── name            // 批次名称
├── entries         // 操作列表
├── startTime       // 开始时间
└── endTime         // 结束时间
```

---

## 3. Store 设计思路

### 3.1 核心状态

```typescript
interface HistoryState {
  undoStack: BatchEntry[];   // 撤销栈
  redoStack: BatchEntry[];   // 反撤销栈
  currentBatch?: BatchEntry;  // 当前进行中的批次
  maxHistorySize: number;     // 最大记录数（默认50）
}
```

### 3.2 核心方法

| 方法 | 功能 |
|------|------|
| `record(entry)` | 记录单个操作，自动完成批次 |
| `startBatch(name)` | 开始一个批次 |
| `endBatch()` | 结束当前批次 |
| `undo(request?)` | 执行撤销，返回要撤销的批次 |
| `redo(request?)` | 执行反撤销，返回要反撤销的批次 |
| `clear()` | 清空所有历史记录 |

### 3.3 设计要点

**记录策略**：
- 单个操作自动创建新批次
- 批量操作使用 `startBatch`/`endBatch` 包裹
- 新操作自动清除 redoStack（与标准撤销行为一致）

**撤销流程**：
```
undoStack.pop() → redoStack.push() → 执行状态回滚
```

**反撤销流程**：
```
redoStack.shift() → undoStack.push() → 执行状态恢复
```

---

## 4. 与现有 Store 集成

### 4.1 扩展 Store 集成思路

```
toggleExtension 调用流程：
1. 获取扩展当前状态
2. 调用 historyStore.recordExtensionChange() 记录变更
3. 调用 chrome.management.setEnabled() 执行实际变更
4. 更新本地 extensions 状态
```

### 4.2 组别 Store 集成思路

```
toggleGroup 调用流程：
1. 获取组别信息及包含的扩展列表
2. 调用 historyStore.recordGroupChange() 记录变更
3. 遍历组内扩展，调用 chrome.management.setEnabled()
4. 更新本地 groups 状态
```

**关键点**：组操作记录时需保存所有受影响的扩展ID列表，以便撤销时能够完整恢复。

---

## 5. 组件设计

### 5.1 UndoRedoToolbar

- **撤销按钮**：调用 `undo()`，根据 `canUndo` 状态启用/禁用
- **反撤销按钮**：调用 `redo()`，根据 `canRedo` 状态启用/禁用
- **悬停提示**：显示最近的操作描述

### 5.2 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl + Z` | 撤销 |
| `Ctrl + Shift + Z` 或 `Ctrl + Y` | 反撤销 |

### 5.3 HistoryPanel（可选）

- 展示撤销/反撤销历史列表
- 支持跳转到指定历史记录
- 提供清空历史功能

---

## 6. 存储设计

### 6.1 持久化数据

```typescript
{
  undoStack: [...],
  redoStack: [...],
  maxHistorySize: 50
}
```

### 6.2 存储限制

| 限制项 | 默认值 |
|--------|--------|
| 最大批次数量 | 50 |
| 单批次最大操作数 | 100 |
| 历史记录保留时间 | 7天（可选） |

---

## 7. 批量操作设计

### 7.1 使用模式

```typescript
// 开始批量操作
historyStore.startBatch('禁用社交媒体组');

// 执行多个相关操作
await toggleExtension('ext-1', false);
await toggleExtension('ext-2', false);
await toggleExtension('ext-3', false);

// 结束 - 所有操作作为一个撤销单元
historyStore.endBatch();
```

### 7.2 设计要点

- 批量操作应具有原子性：要么全部成功，要么保持原状
- 批次名称应清晰描述操作意图
- 支持撤销到指定历史节点

---

## 8. API 速查

### 8.1 Store 方法

| 方法 | 说明 |
|------|------|
| `canUndo` | 是否可以撤销 |
| `canRedo` | 是否可以反撤销 |
| `getUndoDescriptions()` | 获取撤销历史描述 |
| `getRedoDescriptions()` | 获取反撤销历史描述 |

### 8.2 类型枚举

| ActionType | 说明 |
|------------|------|
| `ENABLE_EXTENSION` | 启用扩展 |
| `DISABLE_EXTENSION` | 禁用扩展 |
| `ENABLE_GROUP` | 启用组别 |
| `DISABLE_GROUP` | 禁用组别 |

---

## 9. 最佳实践

### 9.1 操作记录时机

- **先记录后执行**：在调用 Chrome API 之前记录操作
- **错误回滚**：操作失败时从历史记录中移除对应条目
- **乐观更新**：本地状态立即更新，确保 UI 响应

### 9.2 性能考虑

- 大量操作时分批处理，避免阻塞
- 历史记录限制数量，防止存储溢出
- 使用 JSON 持久化，避免存储对象引用

---

## 10. 未来扩展

- **时间线视图**：可视化历史操作时间线
- **选择性撤销**：撤销批次中的单个操作
- **云端同步**：跨设备同步历史记录
- **操作搜索**：快速定位历史操作
