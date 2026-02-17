import React from 'react';
import './StatusDot.css';

export interface StatusDotProps {
  enabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StatusDot: React.FC<StatusDotProps> = ({
  enabled = true,
  size = 'md',
  className = '',
}) => {
  const classes = [
    'status-dot',
    `status-${size}`,
    enabled ? 'enabled' : 'disabled',
    className,
  ].filter(Boolean).join(' ');

  return <span className={classes} />;
};

export default StatusDot;
