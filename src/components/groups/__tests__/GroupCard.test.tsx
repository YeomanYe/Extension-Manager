import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GroupCard } from '../GroupCard';
import type { ExtensionGroup } from '../../types';

const mockGroup: ExtensionGroup = {
  id: 'group-1',
  name: 'Test Group',
  description: 'A test group',
  extensionIds: ['ext-1', 'ext-2', 'ext-3'],
  enabled: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

describe('GroupCard', () => {
  describe('Unit Tests', () => {
    it('normal: should render group card with default variant', () => {
      render(<GroupCard group={mockGroup} />);
      expect(screen.getByText('Test Group')).toBeInTheDocument();
      expect(screen.getByText('3 extensions')).toBeInTheDocument();
    });

    it('normal: should render group card with compact variant', () => {
      render(<GroupCard group={mockGroup} variant="compact" />);
      expect(screen.getByText('Test Group')).toBeInTheDocument();
      expect(screen.getByText('3 extensions')).toBeInTheDocument();
    });

    it('normal: should call onClick when card is clicked', () => {
      const handleClick = vi.fn();
      render(<GroupCard group={mockGroup} onClick={handleClick} />);
      const card = document.querySelector('.group-card');
      fireEvent.click(card!);
      expect(handleClick).toHaveBeenCalledWith('group-1');
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<GroupCard group={mockGroup} onToggle={handleToggle} />);
      const toggle = document.querySelector('.group-card .toggle-switch');
      fireEvent.click(toggle!);
      expect(handleToggle).toHaveBeenCalledWith('group-1', false);
    });

    it('normal: should show singular text for single extension', () => {
      const singleExtensionGroup = { ...mockGroup, extensionIds: ['ext-1'] };
      render(<GroupCard group={singleExtensionGroup} />);
      expect(screen.getByText('1 extension')).toBeInTheDocument();
    });

    it('edge: should handle card click in compact variant', () => {
      const handleClick = vi.fn();
      render(<GroupCard group={mockGroup} variant="compact" onClick={handleClick} />);
      const item = document.querySelector('.group-item');
      fireEvent.click(item!);
      expect(handleClick).toHaveBeenCalledWith('group-1');
    });

    it('edge: should handle toggle in compact variant', () => {
      const handleToggle = vi.fn();
      render(<GroupCard group={mockGroup} variant="compact" onToggle={handleToggle} />);
      const toggle = document.querySelector('.group-item .toggle-switch');
      fireEvent.click(toggle!);
      expect(handleToggle).toHaveBeenCalledWith('group-1', false);
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for default variant', () => {
      const { container } = render(<GroupCard group={mockGroup} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for compact variant', () => {
      const { container } = render(<GroupCard group={mockGroup} variant="compact" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with single extension', () => {
      const singleExtensionGroup = { ...mockGroup, extensionIds: ['ext-1'] };
      const { container } = render(<GroupCard group={singleExtensionGroup} />);
      expect(container).toMatchSnapshot();
    });
  });
});
