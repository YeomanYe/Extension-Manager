import React, { useState } from 'react';
import {
  Button,
  IconButton,
  ToggleSwitch,
  StatusDot,
  StatsBar,
  FilterTabs,
  Toast,
  Modal,
  UndoRedoToolbar,
  UndoEntry,
  MultiSelectDropdown,
  ViewSelect,
} from './ui';
import { FormInput, FormSelect, RadioGroup, DaySelector, ExtensionSelectItem } from './forms';
import { ExtensionCard } from './extensions';
import { GroupCard } from './groups';
import { RuleCard } from './rules';
import { ExtensionInfo, ExtensionGroup, Rule } from '../types';
import './UIComponentsShowcase.css';

// Demo data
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
];

const demoGroups: ExtensionGroup[] = [
  {
    id: 'g1',
    name: 'Development',
    extensionIds: ['1', '2'],
    enabled: true,
    color: '#00ffc8',
    icon: '💻',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

const demoRules: Rule[] = [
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

// Icons
const plusIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const bookmarkIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
);

const searchIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const settingsIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21" />
  </svg>
);

// Logo icon - 3D cube with neon glow
const logoIcon = (
  <svg viewBox="0 0 32 32" width="24" height="24">
    <defs>
      <linearGradient id="logoGradShowcase" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#00ffc8' }} />
        <stop offset="100%" style={{ stopColor: '#00d4ff' }} />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="30" height="30" rx="6" fill="#0a0a0f" />
    <path d="M16 6 L26 11 L26 21 L16 26 L6 21 L6 11 Z" fill="url(#logoGradShowcase)" />
    <path d="M6 11 L6 21 L11 24 L11 14 Z" fill="#00b38f" />
    <path d="M26 11 L26 21 L21 24 L21 14 Z" fill="#0099cc" />
    <path d="M16 6 L26 11 L16 16 L6 11 Z" fill="rgba(255,255,255,0.15)" />
  </svg>
);

// Small logo icon for list items
const smallLogoIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16">
    <rect x="1" y="1" width="22" height="22" rx="4" fill="#0a0a0f" />
    <path d="M12 4 L20 8 L20 16 L12 20 L4 16 L4 8 Z" fill="url(#logoGradShowcase)" />
    <path d="M4 8 L4 16 L8 18 L8 10 Z" fill="#00b38f" />
    <path d="M20 8 L20 16 L16 18 L16 10 Z" fill="#0099cc" />
    <path d="M12 4 L20 8 L12 12 L4 8 Z" fill="rgba(255,255,255,0.15)" />
  </svg>
);

