import React from 'react';
import type { ScheduleRule } from '@/types';
import { DAY_SHORT_LABELS } from '@/constants';
import { RuleIcon } from '@/components/rules/RuleIcon';
import { ToggleSwitch } from '@/components/ui/ToggleSwitch';

export interface ScheduleCardProps {
  rule: ScheduleRule;
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({
  rule,
  onToggle,
  onClick,
}) => {
  const formatTime = (time?: string) => {
    if (!time) return 'Any time';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const formatDays = (days: number[]) => {
    if (days.length === 7) return 'Every day';
    if (days.length === 0) return 'Once';
    if (days.length === 5 && !days.includes(0) && !days.includes(6)) {
      return 'Weekdays';
    }
    if (days.length === 2 && days.includes(0) && days.includes(6)) {
      return 'Weekends';
    }
    return days.map((d) => DAY_SHORT_LABELS[d]).join(' ');
  };

  return (
    <div className="rule-card schedule-card" onClick={() => onClick?.(rule.id)}>
      <div className="rule-icon schedule">
        <RuleIcon type="schedule" />
      </div>
      <div className="rule-info">
        <div className="rule-name">{rule.name}</div>
        <div className="rule-pattern">
          {formatTime(rule.timeBegin)} - {formatTime(rule.timeEnd)}
          <span className="rule-days">{formatDays(rule.repeatDays)}</span>
        </div>
      </div>
      <div className="rule-action">
        <span className={`action-badge ${rule.action}`}>
          {rule.action === 'enable' ? 'Enable' : 'Disable'}
        </span>
      </div>
      <div className="rule-toggle" onClick={(e) => e.stopPropagation()}>
        <ToggleSwitch
          active={rule.enabled}
          onChange={(enabled) => onToggle?.(rule.id, enabled)}
        />
      </div>
    </div>
  );
};

export default ScheduleCard;
