import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Modal } from '../Modal';

describe('Modal', () => {
  describe('Unit Tests', () => {
    it('normal: should render modal when open', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.getByText('Test Modal')).toBeInTheDocument();
      expect(screen.getByText('Modal Content')).toBeInTheDocument();
    });

    it('normal: should not render modal when closed', () => {
      render(
        <Modal isOpen={false} onClose={() => {}} title="Test Modal">
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
    });

    it('normal: should call onClose when close button is clicked', () => {
      const handleClose = vi.fn();
      render(
        <Modal isOpen={true} onClose={handleClose} title="Test Modal">
          <div>Modal Content</div>
        </Modal>
      );
      const closeButton = document.querySelector('.modal-close-btn');
      fireEvent.click(closeButton!);
      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it('normal: should not render close button when showCloseButton is false', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal" showCloseButton={false}>
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('edge: should render with small size', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal" size="sm">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = document.querySelector('.modal-sm');
      expect(modal).toBeInTheDocument();
    });

    it('edge: should render with large size', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal" size="lg">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = document.querySelector('.modal-lg');
      expect(modal).toBeInTheDocument();
    });

    it('edge: should apply custom className', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal" className="custom-class">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = document.querySelector('.custom-class');
      expect(modal).toBeInTheDocument();
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot when open', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal">
          <div>Modal Content</div>
        </Modal>
      );
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot with small size', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={() => {}} title="Test Modal" size="sm">
          <div>Modal Content</div>
        </Modal>
      );
      expect(container).toMatchSnapshot();
    });
  });
});
