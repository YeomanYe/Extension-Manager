import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button, IconButton } from '../Button';

const getClassName = (element: Element): string => {
  return element.className.replace(/css-[a-z0-9]+/g, '').trim();
};

expect.extend({
  toHaveClass(received: Element, expectedClass: string) {
    const className = getClassName(received);
    const pass = className.split(' ').includes(expectedClass);
    return {
      pass,
      message: () => `Expected ${received.className} to contain ${expectedClass}`,
    };
  },
});

describe('Button', () => {
  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should render button with children', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button')).toHaveTextContent('Click me');
    });

    it('normal: should render with different variants', () => {
      const { rerender } = render(<Button variant="primary">Primary</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-primary');

      rerender(<Button variant="secondary">Secondary</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-secondary');

      rerender(<Button variant="danger">Danger</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-danger');

      rerender(<Button variant="ghost">Ghost</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-ghost');
    });

    it('normal: should render with different sizes', () => {
      const { rerender } = render(<Button size="sm">Small</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-sm');

      rerender(<Button size="md">Medium</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-md');

      rerender(<Button size="lg">Large</Button>);
      expect(screen.getByRole('button')).toHaveClass('btn-lg');
    });

    it('normal: should call onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<Button disabled>Disabled</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('edge: should show loading state', () => {
      render(<Button loading>Loading</Button>);
      expect(screen.getByRole('button')).toBeDisabled();
      expect(screen.getByRole('button')).toHaveClass('btn-loading');
    });

    it('abnormal: should not call onClick when disabled', () => {
      const handleClick = vi.fn();
      render(<Button disabled onClick={handleClick}>Disabled</Button>);
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('abnormal: should not call onClick when loading', () => {
      const handleClick = vi.fn();
      render(<Button loading onClick={handleClick}>Loading</Button>);
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for primary button', () => {
      const { container } = render(<Button variant="primary">Primary Button</Button>);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('normal: should match snapshot for secondary button', () => {
      const { container } = render(<Button variant="secondary">Secondary Button</Button>);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('normal: should match snapshot for danger button', () => {
      const { container } = render(<Button variant="danger">Danger Button</Button>);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('normal: should match snapshot for ghost button', () => {
      const { container } = render(<Button variant="ghost">Ghost Button</Button>);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('normal: should match snapshot for loading button', () => {
      const { container } = render(<Button loading>Loading Button</Button>);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled button', () => {
      const { container } = render(<Button disabled>Disabled Button</Button>);
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});

describe('IconButton', () => {
  describe('Unit Tests', () => {
    it('normal: should render icon button with children', () => {
      render(<IconButton><span>Icon</span></IconButton>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('normal: should render with different variants', () => {
      const { rerender } = render(<IconButton variant="default">Icon</IconButton>);
      expect(screen.getByRole('button')).toHaveClass('icon-btn-default');

      rerender(<IconButton variant="danger">Icon</IconButton>);
      expect(screen.getByRole('button')).toHaveClass('icon-btn-danger');
    });

    it('normal: should render with different sizes', () => {
      const { rerender } = render(<IconButton size="sm">Icon</IconButton>);
      expect(screen.getByRole('button')).toHaveClass('icon-btn-sm');

      rerender(<IconButton size="md">Icon</IconButton>);
      expect(screen.getByRole('button')).toHaveClass('icon-btn-md');

      rerender(<IconButton size="lg">Icon</IconButton>);
      expect(screen.getByRole('button')).toHaveClass('icon-btn-lg');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<IconButton disabled>Icon</IconButton>);
      expect(screen.getByRole('button')).toBeDisabled();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for icon button', () => {
      const { container } = render(<IconButton>Icon</IconButton>);
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
