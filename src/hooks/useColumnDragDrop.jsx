import { useState, useCallback } from "react";

export const useColumnDragDrop = (initialColumns) => {
  const [columns, setColumns] = useState(initialColumns);

  const handleVisibilityChange = (field) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.field === field ? { ...col, visible: !col.visible } : col
      )
    );
  };

  const handleDrag = useCallback((dragIndex, hoverIndex) => {
    setColumns((prev) => {
      const updated = [...prev];
      const [removed] = updated.splice(dragIndex, 1);
      updated.splice(hoverIndex, 0, removed);
      return [...updated];
    });
  }, []);

  return {
    columns,
    handleVisibilityChange,
    handleDrag,
  };
};
