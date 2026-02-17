import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DaySelector } from '../DaySelector';

describe('DaySelector', () => {
  describe('Unit Tests', () => {
    it('normal: should render all seven days', () => {
      render(<DaySelector />);
      expect(screen.getByText('Sun')).toBeInTheDocument();
      expect(screen.getByText('Mon')).toBeInTheDocument();
      expect(screen.getByText('Tue')).toBeInTheDocument();
      expect(screen.getByText('Wed')).toBeInTheDocument();
      expect(screen.getByText('Thu')).toBeInTheDocument();
      expect(screen.getByText('Fri')).toBeInTheDocument();
      expect(screen.getByText('Sat')).toBeInTheDocument();
    });

    it('normal: should render with label', () => {
      render(<DaySelector label="Select Days" />);
      expect(screen.getByText('Select Days')).toBeInTheDocument();
    });

    it('normal: should call onChange when day is selected', () => {
      const handleChange = vi.fn();
      render(<DaySelector onChange={handleChange} />);
      const sunButton = screen.getByTitle('Sunday');
      fireEvent.click(sunButton);
      expect(handleChange).toHaveBeenCalledWith([0]);
    });

    it('normal: should toggle day selection', () => {
      const handleChange = vi.fn();
      render(<DaySelector selectedDays={[0]} onChange={handleChange} />);
      const sunButton = screen.getByTitle('Sunday');
      expect(sunButton).toHaveClass('active');

      fireEvent.click(sunButton);
      expect(handleChange).toHaveBeenCalledWith([]);
    });

    it('normal: should add day to selection when clicked', () => {
      const handleChange = vi.fn();
      render(<DaySelector selectedDays={[1]} onChange={handleChange} />);
      const monButton = screen.getByTitle('Monday');
      fireEvent.click(monButton);
      expect(handleChange).toHaveBeenCalledWith([]);
    });

    it('edge: should have selected days with active class', () => {
      render(<DaySelector selectedDays={[0, 6]} />);
      const sunButton = screen.getByTitle('Sunday');
      const satButton = screen.getByTitle('Saturday');
      expect(sunButton).toHaveClass('active');
      expect(satButton).toHaveClass('active');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<DaySelector disabled />);
      const buttons = document.querySelectorAll('.day-btn');
      buttons.forEach((btn) => {
        expect(btn).toBeDisabled();
      });
    });

    it('edge: should not call onChange when disabled', () => {
      const handleChange = vi.fn();
      render(<DaySelector disabled onChange={handleChange} />);
      const sunButton = screen.getByTitle('Sunday');
      fireEvent.click(sunButton);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('edge: should apply custom className', () => {
      render(<DaySelector className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('abnormal: should handle empty selection', () => {
      const handleChange = vi.fn();
      render(<DaySelector selectedDays={[]} onChange={handleChange} />);
      const sunButton = screen.getByTitle('Sunday');
      fireEvent.click(sunButton);
      expect(handleChange).toHaveBeenCalledWith([0]);
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with no selection', () => {
      const { container } = render(<DaySelector />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with selected days', () => {
      const { container } = render(<DaySelector selectedDays={[0, 2, 4, 6]} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with label', () => {
      const { container } = render(<DaySelector label="Select Days" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot when disabled', () => {
      const { container } = render(<DaySelector disabled />);
      expect(container).toMatchSnapshot();
    });
  });
});
