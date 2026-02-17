import React from 'react';
import './RuleCard.css';

export interface RuleIconProps {
  type: 'domain' | 'schedule';
  className?: string;
}

export const RuleIcon: React.FC<RuleIconProps> = ({ type, className = '' }) => {
  const icons = {
    domain: '🌐',
    schedule: '⏰',
  };

  const colors = {
    domain: { bg: 'rgba(170, 0, 255, 0.1)', color: '#aa00ff' },
    schedule: { bg: 'rgba(255, 170, 0, 0.1)', color: 'var(--accent-warning, #ffaa00)' },
  };

  return (
    <div
      className={['rule-icon', `rule-icon-${type}`, className].filter(Boolean).join(' ')}
      style={{
        background: colors[type].bg,
        color: colors[type].color,
      }}
    >
      {icons[type]}
    </div>
  );
};

export default RuleIcon;
