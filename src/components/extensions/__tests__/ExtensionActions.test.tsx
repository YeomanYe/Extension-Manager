import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExtensionActions } from '../ExtensionActions';
import type { ExtensionInfo } from '../../types';

const mockExtension: ExtensionInfo = {
  id: 'test-ext-1',
  name: 'Test Extension',
  description: 'A test extension',
  enabled: true,
  version: '1.0.0',
  permissions: ['storage', 'tabs'],
  installTime: Date.now(),
  updateTime: Date.now(),
  homepageUrl: 'https://example.com',
};

describe('ExtensionActions', () => {
  describe('Unit Tests', () => {
    it('normal: should render with enabled state', () => {
      render(<ExtensionActions enabled={true} />);
      const toggle = document.querySelector('.toggle-switch');
      expect(toggle).toBeInTheDocument();
    });

    it('normal: should render with disabled state', () => {
      render(<ExtensionActions enabled={false} />);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<ExtensionActions enabled={true} onToggle={handleToggle} />);
      const toggle = screen.getByRole('button');
      fireEvent.click(toggle);
      expect(handleToggle).toHaveBeenCalled();
    });

    it('normal: should render settings button when onSettings is provided', () => {
      const handleSettings = vi.fn();
      render(<ExtensionActions enabled={true} onSettings={handleSettings} />);
      const settingsButtons = screen.getAllByTitle('Settings');
      expect(settingsButtons.length).toBeGreaterThan(0);
    });

    it('normal: should call onSettings when settings button is clicked', () => {
      const handleSettings = vi.fn();
      render(<ExtensionActions enabled={true} onSettings={handleSettings} />);
      const settingsButton = screen.getByTitle('Settings');
      fireEvent.click(settingsButton);
      expect(handleSettings).toHaveBeenCalledTimes(1);
    });

    it('normal: should render uninstall button when onUninstall is provided', () => {
      const handleUninstall = vi.fn();
      render(<ExtensionActions enabled={true} onUninstall={handleUninstall} />);
      const uninstallButtons = screen.getAllByTitle('Uninstall');
      expect(uninstallButtons.length).toBeGreaterThan(0);
    });

    it('normal: should call onUninstall when uninstall button is clicked', () => {
      const handleUninstall = vi.fn();
      render(<ExtensionActions enabled={true} onUninstall={handleUninstall} />);
      const uninstallButton = screen.getByTitle('Uninstall');
      fireEvent.click(uninstallButton);
      expect(handleUninstall).toHaveBeenCalledTimes(1);
    });

    it('edge: should render with custom className', () => {
      render(<ExtensionActions enabled={true} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('edge: should not render settings button when onSettings is not provided', () => {
      render(<ExtensionActions enabled={true} />);
      expect(screen.queryByTitle('Settings')).not.toBeInTheDocument();
    });

    it('edge: should not render uninstall button when onUninstall is not provided', () => {
      render(<ExtensionActions enabled={true} />);
      expect(screen.queryByTitle('Uninstall')).not.toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for enabled state', () => {
      const { container } = render(<ExtensionActions enabled={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for disabled state', () => {
      const { container } = render(<ExtensionActions enabled={false} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with all actions', () => {
      const { container } = render(
        <ExtensionActions
          enabled={true}
          onToggle={() => {}}
          onSettings={() => {}}
          onUninstall={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });
  });
});
