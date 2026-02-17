import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RulePriority } from '../RulePriority';

describe('RulePriority', () => {
  describe('Unit Tests', () => {
    it('normal: should render with zero priority', () => {
      render(<RulePriority priority={0} />);
      expect(screen.getByText('Normal')).toBeInTheDocument();
    });

    it('normal: should render with positive priority', () => {
      render(<RulePriority priority={5} />);
      expect(screen.getByText('High (5)')).toBeInTheDocument();
    });

    it('normal: should render with negative priority', () => {
      render(<RulePriority priority={-3} />);
      expect(screen.getByText('Low (-3)')).toBeInTheDocument();
    });

    it('edge: should render editable input when editable is true', () => {
      render(<RulePriority priority={0} editable onChange={() => {}} />);
      const input = screen.getByRole('spinbutton');
      expect(input).toBeInTheDocument();
    });

    it('edge: should call onChange when input value changes', () => {
      const handleChange = vi.fn();
      render(<RulePriority priority={0} editable onChange={handleChange} />);
      const input = screen.getByRole('spinbutton');
      fireEvent.change(input, { target: { value: '5' } });
      expect(handleChange).toHaveBeenCalledWith(5);
    });

    it('edge: should apply custom className', () => {
      render(<RulePriority priority={0} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('abnormal: should handle invalid input', () => {
      const handleChange = vi.fn();
      render(<RulePriority priority={0} editable onChange={handleChange} />);
      const input = screen.getByRole('spinbutton');
      fireEvent.change(input, { target: { value: 'abc' } });
      expect(handleChange).toHaveBeenCalledWith(0);
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with zero priority', () => {
      const { container } = render(<RulePriority priority={0} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with positive priority', () => {
      const { container } = render(<RulePriority priority={5} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with negative priority', () => {
      const { container } = render(<RulePriority priority={-3} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with editable', () => {
      const { container } = render(<RulePriority priority={0} editable onChange={() => {}} />);
      expect(container).toMatchSnapshot();
    });
  });
});
