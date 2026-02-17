import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Toast, useToast } from '../Toast';

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // Unit Tests
  describe('Unit Tests', () => {
    it('normal: should not render when visible is false', () => {
      render(<Toast message="Test message" visible={false} />);
      expect(screen.queryByText('Test message')).not.toBeInTheDocument();
    });

    it('normal: should render when visible is true', () => {
      render(<Toast message="Test message" visible={true} />);
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    it('normal: should render with different types', () => {
      const { rerender } = render(<Toast message="Test" type="success" visible={true} />);
      expect(document.querySelector('.toast')).toHaveClass('toast-success');

      rerender(<Toast message="Test" type="error" visible={true} />);
      expect(document.querySelector('.toast')).toHaveClass('toast-error');

      rerender(<Toast message="Test" type="warning" visible={true} />);
      expect(document.querySelector('.toast')).toHaveClass('toast-warning');

      rerender(<Toast message="Test" type="info" visible={true} />);
      expect(document.querySelector('.toast')).toHaveClass('toast-info');
    });

    it('normal: should call onClose when close button is clicked', () => {
      const handleClose = vi.fn();
      render(<Toast message="Test message" visible={true} onClose={handleClose} />);
      fireEvent.click(screen.getByRole('button'));
      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it('normal: should auto-close after duration', () => {
      const handleClose = vi.fn();
      render(<Toast message="Test message" visible={true} duration={1000} onClose={handleClose} />);

      expect(screen.getByText('Test message')).toBeInTheDocument();

      vi.advanceTimersByTime(1000);

      // With fake timers, we need to flush promises
      expect(handleClose).toHaveBeenCalled();
    });

    it('edge: should not auto-close when duration is 0', () => {
      const handleClose = vi.fn();
      render(<Toast message="Test message" visible={true} duration={0} onClose={handleClose} />);

      vi.advanceTimersByTime(10000);

      expect(screen.getByText('Test message')).toBeInTheDocument();
      expect(handleClose).not.toHaveBeenCalled();
    });

    it('edge: should render with default info type', () => {
      render(<Toast message="Test message" visible={true} />);
      expect(document.querySelector('.toast')).toHaveClass('toast-info');
    });

    it('abnormal: should render success icon for success type', () => {
      render(<Toast message="Test" type="success" visible={true} />);
      expect(document.querySelector('.toast-icon')).toBeInTheDocument();
    });

    it('abnormal: should render error icon for error type', () => {
      render(<Toast message="Test" type="error" visible={true} />);
      expect(document.querySelector('.toast-icon')).toBeInTheDocument();
    });

    it('abnormal: should render warning icon for warning type', () => {
      render(<Toast message="Test" type="warning" visible={true} />);
      expect(document.querySelector('.toast-icon')).toBeInTheDocument();
    });

    it('abnormal: should render info icon for info type', () => {
      render(<Toast message="Test" type="info" visible={true} />);
      expect(document.querySelector('.toast-icon')).toBeInTheDocument();
    });
  });

  // Snapshot Tests
  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for success toast', () => {
      const { container } = render(<Toast message="Success!" type="success" visible={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for error toast', () => {
      const { container } = render(<Toast message="Error!" type="error" visible={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for warning toast', () => {
      const { container } = render(<Toast message="Warning!" type="warning" visible={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for info toast', () => {
      const { container } = render(<Toast message="Info!" type="info" visible={true} />);
      expect(container).toMatchSnapshot();
    });

    it('normal: should match snapshot for hidden toast', () => {
      const { container } = render(<Toast message="Hidden" visible={false} />);
      expect(container).toMatchSnapshot();
    });
  });
});

describe('useToast', () => {
  const TestComponent = ({
    onToastsChange,
  }: {
    onToastsChange?: (toasts: Array<{ id: string }>) => void;
  }) => {
    const { toasts, addToast, removeToast } = useToast();

    if (onToastsChange) {
      onToastsChange(toasts);
    }

    return (
      <div>
        <button onClick={() => addToast({ message: 'Test toast', type: 'success' })}>
          Add Toast
        </button>
        <button onClick={() => toasts[0] && removeToast(toasts[0].id)}>
          Remove Toast
        </button>
      </div>
    );
  };

  describe('Unit Tests', () => {
    it('normal: should start with empty toasts', () => {
      const toasts: Array<{ id: string }> = [];
      render(<TestComponent onToastsChange={(t) => toasts.push(...t)} />);
      expect(toasts).toHaveLength(0);
    });

    it('normal: should add toast when addToast is called', () => {
      let toasts: Array<{ id: string }> = [];
      render(<TestComponent onToastsChange={(t) => (toasts = t)} />);

      fireEvent.click(screen.getByText('Add Toast'));
      expect(toasts).toHaveLength(1);
      expect(toasts[0]).toHaveProperty('id');
      expect(toasts[0]).toHaveProperty('message', 'Test toast');
      expect(toasts[0]).toHaveProperty('type', 'success');
    });

    it('normal: should remove toast when removeToast is called', () => {
      let toasts: Array<{ id: string }> = [];
      render(<TestComponent onToastsChange={(t) => (toasts = t)} />);

      fireEvent.click(screen.getByText('Add Toast'));
      expect(toasts).toHaveLength(1);

      fireEvent.click(screen.getByText('Remove Toast'));
      expect(toasts).toHaveLength(0);
    });

    it('edge: should generate unique ids for each toast', () => {
      let toasts: Array<{ id: string }> = [];
      render(<TestComponent onToastsChange={(t) => (toasts = t)} />);

      fireEvent.click(screen.getByText('Add Toast'));
      fireEvent.click(screen.getByText('Add Toast'));

      expect(toasts).toHaveLength(2);
      expect(toasts[0].id).not.toBe(toasts[1].id);
    });

    it('edge: should add toast with different types', () => {
      const TestComponentWithTypes = ({
        onToastsChange,
      }: {
        onToastsChange?: (toasts: Array<{ id: string; type: string }>) => void;
      }) => {
        const { toasts, addToast } = useToast();
        if (onToastsChange) {
          onToastsChange(toasts as Array<{ id: string; type: string }>);
        }
        return (
          <button
            onClick={() =>
              addToast({ message: 'Test', type: 'error' as const })
            }
          >
            Add Error Toast
          </button>
        );
      };

      let toasts: Array<{ id: string; type: string }> = [];
      render(<TestComponentWithTypes onToastsChange={(t) => (toasts = t)} />);
      fireEvent.click(screen.getByText('Add Error Toast'));
      expect(toasts[0].type).toBe('error');
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot for useToast hook', () => {
      const { container } = render(<TestComponent />);
      expect(container).toMatchSnapshot();
    });
  });
});
