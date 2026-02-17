import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExtensionCard } from '../ExtensionCard';
import type { ExtensionInfo } from '../../types';

const mockExtension: ExtensionInfo = {
  id: 'test-ext-1',
  name: 'Test Extension',
  description: 'A test extension description',
  enabled: true,
  version: '1.0.0',
  permissions: ['storage', 'tabs'],
  installTime: Date.now(),
  updateTime: Date.now(),
  homepageUrl: 'https://example.com',
};

describe('ExtensionCard', () => {
  describe('Unit Tests', () => {
    it('normal: should render extension card with default variant', () => {
      render(<ExtensionCard extension={mockExtension} />);
      expect(screen.getByText('Test Extension')).toBeInTheDocument();
      expect(screen.getByText('v1.0.0')).toBeInTheDocument();
    });

    it('normal: should render extension card with compact variant', () => {
      render(<ExtensionCard extension={mockExtension} variant="compact" />);
      expect(screen.getByText('Test Extension')).toBeInTheDocument();
    });

    it('normal: should call onClick when card is clicked', () => {
      const handleClick = vi.fn();
      render(<ExtensionCard extension={mockExtension} onClick={handleClick} />);
      const card = document.querySelector('.extension-card');
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledWith('test-ext-1');
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<ExtensionCard extension={mockExtension} onToggle={handleToggle} />);
      const toggleButton = document.querySelector('.extension-card .toggle-switch');
      fireEvent.click(toggleButton!);
      expect(handleToggle).toHaveBeenCalled();
    });

    it('normal: should call onSettings when settings button is clicked', () => {
      const handleSettings = vi.fn();
      render(<ExtensionCard extension={mockExtension} onSettings={handleSettings} />);
      const settingsButton = screen.getByTitle('Settings');
      fireEvent.click(settingsButton);
      expect(handleSettings).toHaveBeenCalledWith('test-ext-1');
    });

    it('normal: should call onUninstall when uninstall button is clicked', () => {
      const handleUninstall = vi.fn();
      render(<ExtensionCard extension={mockExtension} onUninstall={handleUninstall} />);
      const uninstallButton = screen.getByTitle('Uninstall');
      fireEvent.click(uninstallButton);
      expect(handleUninstall).toHaveBeenCalledWith('test-ext-1');
    });

    it('normal: should show disabled class when extension is disabled', () => {
      const disabledExtension = { ...mockExtension, enabled: false };
      render(<ExtensionCard extension={disabledExtension} />);
      const card = document.querySelector('.extension-card');
      expect(card).toHaveClass('disabled');
    });

    it('normal: should not show disabled class when extension is enabled', () => {
      render(<ExtensionCard extension={mockExtension} />);
      const card = document.querySelector('.extension-card');
      expect(card).not.toHaveClass('disabled');
    });

    it('edge: should handle card click in compact variant', () => {
      const handleClick = vi.fn();
      render(<ExtensionCard extension={mockExtension} variant="compact" onClick={handleClick} />);
      const card = document.querySelector('.extension-item');
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledWith('test-ext-1');
    });

    it('edge: should handle toggle in compact variant', () => {
      const handleToggle = vi.fn();
      render(<ExtensionCard extension={mockExtension} variant="compact" onToggle={handleToggle} />);
      const toggleButton = document.querySelector('.extension-item .toggle-switch');
      fireEvent.click(toggleButton!);
      expect(handleToggle).toHaveBeenCalled();
    });

    it('abnormal: should stop propagation on settings click', () => {
      const handleClick = vi.fn();
      const handleSettings = vi.fn();
      render(
        <div onClick={handleClick}>
          <ExtensionCard extension={mockExtension} onClick={handleClick} onSettings={handleSettings} />
        </div>
      );
      const settingsButton = screen.getByTitle('Settings');
      fireEvent.click(settingsButton);
      expect(handleSettings).toHaveBeenCalled();
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('abnormal: should stop propagation on uninstall click', () => {
      const handleClick = vi.fn();
      const handleUninstall = vi.fn();
      render(
        <div onClick={handleClick}>
          <ExtensionCard extension={mockExtension} onClick={handleClick} onUninstall={handleUninstall} />
        </div>
      );
      const uninstallButton = screen.getByTitle('Uninstall');
      fireEvent.click(uninstallButton);
      expect(handleUninstall).toHaveBeenCalled();
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for default variant', () => {
      const { container } = render(<ExtensionCard extension={mockExtension} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for compact variant', () => {
      const { container } = render(<ExtensionCard extension={mockExtension} variant="compact" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled extension', () => {
      const disabledExtension = { ...mockExtension, enabled: false };
      const { container } = render(<ExtensionCard extension={disabledExtension} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with all callbacks', () => {
      const { container } = render(
        <ExtensionCard
          extension={mockExtension}
          onToggle={() => {}}
          onSettings={() => {}}
          onUninstall={() => {}}
          onClick={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });
  });
});
