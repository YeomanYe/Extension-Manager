import React from 'react';
import type { ExtensionGroup } from '../../types';
import { GroupCard } from './GroupCard';

export interface GroupListProps {
  groups: ExtensionGroup[];
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
  emptyMessage?: string;
}

export const GroupList: React.FC<GroupListProps> = ({
  groups,
  onToggle,
  onClick,
  emptyMessage = 'No groups yet',
}) => {
  if (groups.length === 0) {
    return (
      <div className="group-list-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="group-list">
      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
          onToggle={onToggle}
          onClick={onClick}
        />
      ))}
    </div>
  );
};

export default GroupList;
