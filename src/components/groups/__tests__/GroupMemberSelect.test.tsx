import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GroupMemberSelect } from '../GroupMemberSelect';
import type { ExtensionInfo } from '../../types';

const mockExtensions: ExtensionInfo[] = [
  {
    id: 'ext-1',
    name: 'Extension One',
    description: 'First extension',
    enabled: true,
    version: '1.0.0',
    permissions: [],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: 'ext-2',
    name: 'Extension Two',
    description: 'Second extension',
    enabled: false,
    version: '2.0.0',
    permissions: [],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
  {
    id: 'ext-3',
    name: 'Extension Three',
    description: 'Third extension',
    enabled: true,
    version: '3.0.0',
    permissions: [],
    installTime: Date.now(),
    updateTime: Date.now(),
  },
];

describe('GroupMemberSelect', () => {
  describe('Unit Tests', () => {
    it('normal: should render list of available extensions', () => {
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2', 'ext-3']}
          selectedIds={[]}
          onChange={() => {}}
          extensions={mockExtensions}
        />
      );
      expect(screen.getByText('Extension One')).toBeInTheDocument();
      expect(screen.getByText('Extension Two')).toBeInTheDocument();
      expect(screen.getByText('Extension Three')).toBeInTheDocument();
    });

    it('normal: should render select all checkbox', () => {
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2']}
          selectedIds={[]}
          onChange={() => {}}
        />
      );
      expect(screen.getByText(/Select All/)).toBeInTheDocument();
    });

    it('normal: should call onChange when extension is toggled', () => {
      const handleChange = vi.fn();
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2']}
          selectedIds={[]}
          onChange={handleChange}
        />
      );
      const checkboxes = document.querySelectorAll('.member-select-list .checkbox');
      fireEvent.click(checkboxes[0]);
      expect(handleChange).toHaveBeenCalledWith(['ext-1']);
    });

    it('normal: should call onChange when select all is clicked', () => {
      const handleChange = vi.fn();
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2']}
          selectedIds={[]}
          onChange={handleChange}
        />
      );
      const selectAllCheckbox = document.querySelector('.member-select-header .checkbox');
      fireEvent.click(selectAllCheckbox!);
      expect(handleChange).toHaveBeenCalledWith(['ext-1', 'ext-2']);
    });

    it('normal: should show selected count in select all label', () => {
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2', 'ext-3']}
          selectedIds={['ext-1']}
          onChange={() => {}}
        />
      );
      expect(screen.getByText(/1\/3/)).toBeInTheDocument();
    });

    it('edge: should render empty state when no extensions available', () => {
      render(
        <GroupMemberSelect
          availableExtensionIds={[]}
          selectedIds={[]}
          onChange={() => {}}
        />
      );
      expect(screen.getByText('No extensions available')).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1']}
          selectedIds={[]}
          onChange={() => {}}
          className="custom-class"
        />
      );
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('abnormal: should handle removing extension from selection', () => {
      const handleChange = vi.fn();
      render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2']}
          selectedIds={['ext-1', 'ext-2']}
          onChange={handleChange}
        />
      );
      const checkboxes = document.querySelectorAll('.member-select-list .checkbox');
      fireEvent.click(checkboxes[0]);
      expect(handleChange).toHaveBeenCalledWith(['ext-2']);
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2']}
          selectedIds={[]}
          onChange={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with some selected', () => {
      const { container } = render(
        <GroupMemberSelect
          availableExtensionIds={['ext-1', 'ext-2']}
          selectedIds={['ext-1']}
          onChange={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot when empty', () => {
      const { container } = render(
        <GroupMemberSelect
          availableExtensionIds={[]}
          selectedIds={[]}
          onChange={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });
  });
});
