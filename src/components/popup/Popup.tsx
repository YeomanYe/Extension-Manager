import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Button,
  IconButton,
  StatsBar,
  SearchInput,
  FilterTabs,
  Toast,
  useToast,
} from '../ui';
import { ExtensionList } from '../extensions';
import { GroupCard } from '../groups';
import { RuleCard } from '../rules';
import { useExtensions, useGroups, useRuleStore, useExtensionStore } from '../../stores';
import { useDebounce } from '../../hooks';
import './Popup.css';

export interface PopupProps {
  // All props are now optional - data comes from stores
  onOpenGroups?: () => void;
  onOpenRules?: () => void;
}

type ViewType = 'extensions' | 'groups' | 'rules';

export const Popup: React.FC<PopupProps> = ({
  onOpenGroups,
  onOpenRules,
}) => {
  const [activeView, setActiveView] = useState<ViewType>('extensions');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const { toasts, addToast, removeToast } = useToast();

  // Get data from stores
  const extensions = useExtensions();
  const groups = useGroups();
  const { domainRules, scheduleRules, toggleDomainRule, toggleScheduleRule } = useRuleStore();
  const { toggleExtension, uninstallExtension, fetchExtensions, isLoading, error } = useExtensionStore();

  // Fetch extensions on mount
  useEffect(() => {
    fetchExtensions();
  }, [fetchExtensions]);

  // Filter extensions by search
  const filteredExtensions = useMemo(() => {
    if (!debouncedSearch) return extensions;
    const query = debouncedSearch.toLowerCase();
    return extensions.filter(
      (ext) =>
        ext.name.toLowerCase().includes(query) ||
        ext.description.toLowerCase().includes(query)
    );
  }, [extensions, debouncedSearch]);

  const totalExtensions = extensions.length;
  const enabledExtensions = extensions.filter((e) => e.enabled).length;
  const disabledExtensions = totalExtensions - enabledExtensions;

  const handleToggleExtension = useCallback(async (id: string, enabled: boolean) => {
    const success = await toggleExtension(id, enabled);
    if (success) {
      addToast({
        message: enabled ? 'Extension enabled' : 'Extension disabled',
        type: 'success',
        duration: 1500,
      });
    } else {
      addToast({
        message: 'Failed to toggle extension',
        type: 'error',
        duration: 2000,
      });
    }
  }, [toggleExtension, addToast]);

  const handleUninstallExtension = useCallback(async (id: string) => {
    const extension = extensions.find(ext => ext.id === id);
    const success = await uninstallExtension(id);
    if (success) {
      addToast({
        message: `${extension?.name || 'Extension'} uninstalled`,
        type: 'success',
        duration: 1500,
      });
    } else {
      addToast({
        message: 'Failed to uninstall extension',
        type: 'error',
        duration: 2000,
      });
    }
  }, [uninstallExtension, extensions, addToast]);

  const handleExtensionSettings = useCallback((id: string) => {
    const extension = extensions.find(ext => ext.id === id);
    if (extension?.optionsUrl) {
      // Open extension options page
      window.open(extension.optionsUrl, '_blank');
    } else {
      addToast({
        message: 'No settings available for this extension',
        type: 'info',
        duration: 1500,
      });
    }
  }, [extensions, addToast]);

  const handleToggleGroup = useCallback((_id: string, enabled: boolean) => {
    // TODO: Connect to useGroupStore when ready
    addToast({
      message: enabled ? 'Group enabled' : 'Group disabled',
      type: 'success',
      duration: 1500,
    });
  }, [addToast]);

  const handleToggleRule = useCallback((id: string, enabled: boolean, type: 'domain' | 'schedule') => {
    if (type === 'domain') {
      toggleDomainRule(id, enabled);
    } else {
      toggleScheduleRule(id, enabled);
    }
    addToast({
      message: enabled ? 'Rule enabled' : 'Rule disabled',
      type: 'success',
      duration: 1500,
    });
  }, [toggleDomainRule, toggleScheduleRule, addToast]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const tabs = [
    { label: 'All', value: 'extensions' as ViewType, count: totalExtensions },
    { label: 'On', value: 'extensions' as ViewType, count: enabledExtensions },
    { label: 'Off', value: 'extensions' as ViewType, count: disabledExtensions },
    { label: 'Groups', value: 'groups' as ViewType, count: groups.length },
    { label: 'Rules', value: 'rules' as ViewType, count: domainRules.length + scheduleRules.length },
  ];

  const searchIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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

  const groupsIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <circle cx="4" cy="8" r="2" />
      <circle cx="20" cy="8" r="2" />
      <circle cx="4" cy="16" r="2" />
      <circle cx="20" cy="16" r="2" />
    </svg>
  );

  const plusIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );

  // Logo icon - 3D cube with neon glow
  const logoIcon = (
    <svg viewBox="0 0 32 32" width="36" height="36">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#00ffc8' }} />
          <stop offset="100%" style={{ stopColor: '#00d4ff' }} />
        </linearGradient>
        <filter id="logoGlow">
          <feGaussianBlur stdDeviation="1" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Background */}
      <rect x="1" y="1" width="30" height="30" rx="6" fill="#0a0a0f" />
      {/* Cube top */}
      <path d="M16 6 L26 11 L26 21 L16 26 L6 21 L6 11 Z" fill="url(#logoGrad)" />
      {/* Cube left */}
      <path d="M6 11 L6 21 L11 24 L11 14 Z" fill="#00b38f" />
      {/* Cube right */}
      <path d="M26 11 L26 21 L21 24 L21 14 Z" fill="#0099cc" />
      {/* Top highlight */}
      <path d="M16 6 L26 11 L16 16 L6 11 Z" fill="rgba(255,255,255,0.15)" />
    </svg>
  );

  const renderContent = () => {
    switch (activeView) {
      case 'groups':
        return (
          <div className="popup-groups-view">
            {groups.length > 0 ? (
              groups.map((group) => (
                <GroupCard
                  key={group.id}
                  group={group}
                  onToggle={handleToggleGroup}
                />
              ))
            ) : (
              <div className="popup-empty">
                <span className="empty-icon">📁</span>
                <p className="empty-message">No groups yet</p>
                <Button size="sm" onClick={onOpenGroups}>
                  Create Group
                </Button>
              </div>
            )}
          </div>
        );
      case 'rules':
        return (
          <div className="popup-rules-view">
            {domainRules.length + scheduleRules.length > 0 ? (
              <>
                {domainRules.map((rule) => (
                  <RuleCard
                    key={rule.id}
                    rule={rule}
                    onToggle={(id, enabled) => handleToggleRule(id, enabled, 'domain')}
                  />
                ))}
                {scheduleRules.map((rule) => (
                  <RuleCard
                    key={rule.id}
                    rule={rule}
                    onToggle={(id, enabled) => handleToggleRule(id, enabled, 'schedule')}
                  />
                ))}
              </>
            ) : (
              <div className="popup-empty">
                <span className="empty-icon">📋</span>
                <p className="empty-message">No rules yet</p>
                <Button size="sm" onClick={onOpenRules}>
                  Create Rule
                </Button>
              </div>
            )}
          </div>
        );
      default:
        return (
          <ExtensionList
            extensions={filteredExtensions}
            onToggle={handleToggleExtension}
            onSettings={handleExtensionSettings}
            onUninstall={handleUninstallExtension}
            isLoading={isLoading}
          />
        );
    }
  };

  return (
    <div className="popup">
      {/* Header */}
      <header className="popup-header">
        <div className="popup-header-top">
          <div className="popup-logo">
            <div className="popup-logo-icon">{logoIcon}</div>
            <span className="popup-logo-text">
              EXT<span>.MGR</span>
            </span>
          </div>
          <div className="popup-header-actions">
            <IconButton size="sm" title="Search">
              {searchIcon}
            </IconButton>
            <IconButton size="sm" title="Settings">
              {settingsIcon}
            </IconButton>
          </div>
        </div>
        <StatsBar
          total={totalExtensions}
          enabled={enabledExtensions}
          disabled={disabledExtensions}
        />
      </header>

      {/* Search */}
      <div className="popup-search">
        <SearchInput
          placeholder="Search extensions..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      {/* Filter Tabs */}
      <FilterTabs
        tabs={tabs}
        activeTab={activeView}
        onChange={(value) => setActiveView(value as ViewType)}
      />

      {/* Content */}
      <main className="popup-content">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="popup-footer">
        <div className="popup-footer-actions">
          <Button
            variant="secondary"
            size="sm"
            icon={groupsIcon}
            iconPosition="left"
            onClick={onOpenGroups}
          >
            Groups
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={plusIcon}
            iconPosition="left"
            onClick={onOpenRules}
          >
            Rule
          </Button>
        </div>
      </footer>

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

export default Popup;
