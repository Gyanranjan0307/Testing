import React from 'react';

const FormComponent = ({
  component,
  isSelected,
  dropIndicator,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onClick,
  onMoveUp,
  onMoveDown,
  onRemove,
  renderComponent,
  style,
  isTableView
}) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const leftZone = rect.width * 0.25;
    const rightZone = rect.width * 0.75;
    const topZone = rect.height * 0.25;
    const bottomZone = rect.height * 0.75;

    let position;
    if (y < topZone) {
      position = "above";
    } else if (y > bottomZone) {
      position = "below";
    } else if (x < leftZone) {
      position = "left";
    } else if (x > rightZone) {
      position = "right";
    } else {
      position = "center";
    }

    onDragOver(e, component, position);
  };

  return (
    <div
      id={`component-${component.id}`}
      draggable
      onDragStart={(e) => onDragStart(e, component)}
      onDragOver={handleDragOver}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, component)}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className={`p-4 relative group transition-all border-2 border-gray-200 bg-white`}
      style={{
        ...style,
        cursor: 'move'
      }}
    >
      {/* Drop indicators only in non-table view */}
      {!isTableView && dropIndicator?.id === component.id && (
        <div className="absolute inset-0 pointer-events-none">
          <div
            className={`absolute top-0 left-0 right-0 h-1/4 border-t-2 transition-opacity ${
              dropIndicator.position === "above"
                ? "border-blue-500 bg-blue-100 bg-opacity-50"
                : "border-transparent"
            }`}
          />
          <div
            className={`absolute bottom-0 left-0 right-0 h-1/4 border-b-2 transition-opacity ${
              dropIndicator.position === "below"
                ? "border-blue-500 bg-blue-100 bg-opacity-50"
                : "border-transparent"
            }`}
          />
          <div
            className={`absolute top-0 left-0 bottom-0 w-1/4 border-l-2 transition-opacity ${
              dropIndicator.position === "left"
                ? "border-blue-500 bg-blue-100 bg-opacity-50"
                : "border-transparent"
            }`}
          />
          <div
            className={`absolute top-0 right-0 bottom-0 w-1/4 border-r-2 transition-opacity ${
              dropIndicator.position === "right"
                ? "border-blue-500 bg-blue-100 bg-opacity-50"
                : "border-transparent"
            }`}
          />
          <div
            className={`absolute top-1/4 right-1/4 bottom-1/4 left-1/4 border-2 transition-opacity ${
              dropIndicator.position === "center"
                ? "border-blue-500 bg-blue-100 bg-opacity-50"
                : "border-transparent"
            }`}
          />
        </div>
      )}

      {/* Render actual component */}
      {renderComponent(component)}

      {/* Action buttons: Show in both normal and table view */}
      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMoveUp();
          }}
          className="p-1 bg-gray-200 rounded hover:bg-gray-300"
          title="Move Up"
        >
          ↑
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMoveDown();
          }}
          className="p-1 bg-gray-200 rounded hover:bg-gray-300"
          title="Move Down"
        >
          ↓
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
          title="Remove Field"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default FormComponent;
