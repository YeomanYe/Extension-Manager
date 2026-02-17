/** @jsxImportSource @emotion/react */
import React from 'react';
import {
  StyledButton,
  StyledIconButton,
  buttonIconStyles,
  spinnerStyles,
} from './Button.styles';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  className,
  disabled,
  ...props
}) => {
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;
  const loadingClass = loading ? 'btn-loading' : '';
  
  return (
    <StyledButton
      variant={variant}
      size={size}
      className={`btn ${variantClass} ${sizeClass} ${loadingClass} ${className || ''}`.trim()}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span css={spinnerStyles} className="btn-spinner" />}
      {icon && iconPosition === 'left' && (
        <span css={buttonIconStyles}>{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span css={buttonIconStyles}>{icon}</span>
      )}
    </StyledButton>
  );
};

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'danger';
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  size = 'md',
  variant = 'default',
  className,
  ...props
}) => {
  const sizeClass = `icon-btn-${size}`;
  const variantClass = `icon-btn-${variant}`;
  
  return (
    <StyledIconButton
      size={size}
      variant={variant}
      className={`icon-btn ${sizeClass} ${variantClass} ${className || ''}`.trim()}
      {...props}
    >
      {children}
    </StyledIconButton>
  );
};

export default Button;
