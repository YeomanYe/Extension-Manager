import React, { useCallback, useState } from 'react';
import { ExtensionInfo } from '../../types';
import { ExtensionIcon } from './ExtensionIcon';
import { ToggleSwitch, IconButton, StatusDot } from '../ui';
import './ExtensionCard.css';

export interface ExtensionCardProps {
  extension: ExtensionInfo;
  onToggle?: (id: string, enabled: boolean) => void;
  onSettings?: (id: string) => void;
  onUninstall?: (id: string) => void;
  onClick?: (id: string) => void;
  variant?: 'default' | 'compact';
  isLoading?: boolean;
}

export const ExtensionCard: React.FC<ExtensionCardProps> = ({
  extension,
  onToggle,
  onSettings,
  onUninstall,
  onClick,
  variant = 'default',
  isLoading = false,
}) => {
  const [isToggling, setIsToggling] = useState(false);

  const handleToggle = useCallback(async () => {
    if (isLoading || isToggling) return;
    setIsToggling(true);
    try {
      await onToggle?.(extension.id, !extension.enabled);
    } finally {
      setIsToggling(false);
    }
  }, [extension.id, extension.enabled, onToggle, isLoading, isToggling]);

  const handleSettings = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onSettings?.(extension.id);
  }, [extension.id, onSettings]);

  const handleUninstall = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onUninstall?.(extension.id);
  }, [extension.id, onUninstall]);

  const handleCardClick = useCallback(() => {
    onClick?.(extension.id);
  }, [extension.id, onClick]);

  const settingsIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21" />
    </svg>
  );

  const uninstallIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );

  if (variant === 'compact') {
    return (
      <div
        className={[
          'extension-item',
          extension.enabled ? '' : 'disabled',
          isToggling ? 'loading' : '',
        ].filter(Boolean).join(' ')}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
      >
        <ExtensionIcon name={extension.name} iconUrl={extension.iconUrl} size="sm" />
        <span className="extension-name">{extension.name}</span>
        <ToggleSwitch
          active={extension.enabled}
          onChange={handleToggle}
          size="sm"
          disabled={isLoading || isToggling}
        />
      </div>
    );
  }

  return (
    <div
      className={[
        'extension-card',
        extension.enabled ? '' : 'disabled',
        isToggling ? 'loading' : '',
      ].filter(Boolean).join(' ')}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
      <ExtensionIcon name={extension.name} iconUrl={extension.iconUrl} size="md" />
      <div className="extension-info">
        <div className="extension-name">{extension.name}</div>
        <div className="extension-meta">
          <span>v{extension.version}</span>
        </div>
      </div>
      <div className="extension-actions">
        <div className="quick-actions">
          {onSettings && (
            <IconButton size="sm" onClick={handleSettings} title="Settings" disabled={isLoading}>
              {settingsIcon}
            </IconButton>
          )}
          {onUninstall && (
            <IconButton size="sm" variant="danger" onClick={handleUninstall} title="Uninstall" disabled={isLoading}>
              {uninstallIcon}
            </IconButton>
          )}
        </div>
        <StatusDot enabled={extension.enabled} size="sm" />
        <ToggleSwitch
          active={extension.enabled}
          onChange={handleToggle}
          size="sm"
          disabled={isLoading || isToggling}
        />
      </div>
    </div>
  );
};

export default ExtensionCard;
