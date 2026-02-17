import React, { useState, useCallback, useEffect } from 'react';
import './FilterTabs.css';

export interface FilterTabProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  count?: number;
}

export const FilterTab: React.FC<FilterTabProps> = ({
  label,
  active = false,
  onClick,
  count,
}) => {
  return (
    <button
      className={['filter-tab', active ? 'active' : ''].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {label}
      {count !== undefined && <span className="tab-count">{count}</span>}
    </button>
  );
};

export interface FilterTabsProps {
  tabs: { label: string; value: string; count?: number }[];
  activeTab?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const FilterTabs: React.FC<FilterTabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = '',
}) => {
  const [active, setActive] = useState(activeTab || tabs[0]?.value);

  // Sync internal state with prop changes (controlled component support)
  useEffect(() => {
    if (activeTab !== undefined) {
      setActive(activeTab);
    }
  }, [activeTab]);

  const handleTabClick = useCallback((value: string) => {
    setActive(value);
    onChange?.(value);
  }, [onChange]);

  return (
    <div className={['filter-tabs', className].filter(Boolean).join(' ')}>
      {tabs.map((tab) => (
        <FilterTab
          key={tab.value}
          label={tab.label}
          count={tab.count}
          active={active === tab.value}
          onClick={() => handleTabClick(tab.value)}
        />
      ))}
    </div>
  );
};

export default FilterTabs;
