# Chrome 扩展管理器 - UI 设计文档

## 设计原则

### 1. 一致性
- 整个应用使用统一的视觉语言
- 交互模式保持一致
- 遵循 Material Design / shadcn/ui 设计规范

### 2. 简洁性
- 界面干净整洁
- 避免信息过载
- 突出核心功能

### 3. 可用性
- 清晰的视觉层级
- 直观的操作流程
- 良好的可访问性支持

### 4. 响应式
- 适配不同屏幕尺寸
- 流畅的动画过渡
- 快速响应用户操作

---

## 颜色系统

### 主色调（赛博朋克风格）
| 用途 | 颜色值 |
|-----|--------|
| 主色（Primary） | #00ffc8（霓虹绿） |
| 主色浅色 | #00d4ff（青色） |
| 主色深色 | #00a080 |

### 语义色
| 用途 | 颜色值 |
|-----|--------|
| 成功（Success） | #00ff88 |
| 警告（Warning） | #ffaa00 |
| 错误（Error） | #ff4757 |
| 信息（Info） | #00d4ff |

### 中性色
| 用途 | 颜色值 |
|-----|--------|
| 背景（Background） | #0a0a0f / #12121a |
| 表面（Surface） | #12121a / #1a1a25 |
| 边框（Border） | rgba(0, 255, 200, 0.15) |
| 文字主色 | #e8e8e8 / #ffffff |
| 文字次色 | #8888a0 / #64748b |
| 文字弱化 | #4a4a5a |

---

## 字体系统

### 字体族
- 英文/数字：Inter, -apple-system, BlinkMacSystemFont, sans-serif
- 中文：PingFang SC, Microsoft YaHei, sans-serif
- 等宽字体：JetBrains Mono, monospace
- 标题字体：Orbitron, sans-serif（赛博朋克风格）

### 字号层级
| 用途 | 字号 | 行高 |
|-----|------|------|
| 大标题 | 24px | 32px |
| 小标题 | 18px | 24px |
| 正文 | 14px | 20px |
| 辅助文字 | 12px | 16px |
| 标签 | 10px | 14px |

---

## 间距系统

使用 4px 为基础的间距系统：

| 间距 | 数值 |
|-----|------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 48px |

---

## 圆角系统

| 用途 | 圆角 |
|-----|------|
| 小组件（按钮、输入框） | 6px |
| 中组件（卡片、弹窗） | 8px |
| 大组件（模态框） | 12px |
| 全圆角 | 9999px |

---

## UI 组件规范

### 1. 按钮（Button）

```typescript
// 类型变体
type ButtonVariant = 'primary' | 'secondary';

// 尺寸
type ButtonSize = 'sm' | 'md' | 'lg';

// 样式示例（赛博朋克风格）
const buttonStyles = {
  primary: {
    background: '#00ffc8',
    color: '#0a0a0f',
    hover: '#00d4ff',
    border: '1px solid rgba(0, 255, 200, 0.3)',
    boxShadow: '0 0 10px rgba(0, 255, 200, 0.3)',
  },
  secondary: {
    background: 'transparent',
    color: '#e8e8e8',
    hover: 'rgba(0, 255, 200, 0.1)',
    border: '1px solid rgba(0, 255, 200, 0.2)',
  },
};
```

### 2. 开关（Switch）

```typescript
interface SwitchProps {
  active?: boolean;
  disabled?: boolean;
  onChange?: (active: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

// 样式规格（赛博朋克风格）
const switchStyles = {
  md: {
    track: {
      width: '44px',
      height: '24px',
      background: 'rgba(0, 255, 200, 0.1)',
      checkedBackground: '#00ffc8',
    },
    thumb: {
      width: '20px',
      height: '20px',
      background: '#e8e8e8',
      translate: '20px',
      boxShadow: '0 0 8px rgba(0, 255, 200, 0.5)',
    },
  },
  sm: {
    track: {
      width: '36px',
      height: '20px',
      background: 'rgba(0, 255, 200, 0.1)',
      checkedBackground: '#00ffc8',
    },
    thumb: {
      width: '16px',
      height: '16px',
      background: '#e8e8e8',
      translate: '16px',
    },
  },
};
```

