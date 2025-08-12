import React, { useRef, useState, useCallback, useEffect } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { FiRefreshCw } from 'react-icons/fi';
import './useManageColumnsPanel.css';

const columnsDefault = [
  { label: 'GR No.', key: 'grNo', enabled: true },
  { label: 'Insurer', key: 'insurer', enabled: true },
  { label: 'Insured', key: 'insured', enabled: true },
  { label: 'Policy Type', key: 'policyType', enabled: true },
  { label: 'COL', key: 'col', enabled: true },
  { label: 'NOL', key: 'nol', enabled: true },
  { label: 'Estimate Loss', key: 'estimatedLoss', enabled: true },
  { label: 'Status', key: 'status', enabled: true },
  { label: 'Options 1', key: 'opt1', enabled: false },
  { label: 'Options 2', key: 'opt2', enabled: false },
  { label: 'Options 3', key: 'opt3', enabled: false },
];

const ItemType = 'COLUMN_ROW';

function DraggableRow({ id, index, moveRow, label, enabled, onToggle }) {
  // Attach drag/drop refs to the entire row
  const rowRef = useRef(null);
  const [, drop] = useDrop({
    accept: ItemType,
    hover(item, monitor) {
      if (!rowRef.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      const hoverBoundingRect = rowRef.current.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;
      moveRow(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });
  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });
  drag(drop(rowRef));
  return (
    <div
      ref={rowRef}
      className={`row ${isDragging ? 'row-dragging' : 'row-hover'}`}
    >
      {/* Drag handle dots (visual only) */}
      <span className="row-handle">
        <svg width="16" height="16" fill="none" viewBox="0 0 16 16" className="text-gray-300">
          <circle cx="4" cy="5" r="1" fill="currentColor" />
          <circle cx="4" cy="8" r="1" fill="currentColor" />
          <circle cx="4" cy="11" r="1" fill="currentColor" />
          <circle cx="8" cy="5" r="1" fill="currentColor" />
          <circle cx="8" cy="8" r="1" fill="currentColor" />
          <circle cx="8" cy="11" r="1" fill="currentColor" />
        </svg>
      </span>
      <span className="row-label">
        {label}
      </span>
      {/* Toggle switch */}
      <button
        className={`toggle ${enabled ? 'toggle--on' : 'toggle--off'}`}
        tabIndex={0}
        type="button"
        aria-pressed={enabled}
        onClick={e => { e.stopPropagation(); onToggle(); }}
      >
        <span className="sr-only">Toggle {label}</span>
        <span className={`toggle-knob ${enabled ? 'toggle-knob--on' : 'toggle-knob--off'}`}></span>
      </button>
    </div>
  );
}

const getResetColumns = () => {
  // First 7 ON, rest OFF
  return columnsDefault.map((col, idx) => ({ ...col, enabled: idx < 7 }));
};

const ManageColumnsPanel = ({ open, onClose, onColumnsChange, initialColumns }) => {
  const [columns, setColumns] = useState(initialColumns || columnsDefault);
  const [savedColumns, setSavedColumns] = useState(initialColumns || columnsDefault);

  // When opening, restore saved state
  useEffect(() => {
    if (open) setColumns(savedColumns);
  }, [open, savedColumns]);

  // Update columns when initialColumns prop changes
  useEffect(() => {
    if (initialColumns) {
      setColumns(initialColumns);
      setSavedColumns(initialColumns);
    }
  }, [initialColumns]);

  const moveRow = useCallback((from, to) => {
    setColumns((prev) => {
      const updated = [...prev];
      const [removed] = updated.splice(from, 1);
      updated.splice(to, 0, removed);
      return updated;
    });
  }, []);

  const handleToggle = (idx) => {
    setColumns((prev) => prev.map((col, i) => i === idx ? { ...col, enabled: !col.enabled } : col));
  };

  const handleReset = () => {
    setColumns(getResetColumns());
  };

  const handleSave = () => {
    setSavedColumns(columns);
    if (onColumnsChange) {
      onColumnsChange(columns);
    }
    if (onClose) onClose();
  };

  if (!open) return null;
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="manage-columns-panel">
        {/* Header */}
        <div className="panel-header">
          <h3 className="panel-title">Manage Columns</h3>
          <button className="panel-close-btn" onClick={onClose} aria-label="Close">&times;</button>
        </div>
        {/* Search and Reset */}
        <div className="panel-toolbar">
          <input
            type="text"
            placeholder="Search"
            className="panel-search-input"
          />
          <button className="panel-reset-btn" onClick={handleReset}>
            <FiRefreshCw className="panel-reset-icon" />
            <span className="mt-[1px]">Reset</span>
          </button>
        </div>
        {/* Columns List */}
        <div className="panel-list">
          {columns.map((col, idx) => (
            <DraggableRow
              key={col.key}
              id={col.key}
              index={idx}
              moveRow={moveRow}
              label={col.label}
              enabled={col.enabled}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>
        {/* Footer */}
        <div className="panel-footer">
          <button className="btn-close" onClick={onClose}>Close</button>
          <button className="btn-save" onClick={handleSave}>Save</button>
        </div>
      </div>
    </DndProvider>
  );
};

export default ManageColumnsPanel; 