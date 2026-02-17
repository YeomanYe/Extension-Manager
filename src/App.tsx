import React, { useEffect } from 'react';
import { UIComponentsShowcase } from './components/UIComponentsShowcase';
import { ExtensionInfo, ExtensionGroup, DomainRule, ScheduleRule } from './types';
import { useExtensionStore, useGroupStore, useRuleStore } from './stores';
import './styles/index.css';

// Demo data for preview - will be loaded into stores
const demoExtensions: ExtensionInfo[] = [
  {
    id: '1',
    name: 'React Developer Tools',
    description: 'React DevTools for debugging',
    enabled: true,
    version: '4.28.0',
    permissions: ['tabs', 'storage'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: '2',
    name: 'GitHub Copilot',
    description: 'AI pair programmer',
    enabled: true,
    version: '1.234.0',
    permissions: ['activeTab'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: '3',
    name: 'Dark Reader',
    description: 'Dark mode for all websites',
    enabled: false,
    version: '2024.1.0',
    permissions: ['tabs', 'storage'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: '4',
    name: 'uBlock Origin',
    description: 'Block ads and trackers',
    enabled: true,
    version: '1.56.0',
    permissions: ['webRequest', 'webRequestBlocking'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: '5',
    name: 'Vue.js Snippets',
    description: 'Vue.js code snippets',
    enabled: true,
    version: '1.5.0',
    permissions: [],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: '6',
    name: 'JSON Viewer',
    description: 'Format and view JSON',
    enabled: false,
    version: '3.2.0',
    permissions: ['activeTab'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
];

const demoGroups: ExtensionGroup[] = [
  {
    id: 'g1',
    name: 'Development',
    extensionIds: ['1', '2', '5'],
    enabled: true,
    color: '#00ffc8',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'g2',
    name: 'Privacy',
    extensionIds: ['3', '4'],
    enabled: true,
    color: '#aa00ff',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'g3',
    name: 'AI Tools',
    extensionIds: ['2'],
    enabled: false,
    color: '#00d4ff',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

const demoDomainRules: DomainRule[] = [
  {
    id: 'r1',
    name: 'GitHub Mode',
    patterns: ['github.com/*'],
    action: 'enable',
    priority: 1,
    enabled: true,
    type: 'domain',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

const demoScheduleRules: ScheduleRule[] = [
  {
    id: 'r2',
    name: 'Work Hours',
    timeBegin: '09:00',
    timeEnd: '18:00',
    repeatDays: [1, 2, 3, 4, 5],
    action: 'enable',
    enabled: true,
    type: 'schedule',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

// Initialize stores with demo data
const initializeStores = () => {
  const extensionStore = useExtensionStore.getState();
  const groupStore = useGroupStore.getState();
  const ruleStore = useRuleStore.getState();

  // Only set if stores are empty (first load)
  if (extensionStore.extensions.length === 0) {
    extensionStore.setExtensions(demoExtensions);
  }

  if (groupStore.groups.length === 0) {
    demoGroups.forEach((group) => {
      groupStore.addGroup(group);
    });
  }

  if (ruleStore.domainRules.length === 0) {
    demoDomainRules.forEach((rule) => {
      ruleStore.addDomainRule(rule);
    });
  }

  if (ruleStore.scheduleRules.length === 0) {
    demoScheduleRules.forEach((rule) => {
      ruleStore.addScheduleRule(rule);
    });
  }
};

export const App: React.FC = () => {
  // Initialize stores with demo data on mount
  useEffect(() => {
    initializeStores();
  }, []);

  return <UIComponentsShowcase />;
};

export default App;
