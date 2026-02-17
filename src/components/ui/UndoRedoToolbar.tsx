import React, { useEffect, useCallback } from 'react';
import './UndoRedoToolbar.css';

export interface UndoEntry {
  id: string;
  description: string;
  timestamp: number;
  type: 'extension' | 'group';
  action: 'enable' | 'disable';
  name: string;
}

export interface UndoRedoToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  undoStack: UndoEntry[];
  redoStack: UndoEntry[];
  onUndo: () => void;
  onRedo: () => void;
  onClearHistory?: () => void;
  disabled?: boolean;
}

// Undo icon
const undoIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 7v6h6" />
    <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
  </svg>
);

// Redo icon
const redoIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 7v6h-6" />
    <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
  </svg>
);

// History icon
const historyIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const UndoRedoToolbar: React.FC<UndoRedoToolbarProps> = ({
  canUndo,
  canRedo,
  undoStack,
  redoStack,
  onUndo,
  onRedo,
  onClearHistory,
  disabled = false,
}) => {
  const getUndoDescription = useCallback(() => {
    if (undoStack.length === 0) return 'No actions to undo';
    const latest = undoStack[undoStack.length - 1];
    const action = latest.action === 'enable' ? 'Enabled' : 'Disabled';
    return `Undo: ${action} ${latest.name}`;
  }, [undoStack]);

  const getRedoDescription = useCallback(() => {
    if (redoStack.length === 0) return 'No actions to redo';
    const latest = redoStack[redoStack.length - 1];
    const action = latest.action === 'enable' ? 'Enable' : 'Disable';
    return `Redo: ${action} ${latest.name}`;
  }, [redoStack]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;

      // Ctrl+Z or Cmd+Z for undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (canUndo) onUndo();
      }

      // Ctrl+Shift+Z or Ctrl+Y for redo
      if ((e.ctrlKey || e.metaKey) && ((e.key === 'z' && e.shiftKey) || e.key === 'y')) {
        e.preventDefault();
        if (canRedo) onRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canUndo, canRedo, onUndo, onRedo, disabled]);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="undo-redo-toolbar">
      <div className="undo-redo-buttons">
        <button
          className="undo-redo-btn undo-btn"
          onClick={onUndo}
          disabled={!canUndo || disabled}
          title={getUndoDescription()}
        >
          <span className="btn-icon">{undoIcon}</span>
          <span className="btn-label">Undo</span>
          {undoStack.length > 0 && (
            <span className="btn-count">{undoStack.length}</span>
          )}
        </button>

        <button
          className="undo-redo-btn redo-btn"
          onClick={onRedo}
          disabled={!canRedo || disabled}
          title={getRedoDescription()}
        >
          <span className="btn-icon">{redoIcon}</span>
          <span className="btn-label">Redo</span>
          {redoStack.length > 0 && (
            <span className="btn-count">{redoStack.length}</span>
          )}
        </button>
      </div>

      {(undoStack.length > 0 || redoStack.length > 0) && onClearHistory && (
        <button
          className="clear-history-btn"
          onClick={onClearHistory}
          title="Clear history"
        >
          <span className="btn-icon">{historyIcon}</span>
        </button>
      )}

      {/* History Preview */}
      <div className="history-preview">
        {undoStack.length > 0 && (
          <div className="history-item undo-preview">
            <span className="history-icon">↩</span>
            <span className="history-name">
              {undoStack[undoStack.length - 1].name}
            </span>
            <span className="history-time">
              {formatTime(undoStack[undoStack.length - 1].timestamp)}
            </span>
          </div>
        )}
        {undoStack.length === 0 && redoStack.length > 0 && (
          <div className="history-item redo-preview">
            <span className="history-icon">↪</span>
            <span className="history-name">
              {redoStack[redoStack.length - 1].name}
            </span>
            <span className="history-time">
              {formatTime(redoStack[redoStack.length - 1].timestamp)}
            </span>
          </div>
        )}
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="shortcuts-hint">
        <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>
      </div>
    </div>
  );
};

export default UndoRedoToolbar;
