import React, { useCallback } from 'react';
import './Form.css';

const DAYS = [
  { value: 0, label: 'Sun', full: 'Sunday' },
  { value: 1, label: 'Mon', full: 'Monday' },
  { value: 2, label: 'Tue', full: 'Tuesday' },
  { value: 3, label: 'Wed', full: 'Wednesday' },
  { value: 4, label: 'Thu', full: 'Thursday' },
  { value: 5, label: 'Fri', full: 'Friday' },
  { value: 6, label: 'Sat', full: 'Saturday' },
];

export interface DaySelectorProps {
  label?: string;
  selectedDays?: number[];
  onChange?: (days: number[]) => void;
  disabled?: boolean;
  className?: string;
}

export const DaySelector: React.FC<DaySelectorProps> = ({
  label,
  selectedDays = [],
  onChange,
  disabled = false,
  className = '',
}) => {
  const handleDayClick = useCallback((dayValue: number) => {
    if (disabled) return;
    const isSelected = selectedDays.includes(dayValue);
    let newDays: number[];

    if (isSelected) {
      newDays = selectedDays.filter((d) => d !== dayValue);
    } else {
      newDays = [...selectedDays, dayValue];
    }

    onChange?.(newDays);
  }, [disabled, selectedDays, onChange]);

  return (
    <div className={['form-group', className].filter(Boolean).join(' ')}>
      {label && <label className="form-label">{label}</label>}
      <div className="day-selector">
        {DAYS.map((day) => (
          <button
            key={day.value}
            type="button"
            className={['day-btn', selectedDays.includes(day.value) ? 'active' : ''].filter(Boolean).join(' ')}
            onClick={() => handleDayClick(day.value)}
            disabled={disabled}
            title={day.full}
          >
            {day.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DaySelector;
