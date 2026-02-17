import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RuleEnabledToggle } from '../RuleEnabledToggle';

describe('RuleEnabledToggle', () => {
  describe('Unit Tests', () => {
    it('normal: should render with enabled state', () => {
      render(<RuleEnabledToggle enabled={true} onChange={() => {}} />);
      const label = document.querySelector('.toggle-label');
      expect(label).toHaveTextContent('Active');
      expect(label).toHaveClass('active');
    });

    it('normal: should render with disabled state', () => {
      render(<RuleEnabledToggle enabled={false} onChange={() => {}} />);
      const label = document.querySelector('.toggle-label');
      expect(label).toHaveTextContent('Inactive');
      expect(label).not.toHaveClass('active');
    });

    it('normal: should call onChange when toggle is clicked', () => {
      const handleChange = vi.fn();
      render(<RuleEnabledToggle enabled={false} onChange={handleChange} />);
      const toggle = document.querySelector('.toggle-switch');
      fireEvent.click(toggle!);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('edge: should be disabled when disabled prop is true', () => {
      const handleChange = vi.fn();
      render(<RuleEnabledToggle enabled={true} onChange={handleChange} disabled />);
      const toggle = document.querySelector('.toggle-switch');
      expect(toggle).toBeDisabled();
    });

    it('edge: should not call onChange when disabled', () => {
      const handleChange = vi.fn();
      render(<RuleEnabledToggle enabled={false} onChange={handleChange} disabled />);
      const toggle = document.querySelector('.toggle-switch');
      fireEvent.click(toggle!);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('edge: should apply custom className', () => {
      render(<RuleEnabledToggle enabled={true} onChange={() => {}} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for enabled state', () => {
      const { container } = render(<RuleEnabledToggle enabled={true} onChange={() => {}} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled state', () => {
      const { container } = render(<RuleEnabledToggle enabled={false} onChange={() => {}} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot when toggle is disabled', () => {
      const { container } = render(<RuleEnabledToggle enabled={true} onChange={() => {}} disabled />);
      expect(container).toMatchSnapshot();
    });
  });
});
