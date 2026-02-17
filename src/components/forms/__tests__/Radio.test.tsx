import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RadioGroup } from '../Radio';

const mockOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

describe('RadioGroup', () => {
  describe('Unit Tests', () => {
    it('normal: should render all radio options', () => {
      render(<RadioGroup options={mockOptions} />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });

    it('normal: should render with label', () => {
      render(<RadioGroup options={mockOptions} label="Test Label" />);
      expect(screen.getByText('Test Label')).toBeInTheDocument();
    });

    it('normal: should call onChange when option is selected', () => {
      const handleChange = vi.fn();
      render(<RadioGroup options={mockOptions} onChange={handleChange} />);
      const option1 = screen.getByText('Option 1').closest('.radio-item');
      const radio = option1?.querySelector('.radio');
      fireEvent.click(radio!);
      expect(handleChange).toHaveBeenCalledWith('option1');
    });

    it('normal: should show active state for selected option', () => {
      render(<RadioGroup options={mockOptions} value="option2" />);
      const option2 = screen.getByText('Option 2').closest('.radio-item');
      const radio = option2?.querySelector('.radio');
      expect(radio).toHaveClass('active');
    });

    it('normal: should not show active state for unselected options', () => {
      render(<RadioGroup options={mockOptions} value="option2" />);
      const option1 = screen.getByText('Option 1').closest('.radio-item');
      const radio = option1?.querySelector('.radio');
      expect(radio).not.toHaveClass('active');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<RadioGroup options={mockOptions} disabled />);
      const container = document.querySelector('.radio-group');
      const options = container?.querySelectorAll('.radio-item');
      options?.forEach((opt) => {
        expect(opt).toHaveClass('disabled');
      });
    });

    it('edge: should not call onChange when disabled', () => {
      const handleChange = vi.fn();
      render(<RadioGroup options={mockOptions} disabled onChange={handleChange} />);
      const option1 = screen.getByText('Option 1').closest('.radio-item');
      const radio = option1?.querySelector('.radio');
      fireEvent.click(radio!);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('edge: should apply custom className', () => {
      render(<RadioGroup options={mockOptions} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('edge: should have disabled class for disabled options', () => {
      const optionsWithDisabled = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2', disabled: true },
      ];
      render(<RadioGroup options={optionsWithDisabled} />);
      const option2 = screen.getByText('Option 2').closest('.radio-item');
      expect(option2).toHaveClass('disabled');
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<RadioGroup options={mockOptions} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with label', () => {
      const { container } = render(<RadioGroup options={mockOptions} label="Test Label" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with selected value', () => {
      const { container } = render(<RadioGroup options={mockOptions} value="option2" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot when disabled', () => {
      const { container } = render(<RadioGroup options={mockOptions} disabled />);
      expect(container).toMatchSnapshot();
    });
  });
});
