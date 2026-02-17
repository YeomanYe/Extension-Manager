import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RuleCard } from '../RuleCard';
import type { Rule } from '../../types';

const mockDomainRule: Rule = {
  id: 'rule-1',
  name: 'Test Domain Rule',
  type: 'domain',
  enabled: true,
  action: 'enable',
  patterns: ['*.example.com', 'test.com'],
  priority: 0,
};

const mockScheduleRule: Rule = {
  id: 'rule-2',
  name: 'Test Schedule Rule',
  type: 'schedule',
  enabled: true,
  timeBegin: '09:00',
  timeEnd: '17:00',
  repeatDays: [1, 2, 3, 4, 5],
  priority: 0,
};

describe('RuleCard', () => {
  describe('Unit Tests', () => {
    it('normal: should render domain rule card', () => {
      render(<RuleCard rule={mockDomainRule} />);
      expect(screen.getByText('Test Domain Rule')).toBeInTheDocument();
      expect(screen.getByText('*.example.com, test.com -> Enable')).toBeInTheDocument();
    });

    it('normal: should render schedule rule card', () => {
      render(<RuleCard rule={mockScheduleRule} />);
      expect(screen.getByText('Test Schedule Rule')).toBeInTheDocument();
      expect(screen.getByText('09:00-17:00, Mon Tue Wed Thu Fri')).toBeInTheDocument();
    });

    it('normal: should call onClick when card is clicked', () => {
      const handleClick = vi.fn();
      render(<RuleCard rule={mockDomainRule} onClick={handleClick} />);
      const card = document.querySelector('.rule-card');
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledWith('rule-1');
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<RuleCard rule={mockDomainRule} onToggle={handleToggle} />);
      const toggle = document.querySelector('.rule-card .toggle-switch');
      fireEvent.click(toggle!);
      expect(handleToggle).toHaveBeenCalledWith('rule-1', false);
    });

    it('edge: should handle default times for schedule rule', () => {
      const ruleWithoutTimes = { ...mockScheduleRule, timeBegin: undefined, timeEnd: undefined };
      render(<RuleCard rule={ruleWithoutTimes} />);
      expect(screen.getByText('00:00-23:59, Mon Tue Wed Thu Fri')).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for domain rule', () => {
      const { container } = render(<RuleCard rule={mockDomainRule} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for schedule rule', () => {
      const { container } = render(<RuleCard rule={mockScheduleRule} />);
      expect(container).toMatchSnapshot();
    });
  });
});
