import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ExtensionDetails } from '../ExtensionDetails';
import type { ExtensionInfo } from '../../types';

const mockExtension: ExtensionInfo = {
  id: 'test-ext-1',
  name: 'Test Extension',
  description: 'A test extension description',
  enabled: true,
  version: '1.0.0',
  permissions: ['storage', 'tabs', 'cookies'],
  installTime: new Date('2024-01-15').getTime(),
  updateTime: new Date('2024-06-20').getTime(),
  homepageUrl: 'https://example.com',
};

const mockExtensionNoOptional: ExtensionInfo = {
  id: 'test-ext-2',
  name: 'Minimal Extension',
  description: '',
  enabled: false,
  version: '0.5.0',
  permissions: [],
  installTime: Date.now(),
  updateTime: Date.now(),
};

describe('ExtensionDetails', () => {
  describe('Unit Tests', () => {
    it('normal: should render extension name', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByText('Test Extension')).toBeInTheDocument();
    });

    it('normal: should render extension version', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByText('v1.0.0')).toBeInTheDocument();
    });

    it('normal: should render description when provided', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByText('A test extension description')).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Description' })).toBeInTheDocument();
    });

    it('normal: should render permissions list', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByRole('heading', { name: 'Permissions' })).toBeInTheDocument();
      expect(screen.getByText('storage')).toBeInTheDocument();
      expect(screen.getByText('tabs')).toBeInTheDocument();
      expect(screen.getByText('cookies')).toBeInTheDocument();
    });

    it('normal: should render no permissions message when permissions is empty', () => {
      render(<ExtensionDetails extension={mockExtensionNoOptional} />);
      expect(screen.getByText('No special permissions')).toBeInTheDocument();
    });

    it('normal: should render homepage URL when provided', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByRole('heading', { name: 'Homepage' })).toBeInTheDocument();
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', 'https://example.com');
    });

    it('normal: should render installed date', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByText('Installed')).toBeInTheDocument();
    });

    it('normal: should render updated date', () => {
      render(<ExtensionDetails extension={mockExtension} />);
      expect(screen.getByText('Updated')).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(<ExtensionDetails extension={mockExtension} className="custom-class" />);
      const container = document.querySelector('.custom-class');
      expect(container).toBeInTheDocument();
    });

    it('edge: should not render description section when description is empty', () => {
      render(<ExtensionDetails extension={mockExtensionNoOptional} />);
      expect(screen.queryByRole('heading', { name: 'Description' })).not.toBeInTheDocument();
    });

    it('edge: should not render homepage section when homepageUrl is not provided', () => {
      render(<ExtensionDetails extension={mockExtensionNoOptional} />);
      expect(screen.queryByRole('heading', { name: 'Homepage' })).not.toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with full details', () => {
      const { container } = render(<ExtensionDetails extension={mockExtension} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with minimal details', () => {
      const { container } = render(<ExtensionDetails extension={mockExtensionNoOptional} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with custom className', () => {
      const { container } = render(<ExtensionDetails extension={mockExtension} className="custom-class" />);
      expect(container).toMatchSnapshot();
    });
  });
});
