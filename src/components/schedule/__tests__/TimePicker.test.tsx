import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TimePicker } from '../TimePicker';

describe('TimePicker', () => {
  describe('Unit Tests', () => {
    it('normal: should render time input', () => {
      render(<TimePicker />);
      const input = document.querySelector('input[type="time"]');
      expect(input).toBeInTheDocument();
    });

    it('normal: should render with label', () => {
      render(<TimePicker label="Start Time" />);
      expect(screen.getByText('Start Time')).toBeInTheDocument();
    });

    it('normal: should render with value', () => {
      render(<TimePicker value="09:00" />);
      const input = document.querySelector('input[type="time"]') as HTMLInputElement;
      expect(input.value).toBe('09:00');
    });

    it('normal: should call onChange when value changes', () => {
      const handleChange = vi.fn();
      render(<TimePicker onChange={handleChange} />);
      const input = document.querySelector('input[type="time"]');
      fireEvent.change(input!, { target: { value: '10:30' } });
      expect(handleChange).toHaveBeenCalledWith('10:30');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<TimePicker disabled />);
      const input = document.querySelector('input[type="time"]');
      expect(input).toBeDisabled();
    });

    it('edge: should apply custom className', () => {
      render(<TimePicker className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<TimePicker />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with value', () => {
      const { container } = render(<TimePicker value="09:00" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with label', () => {
      const { container } = render(<TimePicker label="Start Time" />);
      expect(container).toMatchSnapshot();
    });
  });
});
