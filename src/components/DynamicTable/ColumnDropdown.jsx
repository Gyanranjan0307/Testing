import React from "react";
import { useDrag, useDrop } from "react-dnd";

const ItemType = "COLUMN";

const DraggableColumn = ({ column, index, handleDrag, onToggle }) => {
  const [, ref] = useDrag({
    type: ItemType,
    item: { index },
  });

  const [, drop] = useDrop({
    accept: ItemType,
    hover: (item) => {
      if (item.index !== index) {
        handleDrag(item.index, index);
        item.index = index;
      }
    },
  });

  return (
    <div
      ref={(node) => ref(drop(node))}
      className="flex items-center px-3 py-2 rounded hover:bg-gray-100 transition cursor-move"
    >
      <input
        type="checkbox"
        checked={column.visible}
        onChange={() => onToggle(column.field)}
        className="mr-2 accent-blue-600"
      />
      <span className="text-sm text-gray-800">{column.label}</span>
    </div>
  );
};

const ColumnDropdown = ({ columns, onToggle, handleDrag }) => {
  return (
    <div className="w-64 border border-gray-200 bg-white rounded-lg shadow max-h-64 overflow-y-auto p-2">
      <h3 className="text-sm font-semibold text-gray-700 mb-2 px-2">Manage Columns</h3>
      {columns.map((col, index) => (
        <DraggableColumn
          key={col.field}
          column={col}
          index={index}
          handleDrag={handleDrag}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};

export default ColumnDropdown;
