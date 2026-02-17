import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from '../Checkbox';

describe('Checkbox', () => {
  describe('Unit Tests', () => {
    it('normal: should render unchecked checkbox', () => {
      render(<Checkbox />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toHaveClass('checked');
    });

    it('normal: should render checked checkbox', () => {
      render(<Checkbox checked={true} />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('checked');
    });

    it('normal: should render with label', () => {
      render(<Checkbox label="Test Label" />);
      expect(screen.getByText('Test Label')).toBeInTheDocument();
    });

    it('normal: should call onChange when clicked', () => {
      const handleChange = vi.fn();
      render(<Checkbox onChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('normal: should toggle state on click', () => {
      const { rerender } = render(<Checkbox checked={false} />);
      let checkbox = screen.getByRole('checkbox');
      expect(checkbox).not.toHaveClass('checked');

      rerender(<Checkbox checked={true} />);
      checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveClass('checked');
    });

    it('normal: should render with default variant', () => {
      render(<Checkbox variant="default" />);
      const container = document.querySelector('.checkbox-item');
      expect(container).not.toHaveClass('checkbox-compact');
    });

    it('normal: should render with compact variant', () => {
      render(<Checkbox variant="compact" />);
      const container = document.querySelector('.checkbox-item');
      expect(container).toHaveClass('checkbox-compact');
    });

    it('normal: should render with icon', () => {
      render(<Checkbox icon={<span data-testid="icon">Icon</span>} />);
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<Checkbox disabled />);
      const container = document.querySelector('.checkbox-item');
      expect(container).toHaveClass('disabled');
    });

    it('edge: should not call onChange when disabled', () => {
      const handleChange = vi.fn();
      render(<Checkbox disabled onChange={handleChange} />);
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('edge: should apply custom className', () => {
      render(<Checkbox className="custom-class" />);
      const container = document.querySelector('.checkbox-item');
      expect(container).toHaveClass('custom-class');
    });

    it('edge: should render in icon-only mode', () => {
      render(<Checkbox showIconOnly />);
      const container = document.querySelector('.checkbox-item');
      expect(container).toHaveClass('checkbox-icon-only');
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for unchecked', () => {
      const { container } = render(<Checkbox />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for checked', () => {
      const { container } = render(<Checkbox checked={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled', () => {
      const { container } = render(<Checkbox disabled />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for compact variant', () => {
      const { container } = render(<Checkbox variant="compact" />);
      expect(container).toMatchSnapshot();
    });
  });
});
