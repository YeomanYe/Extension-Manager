import React, { forwardRef, useId } from 'react';
import './Form.css';

export interface FormInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  rows?: number;
  className?: string;
  id?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  disabled?: boolean;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, helperText, rows, className = '', id, value, onChange, placeholder, required, type, disabled }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    if (rows && rows > 1) {
      const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange?.(e as unknown as React.ChangeEvent<HTMLInputElement>);
      };

      return (
        <div className={['form-group', error ? 'has-error' : '', className].filter(Boolean).join(' ')}>
          {label && <label htmlFor={inputId} className="form-label">{label}</label>}
          <textarea
            id={inputId}
            className="form-input"
            rows={rows}
            value={value}
            onChange={handleTextareaChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
          />
          {helperText && !error && <span className="form-helper">{helperText}</span>}
          {error && <span className="form-error">{error}</span>}
        </div>
      );
    }

    return (
      <div className={['form-group', error ? 'has-error' : '', className].filter(Boolean).join(' ')}>
        {label && <label htmlFor={inputId} className="form-label">{label}</label>}
        <input
          ref={ref}
          id={inputId}
          className="form-input"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          type={type}
          disabled={disabled}
        />
        {helperText && !error && <span className="form-helper">{helperText}</span>}
        {error && <span className="form-error">{error}</span>}
      </div>
    );
  }
);

FormInput.displayName = 'FormInput';

export default FormInput;