### 3. 卡片（Card）

```typescript
interface CardProps {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

// 样式示例（赛博朋克风格）
const cardStyles = {
  default: {
    background: '#12121a',
    border: '1px solid rgba(0, 255, 200, 0.15)',
    borderRadius: '8px',
  },
  elevated: {
    background: '#12121a',
    boxShadow: '0 0 20px rgba(0, 255, 200, 0.15)',
    borderRadius: '8px',
  },
  outlined: {
    background: 'transparent',
    border: '1px solid rgba(0, 255, 200, 0.2)',
    borderRadius: '8px',
  },
};
```

---

## 页面布局

### 1. 弹窗主视图（Popup）

```
┌─────────────────────────────────────────────┐
│ Extension Manager                    ⚙️ 🔍 │  ← 标题栏（搜索、设置入口）
├─────────────────────────────────────────────┤
│ [Search extensions...]                    │  ← 搜索框
│ [All Groups ▼]  [Enable All] [Disable All]│  ← 筛选和批量操作
├─────────────────────────────────────────────┤
│                                             │
│  ┌──┐ React Developer          [⚙️] [🗑️]  │  ← 扩展卡片
│  │icon│ v2.14.0                    ✓       │
│  └──┘ Enabled · Permissions: 3             │
│                                             │
│  ┌──┐ Vue.js Snippets          [⚙️] [🗑️]   │
│  │icon│ v1.8.2                    ✓       │
│  └──┘ Enabled · Permissions: 1             │
│                                             │
│  ┌──┐ Dark Reader              [⚙️] [🗑️]   │
│  │icon│ v2024.1.0                 ✗       │
│  └──┘ Disabled · Permissions: 5            │
│                                             │
│  ┌──┐ Tab Group Helper          [⚙️] [🗑️]   │
│  │icon│ v3.2.1                    ✓       │
│  └──┘ Enabled · Permissions: 2             │
│                                             │
├─────────────────────────────────────────────┤
│ 12 extensions · 8 enabled · 4 disabled     │  ← 状态统计
└─────────────────────────────────────────────┘
```

**布局规格：**
- 宽度：400px - 600px（自适应）
- 高度：最大 600px，超出滚动
- 卡片间距：12px
- 搜索框高度：36px
- 分隔线：1px #E2E8F0

### 2. 扩展详情模态框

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

**布局规格：**
- 宽度：400px
- 内边距：20px
- 图标尺寸：64px × 64px
- 权限列表间距：8px

### 3. 分组管理视图

```
┌─────────────────────────────────────────────┐
│ Group Management                    ✕     │
├─────────────────────────────────────────────┤
│ [+ New Group]                              │  ← 新建按钮
│                                             │
│ 📁 Development (3 extensions)    [Edit]    │  ← 分组卡片
│   ├─ React Developer                      │
│   ├─ Vue.js Snippets                      │
│   └─ GitHub Copilot                       │
│                                             │
│ 📁 Design (2 extensions)        [Edit]     │
│   ├─ ColorZilla                           │
│   └─ WhatFont                             │
│                                             │
│ 📁 Privacy (4 extensions)       [Edit]     │
│   ├─ uBlock Origin                        │
│   ├─ HTTPS Everywhere                     │
│   └─ ...                                  │
├─────────────────────────────────────────────┤
│             [Save Changes]                  │
└─────────────────────────────────────────────┘
```

**布局规格：**
- 分组卡片内边距：12px
- 分组标题字号：14px
- 扩展列表缩进：16px
- 操作按钮间距：8px

### 4. 域名规则视图

