import React, { useState, useRef, useEffect } from 'react';
import './MultiSelectDropdown.css';

export interface MultiSelectOption {
  value: string;
  label: string;
  count?: number;
}

export interface MultiSelectDropdownProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  allOptionLabel?: string;  // All 选项的标签
}

export const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  className = '',
  allOptionLabel = 'All',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const allValues = options.map(o => o.value);

  // 计算选中状态
  const selectedCount = value.filter(v => allValues.includes(v)).length;
  const isAllSelected = selectedCount === allValues.length && allValues.length > 0;
  const isIndeterminate = selectedCount > 0 && selectedCount < allValues.length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue];
    onChange(newValue);
  };

  const handleAllClick = () => {
    if (isAllSelected) {
      // 取消全选
      onChange([]);
    } else {
      // 全选
      onChange([...allValues]);
    }
  };

  const getDisplayText = () => {
    if (value.length === 0) return placeholder;
    if (isAllSelected) return allOptionLabel;
    if (value.length === 1) {
      const option = options.find(o => o.value === value[0]);
      return option?.label || value[0];
    }
    if (isIndeterminate) {
      return `${selectedCount} selected`;
    }
    return `${value.length} selected`;
  };

  return (
    <div
      ref={dropdownRef}
      className={['multi-select-dropdown', className, isOpen ? 'open' : '']
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className="multi-select-trigger"
        onClick={handleToggle}
      >
        <span className="multi-select-value">{getDisplayText()}</span>
        <span className="multi-select-arrow">▼</span>
      </button>

      {isOpen && (
        <div className="multi-select-dropdown-menu">
          {/* All 选项 */}
          <div
            className={['multi-select-option', isAllSelected ? 'selected' : '', isIndeterminate ? 'indeterminate' : '']
              .filter(Boolean)
              .join(' ')}
            onClick={handleAllClick}
          >
            <span className="multi-select-checkbox">
              {isAllSelected && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {isIndeterminate && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="4" y="10" width="16" height="4" rx="1" />
                </svg>
              )}
            </span>
            <span className="multi-select-option-label">{allOptionLabel}</span>
          </div>

          {/* 选项列表 */}
          {options.map((option) => (
            <div
              key={option.value}
              className={['multi-select-option', value.includes(option.value) ? 'selected' : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleOptionClick(option.value)}
            >
              <span className="multi-select-checkbox">
                {value.includes(option.value) && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="multi-select-option-label">{option.label}</span>
              {option.count !== undefined && (
                <span className="multi-select-option-count">{option.count}</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
