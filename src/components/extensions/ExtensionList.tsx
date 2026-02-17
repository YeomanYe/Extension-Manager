import React, { useState, useCallback, useMemo } from 'react';
import { ExtensionInfo } from '../../types';
import { ExtensionCard } from './ExtensionCard';
import { SearchInput } from '../ui';
import './ExtensionList.css';

// Empty state icon - cube
const emptyIcon = (
  <svg viewBox="0 0 32 32" width="48" height="48">
    <rect x="2" y="2" width="28" height="28" rx="6" fill="#12121a" />
    <path d="M16 8 L24 12 L24 20 L16 24 L8 20 L8 12 Z" fill="#00ffc8" opacity="0.3" />
    <path d="M8 12 L8 20 L12 22 L12 14 Z" fill="#00b38f" opacity="0.3" />
    <path d="M24 12 L24 20 L20 22 L20 14 Z" fill="#0099cc" opacity="0.3" />
  </svg>
);

export interface ExtensionListProps {
  extensions: ExtensionInfo[];
  onToggle?: (id: string, enabled: boolean) => void;
  onSettings?: (id: string) => void;
  onUninstall?: (id: string) => void;
  onExtensionClick?: (id: string) => void;
  emptyMessage?: string;
  isLoading?: boolean;
}

export const ExtensionList: React.FC<ExtensionListProps> = ({
  extensions,
  onToggle,
  onSettings,
  onUninstall,
  onExtensionClick,
  emptyMessage = 'No extensions found',
  isLoading = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExtensions = useMemo(() => {
    if (!searchQuery.trim()) return extensions;
    const query = searchQuery.toLowerCase();
    return extensions.filter((ext) =>
      ext.name.toLowerCase().includes(query) ||
      ext.description?.toLowerCase().includes(query)
    );
  }, [extensions, searchQuery]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  if (extensions.length === 0) {
    return (
      <div className="extension-list-empty">
        <span className="empty-icon">{emptyIcon}</span>
        <p className="empty-message">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="extension-list">
      <div className="extension-list-search">
        <SearchInput
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search extensions..."
        />
      </div>
      <div className="extension-list-content">
        {filteredExtensions.length > 0 ? (
          filteredExtensions.map((extension) => (
            <ExtensionCard
              key={extension.id}
              extension={extension}
              onToggle={onToggle}
              onSettings={onSettings}
              onUninstall={onUninstall}
              onClick={onExtensionClick}
              isLoading={isLoading}
            />
          ))
        ) : (
          <div className="extension-list-empty">
            <span className="empty-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" strokeDasharray="2 2" />
              </svg>
            </span>
            <p className="empty-message">No extensions match "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExtensionList;
