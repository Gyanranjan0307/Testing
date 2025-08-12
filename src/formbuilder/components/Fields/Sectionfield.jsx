import React from "react";
import FormComponent from "../FormCanvas/FormComponent";
import { BiCopy } from "react-icons/bi";
import { LiaPasteSolid } from "react-icons/lia";
import { MdKeyboardArrowDown,MdOutlineKeyboardArrowUp  } from "react-icons/md";
const SectionField = ({
  id,
  label,
  isOpen,
  childrenFields = [],
  onToggle,
  renderComponent,
  isSelected,
  onClick,
  onRemoveChild,
  onSelectChild,
  selectedChildId,
  onDragStart,
  onDragOver,
  onDrop,
  onDragLeave,
  onDragEnd,
  dropIndicator,
  onMoveComponent,
  onCopyRow,
  onPasteRow,
  canPasteRow,
  onUpdateSectionChild,
}) => {
  // Group children into rows like the main canvas
  const rows = childrenFields.reduce((acc, field) => {
    // Ensure field has proper row and columnIndex
    const fieldWithDefaults = {
      ...field,
      row: field.row ?? 0,
      columnIndex: field.columnIndex ?? 0
    };
    
    const rowIndex = acc.findIndex(row => 
      row.some(f => f.row === fieldWithDefaults.row)
    );
    
    if (rowIndex >= 0) {
      const sortedRow = [...acc[rowIndex], fieldWithDefaults].sort(
        (a, b) => a.columnIndex - b.columnIndex
      );
      acc[rowIndex] = sortedRow;
    } else {
      acc.push([fieldWithDefaults]);
    }
    return acc;
  }, []);

  // Sort rows by row number
  rows.sort((a, b) => (a[0]?.row ?? 0) - (b[0]?.row ?? 0));

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Always set position to "inside" when dragging over section content
    onDragOver(e, { id, type: "section" }, "inside");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDrop(e, { id, type: "section" });
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDragLeave(e);
  };

  const handleDragStart = (e, component) => {
    e.stopPropagation();
    onDragStart(e, { ...component, parentSectionId: id, isSectionChild: true });
  };

  const handleDragOverField = (e, component, position) => {
    e.preventDefault();
    e.stopPropagation();
    onDragOver(e, { ...component, parentSectionId: id, isSectionChild: true }, position);
  };

  const handleDropField = (e, component) => {
    e.preventDefault();
    e.stopPropagation();
    onDrop(e, { ...component, parentSectionId: id, isSectionChild: true });
  };

  const handleDragLeaveField = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDragLeave(e);
  };

  const handleDragEndField = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDragEnd(e);
  };

  // Reordering within section is delegated to parent's onMoveComponent handler

  const handleRemoveChild = (childId) => {
    onRemoveChild(childId);
  };

  const handleSelectChild = (childId) => {
    onSelectChild(childId);
  };

  return (
    <div 
      className={` rounded-lg mb-4 bg-blue-50 ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
      onClick={onClick}
    >
      {/* Header */}
      <div
        className="flex justify-between items-center p-3 bg-blue-20 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onToggle(id);
        }}
      >
        <span className="font-bold">{label || "Untitled Section"}</span>
        <span>{isOpen ? <MdOutlineKeyboardArrowUp /> : <MdKeyboardArrowDown/>}</span>
      </div>

      {/* Body - acts like a mini form canvas */}
      {isOpen && (
        <div
          className={`p-3 min-h-[80px] bg-white ${
            dropIndicator?.id === id && dropIndicator?.position === "inside" 
              ? "ring-2 ring-blue-500 bg-blue-50" 
              : ""
          }`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragLeave={handleDragLeave}
        >
          {rows.length === 0 ? (
            <div className="h-20 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-500">Drag and drop components here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {rows.map((rowFields, rowIndex) => {
                const rowNumber = rowFields[0]?.row ?? rowIndex;
                
                return (
                  <div key={rowIndex} className="relative group">
                    {/* Row controls */}
                    <div className="absolute left-0 top-1/2 transform -translate-x-10 -translate-y-1/2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onCopyRow(rowNumber);
                        }}
                        className="p-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                        title="Copy Row"
                      >
                        <BiCopy />
                      </button>
                      {canPasteRow && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onPasteRow(rowNumber);
                          }}
                          className="p-1 bg-gray-400 text-white rounded hover:bg-gray-500"
                          title="Paste Row Below"
                        >
                          <LiaPasteSolid />
                        </button>
                      )}
                    </div>

                    <div className={`flex gap-2 ${
                      dropIndicator?.rowIndex === rowIndex ? "opacity-50" : ""
                    }`}>
                      {rowFields.map((field) => (
                        <div
                          key={field.id}
                          className={`flex-1 relative ${
                            rowFields.length > 1 ? "max-w-[50%]" : ""
                          }`}
                        >
                          <FormComponent
                            component={field}
                            isSelected={selectedChildId === field.id}
                            dropIndicator={dropIndicator}
                            onDragStart={handleDragStart}
                            onDragOver={handleDragOverField}
                            onDragLeave={handleDragLeaveField}
                            onDrop={handleDropField}
                            onDragEnd={handleDragEndField}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSelectChild(field.id);
                            }}
                            onMoveUp={() => onMoveComponent(field.id, "up")}
                            onMoveDown={() => onMoveComponent(field.id, "down")}
                            onRemove={() => handleRemoveChild(field.id)}
                            renderComponent={renderComponent}
                            isTableView={false}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SectionField;