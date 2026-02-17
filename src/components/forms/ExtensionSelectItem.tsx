import React from 'react';
import './Form.css';

export interface ExtensionSelectItemProps {
  icon?: React.ReactNode;
  label: string;
  isGroup?: boolean;
  selected?: boolean;
  className?: string;
  onClick?: () => void;
}

export const ExtensionSelectItem: React.FC<ExtensionSelectItemProps> = ({
  icon,
  label,
  isGroup = false,
  selected = false,
  className = '',
  onClick,
}) => {
  return (
    <div
      className={['extension-select-item', isGroup ? 'is-group' : '', selected ? 'selected' : '', className]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      {icon && <span className="extension-select-icon">{icon}</span>}
      <span className="extension-select-label">{label}</span>
    </div>
  );
};

export default ExtensionSelectItem;
