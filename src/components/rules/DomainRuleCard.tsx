import React from 'react';
import type { DomainRule } from '../../types';
import { RuleIcon } from './RuleIcon';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { RulePriority } from './RulePriority';

export interface DomainRuleCardProps {
  rule: DomainRule;
  onToggle?: (id: string, enabled: boolean) => void;
  onClick?: (id: string) => void;
}

export const DomainRuleCard: React.FC<DomainRuleCardProps> = ({
  rule,
  onToggle,
  onClick,
}) => {
  return (
    <div className="rule-card domain-rule-card" onClick={() => onClick?.(rule.id)}>
      <div className="rule-icon domain">
        <RuleIcon type="domain" />
      </div>
      <div className="rule-info">
        <div className="rule-name">{rule.name}</div>
        <div className="rule-patterns">
          {rule.patterns.slice(0, 3).map((pattern, i) => (
            <span key={i} className="pattern-tag">{pattern}</span>
          ))}
          {rule.patterns.length > 3 && (
            <span className="pattern-more">+{rule.patterns.length - 3} more</span>
          )}
        </div>
      </div>
      <div className="rule-meta">
        <RulePriority priority={rule.priority} />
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

export default DomainRuleCard;
