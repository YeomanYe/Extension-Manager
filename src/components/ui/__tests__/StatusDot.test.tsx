import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusDot } from '../StatusDot';

describe('StatusDot', () => {
  // Unit Tests
  describe('Unit Tests', () => {
    const getStatusDot = () => document.querySelector('.status-dot') as HTMLElement;

    it('normal: should render with default props', () => {
      render(<StatusDot />);
      const dot = getStatusDot();
      expect(dot).toBeInTheDocument();
      expect(dot).toHaveClass('status-dot');
      expect(dot).toHaveClass('status-md');
      expect(dot).toHaveClass('enabled');
    });

    it('normal: should render enabled status', () => {
      render(<StatusDot enabled={true} />);
      const dot = getStatusDot();
      expect(dot).toHaveClass('enabled');
      expect(dot).not.toHaveClass('disabled');
    });

    it('normal: should render disabled status', () => {
      render(<StatusDot enabled={false} />);
      const dot = getStatusDot();
      expect(dot).toHaveClass('disabled');
      expect(dot).not.toHaveClass('enabled');
    });

    it('normal: should render with different sizes', () => {
      const { rerender } = render(<StatusDot size="sm" />);
      expect(getStatusDot()).toHaveClass('status-sm');

      rerender(<StatusDot size="md" />);
      expect(getStatusDot()).toHaveClass('status-md');

      rerender(<StatusDot size="lg" />);
      expect(getStatusDot()).toHaveClass('status-lg');
    });

    it('edge: should render with custom className', () => {
      render(<StatusDot className="custom-class" />);
      const dot = getStatusDot();
      expect(dot).toHaveClass('custom-class');
    });

    it('edge: should handle enabled prop as undefined (default)', () => {
      render(<StatusDot enabled={undefined} />);
      const dot = getStatusDot();
      expect(dot).toHaveClass('enabled');
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for enabled status', () => {
      const { container } = render(<StatusDot enabled={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled status', () => {
      const { container } = render(<StatusDot enabled={false} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for small size', () => {
      const { container } = render(<StatusDot size="sm" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for medium size', () => {
      const { container } = render(<StatusDot size="md" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for large size', () => {
      const { container } = render(<StatusDot size="lg" />);
      expect(container).toMatchSnapshot();
    });
  });
});
