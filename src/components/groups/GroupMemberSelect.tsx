import React from 'react';
import { Checkbox } from '../forms/Checkbox';
import type { ExtensionInfo } from '../../types';

export interface GroupMemberSelectProps {
  availableExtensionIds: string[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  extensions?: ExtensionInfo[];
  className?: string;
}

export const GroupMemberSelect: React.FC<GroupMemberSelectProps> = ({
  availableExtensionIds,
  selectedIds,
  onChange,
  extensions = [],
  className = '',
}) => {
  const handleToggle = (id: string, checked: boolean) => {
    if (checked) {
      onChange([...selectedIds, id]);
    } else {
      onChange(selectedIds.filter((i) => i !== id));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onChange(availableExtensionIds);
    } else {
      onChange([]);
    }
  };

  if (availableExtensionIds.length === 0) {
    return (
      <div className={`group-member-select empty ${className}`}>
        <p>No extensions available</p>
      </div>
    );
  }

  return (
    <div className={`group-member-select ${className}`}>
      <div className="member-select-header">
        <Checkbox
          checked={selectedIds.length === availableExtensionIds.length}
          onChange={handleSelectAll}
          label={`Select All (${selectedIds.length}/${availableExtensionIds.length})`}
        />
      </div>
      <div className="member-select-list">
        {availableExtensionIds.map((id) => {
          const ext = extensions.find((e) => e.id === id);
          return (
            <Checkbox
              key={id}
              checked={selectedIds.includes(id)}
              onChange={(checked) => handleToggle(id, checked)}
              label={ext?.name || id}
              icon={ext?.iconUrl ? undefined : (ext?.name ? getEmoji(ext.name) : undefined)}
            />
          );
        })}
      </div>
    </div>
  );
};

// Simple emoji fallback
function getEmoji(name: string): string {
  const emojis = ['⚡', '🐙', '🔧', '🎨', '📦', '🚀', '💡', '🔒'];
  const index = name.charCodeAt(0) % emojis.length;
  return emojis[index];
}

export default GroupMemberSelect;
