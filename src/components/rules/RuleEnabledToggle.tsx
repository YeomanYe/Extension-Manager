import React from 'react';
import { ToggleSwitch } from '../ui/ToggleSwitch';

export interface RuleEnabledToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export const RuleEnabledToggle: React.FC<RuleEnabledToggleProps> = ({
  enabled,
  onChange,
  disabled = false,
  className = '',
}) => {
  return (
    <div className={`rule-enabled-toggle ${className}`}>
      <ToggleSwitch
        active={enabled}
        onChange={onChange}
        disabled={disabled}
        size="sm"
      />
      <span className={`toggle-label ${enabled ? 'active' : ''}`}>
        {enabled ? 'Active' : 'Inactive'}
      </span>
    </div>
  );
};

export default RuleEnabledToggle;
