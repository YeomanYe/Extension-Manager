import React, { useState, useCallback, useEffect } from 'react';
import { ExtensionInfo, ExtensionGroup, DomainRule, ScheduleRule } from './types';
import { useExtensionStore, useGroupStore, useRuleStore, useSettingsStore, useGroups } from './stores';
import { Popup } from './components/popup';
import { GroupForm } from './components/groups';
import { DomainRuleForm } from './components/rules/DomainRuleForm';
import { ScheduleForm } from './components/schedule';
import { Button, Toast, useToast } from './components/ui';
import { RuleCard } from './components/rules/RuleCard';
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
  const settingsStore = useSettingsStore.getState();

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

  // Initialize default settings
  const currentSettings = settingsStore.settings;
  if (!currentSettings.theme) {
    settingsStore.updateSettings({
      theme: 'dark',
      showBadge: true,
      notifications: true,
      autoGroupUpdates: true,
    });
  }
};

type MainView = 'popup' | 'groups' | 'domain-rules' | 'schedule-rules' | 'settings';

export const App: React.FC = () => {
  // Initialize stores with demo data on mount
  useEffect(() => {
    initializeStores();
  }, []);

  const [currentView, setCurrentView] = useState<MainView>('popup');
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [isDomainRuleModalOpen, setIsDomainRuleModalOpen] = useState(false);
  const [isScheduleRuleModalOpen, setIsScheduleRuleModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ExtensionGroup | null>(null);
  const [editingDomainRule, setEditingDomainRule] = useState<DomainRule | null>(null);
  const [editingScheduleRule, setEditingScheduleRule] = useState<ScheduleRule | null>(null);

  const { toasts, addToast, removeToast } = useToast();

  // Get store data
  const groups = useGroups();
  const { domainRules, scheduleRules, toggleDomainRule, toggleScheduleRule, deleteDomainRule, deleteScheduleRule } = useRuleStore();
  const { toggleExtension } = useExtensionStore();
  const groupStore = useGroupStore.getState();
  const ruleStore = useRuleStore.getState();

  // Modal handlers
  const handleCreateGroup = useCallback(() => {
    setEditingGroup(null);
    setIsGroupModalOpen(true);
  }, []);

  const handleEditGroup = useCallback((group: ExtensionGroup) => {
    setEditingGroup(group);
    setIsGroupModalOpen(true);
  }, []);

  const handleDeleteGroup = useCallback((id: string) => {
    groupStore.deleteGroup(id);
    addToast({ message: 'Group deleted', type: 'success', duration: 1500 });
  }, [groupStore, addToast]);

  const handleToggleGroup = useCallback((id: string, enabled: boolean) => {
    groupStore.toggleGroup(id, enabled);
    addToast({ message: enabled ? 'Group enabled' : 'Group disabled', type: 'success', duration: 1500 });
  }, [groupStore, addToast]);

  const handleCreateDomainRule = useCallback(() => {
    setEditingDomainRule(null);
    setIsDomainRuleModalOpen(true);
  }, []);

  const handleDeleteDomainRule = useCallback((id: string) => {
    deleteDomainRule(id);
    addToast({ message: 'Domain rule deleted', type: 'success', duration: 1500 });
  }, [deleteDomainRule, addToast]);

  const handleToggleDomainRule = useCallback((id: string, enabled: boolean) => {
    toggleDomainRule(id, enabled);
    addToast({ message: enabled ? 'Domain rule enabled' : 'Domain rule disabled', type: 'success', duration: 1500 });
  }, [toggleDomainRule, addToast]);

  const handleCreateScheduleRule = useCallback(() => {
    setEditingScheduleRule(null);
    setIsScheduleRuleModalOpen(true);
  }, []);

  const handleDeleteScheduleRule = useCallback((id: string) => {
    deleteScheduleRule(id);
    addToast({ message: 'Schedule rule deleted', type: 'success', duration: 1500 });
  }, [deleteScheduleRule, addToast]);

  const handleToggleScheduleRule = useCallback((id: string, enabled: boolean) => {
    toggleScheduleRule(id, enabled);
    addToast({ message: enabled ? 'Schedule rule enabled' : 'Schedule rule disabled', type: 'success', duration: 1500 });
  }, [toggleScheduleRule, addToast]);

  // Close modals
  const handleCloseGroupModal = useCallback(() => {
    setIsGroupModalOpen(false);
    setEditingGroup(null);
  }, []);

  const handleCloseDomainRuleModal = useCallback(() => {
    setIsDomainRuleModalOpen(false);
    setEditingDomainRule(null);
  }, []);

  const handleCloseScheduleRuleModal = useCallback(() => {
    setIsScheduleRuleModalOpen(false);
    setEditingScheduleRule(null);
  }, []);

  // Group form submit
  const handleGroupSubmit = useCallback((groupData: Omit<ExtensionGroup, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingGroup) {
      groupStore.updateGroup(editingGroup.id, groupData);
      addToast({ message: 'Group updated', type: 'success', duration: 1500 });
    } else {
      groupStore.addGroup({
        name: groupData.name,
        description: groupData.description,
        extensionIds: groupData.extensionIds,
        color: groupData.color,
        enabled: groupData.enabled ?? true,
      });
      addToast({ message: 'Group created', type: 'success', duration: 1500 });
    }
    handleCloseGroupModal();
  }, [editingGroup, groupStore, addToast, handleCloseGroupModal]);

  // Domain rule form submit
  const handleDomainRuleSubmit = useCallback((ruleData: Omit<DomainRule, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingDomainRule) {
      ruleStore.updateDomainRule(editingDomainRule.id, ruleData);
      addToast({ message: 'Domain rule updated', type: 'success', duration: 1500 });
    } else {
      ruleStore.addDomainRule({
        name: ruleData.name,
        patterns: ruleData.patterns,
        groupId: ruleData.groupId,
        extensionIds: ruleData.extensionIds,
        action: ruleData.action,
        priority: ruleData.priority,
        enabled: ruleData.enabled ?? true,
        type: ruleData.type,
      });
      addToast({ message: 'Domain rule created', type: 'success', duration: 1500 });
    }
    handleCloseDomainRuleModal();
  }, [editingDomainRule, ruleStore, addToast, handleCloseDomainRuleModal]);

  // Schedule rule form submit
  const handleScheduleRuleSubmit = useCallback((ruleData: Omit<ScheduleRule, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingScheduleRule) {
      ruleStore.updateScheduleRule(editingScheduleRule.id, ruleData);
      addToast({ message: 'Schedule rule updated', type: 'success', duration: 1500 });
    } else {
      ruleStore.addScheduleRule({
        name: ruleData.name,
        timeBegin: ruleData.timeBegin,
        timeEnd: ruleData.timeEnd,
        repeatDays: ruleData.repeatDays,
        groupId: ruleData.groupId,
        extensionIds: ruleData.extensionIds,
        action: ruleData.action,
        enabled: ruleData.enabled ?? true,
        type: ruleData.type,
      });
      addToast({ message: 'Schedule rule created', type: 'success', duration: 1500 });
    }
    handleCloseScheduleRuleModal();
  }, [editingScheduleRule, ruleStore, addToast, handleCloseScheduleRuleModal]);

  // Extension toggle handler for popup
  const handleExtensionToggle = useCallback((id: string, enabled: boolean) => {
    toggleExtension(id, enabled);
    addToast({ message: enabled ? 'Extension enabled' : 'Extension disabled', type: 'success', duration: 1500 });
  }, [toggleExtension, addToast]);

  // Render main content based on current view
  const renderMainContent = () => {
    switch (currentView) {
      case 'groups':
        return (
          <div className="main-view groups-view">
            <div className="view-header">
              <h2>Extension Groups</h2>
              <button className="btn-back" onClick={() => setCurrentView('popup')}>
                ← Back
              </button>
            </div>
            <div className="view-content">
              <div className="list-header">
                <Button size="sm" onClick={handleCreateGroup}>+ New Group</Button>
              </div>
              {groups.length > 0 ? (
                <div className="items-list">
                  {groups.map((group) => (
                    <div key={group.id} className="item-row">
                      <div className="item-info">
                        <span className="item-color" style={{ backgroundColor: group.color }} />
                        <span className="item-name">{group.name}</span>
                        <span className="item-count">{group.extensionIds.length} extensions</span>
                      </div>
                      <div className="item-actions">
                        <Button size="sm" variant="secondary" onClick={() => handleToggleGroup(group.id, !group.enabled)}>
                          {group.enabled ? 'Disable' : 'Enable'}
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => handleEditGroup(group)}>Edit</Button>
                        <Button size="sm" variant="secondary" onClick={() => handleDeleteGroup(group.id)}>Delete</Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No groups yet</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'domain-rules':
        return (
          <div className="main-view rules-view">
            <div className="view-header">
              <h2>Domain Rules</h2>
              <button className="btn-back" onClick={() => setCurrentView('popup')}>
                ← Back
              </button>
            </div>
            <div className="view-content">
              <div className="list-header">
                <Button size="sm" onClick={handleCreateDomainRule}>+ New Domain Rule</Button>
              </div>
              {domainRules.length > 0 ? (
                <div className="items-list">
                  {domainRules.map((rule) => (
                    <RuleCard
                      key={rule.id}
                      rule={rule}
                      onToggle={(id, enabled) => handleToggleDomainRule(id, enabled)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No domain rules yet</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'schedule-rules':
        return (
          <div className="main-view schedule-view">
            <div className="view-header">
              <h2>Schedule Rules</h2>
              <button className="btn-back" onClick={() => setCurrentView('popup')}>
                ← Back
              </button>
            </div>
            <div className="view-content">
              <div className="list-header">
                <Button size="sm" onClick={handleCreateScheduleRule}>+ New Schedule Rule</Button>
              </div>
              {scheduleRules.length > 0 ? (
                <div className="items-list">
                  {scheduleRules.map((rule) => (
                    <RuleCard
                      key={rule.id}
                      rule={rule}
                      onToggle={(id, enabled) => handleToggleScheduleRule(id, enabled)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No schedule rules yet</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="main-view settings-view">
            <div className="view-header">
              <h2>Settings</h2>
              <button className="btn-back" onClick={() => setCurrentView('popup')}>
                ← Back
              </button>
            </div>
            <div className="view-content settings-content">
              <SettingsPanel />
            </div>
          </div>
        );
      default:
        return (
          <Popup
            onOpenGroups={() => setCurrentView('groups')}
            onOpenRules={() => setCurrentView('domain-rules')}
          />
        );
    }
  };

  return (
    <div className="app">
      {renderMainContent()}

      {/* Group Modal */}
      <GroupForm
        isOpen={isGroupModalOpen}
        onClose={handleCloseGroupModal}
        onSubmit={handleGroupSubmit}
        initialData={editingGroup || undefined}
      />

      {/* Domain Rule Modal */}
      <DomainRuleForm
        isOpen={isDomainRuleModalOpen}
        onClose={handleCloseDomainRuleModal}
        onSubmit={handleDomainRuleSubmit}
        initialData={editingDomainRule || undefined}
      />

      {/* Schedule Rule Modal */}
      <ScheduleForm
        isOpen={isScheduleRuleModalOpen}
        onClose={handleCloseScheduleRuleModal}
        onSubmit={handleScheduleRuleSubmit}
        initialData={editingScheduleRule || undefined}
      />

      {/* Toast Notifications */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          visible={toast.visible}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

// Settings Panel Component
const SettingsPanel: React.FC = () => {
  const { settings, updateSettings } = useSettingsStore();

  return (
    <div className="settings-panel">
      <div className="settings-section">
        <h3>Appearance</h3>
        <div className="setting-item">
          <label>Theme</label>
          <select
            value={settings.theme}
            onChange={(e) => updateSettings({ theme: e.target.value as 'light' | 'dark' })}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>
        <div className="setting-item">
          <label>Show Badge Count</label>
          <input
            type="checkbox"
            checked={settings.showBadge}
            onChange={(e) => updateSettings({ showBadge: e.target.checked })}
          />
        </div>
      </div>

      <div className="settings-section">
        <h3>Behavior</h3>
        <div className="setting-item">
          <label>Auto Group Updates</label>
          <input
            type="checkbox"
            checked={settings.autoGroupUpdates}
            onChange={(e) => updateSettings({ autoGroupUpdates: e.target.checked })}
          />
        </div>
        <div className="setting-item">
          <label>Notifications</label>
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) => updateSettings({ notifications: e.target.checked })}
          />
        </div>
      </div>

      <div className="settings-section">
        <h3>About</h3>
        <p className="about-text">Chrome Extension Manager v1.0.0</p>
        <p className="about-text">Manage your Chrome extensions with ease</p>
      </div>
    </div>
  );
};

export default App;
