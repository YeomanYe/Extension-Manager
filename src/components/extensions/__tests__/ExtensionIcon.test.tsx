import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExtensionIcon } from '../ExtensionIcon';
import type { ExtensionInfo } from '../../types';

describe('ExtensionIcon', () => {
  describe('Unit Tests', () => {
    it('normal: should render with name when no iconUrl is provided', () => {
      render(<ExtensionIcon name="Test Extension" />);
      const icon = document.querySelector('.extension-icon');
      expect(icon).toBeInTheDocument();
    });

    it('normal: should render image when iconUrl is provided', () => {
      render(<ExtensionIcon name="Test Extension" iconUrl="https://example.com/icon.png" />);
      const img = screen.getByRole('img');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', 'https://example.com/icon.png');
    });

    it('normal: should render with different sizes', () => {
      const { rerender } = render(<ExtensionIcon name="Test" size="sm" />);
      let icon = document.querySelector('.extension-icon') || document.querySelector('.extension-icon-img');
      expect(icon).toBeInTheDocument();

      rerender(<ExtensionIcon name="Test" size="md" />);
      icon = document.querySelector('.extension-icon') || document.querySelector('.extension-icon-img');
      expect(icon).toBeInTheDocument();

      rerender(<ExtensionIcon name="Test" size="lg" />);
      icon = document.querySelector('.extension-icon') || document.querySelector('.extension-icon-img');
      expect(icon).toBeInTheDocument();
    });

    it('normal: should use correct emoji for react extension', () => {
      render(<ExtensionIcon name="React DevTools" />);
      const icon = document.querySelector('.extension-icon');
      expect(icon).toHaveTextContent('⚛️');
    });

    it('normal: should use correct emoji for copilot extension', () => {
      render(<ExtensionIcon name="GitHub Copilot" />);
      const icon = document.querySelector('.extension-icon');
      expect(icon).toHaveTextContent('🤖');
    });

    it('normal: should use correct emoji for dark extension', () => {
      render(<ExtensionIcon name="Dark Reader" />);
      const icon = document.querySelector('.extension-icon');
      expect(icon).toHaveTextContent('🌙');
    });

    it('normal: should use correct emoji for github extension', () => {
      render(<ExtensionIcon name="GitHub Enhancer" />);
      const icon = document.querySelector('.extension-icon');
      expect(icon).toHaveTextContent('🐙');
    });

    it('normal: should use default emoji for unknown extension', () => {
      render(<ExtensionIcon name="Random Extension" />);
      const icon = document.querySelector('.extension-icon');
      expect(icon).toHaveTextContent('⚡');
    });

    it('edge: should apply custom className', () => {
      render(<ExtensionIcon name="Test" className="custom-class" />);
      const icon = document.querySelector('.custom-class');
      expect(icon).toBeInTheDocument();
    });

    it('edge: should have correct size styles for small', () => {
      render(<ExtensionIcon name="Test" size="sm" />);
      const icon = document.querySelector('.extension-icon') || document.querySelector('.extension-icon-img');
      expect(icon).toHaveStyle({ width: '28px', height: '28px' });
    });

    it('edge: should have correct size styles for medium', () => {
      render(<ExtensionIcon name="Test" size="md" />);
      const icon = document.querySelector('.extension-icon') || document.querySelector('.extension-icon-img');
      expect(icon).toHaveStyle({ width: '40px', height: '40px' });
    });

    it('edge: should have correct size styles for large', () => {
      render(<ExtensionIcon name="Test" size="lg" />);
      const icon = document.querySelector('.extension-icon') || document.querySelector('.extension-icon-img');
      expect(icon).toHaveStyle({ width: '48px', height: '48px' });
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot with emoji fallback', () => {
      const { container } = render(<ExtensionIcon name="Test Extension" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with image', () => {
      const { container } = render(<ExtensionIcon name="Test" iconUrl="https://example.com/icon.png" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with small size', () => {
      const { container } = render(<ExtensionIcon name="Test" size="sm" />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with large size', () => {
      const { container } = render(<ExtensionIcon name="Test" size="lg" />);
      expect(container).toMatchSnapshot();
    });
  });
});
