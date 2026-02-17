# Chrome 扩展管理器 - 技术架构文档

## 技术栈

### 前端框架
- **React 19** - UI 渲染库
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **pnpm** - 包管理器

### UI 样式
- **Emotion** - CSS-in-JS 解决方案
- **Radix UI** / **shadcn/ui** - 无头 UI 组件库

### 状态管理
- **Zustand** - 轻量级状态管理

### 工具库
- **date-fns** - 日期处理

### Chrome API
- **Manifest V3** - 扩展清单版本

## 项目结构

```
src/
├── background/              # Service Worker（定时任务、事件监听）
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

## 核心数据模型

### ExtensionInfo（扩展信息）

```typescript
interface ExtensionInfo {
  id: string;                   // 扩展唯一标识
  name: string;                 // 扩展名称
  description: string;          // 扩展描述
  enabled: boolean;             // 是否启用
  iconUrl?: string;            // 图标地址
  version: string;             // 版本号
  permissions: string[];       // 权限列表
  installTime: number;         // 安装时间
  updateTime: number;          // 更新时间
  homepageUrl?: string;        // 主页地址
  manifest?: Record<string, unknown>;  // 清单文件
}
```

### ExtensionGroup（扩展分组）

```typescript
interface ExtensionGroup {
  id: string;                   // 分组唯一标识
  name: string;                 // 分组名称
  description?: string;        // 分组描述
  extensionIds: string[];      // 包含的扩展 ID 列表
  icon?: string;               // 分组图标
  color?: string;              // 分组自定义颜色
  createdAt: number;           // 创建时间
  updatedAt: number;           // 更新时间
}
```

### DomainRule（域名规则）

```typescript
interface DomainRule {
  id: string;                   // 规则唯一标识
  name: string;                 // 规则名称
  patterns: string[];          // 域名模式数组（支持通配符）
  groupId?: string;            // 匹配的扩展组 ID
  extensionIds?: string[];    // 或直接指定扩展列表
  action: 'enable' | 'disable'; // 执行动作
  priority: number;            // 优先级（数字越大优先级越高）
  enabled: boolean;           // 是否启用
  type: 'domain';             // 规则类型
  createdAt: number;           // 创建时间
  updatedAt: number;           // 更新时间
}
```

### ScheduleRule（定时规则）

```typescript
interface ScheduleRule {
  id: string;                    // 规则唯一标识
  name: string;                  // 规则名称
  timeBegin?: string;           // 开始时间（HH:mm 格式）
  timeEnd?: string;             // 结束时间（HH:mm 格式）
  repeatDays: number[];        // 重复日期（0-6，星期几）
  groupId?: string;             // 目标分组 ID
  extensionIds?: string[];     // 或直接指定扩展列表
  action: 'enable' | 'disable'; // 执行动作
  enabled: boolean;            // 是否启用
  type: 'schedule';            // 规则类型
  createdAt: number;            // 创建时间
  updatedAt: number;            // 更新时间
}
```

### Settings（设置）

```typescript
interface Settings {
  darkMode: 'system' | 'light' | 'dark';  // 深色模式
  showBadgeCount: boolean;                // 显示徽章计数
  keyboardShortcuts: {                    // 键盘快捷键
    togglePopup: string;
    quickEnable: string;
    quickDisable: string;
    quickToggleGroup: string;
  };
  notifications: {                         // 通知设置
    scheduleTriggered: boolean;
    domainMatch: boolean;
  };
  storageSync: boolean;                   // 存储同步
  popupView: 'grid' | 'list';            // 弹窗视图
}
```

## 存储策略

### 存储类型
| 存储区域 | 用途 | 容量限制 |
|---------|------|---------|
| `chrome.storage.sync` | 用户配置（分组、规则、定时、设置） | 约 100KB |
| `chrome.storage.local` | 扩展缓存、统计数据 | 无限制 |
| `chrome.alarms` | 定时任务调度 | - |
| Zustand Persist | 本地状态持久化 | 约 5-10MB |

### 存储键值

```typescript
const STORAGE_KEYS = {
  EXTENSIONS: 'extmgr_extensions',
  GROUPS: 'extmgr_groups',
  DOMAIN_RULES: 'extmgr_domain_rules',
  SCHEDULE_RULES: 'extmgr_schedule_rules',
  SETTINGS: 'extmgr_settings',
  HISTORY: 'extmgr_history'
};
```

## 关键技术实现

### 域名检测

```typescript
// content-script.ts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'URL_CHANGED') {
    // 发送当前 URL 到 background
    chrome.runtime.sendMessage({
      type: 'CHECK_DOMAIN_RULES',
      url: message.url
    });
  }
});
```

### 定时任务执行

```typescript
// background/alarm.ts
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name.startsWith('schedule_')) {
    const ruleId = alarm.name.replace('schedule_', '');
    executeScheduleRule(ruleId);
  }
});
```

## Chrome 权限要求

```json
{
  "permissions": [
    "management",     // 管理扩展
    "storage",        // 存储数据
    "alarms",         // 定时任务
    "notifications"   // 通知
  ],
  "host_permissions": [
    "<all_urls>"      // 访问所有网址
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

## 错误处理策略

### 错误分类与处理

| 错误类型 | 处理器 | 降级方案 |
|---------|--------|---------|
| Chrome API 错误 | `chrome.runtime.lastError` | 显示 Toast 通知 |
| 存储配额超出 | QuotaExceededError | 通知用户，跳过保存 |
| 扩展不存在 | ID 验证 | 从缓存中移除 |
| 规则模式无效 | 正则验证 | 显示错误，不保存 |
| 网络错误 | 在线状态检查 | 队列操作 |

### 错误边界

```typescript
// src/components/ErrorBoundary.tsx

class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Extension Manager Error:', error, errorInfo);
    // 报告给分析服务（如果可用）
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <DefaultErrorView />;
    }
    return this.props.children;
  }
}
```

## 性能优化策略

1. **懒加载** - 按需加载重型组件
2. **防抖搜索** - 搜索输入 300ms 防抖
3. **虚拟列表** - 扩展超过 100 项时使用虚拟滚动
4. **缓存管理** - 焦点时刷新扩展列表
5. **后台优化** - 使用 chrome.idle API 减少后台消耗
