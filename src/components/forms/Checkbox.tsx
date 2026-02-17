import React, { useState, useCallback, useEffect } from 'react';
import './Form.css';

export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  variant?: 'default' | 'compact';
  showIconOnly?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked = false,
  onChange,
  label,
  icon,
  disabled = false,
  className = '',
  variant = 'default',
  showIconOnly = false,
}) => {
  const [isChecked, setIsChecked] = useState(checked);

  // Sync internal state with prop changes (controlled component support)
  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);

  const handleClick = useCallback(() => {
    if (disabled) return;
    const newState = !isChecked;
    setIsChecked(newState);
    onChange?.(newState);
  }, [disabled, isChecked, onChange]);

  return (
    <label
      className={[
        'checkbox-item',
        disabled ? 'disabled' : '',
        variant === 'compact' ? 'checkbox-compact' : '',
        showIconOnly ? 'checkbox-icon-only' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className={['checkbox', isChecked ? 'checked' : ''].filter(Boolean).join(' ')}
        onClick={handleClick}
        role="checkbox"
        aria-checked={isChecked}
      >
        {isChecked && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      {(icon || label) && (
        <div className="checkbox-content">
          {icon && <span className="checkbox-icon">{icon}</span>}
          {label && <span className="checkbox-label">{label}</span>}
        </div>
      )}
    </label>
  );
};

export default Checkbox;
