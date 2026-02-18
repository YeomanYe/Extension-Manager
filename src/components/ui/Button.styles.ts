/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import { css } from '@emotion/react';

export const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  border: 1px solid;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const sizeStyles = {
  sm: css`
    padding: 6px 12px;
    font-size: 11px;

    &.btn-switch {
      width: 36px;
      height: 20px;
      padding: 3px;

      .toggle-thumb {
        width: 14px;
        height: 14px;
      }
    }
  `,
  md: css`
    padding: 8px 14px;
    font-size: 12px;
    border-radius: 8px;

    &.btn-switch {
      width: 44px;
      height: 24px;
      padding: 3px;

      .toggle-thumb {
        width: 18px;
        height: 18px;
      }
    }
  `,
  lg: css`
    padding: 10px 18px;
    font-size: 13px;
    border-radius: 8px;

    &.btn-switch {
      width: 52px;
      height: 28px;
      padding: 3px;

      .toggle-thumb {
        width: 22px;
        height: 22px;
      }
    }
  `,
};

const variantStyles = {
  primary: css`
    background: rgba(0, 255, 200, 0.1);
    border-color: #00ffc8;
    color: #00ffc8;

    &:hover:not(:disabled) {
      background: rgba(0, 255, 200, 0.15);
    }
  `,
  secondary: css`
    background: transparent;
    border-color: rgba(0, 255, 200, 0.12);
    color: #8888a0;

    &:hover:not(:disabled) {
      border-color: rgba(0, 255, 200, 0.35);
      color: #f0f0f5;
    }
  `,
  danger: css`
    background: rgba(255, 71, 87, 0.1);
    border-color: #ff4757;
    color: #ff4757;

    &:hover:not(:disabled) {
      background: rgba(255, 71, 87, 0.2);
    }
  `,
  ghost: css`
    background: transparent;
    border-color: transparent;
    color: #8888a0;

    &:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.05);
      color: #f0f0f5;
    }
  `,
  switch: css`
    border-radius: 999px;
    background: rgba(0, 255, 200, 0.05);
    border: 1px solid rgba(0, 255, 200, 0.1);
    cursor: pointer;
    position: relative;
    transition: all 0.2s ease;
    padding: 3px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    color: transparent;
    overflow: hidden;

    &.active {
      background: rgba(0, 255, 200, 0.2);
      border-color: #00ffc8;
      justify-content: flex-end;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &:hover:not(:disabled) {
      border-color: rgba(0, 255, 200, 0.3);
      background: rgba(0, 255, 200, 0.1);
    }

    &:focus {
      outline: 2px solid #00ffc8;
      outline-offset: 2px;
    }

    &:focus:not(:focus-visible) {
      outline: none;
    }

    .toggle-thumb {
      position: relative;
      border-radius: 50%;
      background: #4a4a5a;
      transition: all 0.2s ease;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    &.active .toggle-thumb {
      background: #00ffc8;
      box-shadow: 0 0 10px rgba(0, 255, 200, 0.5);
    }

    &:hover:not(:disabled) .toggle-thumb {
      background: #8888a0;
    }
  `,
};

interface StyledButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'switch';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}

export const StyledButton = styled.button<StyledButtonProps>`
  ${buttonBase}
  ${(props) => sizeStyles[props.size || 'md']}
  ${(props) => variantStyles[props.variant || 'primary']}

  &.btn {
    &-primary {
      ${variantStyles.primary}
    }
    &-secondary {
      ${variantStyles.secondary}
    }
    &-danger {
      ${variantStyles.danger}
    }
    &-ghost {
      ${variantStyles.ghost}
    }
    &-sm {
      ${sizeStyles.sm}
    }
    &-md {
      ${sizeStyles.md}
    }
    &-lg {
      ${sizeStyles.lg}
    }
    &-loading {
      position: relative;
    }
  }
`;

export const iconButtonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  border: 1px solid rgba(0, 255, 200, 0.12);
  background: transparent;
  color: #8888a0;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    border-color: #00ffc8;
    color: #00ffc8;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

const iconButtonSizes = {
  sm: css`
    width: 28px;
    height: 28px;
  `,
  md: css`
    width: 32px;
    height: 32px;
  `,
  lg: css`
    width: 38px;
    height: 38px;
  `,
};

const iconButtonVariants = {
  default: css`
    &:hover:not(:disabled) {
      border-color: #00ffc8;
      color: #00ffc8;
    }
  `,
  danger: css`
    &:hover:not(:disabled) {
      border-color: #ff4757;
      color: #ff4757;
    }
  `,
};

interface StyledIconButtonProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'danger';
}

export const StyledIconButton = styled.button<StyledIconButtonProps>`
  ${iconButtonBase}
  ${(props) => iconButtonSizes[props.size || 'md']}
  ${(props) => iconButtonVariants[props.variant || 'default']}
`;

export const buttonIconStyles = css`
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 14px;
    height: 14px;
  }
`;

export const spinnerStyles = css`
  width: 14px;
  height: 14px;
  border: 2px solid transparent;
  border-top-color: currentColor;
  border-radius: 50%;
  animation: btn-spin 0.8s linear infinite;

  @keyframes btn-spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
