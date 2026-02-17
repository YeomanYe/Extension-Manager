import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ToggleSwitch } from '../ToggleSwitch';

describe('ToggleSwitch', () => {
  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should render with default props', () => {
      render(<ToggleSwitch />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('toggle-switch');
      expect(button).toHaveClass('toggle-md');
      expect(button).not.toHaveClass('active');
    });

    it('normal: should render active state', () => {
      render(<ToggleSwitch active={true} />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('active');
    });

    it('normal: should render inactive state', () => {
      render(<ToggleSwitch active={false} />);
      const button = screen.getByRole('button');
      expect(button).not.toHaveClass('active');
    });

    it('normal: should render with different sizes', () => {
      const { rerender } = render(<ToggleSwitch size="sm" />);
      expect(screen.getByRole('button')).toHaveClass('toggle-sm');

      rerender(<ToggleSwitch size="md" />);
      expect(screen.getByRole('button')).toHaveClass('toggle-md');

      rerender(<ToggleSwitch size="lg" />);
      expect(screen.getByRole('button')).toHaveClass('toggle-lg');
    });

    it('normal: should call onChange when clicked', () => {
      const handleChange = vi.fn();
      render(<ToggleSwitch onChange={handleChange} />);
      fireEvent.click(screen.getByRole('button'));
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('normal: should toggle state on click', () => {
      const { rerender } = render(<ToggleSwitch />);
      const button = screen.getByRole('button');

      fireEvent.click(button);
      rerender(<ToggleSwitch active={true} />);
      expect(button).toHaveClass('active');

      fireEvent.click(button);
      rerender(<ToggleSwitch active={false} />);
      expect(button).not.toHaveClass('active');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<ToggleSwitch disabled />);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveClass('disabled');
    });

    it('edge: should render with custom className', () => {
      render(<ToggleSwitch className="custom-class" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });

    it('abnormal: should not call onChange when disabled', () => {
      const handleChange = vi.fn();
      render(<ToggleSwitch disabled onChange={handleChange} />);
      fireEvent.click(screen.getByRole('button'));
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('abnormal: should not toggle when disabled', () => {
      render(<ToggleSwitch disabled active={false} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(button).not.toHaveClass('active');
    });

    it('edge: should sync with controlled active prop', () => {
      const { rerender } = render(<ToggleSwitch active={true} />);
      expect(screen.getByRole('button')).toHaveClass('active');

      rerender(<ToggleSwitch active={false} />);
      expect(screen.getByRole('button')).not.toHaveClass('active');
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for inactive state', () => {
      const { container } = render(<ToggleSwitch active={false} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for active state', () => {
      const { container } = render(<ToggleSwitch active={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled state', () => {
      const { container } = render(<ToggleSwitch disabled />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for small size', () => {
      const { container } = render(<ToggleSwitch size="sm" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for large size', () => {
      const { container } = render(<ToggleSwitch size="lg" />);
      expect(container).toMatchSnapshot();
    });
  });
});
