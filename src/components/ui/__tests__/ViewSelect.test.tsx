import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ViewSelect } from '../ViewSelect';

const mockOptions = [
  { value: 'grid', label: 'Grid View' },
  { value: 'list', label: 'List View' },
  { value: 'compact', label: 'Compact View' },
];

describe('ViewSelect', () => {
  describe('Unit Tests', () => {
    it('normal: should render with options', () => {
      render(
        <ViewSelect
          options={mockOptions}
          value="grid"
          onChange={() => {}}
        />
      );
      expect(screen.getByText('Grid View')).toBeInTheDocument();
    });

    it('normal: should call onChange when option is selected', () => {
      const handleChange = vi.fn();
      render(
        <ViewSelect
          options={mockOptions}
          value="grid"
          onChange={handleChange}
        />
      );
      const trigger = document.querySelector('.view-select-trigger');
      fireEvent.click(trigger!);

      const listOption = screen.getByText('List View');
      fireEvent.click(listOption);
      expect(handleChange).toHaveBeenCalledWith('list');
    });

    it('normal: should show selected option in trigger', () => {
      render(
        <ViewSelect
          options={mockOptions}
          value="list"
          onChange={() => {}}
        />
      );
      expect(screen.getByText('List View')).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(
        <ViewSelect
          options={mockOptions}
          value="grid"
          onChange={() => {}}
          className="custom-class"
        />
      );
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(
        <ViewSelect
          options={mockOptions}
          value="grid"
          onChange={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot when open', () => {
      const { container } = render(
        <ViewSelect
          options={mockOptions}
          value="grid"
          onChange={() => {}}
        />
      );
      const trigger = document.querySelector('.view-select-trigger');
      fireEvent.click(trigger!);
      expect(container).toMatchSnapshot();
    });
  });
});
