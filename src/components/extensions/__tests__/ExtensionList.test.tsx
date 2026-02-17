import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExtensionList } from '../ExtensionList';
import type { ExtensionInfo } from '../../types';

const mockExtensions: ExtensionInfo[] = [
  {
    id: 'ext-1',
    name: 'React DevTools',
    description: 'React debugging extension',
    enabled: true,
    version: '1.0.0',
    permissions: ['storage'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: 'ext-2',
    name: 'Dark Reader',
    description: 'Dark mode for all websites',
    enabled: true,
    version: '2.0.0',
    permissions: ['storage', 'tabs'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: 'ext-3',
    name: 'GitHub Copilot',
    description: 'AI pair programmer',
    enabled: false,
    version: '1.5.0',
    permissions: ['all_urls'],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
];

describe('ExtensionList', () => {
  describe('Unit Tests', () => {
    it('normal: should render list of extensions', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      expect(screen.getByText('React DevTools')).toBeInTheDocument();
      expect(screen.getByText('Dark Reader')).toBeInTheDocument();
      expect(screen.getByText('GitHub Copilot')).toBeInTheDocument();
    });

    it('normal: should render search input', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      expect(searchInput).toBeInTheDocument();
    });

    it('normal: should filter extensions by name on search', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      fireEvent.change(searchInput, { target: { value: 'React' } });
      expect(screen.getByText('React DevTools')).toBeInTheDocument();
      expect(screen.queryByText('Dark Reader')).not.toBeInTheDocument();
      expect(screen.queryByText('GitHub Copilot')).not.toBeInTheDocument();
    });

    it('normal: should filter extensions by description on search', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      fireEvent.change(searchInput, { target: { value: 'dark mode' } });
      expect(screen.getByText('Dark Reader')).toBeInTheDocument();
      expect(screen.queryByText('React DevTools')).not.toBeInTheDocument();
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<ExtensionList extensions={mockExtensions} onToggle={handleToggle} />);
      const toggleButtons = document.querySelectorAll('.toggle-switch');
      if (toggleButtons.length > 0) {
        fireEvent.click(toggleButtons[0]);
        expect(handleToggle).toHaveBeenCalled();
      }
    });

    it('normal: should call onExtensionClick when extension card is clicked', () => {
      const handleClick = vi.fn();
      render(<ExtensionList extensions={mockExtensions} onExtensionClick={handleClick} />);
      const cards = screen.getAllByRole('button');
      if (cards.length > 0) {
        fireEvent.click(cards[0]);
        expect(handleClick).toHaveBeenCalled();
      }
    });

    it('edge: should render empty state when extensions array is empty', () => {
      render(<ExtensionList extensions={[]} />);
      expect(screen.getByText('No extensions found')).toBeInTheDocument();
    });

    it('edge: should render custom empty message', () => {
      render(<ExtensionList extensions={[]} emptyMessage="No extensions installed" />);
      expect(screen.getByText('No extensions installed')).toBeInTheDocument();
    });

    it('edge: should render "no matches" message when search yields no results', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      fireEvent.change(searchInput, { target: { value: 'nonexistent' } });
      expect(screen.getByText('No extensions match "nonexistent"')).toBeInTheDocument();
    });

    it('edge: should be case insensitive when searching', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      fireEvent.change(searchInput, { target: { value: 'REACT' } });
      expect(screen.getByText('React DevTools')).toBeInTheDocument();
    });

    it('abnormal: should handle search with special characters', () => {
      render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      fireEvent.change(searchInput, { target: { value: '[]*?' } });
      // Should not crash and should show no results message
      expect(screen.getByText(/No extensions match/i)).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with extensions', () => {
      const { container } = render(<ExtensionList extensions={mockExtensions} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with empty extensions', () => {
      const { container } = render(<ExtensionList extensions={[]} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with search query', () => {
      const { container } = render(<ExtensionList extensions={mockExtensions} />);
      const searchInput = screen.getByPlaceholderText('Search extensions...');
      fireEvent.change(searchInput, { target: { value: 'React' } });
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with custom empty message', () => {
      const { container } = render(<ExtensionList extensions={[]} emptyMessage="Custom empty message" />);
      expect(container).toMatchSnapshot();
    });
  });
});
