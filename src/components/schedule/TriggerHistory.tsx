import React from 'react';
import { formatRelativeTime } from '../../utils';

export interface TriggerHistoryItem {
  id: string;
  ruleId: string;
  ruleName: string;
  timestamp: number;
  action: 'enable' | 'disable';
  targetName: string;
  success: boolean;
  error?: string;
}

export interface TriggerHistoryProps {
  items: TriggerHistoryItem[];
  className?: string;
}

export const TriggerHistory: React.FC<TriggerHistoryProps> = ({
  items,
  className = '',
}) => {
  if (items.length === 0) {
    return (
      <div className={`trigger-history empty ${className}`}>
        <p>No trigger history</p>
      </div>
    );
  }

  return (
    <div className={`trigger-history ${className}`}>
      {items.map((item) => (
        <div key={item.id} className={`history-item ${item.success ? 'success' : 'error'}`}>
          <div className="history-icon">
            {item.success ? '✓' : '✗'}
          </div>
          <div className="history-content">
            <div className="history-title">
              {item.action === 'enable' ? 'Enabled' : 'Disabled'}: {item.targetName}
            </div>
            <div className="history-meta">
              <span className="history-rule">{item.ruleName}</span>
              <span className="history-time">{formatRelativeTime(item.timestamp)}</span>
            </div>
            {!item.success && item.error && (
              <div className="history-error">{item.error}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TriggerHistory;
