# Chrome 扩展管理器 - 测试文档

## 1. 测试概述

本文档描述 Chrome 扩展管理器的测试策略、测试框架和测试用例规范。

### 1.1 测试目标

- 确保核心功能的正确性和稳定性
- 防止功能退化（Regression）
- 提高代码质量和可维护性
- 支持持续集成/持续部署（CI/CD）

### 1.2 测试框架

| 框架 | 用途 |
|-----|------|
| **Vitest** | 单元测试和集成测试 |
| **Testing Library** | React 组件测试 |
| **Vitest Snapshot** | 快照测试 |

---

## 2. 测试目录结构

```
src/
├── components/
│   └── ui/
│       └── __tests__/              # UI 组件测试
│           ├── Button.test.tsx
│           ├── Button.test.tsx.snap
│           ├── ToggleSwitch.test.tsx
│           ├── Toast.test.tsx
│           ├── Input.test.tsx
│           ├── FilterTabs.test.tsx
│           └── StatusDot.test.tsx
├── stores/                          # Store 测试
├── utils/                          # 工具函数测试
└── test/
    └── setup.ts                    # 测试环境配置
```

---

## 3. 测试分类

### 3.1 单元测试（Unit Tests）

针对单个函数、组件或模块的测试。

**测试文件命名**：`*.test.ts` 或 `*.test.tsx`

**示例**（Button 组件）：

```typescript
// src/components/ui/__tests__/Button.test.tsx

describe('Button', () => {
  // 正常情况测试
  it('normal: should render button with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  // 边界情况测试
  it('edge: should be disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  // 异常情况测试
  it('abnormal: should not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Disabled</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });
});
```

### 3.2 快照测试（Snapshot Tests）

通过比较组件渲染输出来检测意外变化。

**测试文件命名**：`*.snap`

```typescript
describe('Snapshot Tests', () => {
  it('normal: should match snapshot for primary button', () => {
    const { container } = render(<Button variant="primary">Primary Button</Button>);
    expect(container.firstChild).toMatchSnapshot();
  });
});
```

### 3.3 集成测试（Integration Tests）

测试多个模块之间的交互。

---

## 4. 测试用例编写规范

### 4.1 测试分类标签

| 标签 | 说明 | 适用场景 |
|-----|------|---------|
| `normal` | 正常情况 | 常规输入、常规操作 |
| `edge` | 边界情况 | 边界值、临界状态 |
| `abnormal` | 异常情况 | 错误输入、异常行为 |

### 4.2 测试用例命名规范

```
it('{分类}: {测试场景} + {预期结果}', () => { ... })
```

**示例**：

```typescript
it('normal: should render button with children', () => { ... });
it('edge: should be disabled when disabled prop is true', () => { ... });
it('abnormal: should not call onClick when disabled', () => { ... });
```

### 4.3 测试分组

使用 `describe` 块对测试进行分组：

```typescript
describe('Button', () => {
  describe('Unit Tests', () => { ... });
  describe('Snapshot Tests', () => { ... });
});
```

---

## 5. 现有测试覆盖

### 5.1 UI 组件测试

| 组件 | 测试类型 | 状态 |
|-----|---------|------|
| Button | 单元测试 + 快照测试 | ✅ 已实现 |
| IconButton | 单元测试 + 快照测试 | ✅ 已实现 |
| ToggleSwitch | 单元测试 + 快照测试 | ✅ 已实现 |
| Toast | 单元测试 + 快照测试 | ✅ 已实现 |
| Input | 单元测试 + 快照测试 | ✅ 已实现 |
| FilterTabs | 单元测试 + 快照测试 | ✅ 已实现 |
| StatusDot | 单元测试 + 快照测试 | ✅ 已实现 |

### 5.2 测试用例统计

```
src/components/ui/__tests__/
├── Button.test.tsx           # 12 个测试用例
├── ToggleSwitch.test.tsx    # 6 个测试用例
├── Toast.test.tsx           # 5 个测试用例
├── Input.test.tsx           # 8 个测试用例
├── FilterTabs.test.tsx      # 5 个测试用例
└── StatusDot.test.tsx      # 4 个测试用例
```

---

## 6. 测试环境配置

### 6.1 Vitest 配置

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

### 6.2 测试设置

```typescript
// src/test/setup.ts
import '@testing-library/jest-dom';

// Mock chrome API
vi.mock('chrome', () => ({
  runtime: {
    lastError: null,
  },
  storage: {
    sync: {
      get: vi.fn(),
      set: vi.fn(),
    },
    local: {
      get: vi.fn(),
      set: vi.fn(),
    },
  },
  management: {
    getAll: vi.fn(),
    setEnabled: vi.fn(),
    uninstall: vi.fn(),
  },
}));
```

---

## 7. 运行测试

### 7.1 命令

```bash
# 运行所有测试
pnpm test

# 运行测试并监听文件变化
pnpm test:watch

# 生成测试覆盖率报告
pnpm test:coverage

# 运行指定文件的测试
pnpm test Button.test.tsx
```

### 7.2 CI 集成

```yaml
# .github/workflows/test.yml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm test
```

---

## 8. 待完善测试

### 8.1 高优先级

| 模块 | 测试类型 | 说明 |
|-----|---------|------|
| Stores | 单元测试 | 测试 Zustand store 状态管理 |
| Utils | 单元测试 | 工具函数测试 |
| Hooks | 单元测试 | 自定义 Hooks 测试 |

### 8.2 中优先级

| 模块 | 测试类型 | 说明 |
|-----|---------|------|
| Extensions | 集成测试 | 扩展管理组件测试 |
| Groups | 集成测试 | 分组管理组件测试 |
| Rules | 集成测试 | 规则管理组件测试 |
| Schedule | 集成测试 | 定时任务组件测试 |

### 8.3 低优先级

| 模块 | 测试类型 | 说明 |
|-----|---------|------|
| E2E | 端到端测试 | 完整用户流程测试 |
| Performance | 性能测试 | 渲染性能测试 |
| Accessibility | 可访问性测试 | A11y 测试 |

---

## 9. 测试最佳实践

### 9.1 Arrange-Act-Assert 模式

```typescript
it('normal: should toggle switch state', () => {
  // Arrange
  const handleChange = vi.fn();
  render(<ToggleSwitch onChange={handleChange} />);

  // Act
  fireEvent.click(screen.getByRole('switch'));

  // Assert
  expect(handleChange).toHaveBeenCalledWith(true);
});
```

### 9.2 测试隔离

- 每个测试应该是独立的
- 使用 `vi.fn()` 创建 mock 函数
- 避免测试之间的依赖

### 9.3 测试覆盖率目标

| 类型 | 目标 |
|-----|------|
| 行覆盖率 | > 70% |
| 分支覆盖率 | > 60% |
| 函数覆盖率 | > 70% |

---

## 10. 故障排查

### 常见问题

| 问题 | 解决方案 |
|-----|---------|
| 测试失败 | 检查 mock 配置是否正确 |
| 快照不匹配 | 确认是否为预期变更，更新快照 |
| 异步测试失败 | 使用 `async/await` 和 `waitFor` |

### 更新快照

```bash
# 更新所有快照
pnpm test -- -u

# 更新指定文件的快照
pnpm test -- -u Button.test.tsx
```
