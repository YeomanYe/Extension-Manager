import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExtensionSelectItem } from '../ExtensionSelectItem';

describe('ExtensionSelectItem', () => {
  describe('Unit Tests', () => {
    it('normal: should render with label', () => {
      render(<ExtensionSelectItem label="Test Item" />);
      expect(screen.getByText('Test Item')).toBeInTheDocument();
    });

    it('normal: should render with icon', () => {
      render(<ExtensionSelectItem label="Test" icon={<span data-testid="icon">Icon</span>} />);
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });

    it('normal: should call onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<ExtensionSelectItem label="Test" onClick={handleClick} />);
      const item = screen.getByRole('button');
      fireEvent.click(item);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('normal: should render in selected state', () => {
      render(<ExtensionSelectItem label="Test" selected />);
      const item = document.querySelector('.extension-select-item');
      expect(item).toHaveClass('selected');
    });

    it('normal: should render as group', () => {
      render(<ExtensionSelectItem label="Test Group" isGroup />);
      const item = document.querySelector('.extension-select-item');
      expect(item).toHaveClass('is-group');
    });

    it('edge: should not have selected class when not selected', () => {
      render(<ExtensionSelectItem label="Test" selected={false} />);
      const item = document.querySelector('.extension-select-item');
      expect(item).not.toHaveClass('selected');
    });

    it('edge: should not have is-group class when not a group', () => {
      render(<ExtensionSelectItem label="Test" isGroup={false} />);
      const item = document.querySelector('.extension-select-item');
      expect(item).not.toHaveClass('is-group');
    });

    it('edge: should apply custom className', () => {
      render(<ExtensionSelectItem label="Test" className="custom-class" />);
      const item = document.querySelector('.extension-select-item');
      expect(item).toHaveClass('custom-class');
    });

    it('abnormal: should handle click without onClick handler', () => {
      render(<ExtensionSelectItem label="Test" />);
      const item = screen.getByRole('button');
      expect(() => fireEvent.click(item)).not.toThrow();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<ExtensionSelectItem label="Test Item" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with selected state', () => {
      const { container } = render(<ExtensionSelectItem label="Test" selected />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot as group', () => {
      const { container } = render(<ExtensionSelectItem label="Test Group" isGroup />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with icon', () => {
      const { container } = render(
        <ExtensionSelectItem label="Test" icon={<span>Icon</span>} />
      );
      expect(container).toMatchSnapshot();
    });
  });
});
