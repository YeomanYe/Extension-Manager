import React from 'react';
import './Form.css';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label?: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  value,
  onChange,
  disabled = false,
  className = '',
}) => {
  const handleChange = (optionValue: string) => {
    if (!disabled) {
      onChange?.(optionValue);
    }
  };

  return (
    <div className={['radio-group', className].filter(Boolean).join(' ')}>
      {label && <span className="radio-group-label">{label}</span>}
      {options.map((option) => (
        <label
          key={option.value}
          className={['radio-item', disabled || option.disabled ? 'disabled' : ''].filter(Boolean).join(' ')}
        >
          <div
            className={['radio', value === option.value ? 'active' : ''].filter(Boolean).join(' ')}
            onClick={() => handleChange(option.value)}
            role="radio"
            aria-checked={value === option.value}
          />
          <span className="radio-label">{option.label}</span>
        </label>
      ))}
    </div>
  );
};

export default RadioGroup;