```
┌─────────────────────────────────────────────┐
│ Domain Rules                        ✕     │
├─────────────────────────────────────────────┤
│ [+ New Rule]                                 │  ← 新建按钮
│                                             │
│ 📋 GitHub Rules                      [Edit] │  ← 规则卡片
│   Pattern: github.com/*                     │
│   Action: Enable "Development" group        │
│   Priority: 1                               │
│   [✓ Enabled]                               │
│                                             │
│ 📋 Google Docs Rules                [Edit]  │
│   Pattern: docs.google.com/*               │
│   Action: Disable "Development" group       │
│   Priority: 1                               │
│   [✓ Enabled]                               │
│                                             │
│ 📋 YouTube Rules                    [Edit]  │
│   Pattern: youtube.com/*                   │
│   Action: Enable "Entertainment" group      │
│   Priority: 0                              │
│   [✓ Enabled]                              │
├─────────────────────────────────────────────┤
│ Priority: Higher rules override lower ones  │  ← 提示信息
└─────────────────────────────────────────────┘
```

**布局规格：**
- 规则卡片高度：固定 100px
- 优先级指示器：徽章样式
- 状态开关：右对齐

### 5. 定时规则视图

```
┌─────────────────────────────────────────────┐
│ Schedule Rules                       ✕     │
├─────────────────────────────────────────────┤
│ [+ New Schedule]                             │  ← 新建按钮
│                                             │
│ ⏰ Work Hours                        [Edit]  │  ← 定时卡片
│   Time: 09:00 - 18:00                       │
│   Repeat: Mon Tue Wed Thu Fri               │
│   Action: Enable "Development" group        │
│   Last: Today 09:00                        │
│   [✓ Enabled]                               │
│                                             │
│ ⏰ Night Mode                        [Edit]   │
│   Time: 22:00 - 07:00                      │
│   Repeat: Daily                             │
│   Action: Disable all except "Privacy"    │
│   Last: Yesterday 22:00                    │
│   [✓ Enabled]                               │
│                                             │
│ ⏰ Weekend                          [Edit]   │
│   Time: 00:00 - 23:59                      │
│   Repeat: Sat Sun                          │
│   Action: Disable "Work" group             │
│   [✓ Enabled]                               │
├─────────────────────────────────────────────┤
│              [Save Changes]                 │
└─────────────────────────────────────────────┘
```

**布局规格：**
- 时间显示：等宽字体
- 星期标签：紧凑布局
- 上次触发：灰色辅助文字

---

## 交互动效

### 过渡动画

| 场景 | 动画类型 | 时长 |
|-----|---------|------|
| 按钮点击 | scale(0.98) | 100ms |
| 弹窗出现 | fadeIn + scale | 200ms |
| 列表项添加 | slideIn | 200ms |
| 列表项删除 | fadeOut | 150ms |
| 开关切换 | translate | 200ms |
| 展开/折叠 | height | 300ms |

### 过渡代码示例

```typescript
const transitionStyles = {
  default: 'all 0.2s ease',
  fast: 'all 0.15s ease',
  slow: 'all 0.3s ease',
};

// 使用 Emotion 实现
const AnimatedCard = styled.div`
  transition: ${transitionStyles.default};
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;
```

---

## 深色模式

赛博朋克风格默认使用深色主题，这是设计的主要主题。

### 颜色映射

| 浅色模式 | 深色模式（默认） |
|---------|---------|
| #FFFFFF | #0a0a0f |
| #F8FAFC | #12121a |
| #E2E8F0 | #1a1a25 |
| #0F172A | #e8e8e8 |
| #64748B | #8888a0 |

### 实现方式

```typescript
// 使用 CSS 变量（深色主题默认）
:root {
  --color-background: #0a0a0f;
  --color-surface: #12121a;
  --color-border: rgba(0, 255, 200, 0.15);
  --color-text: #e8e8e8;
  --color-text-secondary: #8888a0;
  --color-accent: #00ffc8;
  --color-accent-secondary: #00d4ff;
}

