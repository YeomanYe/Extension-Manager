import React from 'react';
import { Button } from '../ui/Button';
import { ToggleSwitch } from '../ui/ToggleSwitch';

export interface ExtensionActionsProps {
  enabled: boolean;
  onToggle?: (enabled: boolean) => void;
  onSettings?: () => void;
  onUninstall?: () => void;
  className?: string;
}

export const ExtensionActions: React.FC<ExtensionActionsProps> = ({
  enabled,
  onToggle,
  onSettings,
  onUninstall,
  className = '',
}) => {
  return (
    <div className={`extension-actions ${className}`}>
      <ToggleSwitch active={enabled} onChange={onToggle} />

      {onSettings && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onSettings}
          title="Settings"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21" />
          </svg>
        </Button>
      )}

      {onUninstall && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onUninstall}
          title="Uninstall"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </Button>
      )}
    </div>
  );
};

export default ExtensionActions;
