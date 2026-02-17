import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TriggerHistory } from '../TriggerHistory';
import type { TriggerHistoryItem } from '../TriggerHistory';

const mockHistoryItems: TriggerHistoryItem[] = [
  {
    id: 'history-1',
    ruleId: 'rule-1',
    ruleName: 'Work Hours',
    timestamp: Date.now() - 60000, // 1 minute ago
    action: 'enable',
    targetName: 'Test Extension',
    success: true,
  },
  {
    id: 'history-2',
    ruleId: 'rule-2',
    ruleName: 'Night Mode',
    timestamp: Date.now() - 3600000, // 1 hour ago
    action: 'disable',
    targetName: 'Dark Reader',
    success: true,
  },
  {
    id: 'history-3',
    ruleId: 'rule-3',
    ruleName: 'Test Rule',
    timestamp: Date.now() - 7200000, // 2 hours ago
    action: 'enable',
    targetName: 'Failed Extension',
    success: false,
    error: 'Extension not found',
  },
];

describe('TriggerHistory', () => {
  describe('Unit Tests', () => {
    it('normal: should render list of history items', () => {
      render(<TriggerHistory items={mockHistoryItems} />);
      expect(screen.getByText(/Enabled: Test Extension/)).toBeInTheDocument();
      expect(screen.getByText(/Disabled: Dark Reader/)).toBeInTheDocument();
    });

    it('normal: should render empty state when no items', () => {
      render(<TriggerHistory items={[]} />);
      expect(screen.getByText('No trigger history')).toBeInTheDocument();
    });

    it('normal: should show success items correctly', () => {
      render(<TriggerHistory items={[mockHistoryItems[0]]} />);
      const item = document.querySelector('.history-item');
      expect(item).toHaveClass('success');
    });

    it('normal: should show error items correctly', () => {
      render(<TriggerHistory items={[mockHistoryItems[2]]} />);
      const item = document.querySelector('.history-item');
      expect(item).toHaveClass('error');
    });

    it('normal: should render error message for failed items', () => {
      render(<TriggerHistory items={[mockHistoryItems[2]]} />);
      expect(screen.getByText('Extension not found')).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(<TriggerHistory items={mockHistoryItems} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with items', () => {
      const { container } = render(<TriggerHistory items={mockHistoryItems} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with empty items', () => {
      const { container } = render(<TriggerHistory items={[]} />);
      expect(container).toMatchSnapshot();
    });
  });
});