// 浅色主题（可选）
[data-theme='light'] {
  --color-background: #ffffff;
  --color-surface: #f8fafc;
  --color-border: #e2e8f0;
  --color-text: #0f172a;
  --color-text-secondary: #64748b;
  --color-accent: #2563eb;
  --color-accent-secondary: #3b82f6;
}

// 跟随系统
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    /* 深色模式变量 */
  }
}
```

---

## 可访问性（a11y）

### 键盘导航
- Tab 键导航顺序合理
- Enter/Space 激活按钮
- Esc 关闭弹窗
- 方向键操作列表

### ARIA 属性

```typescript
// 按钮
<button aria-label="启用扩展" aria-pressed={isEnabled}>
  <Icon />
</button>

// 开关
<Switch
  checked={isEnabled}
  onChange={setEnabled}
  aria-label="启用扩展"
  role="switch"
/>

// 展开面板
<button
  aria-expanded={isExpanded}
  aria-controls="panel-content"
>
  展开
</button>
<div id="panel-content" hidden={!isExpanded}>
  {/* 内容 */}
</div>
```

### 焦点样式（赛博朋克风格）

```css
*:focus-visible {
  outline: 2px solid #00ffc8;
  outline-offset: 2px;
}

*:focus:not(:focus-visible) {
  outline: none;
}
```

---

## 扩展列表展示模式

扩展列表支持多种展示模式，适用于不同场景和用户偏好。

### 模式 1：列表模式（List View）

```
┌─────────────────────────────────────────────┐
│ ⚡ React Developer Tools          [✓]       │  ← 图标 + 名称 + 开关
│ ⚡ GitHub Copilot                 [✓]       │
│ ⚡ Dark Reader                    [✗]       │
└─────────────────────────────────────────────┘
```

**特点：**
- 最小垂直空间占用
- 适合快速切换启用状态
- 适合弹窗等空间有限的场景

**规格：**
- 行高：44px
- 图标尺寸：24px × 24px
- 间距：图标与名称 12px，名称与开关 8px
- 字号：13px

**Props：**

```typescript
interface ExtensionListProps {
  variant: 'list';
  showToggle?: boolean;     // 显示/隐藏开关（默认 true）
  selectable?: boolean;     // 是否可选择（用于规则配置，默认 false）
  selectedIds?: string[];  // 已选中项（多选模式）
  onSelect?: (id: string) => void;  // 选择回调
}
```

### 模式 2：卡片模式（Card View）

```
┌─────────────────────────────────────────────┐
│ ┌─────┐ React Developer Tools          [✓] │
│ │ ⚡  │ v2.14.0 · Enabled                   │
│ └─────┘ Access to browser tabs, activeTab   │
├─────────────────────────────────────────────┤
│ ┌─────┐ GitHub Copilot                 [✓] │
│ │ 🐱  │ v1.234.0 · Enabled                  │
│ └─────┘ AI pair programmer                  │
└─────────────────────────────────────────────┘
```

**布局结构：**
```html
<div class="popup-ext-card">
  <div class="popup-ext-card-header">
    <div class="popup-ext-card-top">
      <div class="popup-ext-card-icon">{icon}</div>
      <div class="popup-ext-card-info">
        <div class="popup-ext-card-name">{name}</div>
        <div class="popup-ext-card-meta">v{version} · {status}</div>
      </div>
    </div>
    <div class="popup-ext-card-desc">{description}</div>
  </div>
  <ToggleSwitch active={enabled} size="sm" />
