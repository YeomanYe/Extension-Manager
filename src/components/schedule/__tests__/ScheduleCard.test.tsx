import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ScheduleCard } from '../ScheduleCard';
import type { ScheduleRule } from '../../types';

const mockScheduleRule: ScheduleRule = {
  id: 'schedule-1',
  name: 'Work Hours',
  type: 'schedule',
  enabled: true,
  timeBegin: '09:00',
  timeEnd: '17:00',
  repeatDays: [1, 2, 3, 4, 5],
  action: 'enable',
  priority: 0,
};

describe('ScheduleCard', () => {
  describe('Unit Tests', () => {
    it('normal: should render schedule card', () => {
      render(<ScheduleCard rule={mockScheduleRule} />);
      expect(screen.getByText('Work Hours')).toBeInTheDocument();
    });

    it('normal: should call onClick when card is clicked', () => {
      const handleClick = vi.fn();
      render(<ScheduleCard rule={mockScheduleRule} onClick={handleClick} />);
      const card = document.querySelector('.schedule-card');
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledWith('schedule-1');
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<ScheduleCard rule={mockScheduleRule} onToggle={handleToggle} />);
      const toggle = document.querySelector('.schedule-card .toggle-switch');
      fireEvent.click(toggle!);
      expect(handleToggle).toHaveBeenCalledWith('schedule-1', false);
    });

    it('normal: should show weekdays for workdays', () => {
      render(<ScheduleCard rule={mockScheduleRule} />);
      expect(screen.getByText('Weekdays')).toBeInTheDocument();
    });

    it('edge: should show every day for 7 days', () => {
      const everyDayRule = { ...mockScheduleRule, repeatDays: [0, 1, 2, 3, 4, 5, 6] };
      render(<ScheduleCard rule={everyDayRule} />);
      expect(screen.getByText('Every day')).toBeInTheDocument();
    });

    it('edge: should show weekends for Sat/Sun only', () => {
      const weekendRule = { ...mockScheduleRule, repeatDays: [0, 6] };
      render(<ScheduleCard rule={weekendRule} />);
      expect(screen.getByText('Weekends')).toBeInTheDocument();
    });

    it('edge: should show once for empty days', () => {
      const onceRule = { ...mockScheduleRule, repeatDays: [] };
      render(<ScheduleCard rule={onceRule} />);
      expect(screen.getByText('Once')).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<ScheduleCard rule={mockScheduleRule} />);
      expect(container).toMatchSnapshot();
    });
  });
});
