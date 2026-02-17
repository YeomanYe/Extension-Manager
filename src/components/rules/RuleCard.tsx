import React, { useCallback } from 'react';
import { Rule } from '../../types';
import { RuleIcon } from './RuleIcon';
import { ToggleSwitch } from '../ui';
import './RuleCard.css';

export interface RuleCardProps {
  rule: Rule;
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
}

export const RuleCard: React.FC<RuleCardProps> = ({
  rule,
  onToggle,
  onClick,
}) => {
  const handleToggle = useCallback(() => {
    onToggle?.(rule.id, !rule.enabled);
  }, [rule.id, rule.enabled, onToggle]);

  const handleCardClick = useCallback(() => {
    onClick?.(rule.id);
  }, [rule.id, onClick]);

  const getPatternText = (): string => {
    if (rule.type === 'domain') {
      const patterns = rule.patterns.join(', ');
      const action = rule.action === 'enable' ? 'Enable' : 'Disable';
      return `${patterns} -> ${action}`;
    } else {
      // Schedule rule
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const dayText = rule.repeatDays.map(d => days[d]).join(' ');
      const timeBegin = rule.timeBegin || '00:00';
      const timeEnd = rule.timeEnd || '23:59';
      return `${timeBegin}-${timeEnd}, ${dayText}`;
    }
  };

  return (
    <div className="rule-card" onClick={handleCardClick} role="button" tabIndex={0}>
      <RuleIcon type={rule.type} />
      <div className="rule-info">
        <div className="rule-name">{rule.name}</div>
        <div className="rule-pattern">{getPatternText()}</div>
      </div>
      <ToggleSwitch
        active={rule.enabled}
        onChange={handleToggle}
        size="sm"
      />
    </div>
  );
};

export default RuleCard;