</div>
```

**特点：**
- 显示详细信息（版本、状态、描述）
- 描述内容显示在扩展信息下面
- 开关按钮在右侧且垂直居中对齐
- 适合需要了解扩展详情的场景
- 适合管理页面

**规格：**
- 卡片高度：自适应（根据内容）
- 内边距：10px
- 图标尺寸：28px × 28px
- 标题字号：11px（加粗）
- 版本/状态字号：9px（灰色）
- 描述字号：10px（灰色）
- 开关尺寸：small（36px × 20px）
- 间距：图标与信息 8px，信息与开关 10px

```typescript
interface CardViewProps {
  variant: 'card';
  showActions?: boolean;
  showToggle?: boolean;     // 显示/隐藏开关（默认 true）
  showDescription?: boolean; // 显示/隐藏描述（默认 true）
}
```

### 模式 3：紧凑模式（Compact View）

```
┌───┐ ┌───┐ ┌───┐
│⚡ │ │🐱 │ │💻 │
│React│ │Copilot│ │Vue │
└───┘ └───┘ └───┘
```

**特点：**
- 垂直卡片式布局
- 图标 + 标签垂直排列
- 支持选中状态
- 适合空间有限的场景（如规则配置选择）

**规格：**
- 卡片尺寸：64px × 64px
- 图标尺寸：20px × 20px
- 布局：网格排列
- 字号：10px

**Props：**

```typescript
interface ExtensionSelectItemProps {
  icon?: React.ReactNode;
  label: string;
  isGroup?: boolean;      // 是否为分组（边框样式不同）
  selected?: boolean;      // 是否选中（高亮状态）
  className?: string;
  onClick?: () => void;
}
```

### 模式对比

| 模式 | 垂直空间 | 信息量 | 交互能力 | 适用场景 |
|-----|---------|-------|---------|---------|
| List | 低 | 基础 | 开关/选择 | 弹窗主视图、规则配置 |
| Card | 高 | 完整 | 按钮 | 管理页面 |
| Compact | 极低 | 极少 | 无 | 统计/徽章 |

### 交互行为

| 交互 | 列表模式 | 卡片模式 | 紧凑模式 |
|-----|---------|---------|---------|
| 点击名称 | - | 打开详情 | - |
| 点击开关 | 切换启用 | 切换启用 | - |
| 点击卡片 | - | 打开详情 | - |
| 点击行 | - | - | - |
| 右键菜单 | 选项菜单 | 选项菜单 | - |

---

## 设计资源

### 图标库
- **主要**：Lucide React
- **尺寸**：16px, 20px, 24px

### 设计工具
- **Figma** - UI 设计稿
- **Storybook** - 组件文档

### 组件库参考
- **shadcn/ui** - 基础组件设计参考
- **Radix UI** - 无头组件实现参考

## 变更记录

### 2026-02-18

**1. Button 组件更新**
- 添加了 `switch` 变体，使其与 ToggleSwitch 组件外观一致
- 支持 `active` 属性控制开关状态
- 实现了与 ToggleSwitch 相同的视觉效果，包括发光效果和过渡动画

**2. 卡片布局优化**
- 调整了 `popup-ext-card` 布局，使用 flex 布局
- 描述内容 `popup-ext-card-desc` 现在显示在扩展信息下面
- 开关按钮 `ToggleSwitch` 在右侧且垂直居中对齐
- 优化了内部布局结构，添加了 `popup-ext-card-top` 类

**3. 紧凑网格布局更新**
- 修改了 `popup-content-compact-grid`，将 grid 布局改为 flex 布局
- 使用 `flex-direction: row` 和 `flex-wrap: wrap` 实现水平排列
- 保持了原有的 `gap: 6px` 间距设置

**4. Popup 高度固定**
- 将 `popup-content` 的 `max-height: 280px` 改为 `height: 280px`
- 固定了 popup 的高度，使其更加稳定

### 设计原则
- **一致性**：确保所有组件的视觉效果一致
- **灵活性**：使用 flex 布局提高布局的灵活性
- **稳定性**：固定关键元素的尺寸，提高界面稳定性
- **可维护性**：保持代码结构清晰，易于维护

### 后续规划
- 定期更新文档，确保与实际实现一致
- 每次UI改动后及时更新相关文档
- 保持设计规范的统一性和完整性
