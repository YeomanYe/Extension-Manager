import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GroupList } from '../GroupList';
import type { ExtensionGroup } from '../../types';

const mockGroups: ExtensionGroup[] = [
  {
    id: 'group-1',
    name: 'Group One',
    description: 'First group',
    extensionIds: ['ext-1', 'ext-2'],
    enabled: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'group-2',
    name: 'Group Two',
    description: 'Second group',
    extensionIds: ['ext-3'],
    enabled: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

describe('GroupList', () => {
  describe('Unit Tests', () => {
    it('normal: should render list of groups', () => {
      render(<GroupList groups={mockGroups} />);
      expect(screen.getByText('Group One')).toBeInTheDocument();
      expect(screen.getByText('Group Two')).toBeInTheDocument();
    });

    it('normal: should render empty state when groups array is empty', () => {
      render(<GroupList groups={[]} />);
      expect(screen.getByText('No groups yet')).toBeInTheDocument();
    });

    it('normal: should render custom empty message', () => {
      render(<GroupList groups={[]} emptyMessage="No groups found" />);
      expect(screen.getByText('No groups found')).toBeInTheDocument();
    });

    it('normal: should call onClick when group is clicked', () => {
      const handleClick = vi.fn();
      render(<GroupList groups={mockGroups} onClick={handleClick} />);
      const groupCards = document.querySelectorAll('.group-card');
      fireEvent.click(groupCards[0]);
      expect(handleClick).toHaveBeenCalledWith('group-1');
    });

    it('normal: should call onToggle when toggle is clicked', () => {
      const handleToggle = vi.fn();
      render(<GroupList groups={mockGroups} onToggle={handleToggle} />);
      const toggles = document.querySelectorAll('.group-card .toggle-switch');
      fireEvent.click(toggles[0]);
      expect(handleToggle).toHaveBeenCalled();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with groups', () => {
      const { container } = render(<GroupList groups={mockGroups} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with empty groups', () => {
      const { container } = render(<GroupList groups={[]} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with custom empty message', () => {
      const { container } = render(<GroupList groups={[]} emptyMessage="Custom empty" />);
      expect(container).toMatchSnapshot();
    });
  });
});
