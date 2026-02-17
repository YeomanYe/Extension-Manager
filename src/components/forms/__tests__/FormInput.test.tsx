import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FormInput } from '../FormInput';

describe('FormInput', () => {
  describe('Unit Tests', () => {
    it('normal: should render input element', () => {
      render(<FormInput />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('normal: should render with label', () => {
      render(<FormInput label="Test Label" />);
      expect(screen.getByText('Test Label')).toBeInTheDocument();
    });

    it('normal: should render with placeholder', () => {
      render(<FormInput placeholder="Enter text" />);
      const input = screen.getByPlaceholderText('Enter text');
      expect(input).toBeInTheDocument();
    });

    it('normal: should render with value', () => {
      render(<FormInput value="Test Value" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveValue('Test Value');
    });

    it('normal: should call onChange when value changes', () => {
      const handleChange = vi.fn();
      render(<FormInput onChange={handleChange} />);
      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'new value' } });
      expect(handleChange).toHaveBeenCalled();
    });

    it('normal: should render with helper text', () => {
      render(<FormInput helperText="Helper message" />);
      expect(screen.getByText('Helper message')).toBeInTheDocument();
    });

    it('normal: should render with error message', () => {
      render(<FormInput error="Error message" />);
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });

    it('normal: should hide helper text when error is shown', () => {
      render(<FormInput helperText="Helper message" error="Error message" />);
      expect(screen.queryByText('Helper message')).not.toBeInTheDocument();
    });

    it('normal: should render as textarea when rows > 1', () => {
      render(<FormInput rows={3} />);
      const textarea = document.querySelector('textarea');
      expect(textarea).toBeInTheDocument();
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<FormInput disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
    });

    it('edge: should render with required attribute', () => {
      render(<FormInput required />);
      const input = screen.getByRole('textbox');
      expect(input).toBeRequired();
    });

    it('edge: should apply custom className', () => {
      render(<FormInput className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('edge: should have error class when error is present', () => {
      render(<FormInput error="Error" />);
      const container = document.querySelector('.form-group');
      expect(container).toHaveClass('has-error');
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(<FormInput />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with label', () => {
      const { container } = render(<FormInput label="Test Label" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with error', () => {
      const { container } = render(<FormInput error="Error message" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot as textarea', () => {
      const { container } = render(<FormInput rows={3} />);
      expect(container).toMatchSnapshot();
    });
  });
});
