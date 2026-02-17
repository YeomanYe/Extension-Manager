import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatsBar, StatsItem } from '../StatsBar';

describe('StatsBar', () => {
  describe('Unit Tests', () => {
    it('normal: should render stats bar with values', () => {
      render(<StatsBar total={10} enabled={7} disabled={3} />);
      expect(screen.getByText('Total')).toBeInTheDocument();
      expect(screen.getByText('10')).toBeInTheDocument();
      expect(screen.getByText('On')).toBeInTheDocument();
      expect(screen.getByText('7')).toBeInTheDocument();
      expect(screen.getByText('Off')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(<StatsBar total={10} enabled={7} disabled={3} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<StatsBar total={10} enabled={7} disabled={3} />);
      expect(container).toMatchSnapshot();
    });
  });
});

describe('StatsItem', () => {
  describe('Unit Tests', () => {
    it('normal: should render with value and label', () => {
      render(<StatsItem value={5} label="Test" />);
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('normal: should render with enabled state', () => {
      render(<StatsItem value={5} label="Test" enabled />);
      const item = document.querySelector('.stat-item');
      expect(item).toHaveClass('enabled');
    });

    it('normal: should render with disabled state', () => {
      render(<StatsItem value={5} label="Test" disabled />);
      const item = document.querySelector('.stat-item');
      expect(item).toHaveClass('disabled');
    });

    it('edge: should apply custom className', () => {
      render(<StatsItem value={5} label="Test" className="custom-class" />);
      const item = document.querySelector('.custom-class');
      expect(item).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<StatsItem value={5} label="Test" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with enabled state', () => {
      const { container } = render(<StatsItem value={5} label="Test" enabled />);
      expect(container).toMatchSnapshot();
    });
  });
});
