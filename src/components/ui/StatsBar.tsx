import React from 'react';
import './StatsBar.css';

export interface StatsItemProps {
  value: number | string;
  label: string;
  enabled?: boolean;
  disabled?: boolean;
  className?: string;
}

export const StatsItem: React.FC<StatsItemProps> = ({
  value,
  label,
  enabled = false,
  disabled = false,
  className = '',
}) => {
  const classes = [
    'stat-item',
    enabled ? 'enabled' : '',
    disabled ? 'disabled' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

export interface StatsBarProps {
  total: number;
  enabled: number;
  disabled: number;
  className?: string;
}

export const StatsBar: React.FC<StatsBarProps> = ({
  total,
  enabled,
  disabled,
  className = '',
}) => {
  return (
    <div className={['stats-bar', className].filter(Boolean).join(' ')}>
      <StatsItem value={total} label="Total" />
      <StatsItem value={enabled} label="On" enabled />
      <StatsItem value={disabled} label="Off" disabled />
    </div>
  );
};

export default StatsBar;
