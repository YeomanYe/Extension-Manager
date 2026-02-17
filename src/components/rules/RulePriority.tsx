import React from 'react';

export interface RulePriorityProps {
  priority: number;
  onChange?: (priority: number) => void;
  editable?: boolean;
  className?: string;
}

export const RulePriority: React.FC<RulePriorityProps> = ({
  priority,
  onChange,
  editable = false,
  className = '',
}) => {
  const getPriorityLabel = (p: number) => {
    if (p > 0) return `High (${p})`;
    if (p < 0) return `Low (${p})`;
    return 'Normal';
  };

  const getPriorityColor = (p: number) => {
    if (p > 0) return 'var(--accent-success)';
    if (p < 0) return 'var(--accent-warning)';
    return 'var(--text-secondary)';
  };

  if (editable && onChange) {
    return (
      <div className={`rule-priority editable ${className}`}>
        <input
          type="number"
          value={priority}
          onChange={(e) => onChange(parseInt(e.target.value, 10) || 0)}
          className="priority-input"
          min={-10}
          max={10}
        />
      </div>
    );
  }

  return (
    <div
      className={`rule-priority ${className}`}
      style={{ color: getPriorityColor(priority) }}
    >
      <span className="priority-badge">{getPriorityLabel(priority)}</span>
    </div>
  );
};

export default RulePriority;
