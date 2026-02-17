import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { GroupIcon } from '../GroupIcon';

describe('GroupIcon', () => {
  describe('Unit Tests', () => {
    it('normal: should render with default emoji', () => {
      render(<GroupIcon />);
      const icon = document.querySelector('.group-icon');
      expect(icon).toHaveTextContent('📁');
    });

    it('normal: should render with custom emoji', () => {
      render(<GroupIcon icon="🚀" />);
      const icon = document.querySelector('.group-icon');
      expect(icon).toHaveTextContent('🚀');
    });

    it('normal: should render with different sizes', () => {
      const { rerender } = render(<GroupIcon size="sm" />);
      let icon = document.querySelector('.group-icon');
      expect(icon).toHaveStyle({ width: '28px', height: '28px' });

      rerender(<GroupIcon size="md" />);
      icon = document.querySelector('.group-icon');
      expect(icon).toHaveStyle({ width: '36px', height: '36px' });

      rerender(<GroupIcon size="lg" />);
      icon = document.querySelector('.group-icon');
      expect(icon).toHaveStyle({ width: '48px', height: '48px' });
    });

    it('normal: should render with custom color', () => {
      render(<GroupIcon color="#ff0000" />);
      const icon = document.querySelector('.group-icon');
      const style = icon?.getAttribute('style') || '';
      // GroupIcon converts hex color to rgb and applies 15% opacity
      expect(style).toContain('rgb(255, 0, 0)');
    });

    it('edge: should apply custom className', () => {
      render(<GroupIcon className="custom-class" />);
      const icon = document.querySelector('.custom-class');
      expect(icon).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<GroupIcon />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with custom icon', () => {
      const { container } = render(<GroupIcon icon="🚀" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with custom color', () => {
      const { container } = render(<GroupIcon color="#ff0000" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with small size', () => {
      const { container } = render(<GroupIcon size="sm" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with large size', () => {
      const { container } = render(<GroupIcon size="lg" />);
      expect(container).toMatchSnapshot();
    });
  });
});
