import React from 'react';
import { FormInput } from '../forms/FormInput';

export interface TimePickerProps {
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export const TimePicker: React.FC<TimePickerProps> = ({
  value,
  onChange,
  label,
  disabled = false,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={`time-picker ${className}`}>
      {label && <label className="form-label">{label}</label>}
      <FormInput
        type="time"
        value={value}
        onChange={handleChange}
        disabled={disabled}
      />
    </div>
  );
};

export default TimePicker;
