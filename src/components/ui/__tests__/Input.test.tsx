import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input, SearchInput } from '../Input';

describe('Input', () => {
  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should render input with default props', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
      expect(input).toHaveClass('input');
    });

    it('normal: should render with placeholder', () => {
      render(<Input placeholder="Enter text" />);
      const input = screen.getByPlaceholderText('Enter text');
      expect(input).toBeInTheDocument();
    });

    it('normal: should render with value', () => {
      render(<Input value="Test value" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveValue('Test value');
    });

    it('normal: should call onChange when value changes', () => {
      const handleChange = vi.fn();
      render(<Input onChange={handleChange} />);
      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'New value' } });
      expect(handleChange).toHaveBeenCalled();
    });

    it('normal: should render with icon', () => {
      render(<Input icon={<span>Icon</span>} />);
      expect(document.querySelector('.input-icon-container')).toBeInTheDocument();
    });

    it('normal: should render error state', () => {
      render(<Input error="Error message" />);
      expect(screen.getByText('Error message')).toBeInTheDocument();
      expect(document.querySelector('.input-wrapper')).toHaveClass('has-error');
    });

    it('edge: should be disabled when disabled prop is true', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
    });

    it('edge: should render with custom className', () => {
      render(<Input className="custom-class" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('custom-class');
    });

    it('edge: should handle different input types', () => {
      const { rerender } = render(<Input type="text" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');

      rerender(<Input type="password" />);
      // password inputs don't expose textbox role, check by querySelector
      const passwordInput = document.querySelector('input[type="password"]') as HTMLInputElement;
      expect(passwordInput).toHaveAttribute('type', 'password');

      rerender(<Input type="email" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    });

    it('abnormal: should handle onChange when disabled', () => {
      const handleChange = vi.fn();
      render(<Input disabled onChange={handleChange} />);
      const input = screen.getByRole('textbox');
      // When disabled, input still receives change events but user interaction is blocked
      fireEvent.change(input, { target: { value: 'New value' } });
      // Note: React fires onChange even for disabled inputs, but value cannot be changed
      expect(input).toBeDisabled();
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for default input', () => {
      const { container } = render(<Input />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for input with placeholder', () => {
      const { container } = render(<Input placeholder="Enter text" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for input with value', () => {
      const { container } = render(<Input value="Test value" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for input with error', () => {
      const { container } = render(<Input error="Error message" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled input', () => {
      const { container } = render(<Input disabled />);
      expect(container).toMatchSnapshot();
    });
  });
});

describe('SearchInput', () => {
  describe('Unit Tests', () => {
    it('normal: should render with default placeholder', () => {
      render(<SearchInput />);
      expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument();
    });

    it('normal: should render with custom placeholder', () => {
      render(<SearchInput placeholder="Custom search" />);
      expect(screen.getByPlaceholderText('Custom search')).toBeInTheDocument();
    });

    it('normal: should render with value', () => {
      render(<SearchInput value="Test search" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveValue('Test search');
    });

    it('normal: should call onChange when value changes', () => {
      const handleChange = vi.fn();
      render(<SearchInput onChange={handleChange} />);
      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'New search' } });
      expect(handleChange).toHaveBeenCalledWith('New search');
    });

    it('normal: should render search icon', () => {
      render(<SearchInput />);
      expect(document.querySelector('.search-icon')).toBeInTheDocument();
    });

    it('edge: should handle empty value', () => {
      render(<SearchInput value="" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveValue('');
    });

    it('edge: should call onFocus when focused', () => {
      const handleFocus = vi.fn();
      render(<SearchInput onFocus={handleFocus} />);
      const input = screen.getByRole('textbox');
      fireEvent.focus(input);
      expect(handleFocus).toHaveBeenCalled();
    });

    it('edge: should call onBlur when blurred', () => {
      const handleBlur = vi.fn();
      render(<SearchInput onBlur={handleBlur} />);
      const input = screen.getByRole('textbox');
      fireEvent.blur(input);
      expect(handleBlur).toHaveBeenCalled();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for default search input', () => {
      const { container } = render(<SearchInput />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for search input with value', () => {
      const { container } = render(<SearchInput value="Test" />);
      expect(container).toMatchSnapshot();
    });
  });
});
