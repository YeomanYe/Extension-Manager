import React, { useCallback } from 'react';
import { ExtensionGroup } from '../../types';
import { GroupIcon } from './GroupIcon';
import { ToggleSwitch } from '../ui';
import './GroupCard.css';

export interface GroupCardProps {
  group: ExtensionGroup;
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
  variant?: 'default' | 'compact';
}

export const GroupCard: React.FC<GroupCardProps> = ({
  group,
  onToggle,
  onClick,
  variant = 'default',
}) => {
  const handleToggle = useCallback(() => {
    onToggle?.(group.id, !group.enabled);
  }, [group.id, group.enabled, onToggle]);

  const handleCardClick = useCallback(() => {
    onClick?.(group.id);
  }, [group.id, onClick]);

  const extensionCountText = group.extensionIds.length === 1
    ? '1 extension'
    : `${group.extensionIds.length} extensions`;

  if (variant === 'compact') {
    return (
      <div className="group-item" onClick={handleCardClick} role="button" tabIndex={0}>
        <GroupIcon color={group.color} icon={group.icon} size="sm" />
        <div className="group-info">
          <div className="group-name">{group.name}</div>
          <div className="group-count">{extensionCountText}</div>
        </div>
        <ToggleSwitch
          active={group.enabled}
          onChange={handleToggle}
          size="sm"
        />
      </div>
    );
  }

  return (
    <div className="group-card" onClick={handleCardClick} role="button" tabIndex={0}>
      <GroupIcon color={group.color} icon={group.icon} size="md" />
      <div className="group-info">
        <div className="group-name">{group.name}</div>
        <div className="group-count">{extensionCountText}</div>
      </div>
      <ToggleSwitch
        active={group.enabled}
        onChange={handleToggle}
        size="md"
      />
    </div>
  );
};

export default GroupCard;
