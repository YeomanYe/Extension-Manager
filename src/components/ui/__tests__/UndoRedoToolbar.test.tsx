import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { UndoRedoToolbar } from '../UndoRedoToolbar';
import type { UndoEntry } from '../UndoRedoToolbar';

// Use fixed timestamp for snapshot stability
const FIXED_TIMESTAMP = new Date('2024-01-15T10:30:00').getTime();

const mockUndoStack: UndoEntry[] = [
  {
    id: 'undo-1',
    description: 'Enabled Test Extension',
    timestamp: FIXED_TIMESTAMP,
    type: 'extension',
    action: 'enable',
    name: 'Test Extension',
  },
];

const mockRedoStack: UndoEntry[] = [
  {
    id: 'redo-1',
    description: 'Disabled Test Extension',
    timestamp: FIXED_TIMESTAMP,
    type: 'extension',
    action: 'disable',
    name: 'Test Extension',
  },
];

describe('UndoRedoToolbar', () => {
  describe('Unit Tests', () => {
    it('normal: should render with default props', () => {
      render(
        <UndoRedoToolbar
          canUndo={false}
          canRedo={false}
          undoStack={[]}
          redoStack={[]}
          onUndo={() => {}}
          onRedo={() => {}}
        />
      );
      expect(screen.getByText('Undo')).toBeInTheDocument();
      expect(screen.getByText('Redo')).toBeInTheDocument();
    });

    it('normal: should call onUndo when undo button is clicked', () => {
      const handleUndo = vi.fn();
      render(
        <UndoRedoToolbar
          canUndo={true}
          canRedo={false}
          undoStack={mockUndoStack}
          redoStack={[]}
          onUndo={handleUndo}
          onRedo={() => {}}
        />
      );
      const undoButton = document.querySelector('.undo-btn');
      fireEvent.click(undoButton!);
      expect(handleUndo).toHaveBeenCalledTimes(1);
    });

    it('normal: should call onRedo when redo button is clicked', () => {
      const handleRedo = vi.fn();
      render(
        <UndoRedoToolbar
          canUndo={false}
          canRedo={true}
          undoStack={[]}
          redoStack={mockRedoStack}
          onUndo={() => {}}
          onRedo={handleRedo}
        />
      );
      const redoButton = document.querySelector('.redo-btn');
      fireEvent.click(redoButton!);
      expect(handleRedo).toHaveBeenCalledTimes(1);
    });

    it('normal: should show undo count when stack is not empty', () => {
      render(
        <UndoRedoToolbar
          canUndo={true}
          canRedo={false}
          undoStack={mockUndoStack}
          redoStack={[]}
          onUndo={() => {}}
          onRedo={() => {}}
        />
      );
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('edge: should disable buttons when canUndo is false', () => {
      render(
        <UndoRedoToolbar
          canUndo={false}
          canRedo={false}
          undoStack={[]}
          redoStack={[]}
          onUndo={() => {}}
          onRedo={() => {}}
        />
      );
      const buttons = document.querySelectorAll('.undo-redo-btn');
      buttons.forEach((btn) => {
        expect(btn).toBeDisabled();
      });
    });

    it('edge: should disable when disabled prop is true', () => {
      const handleUndo = vi.fn();
      const handleRedo = vi.fn();
      render(
        <UndoRedoToolbar
          canUndo={true}
          canRedo={true}
          undoStack={mockUndoStack}
          redoStack={mockRedoStack}
          onUndo={handleUndo}
          onRedo={handleRedo}
          disabled
        />
      );
      const buttons = document.querySelectorAll('.undo-redo-btn');
      buttons.forEach((btn) => {
        expect(btn).toBeDisabled();
      });
    });
  });

  describe('Snapshot Tests', () => {
    it('normal: should match snapshot', () => {
      const { container } = render(
        <UndoRedoToolbar
          canUndo={true}
          canRedo={true}
          undoStack={mockUndoStack}
          redoStack={mockRedoStack}
          onUndo={() => {}}
          onRedo={() => {}}
        />
      );
      expect(container).toMatchSnapshot();
    });
  });
});
