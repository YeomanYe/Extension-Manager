import React, { useState, useCallback, useEffect } from 'react';
import './ToggleSwitch.css';

export interface ToggleSwitchProps {
  active?: boolean;
  disabled?: boolean;
  onChange?: (active: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  active = false,
  disabled = false,
  onChange,
  size = 'md',
  className = '',
}) => {
  const [isActive, setIsActive] = useState(active);

  // Sync internal state with prop changes (controlled component support)
  useEffect(() => {
    setIsActive(active);
  }, [active]);

  const handleClick = useCallback(() => {
    if (disabled) return;
    const newState = !isActive;
    setIsActive(newState);
    onChange?.(newState);
  }, [disabled, isActive, onChange]);

  const classes = [
    'toggle-switch',
    `toggle-${size}`,
    isActive ? 'active' : '',
    disabled ? 'disabled' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} onClick={handleClick} disabled={disabled} type="button">
      <span className="toggle-thumb" />
    </button>
  );
};

export default ToggleSwitch;
