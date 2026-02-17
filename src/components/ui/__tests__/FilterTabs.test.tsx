import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterTabs, FilterTab } from '../FilterTabs';

describe('FilterTab', () => {
  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should render with label', () => {
      render(<FilterTab label="Tab 1" />);
      expect(screen.getByRole('button')).toHaveTextContent('Tab 1');
    });

    it('normal: should render active state', () => {
      render(<FilterTab label="Tab 1" active={true} />);
      expect(screen.getByRole('button')).toHaveClass('active');
    });

    it('normal: should render inactive state', () => {
      render(<FilterTab label="Tab 1" active={false} />);
      expect(screen.getByRole('button')).not.toHaveClass('active');
    });

    it('normal: should render with count', () => {
      render(<FilterTab label="Tab 1" count={5} />);
      expect(screen.getByText('5')).toBeInTheDocument();
    });

    it('normal: should not render count when undefined', () => {
      render(<FilterTab label="Tab 1" count={undefined} />);
      expect(document.querySelector('.tab-count')).not.toBeInTheDocument();
    });

    it('normal: should call onClick when clicked', () => {
      const handleClick = vi.fn();
      render(<FilterTab label="Tab 1" onClick={handleClick} />);
      fireEvent.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for inactive tab', () => {
      const { container } = render(<FilterTab label="Tab 1" active={false} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for active tab', () => {
      const { container } = render(<FilterTab label="Tab 1" active={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for tab with count', () => {
      const { container } = render(<FilterTab label="Tab 1" count={10} />);
      expect(container).toMatchSnapshot();
    });
  });
});

describe('FilterTabs', () => {
  const defaultTabs = [
    { label: 'Tab 1', value: 'tab1' },
    { label: 'Tab 2', value: 'tab2' },
    { label: 'Tab 3', value: 'tab3' },
  ];

  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should render with tabs', () => {
      render(<FilterTabs tabs={defaultTabs} />);
      expect(screen.getByText('Tab 1')).toBeInTheDocument();
      expect(screen.getByText('Tab 2')).toBeInTheDocument();
      expect(screen.getByText('Tab 3')).toBeInTheDocument();
    });

    it('normal: should render with counts', () => {
      const tabsWithCounts = [
        { label: 'Tab 1', value: 'tab1', count: 5 },
        { label: 'Tab 2', value: 'tab2', count: 10 },
      ];
      render(<FilterTabs tabs={tabsWithCounts} />);
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('normal: should set first tab as active by default', () => {
      render(<FilterTabs tabs={defaultTabs} />);
      const buttons = screen.getAllByRole('button');
      expect(buttons[0]).toHaveClass('active');
      expect(buttons[1]).not.toHaveClass('active');
      expect(buttons[2]).not.toHaveClass('active');
    });

    it('normal: should call onChange when tab is clicked', () => {
      const handleChange = vi.fn();
      render(<FilterTabs tabs={defaultTabs} onChange={handleChange} />);
      fireEvent.click(screen.getByText('Tab 2'));
      expect(handleChange).toHaveBeenCalledWith('tab2');
    });

    it('normal: should update active tab when clicked', () => {
      render(<FilterTabs tabs={defaultTabs} />);
      const buttons = screen.getAllByRole('button');

      fireEvent.click(screen.getByText('Tab 2'));
      expect(buttons[0]).not.toHaveClass('active');
      expect(buttons[1]).toHaveClass('active');
    });

    it('edge: should render with custom className', () => {
      render(<FilterTabs tabs={defaultTabs} className="custom-class" />);
      expect(document.querySelector('.filter-tabs')).toHaveClass('custom-class');
    });

    it('edge: should sync with controlled activeTab prop', () => {
      const { rerender } = render(<FilterTabs tabs={defaultTabs} activeTab="tab1" />);
      let buttons = screen.getAllByRole('button');
      expect(buttons[0]).toHaveClass('active');

      rerender(<FilterTabs tabs={defaultTabs} activeTab="tab2" />);
      buttons = screen.getAllByRole('button');
      expect(buttons[0]).not.toHaveClass('active');
      expect(buttons[1]).toHaveClass('active');
    });

    it('edge: should handle empty tabs array', () => {
      render(<FilterTabs tabs={[]} />);
      expect(document.querySelector('.filter-tabs')).toBeInTheDocument();
    });

    it('abnormal: should not throw with single tab', () => {
      const singleTab = [{ label: 'Single Tab', value: 'single' }];
      expect(() => render(<FilterTabs tabs={singleTab} />)).not.toThrow();
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for default tabs', () => {
      const { container } = render(<FilterTabs tabs={defaultTabs} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for tabs with counts', () => {
      const tabsWithCounts = [
        { label: 'Tab 1', value: 'tab1', count: 5 },
        { label: 'Tab 2', value: 'tab2', count: 10 },
      ];
      const { container } = render(<FilterTabs tabs={tabsWithCounts} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for controlled active tab', () => {
      const { container } = render(<FilterTabs tabs={defaultTabs} activeTab="tab2" />);
      expect(container).toMatchSnapshot();
    });
  });
});
