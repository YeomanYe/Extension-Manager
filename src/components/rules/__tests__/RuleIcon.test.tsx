import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { RuleIcon } from '../RuleIcon';

describe('RuleIcon', () => {
  describe('Unit Tests', () => {
    it('normal: should render domain type icon', () => {
      render(<RuleIcon type="domain" />);
      const icon = document.querySelector('.rule-icon');
      expect(icon).toHaveTextContent('🌐');
    });

    it('normal: should render schedule type icon', () => {
      render(<RuleIcon type="schedule" />);
      const icon = document.querySelector('.rule-icon');
      expect(icon).toHaveTextContent('⏰');
    });

    it('normal: should have correct class for domain type', () => {
      render(<RuleIcon type="domain" />);
      const icon = document.querySelector('.rule-icon-domain');
      expect(icon).toBeInTheDocument();
    });

    it('normal: should have correct class for schedule type', () => {
      render(<RuleIcon type="schedule" />);
      const icon = document.querySelector('.rule-icon-schedule');
      expect(icon).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(<RuleIcon type="domain" className="custom-class" />);
      const icon = document.querySelector('.custom-class');
      expect(icon).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for domain type', () => {
      const { container } = render(<RuleIcon type="domain" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for schedule type', () => {
      const { container } = render(<RuleIcon type="schedule" />);
      expect(container).toMatchSnapshot();
    });
  });
});