export const UIComponentsShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('extensions');
  const [toasts, setToasts] = useState<{ id: string; message: string; type: string }[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [radioValue, setRadioValue] = useState('enable');
  const [selectedDays, setSelectedDays] = useState([1, 2, 3, 4, 5]);
  const [selectedExtensions, setSelectedExtensions] = useState<Set<string>>(new Set(['dev', 'ext1']))
  const [selectedGroupExtensions, setSelectedGroupExtensions] = useState<Set<string>>(new Set(['ext1', 'ext2']))
  const [groupName, setGroupName] = useState('')
  const [domainRuleName, setDomainRuleName] = useState('')
  const [scheduleRuleName, setScheduleRuleName] = useState('')
  const [extensionDisplayMode, setExtensionDisplayMode] = useState<'list' | 'card' | 'compact'>('list')

  // Demo state for UndoRedoToolbar
  const [undoStack, setUndoStack] = useState<UndoEntry[]>([
    { id: '1', description: 'Disabled React Developer Tools', timestamp: Date.now() - 300000, type: 'extension', action: 'disable', name: 'React Developer Tools' },
    { id: '2', description: 'Enabled GitHub Copilot', timestamp: Date.now() - 600000, type: 'extension', action: 'enable', name: 'GitHub Copilot' },
    { id: '3', description: 'Disabled Development Group', timestamp: Date.now() - 900000, type: 'group', action: 'disable', name: 'Development' },
  ]);
  const [redoStack, setRedoStack] = useState<UndoEntry[]>([
    { id: '4', description: 'Enabled Dark Reader', timestamp: Date.now() - 120000, type: 'extension', action: 'enable', name: 'Dark Reader' },
  ]);

  const handleUndo = () => {
    if (undoStack.length > 0) {
      const item = undoStack[undoStack.length - 1];
      setUndoStack(prev => prev.slice(0, -1));
      setRedoStack(prev => [...prev, item]);
    }
  };

  const handleRedo = () => {
    if (redoStack.length > 0) {
      const item = redoStack[redoStack.length - 1];
      setRedoStack(prev => prev.slice(0, -1));
      setUndoStack(prev => [...prev, item]);
    }
  };

  const handleClearHistory = () => {
    setUndoStack([]);
    setRedoStack([]);
  };

  const addToast = (message: string, type: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  };

  const handleExtensionToggle = (_id: string, enabled: boolean) => {
    addToast(`${enabled ? 'Enabled' : 'Disabled'} extension`, 'success');
  };

  const handleExtensionSelectToggle = (id: string) => {
    setSelectedExtensions(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleGroupExtensionSelectToggle = (id: string) => {
    setSelectedGroupExtensions(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleExtensionSettings = (_id: string) => {
    addToast('Settings opened', 'info');
  };

  const handleGroupToggle = (_id: string, enabled: boolean) => {
    addToast(`${enabled ? 'Enabled' : 'Disabled'} group`, 'success');
  };

  const handleRuleToggle = (_id: string, enabled: boolean) => {
    addToast(`${enabled ? 'Enabled' : 'Disabled'} rule`, 'success');
  };

  const filterTabs = [
    { label: 'All', value: 'extensions', count: 12 },
    { label: 'On', value: 'enabled', count: 8 },
    { label: 'Off', value: 'disabled', count: 4 },
    { label: 'Groups', value: 'groups', count: 3 },
    { label: 'Rules', value: 'rules', count: 2 },
  ];

  const [selectedFilters, setSelectedFilters] = useState<string[]>(['extensions']);

  const selectOptions = [
    { value: 'neon', label: 'Neon Green' },
    { value: 'cyan', label: 'Cyan' },
    { value: 'purple', label: 'Purple' },
    { value: 'orange', label: 'Orange' },
    { value: 'pink', label: 'Pink' },
  ];

  return (
    <div className="showcase">
      <h1>UI COMPONENTS</h1>

      {/* Color Palette */}
      <div className="section">
        <h2>Color Palette</h2>
        <div className="palette">
          {[
            { name: '--accent-primary', value: '#00ffc8' },
            { name: '--accent-secondary', value: '#00d4ff' },
            { name: '--accent-success', value: '#00ff88' },
            { name: '--accent-warning', value: '#ffaa00' },
            { name: '--accent-danger', value: '#ff4757' },
            { name: '--bg-primary', value: '#0a0a0f' },
            { name: '--bg-secondary', value: '#12121a' },
          ].map((color) => (
            <div key={color.name} className="color-swatch">
              <div className="swatch" style={{ background: color.value }} />
              <span className="swatch-name">{color.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="section">
        <h2>Buttons</h2>
        <div className="component-demo">
          <h3>Primary Button</h3>
          <div className="btn-demo">
            <Button icon={bookmarkIcon} iconPosition="left">
              Enable Group
            </Button>
          </div>
        </div>
        <div className="component-demo">
          <h3>Secondary Button</h3>
          <div className="btn-demo">
            <Button variant="secondary">Export</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="secondary">Delete</Button>
          </div>
        </div>
        <div className="component-demo">
          <h3>Icon Buttons</h3>
          <div className="btn-demo">
            <IconButton title="Search">{searchIcon}</IconButton>
            <IconButton title="Settings">{settingsIcon}</IconButton>
          </div>
        </div>
      </div>

      {/* Toggle Switch */}
      <div className="section">
        <h2>Toggle Switch</h2>
        <div className="component-demo">
          <h3>States</h3>
          <div className="toggle-demo">
            <ToggleSwitch active />
            <span style={{ color: 'var(--text-secondary)' }}>Enabled</span>
            <ToggleSwitch />
            <span style={{ color: 'var(--text-secondary)' }}>Disabled</span>
          </div>
        </div>
      </div>

      {/* Status Dot */}
      <div className="section">
        <h2>Status Indicator</h2>
        <div className="component-demo">
          <h3>States</h3>
          <div className="status-dot-demo">
            <StatusDot enabled />
            <span style={{ color: 'var(--accent-success)' }}>Enabled</span>
            <StatusDot enabled={false} />
            <span style={{ color: 'var(--accent-danger)' }}>Disabled</span>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="section">
        <h2>Search Input</h2>
        <div className="component-demo">
          <h3>Default</h3>
          <div className="input-demo">
            <input type="text" className="input" placeholder="Search extensions..." />
            <div className="input-wrapper has-icon">
              <span className="input-icon-container">{searchIcon}</span>
              <input type="text" className="input has-icon" placeholder="Search with icon..." />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="section">
        <h2>Stats Bar</h2>
        <div className="component-demo">
          <StatsBar total={12} enabled={8} disabled={4} />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="section">
        <h2>Filter Tabs</h2>
        <div className="component-demo">
          <div className="tabs-demo">
            <FilterTabs
              tabs={filterTabs}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          </div>
        </div>
      </div>

      {/* Extension Card */}
      <div className="section">
        <h2>Extension Card</h2>
        <div className="component-demo">
          <ExtensionCard
            extension={demoExtensions[0]}
            onToggle={handleExtensionToggle}
            onSettings={handleExtensionSettings}
          />
        </div>
      </div>

      {/* Group Card */}
      <div className="section">
        <h2>Group Card</h2>
        <div className="component-demo">
          <GroupCard
            group={demoGroups[0]}
            onToggle={handleGroupToggle}
          />
        </div>
      </div>

      {/* Rule Card */}
      <div className="section">
        <h2>Rule Card</h2>
        <div className="component-demo">
          <RuleCard
            rule={demoRules[0]}
            onToggle={handleRuleToggle}
          />
        </div>
      </div>

      {/* Toast */}
      <div className="section">
        <h2>Toast Notifications</h2>
        <div className="component-demo">
          <div className="toast-demo">
            <div className="toast success">Extension enabled successfully</div>
            <div className="toast">Settings saved</div>
            <div className="toast error">Failed to uninstall</div>
          </div>
        </div>
      </div>

      {/* Multi Select Dropdown */}
      <div className="section">
        <h2>Multi Select Dropdown</h2>
        <div className="component-demo">
          <h3>Single Select</h3>
          <div className="multi-select-demo">
            <MultiSelectDropdown
              options={[
                { value: 'enabled', label: 'Enabled', count: 8 },
                { value: 'disabled', label: 'Disabled', count: 4 },
              ]}
              value={['enabled', 'disabled']}
              onChange={() => {}}
              placeholder="Filter..."
              allOptionLabel="All"
            />
          </div>
        </div>
        <div className="component-demo">
          <h3>Multi Select</h3>
          <div className="multi-select-demo">
            <MultiSelectDropdown
              options={filterTabs}
              value={selectedFilters}
              onChange={setSelectedFilters}
              placeholder="Filter..."
              allOptionLabel="All"
            />
          </div>
        </div>
      </div>

      {/* Undo Redo Toolbar */}
      <div className="section">
        <h2>Undo Redo Toolbar</h2>
        <div className="component-demo">
          <h3>Default State</h3>
          <div className="undo-redo-demo">
            <UndoRedoToolbar
              canUndo={undoStack.length > 0}
              canRedo={redoStack.length > 0}
              undoStack={undoStack}
              redoStack={redoStack}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onClearHistory={handleClearHistory}
            />
          </div>
        </div>
        <div className="component-demo">
          <h3>Empty State</h3>
          <div className="undo-redo-demo">
            <UndoRedoToolbar
              canUndo={false}
              canRedo={false}
              undoStack={[]}
              redoStack={[]}
              onUndo={() => {}}
              onRedo={() => {}}
            />
          </div>
        </div>
        <div className="component-demo">
          <h3>Compact Variant</h3>
          <div className="undo-redo-demo">
            <UndoRedoToolbar
              canUndo={undoStack.length > 0}
              canRedo={redoStack.length > 0}
              undoStack={undoStack}
              redoStack={redoStack}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onClearHistory={handleClearHistory}
            />
          </div>
        </div>
        <div className="component-demo">
          <h3>Disabled State</h3>
          <div className="undo-redo-demo">
            <UndoRedoToolbar
              canUndo={true}
              canRedo={true}
              undoStack={undoStack}
              redoStack={redoStack}
              onUndo={handleUndo}
              onRedo={handleRedo}
              disabled
            />
          </div>
        </div>
      </div>

      {/* Modal with Forms */}
      <div className="section">
        <h2>Add Group Modal</h2>
        <div className="component-demo">
          <Button onClick={() => { setGroupName('New Group'); setIsModalOpen(true); }}>Open Modal</Button>
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="NEW GROUP"
          >
            <div className="form-demo">
              <FormInput
                label="Group Name"
                placeholder="e.g., Development"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
              />
              <FormInput label="Description" placeholder="Optional description" />
              <FormSelect
                label="Color"
                options={selectOptions}
                placeholder="Neon Green"
              />
              <div className="form-group">
                <label className="form-label">Extensions</label>
                <div className="extension-select-list">
                  <ExtensionSelectItem
                    icon={smallLogoIcon}
                    label="React Developer"
                    selected={selectedGroupExtensions.has('ext1')}
                    onClick={() => handleGroupExtensionSelectToggle('ext1')}
                  />
                  <ExtensionSelectItem
                    icon="🐱"
                    label="GitHub Copilot"
                    selected={selectedGroupExtensions.has('ext2')}
                    onClick={() => handleGroupExtensionSelectToggle('ext2')}
                  />
                  <ExtensionSelectItem
                    icon="🐠"
                    label="Vue.js Snippets"
                    selected={selectedGroupExtensions.has('ext3')}
                    onClick={() => handleGroupExtensionSelectToggle('ext3')}
                  />
                  <ExtensionSelectItem
                    icon="🌙"
                    label="Dark Reader"
                    selected={selectedGroupExtensions.has('ext4')}
                    onClick={() => handleGroupExtensionSelectToggle('ext4')}
                  />
                </div>
              </div>
              <div className="form-actions">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsModalOpen(false)}>Create Group</Button>
              </div>
            </div>
          </Modal>
        </div>
      </div>

      {/* Domain Rule Form */}
      <div className="section">
        <h2>Add Domain Rule Form</h2>
        <div className="component-demo">
          <div className="form-demo">
            <FormInput
              label="Rule Name"
              placeholder="e.g., GitHub Mode"
              value={domainRuleName || 'New Domain Rule'}
              onChange={(e) => setDomainRuleName(e.target.value)}
            />
            <FormInput label="Domain Pattern" placeholder="e.g., github.com/*" />
            <div className="form-group">
              <label className="form-label">Action</label>
              <RadioGroup
                options={[
                  { value: 'enable', label: 'Enable' },
                  { value: 'disable', label: 'Disable' },
                ]}
                value={radioValue}
                onChange={setRadioValue}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Extensions & Groups</label>
              <div className="extension-select-list">
                <ExtensionSelectItem
                  icon="💻"
                  label="Development"
                  isGroup
                  selected={selectedExtensions.has('dev')}
                  onClick={() => handleExtensionSelectToggle('dev')}
                />
                <ExtensionSelectItem
                  icon="🔒"
                  label="Privacy"
                  isGroup
                  selected={selectedExtensions.has('privacy')}
                  onClick={() => handleExtensionSelectToggle('privacy')}
                />
                <ExtensionSelectItem
                  icon={smallLogoIcon}
                  label="React Developer Tools"
                  selected={selectedExtensions.has('ext1')}
                  onClick={() => handleExtensionSelectToggle('ext1')}
                />
                <ExtensionSelectItem
                  icon="🐱"
                  label="GitHub Copilot"
                  selected={selectedExtensions.has('ext2')}
                  onClick={() => handleExtensionSelectToggle('ext2')}
                />
              </div>
            </div>
            <div className="form-actions">
              <Button variant="secondary">Cancel</Button>
              <Button>Save Rule</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Rule Form */}
      <div className="section">
        <h2>Add Schedule Rule Form</h2>
        <div className="component-demo">
          <div className="form-demo">
            <FormInput
              label="Rule Name"
              placeholder="e.g., Work Hours"
              value={scheduleRuleName || 'New Schedule Rule'}
              onChange={(e) => setScheduleRuleName(e.target.value)}
            />
            <div className="form-row">
              <FormInput label="Start Time" type="time" value="09:00" />
              <FormInput label="End Time" type="time" value="18:00" />
            </div>
            <DaySelector
              label="Repeat Days"
              selectedDays={selectedDays}
              onChange={setSelectedDays}
            />
            <div className="form-group">
              <label className="form-label">Action</label>
              <RadioGroup
                options={[
                  { value: 'enable', label: 'Enable' },
                  { value: 'disable', label: 'Disable' },
                ]}
                value={radioValue}
                onChange={setRadioValue}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Extensions & Groups</label>
              <div className="extension-select-list">
                <ExtensionSelectItem
                  icon="💻"
                  label="Development"
                  isGroup
                  selected={selectedExtensions.has('dev')}
                  onClick={() => handleExtensionSelectToggle('dev')}
                />
                <ExtensionSelectItem
                  icon="🔒"
                  label="Privacy"
                  isGroup
                  selected={selectedExtensions.has('privacy')}
                  onClick={() => handleExtensionSelectToggle('privacy')}
                />
                <ExtensionSelectItem
                  icon={smallLogoIcon}
                  label="React Developer Tools"
                  selected={selectedExtensions.has('ext1')}
                  onClick={() => handleExtensionSelectToggle('ext1')}
                />
                <ExtensionSelectItem
                  icon="🐱"
                  label="GitHub Copilot"
                  selected={selectedExtensions.has('ext2')}
                  onClick={() => handleExtensionSelectToggle('ext2')}
                />
              </div>
            </div>
            <div className="form-actions">
              <Button variant="secondary">Cancel</Button>
              <Button>Save Schedule</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Complete Popup Preview */}
      <div className="section">
        <h2>Complete Popup Preview</h2>
        <div className="complete-preview">
          <div className="header">
            <div className="header-top">
              <div className="logo">
                <div className="logo-icon">{logoIcon}</div>
                <span className="logo-text">EXT.MGR</span>
              </div>
              <div className="header-actions">
                <IconButton title="Search">{searchIcon}</IconButton>
                <IconButton title="Settings">{settingsIcon}</IconButton>
              </div>
            </div>
            <StatsBar total={12} enabled={8} disabled={4} />
          </div>
          <div className="search-bar">
            <div className="input-wrapper has-icon">
              <span className="input-icon-container">{searchIcon}</span>
              <input type="text" className="search-input" placeholder="Search extensions..." />
            </div>
          </div>
          {/* Filter Dropdown */}
          <div className="filter-row">
            <div className="filter-dropdown">
              <MultiSelectDropdown
                options={filterTabs.filter(t => t.value !== 'extensions')}
                value={selectedFilters.filter(f => f !== 'extensions')}
                onChange={setSelectedFilters}
                allOptionLabel="All"
                placeholder="Filter..."
              />
            </div>
            <ViewSelect
              options={[
                { value: 'list', label: 'List' },
                { value: 'card', label: 'Card' },
                { value: 'compact', label: 'Compact' },
              ]}
              value={extensionDisplayMode}
              onChange={(val) => setExtensionDisplayMode(val as 'list' | 'card' | 'compact')}
            />
          </div>
          <div className="content">
            {extensionDisplayMode === 'list' && demoExtensions.map((ext) => (
              <div key={ext.id} className="extension-item-preview">
                <div className="extension-icon">{logoIcon}</div>
                <div className="extension-name">{ext.name}</div>
                <ToggleSwitch active size="sm" />
              </div>
            ))}
            {extensionDisplayMode === 'card' && (
              <div className="content-card-grid">
                {demoExtensions.map((ext) => (
                  <div key={ext.id} className="ext-card">
                    <div className="ext-card-header">
                      <div className="ext-card-icon">{logoIcon}</div>
                      <div className="ext-card-info">
                        <div className="ext-card-name">{ext.name}</div>
                        <div className="ext-card-meta">v{ext.version} · {ext.enabled ? 'Enabled' : 'Disabled'}</div>
                      </div>
                    </div>
                    <div className="ext-card-desc">{ext.description}</div>
                    <ToggleSwitch active={ext.enabled} size="sm" />
                  </div>
                ))}
              </div>
            )}
            {extensionDisplayMode === 'compact' && (
              <div className="content-compact-grid">
                {demoExtensions.map((ext) => (
                  <ExtensionSelectItem
                    key={ext.id}
                    icon={logoIcon}
                    label={ext.name}
                    selected={ext.enabled}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="footer">
            <div className="footer-actions">
              <Button variant="secondary" size="sm">
                Groups
              </Button>
              <Button size="sm" icon={plusIcon}>
                Rule
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Extension Display Modes */}
      <div className="section">
        <h2>Extension Display Modes</h2>
        <div className="component-demo">
          <div className="display-mode-toggle">
            <ViewSelect
              options={[
                { value: 'list', label: 'List View' },
                { value: 'card', label: 'Card View' },
                { value: 'compact', label: 'Compact View' },
              ]}
              value={extensionDisplayMode}
              onChange={(val) => setExtensionDisplayMode(val as 'list' | 'card' | 'compact')}
            />
          </div>
        </div>
        <div className="component-demo">
          {extensionDisplayMode === 'list' && (
            <>
              <h3>List View</h3>
              <div className="extension-list-demo">
                {demoExtensions.map((ext) => (
                  <div key={ext.id} className="ext-list-item">
                    <span className="ext-list-icon">⚡</span>
                    <span className="ext-list-name">{ext.name}</span>
                    <ToggleSwitch active={ext.enabled} size="sm" />
                  </div>
                ))}
              </div>
            </>
          )}
          {extensionDisplayMode === 'card' && (
            <>
              <h3>Card View</h3>
              <div className="extension-card-demo">
                {demoExtensions.map((ext) => (
                  <div key={ext.id} className="ext-card">
                    <div className="ext-card-header">
                      <div className="ext-card-icon">⚡</div>
                      <div className="ext-card-info">
                        <div className="ext-card-name">{ext.name}</div>
                        <div className="ext-card-meta">v{ext.version} · {ext.enabled ? 'Enabled' : 'Disabled'}</div>
                      </div>
                    </div>
                    <div className="ext-card-desc">{ext.description}</div>
                  </div>
                ))}
              </div>
            </>
          )}
          {extensionDisplayMode === 'compact' && (
            <>
              <h3>Compact View</h3>
              <div className="extension-select-grid">
                {demoExtensions.map((ext) => (
                  <ExtensionSelectItem
                    key={ext.id}
                    icon="⚡"
                    label={ext.name}
                    selected={ext.enabled}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Toast Notifications */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type as 'success' | 'error' | 'info' | 'warning'}
          visible
        />
      ))}
    </div>
  );
};

export default UIComponentsShowcase;
