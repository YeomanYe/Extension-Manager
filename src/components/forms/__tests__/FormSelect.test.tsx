import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FormSelect } from '../FormSelect';

const mockOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

describe('FormSelect', () => {
  describe('Unit Tests', () => {
    it('normal: should render select element', () => {
      render(<FormSelect options={mockOptions} />);
      const select = screen.getByRole('combobox');
      expect(select).toBeInTheDocument();
    });

    it('normal: should render with label', () => {
      render(<FormSelect options={mockOptions} label="Test Label" />);
      expect(screen.getByText('Test Label')).toBeInTheDocument();
    });

    it('normal: should render all options', () => {
      render(<FormSelect options={mockOptions} />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });

    it('normal: should render placeholder', () => {
      render(<FormSelect options={mockOptions} placeholder="Select an option" />);
      expect(screen.getByText('Select an option')).toBeInTheDocument();
    });

    it('normal: should call onChange when selection changes', () => {
      const handleChange = vi.fn();
      render(<FormSelect options={mockOptions} onChange={handleChange} />);
      const select = screen.getByRole('combobox');
      fireEvent.change(select, { target: { value: 'option2' } });
      expect(handleChange).toHaveBeenCalledWith('option2');
    });

    it('normal: should show selected value', () => {
      render(<FormSelect options={mockOptions} value="option2" />);
      const select = screen.getByRole('combobox') as HTMLSelectElement;
      expect(select.value).toBe('option2');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<FormSelect options={mockOptions} disabled />);
      const select = screen.getByRole('combobox');
      expect(select).toBeDisabled();
    });

    it('edge: should have error class when error is present', () => {
      render(<FormSelect options={mockOptions} error="Error message" />);
      const container = document.querySelector('.form-group');
      expect(container).toHaveClass('has-error');
    });

    it('edge: should render error message', () => {
      render(<FormSelect options={mockOptions} error="Error message" />);
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });

    it('edge: should handle disabled option', () => {
      const optionsWithDisabled = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2', disabled: true },
      ];
      render(<FormSelect options={optionsWithDisabled} />);
      const option = screen.getByText('Option 2') as HTMLOptionElement;
      expect(option.disabled).toBe(true);
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<FormSelect options={mockOptions} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with label', () => {
      const { container } = render(<FormSelect options={mockOptions} label="Test Label" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with error', () => {
      const { container } = render(<FormSelect options={mockOptions} error="Error message" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with selected value', () => {
      const { container } = render(<FormSelect options={mockOptions} value="option2" />);
      expect(container).toMatchSnapshot();
    });
  });
});
