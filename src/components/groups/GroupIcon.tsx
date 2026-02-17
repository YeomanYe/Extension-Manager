import React from 'react';
import './GroupCard.css';

export interface GroupIconProps {
  color?: string;
  icon?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const GroupIcon: React.FC<GroupIconProps> = ({
  color,
  icon,
  size = 'md',
  className = '',
}) => {
  const sizes = {
    sm: 28,
    md: 36,
    lg: 48,
  };

  const emoji = icon || '📁';

  return (
    <div
      className={['group-icon', className].filter(Boolean).join(' ')}
      style={{
        width: sizes[size],
        height: sizes[size],
        background: color ? `${color}15` : 'rgba(0, 255, 200, 0.1)',
        color: color || 'var(--accent-primary, #00ffc8)',
      }}
    >
      {emoji}
    </div>
  );
};

export default GroupIcon;
