import React, { useState } from 'react';
import {
  Button,
  IconButton,
  ToggleSwitch,
  StatsBar,
  MultiSelectDropdown,
  ViewSelect,
} from './components/ui';
import { ExtensionSelectItem } from './components/forms';
import { ExtensionInfo } from './types';

// Demo data for popup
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
    name: 'Chrome DevTools',
    description: 'Web debugging tool',
    enabled: false,
    version: '2.0.0',
    permissions: ['storage'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: '4',
    name: 'Lighthouse',
    description: 'Website auditing',
    enabled: true,
    version: '11.0.0',
    permissions: ['activeTab'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
];

// Icons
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

const logoIcon = (
  <svg viewBox="0 0 32 32" width="20" height="20">
    <defs>
      <linearGradient id="logoGradPopup" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#00ffc8' }} />
        <stop offset="100%" style={{ stopColor: '#00d4ff' }} />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="30" height="30" rx="6" fill="#0a0a0f" />
    <path d="M16 6 L26 11 L26 21 L16 26 L6 21 L6 11 Z" fill="url(#logoGradPopup)" />
    <path d="M6 11 L6 21 L11 24 L11 14 Z" fill="#00b38f" />
    <path d="M26 11 L26 21 L21 24 L21 14 Z" fill="#0099cc" />
    <path d="M16 6 L26 11 L16 16 L6 11 Z" fill="rgba(255,255,255,0.15)" />
  </svg>
);

const plusIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const filterOptions = [
  { value: 'enabled', label: 'Enabled' },
  { value: 'disabled', label: 'Disabled' },
];

export const PopupApp: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [extensionDisplayMode, setExtensionDisplayMode] = useState<'list' | 'card' | 'compact'>('list');
  const [extensions, setExtensions] = useState<ExtensionInfo[]>(demoExtensions);

  const enabledCount = extensions.filter(e => e.enabled).length;
  const disabledCount = extensions.filter(e => !e.enabled).length;

  const filteredExtensions = extensions.filter(ext => {
    const matchesSearch = ext.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilters.length === 0 ||
      (selectedFilters.includes('enabled') && ext.enabled) ||
      (selectedFilters.includes('disabled') && !ext.enabled);
    return matchesSearch && matchesFilter;
  });

  const handleToggleExtension = (id: string) => {
    setExtensions(prev =>
      prev.map(ext =>
        ext.id === id ? { ...ext, enabled: !ext.enabled } : ext
      )
    );
  };

  const handleOpenInNewTab = () => {
    // Open full manager in new tab
    window.open('index.html', '_blank');
  };

  return (
    <div className="popup-container">
      {/* Header */}
      <div className="popup-header">
        <div className="popup-header-top">
          <div className="popup-logo">
            <div className="popup-logo-icon">{logoIcon}</div>
            <span className="popup-logo-text">EXT.MGR</span>
          </div>
          <div className="popup-header-actions">
            <IconButton title="Settings">{settingsIcon}</IconButton>
          </div>
        </div>
        <StatsBar total={extensions.length} enabled={enabledCount} disabled={disabledCount} />
      </div>

      {/* Search Bar */}
      <div className="popup-search-bar">
        <div className="popup-input-wrapper">
          <span className="popup-input-icon">{searchIcon}</span>
          <input
            type="text"
            className="popup-search-input"
            placeholder="Search extensions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filter Row */}
      <div className="popup-filter-row">
        <div className="popup-filter-dropdown">
          <MultiSelectDropdown
            options={filterOptions}
            value={selectedFilters}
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
          onChange={(val: string) => setExtensionDisplayMode(val as 'list' | 'card' | 'compact')}
        />
      </div>

      {/* Content */}
      <div className="popup-content">
        {extensionDisplayMode === 'list' && filteredExtensions.map((ext) => (
          <div key={ext.id} className="popup-extension-item">
            <div className="popup-extension-icon">{logoIcon}</div>
            <div className="popup-extension-info">
              <div className="popup-extension-name">{ext.name}</div>
              <div className="popup-extension-meta">v{ext.version}</div>
            </div>
            <ToggleSwitch
              active={ext.enabled}
              size="sm"
              onChange={() => handleToggleExtension(ext.id)}
            />
          </div>
        ))}
        {extensionDisplayMode === 'card' && (
          <div className="popup-content-card-grid">
            {filteredExtensions.map((ext) => (
              <div key={ext.id} className="popup-ext-card">
                <div className="popup-ext-card-header">
                  <div className="popup-ext-card-top">
                    <div className="popup-ext-card-icon">{logoIcon}</div>
                    <div className="popup-ext-card-info">
                      <div className="popup-ext-card-name">{ext.name}</div>
                      <div className="popup-ext-card-meta">v{ext.version} · {ext.enabled ? 'Enabled' : 'Disabled'}</div>
                    </div>
                  </div>
                  <div className="popup-ext-card-desc">{ext.description}</div>
                </div>
                <ToggleSwitch
                  active={ext.enabled}
                  size="sm"
                  onChange={() => handleToggleExtension(ext.id)}
                />
              </div>
            ))}
          </div>
        )}
        {extensionDisplayMode === 'compact' && (
          <div className="popup-content-compact-grid">
            {filteredExtensions.map((ext) => (
              <ExtensionSelectItem
                key={ext.id}
                icon={logoIcon}
                label={ext.name}
                selected={ext.enabled}
                onClick={() => handleToggleExtension(ext.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="popup-footer">
        <div className="popup-footer-link" onClick={handleOpenInNewTab}>
          Open Full Manager →
        </div>
        <div className="popup-footer-actions">
          <Button variant="secondary" size="sm">
            Groups
          </Button>
          <Button size="sm" icon={plusIcon}>
            Rule
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PopupApp;
