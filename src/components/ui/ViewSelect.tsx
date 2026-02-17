import React, { useState, useRef, useEffect } from 'react';
import './ViewSelect.css';

export interface ViewSelectOption {
  value: string;
  label: string;
}

export interface ViewSelectProps {
  options: ViewSelectOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export const ViewSelect: React.FC<ViewSelectProps> = ({
  options,
  value,
  onChange,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(o => o.value === value);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={['view-select-dropdown', className, isOpen ? 'open' : '']
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className="view-select-trigger"
        onClick={handleToggle}
      >
        <span className="view-select-value">{selectedOption?.label || options[0]?.label}</span>
        <span className="view-select-arrow">▼</span>
      </button>

      {isOpen && (
        <div className="view-select-dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className={['view-select-option', value === option.value ? 'selected' : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleOptionClick(option.value)}
            >
              <span className="view-select-option-label">{option.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewSelect;
