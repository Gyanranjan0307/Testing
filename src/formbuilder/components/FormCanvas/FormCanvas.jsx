import React from "react";
import FormComponent from "./FormComponent";
import { BiCopy } from "react-icons/bi";
import { LiaPasteSolid } from "react-icons/lia";
const FormCanvas = ({
  formName,
  onFormNameChange,
  components,
  selectedComponentId,
  onSelectComponent,
  onDragStart,
  onDragOver,
  onDrop,
  onDragLeave,
  onDragEnd,
  dropIndicator,
  onMoveComponent,
  onRemoveComponent,
  onCopyRow,
  onPasteRow,
  canPasteRow,
  selectedTableFields = [],
  renderComponent,
}) => {
  const rows = components.reduce((acc, component) => {
    if (component.row === undefined) {
      acc.push([component]);
    } else {
      const rowIndex = acc.findIndex((row) =>
        row.some((c) => c.row === component.row)
      );
      if (rowIndex >= 0) {
        const sortedRow = [...acc[rowIndex], component].sort(
          (a, b) => a.columnIndex - b.columnIndex
        );
        acc[rowIndex] = sortedRow;
      } else {
        acc.push([component]);
      }
    }
    return acc;
  }, []);

  const renderDropIndicator = () => {
    if (!dropIndicator) return null;
    return (
      <div
        className="absolute inset-x-0 h-1 bg-blue-500 transform transition-all duration-200"
        style={{
          top: dropIndicator.position === "above" ? "-1px" : "auto",
          bottom: dropIndicator.position === "below" ? "-1px" : "auto",
        }}
      />
    );
  };

  return (
    <div
      className="min-h-full w-full px-4  "
      onDragOver={(e) => onDragOver(e, null)}
      onDrop={(e) => onDrop(e, null)}
      onDragLeave={onDragLeave}
    >
      <div className=" max-w-auto mx-auto bg-white rounded-l scrollbar-hide">
        {rows.length === 0 ? (
          <div className="h-[calc(90vh-240px)] flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
            <div className="text-center">
              <p className="text-gray-500 mb-1">
                Drag and drop components here
              </p>
              <p className="text-sm text-gray-400">
                or click a component from the left panel
              </p>
            </div>
          </div>
        ) : (
          <div className="p-3 space-y-3">
            {rows.map((rowComponents, rowIndex) => {
              const rowNumber = rowComponents[0]?.row ?? rowIndex;
              const isTableRow = rowComponents.every((c) =>
                selectedTableFields.includes(c.id)
              );

              if (isTableRow) {
                return (
                  <table
                    key={rowIndex}
                    className="w-full table-auto border-collapse border "
                  >
                    <tbody>
                      <tr className="group relative  ">
                        {/* Row action buttons */}
                        <td className="absolute -left-10 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 z-10 ml-5">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onCopyRow(rowNumber);
                            }}
                            className="p-1  bg-gray-200 rounded hover:bg-gray-300"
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
                              className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                              title="Paste Row Below"
                            >
                              <LiaPasteSolid />
                            </button>
                          )}
                        </td>

                        {/* Table Cells */}
                        <div
                          className={`flex ${
                            dropIndicator?.rowIndex === rowIndex
                              ? "opacity-50"
                              : ""
                          }`}
                        >
                          {rowComponents.map((component) => (
                            <div
                              key={component.id}
                              className={`border border-gray-400 align-top flex-1  ${
                                rowComponents.length > 1 ? "max-w-[50%]" : ""
                              }`}
                            >
                              <FormComponent
                                component={component}
                                isSelected={
                                  selectedComponentId === component.id
                                }
                                dropIndicator={dropIndicator}
                                onDragStart={onDragStart}
                                onDragOver={onDragOver}
                                onDragLeave={onDragLeave}
                                onDrop={onDrop}
                                onDragEnd={onDragEnd}
                                onClick={() => onSelectComponent(component.id)}
                                onMoveUp={() =>
                                  onMoveComponent(component.id, "up")
                                }
                                onMoveDown={() =>
                                  onMoveComponent(component.id, "down")
                                }
                                onRemove={() => onRemoveComponent(component.id)}
                                renderComponent={renderComponent}
                                isTableView={true}
                              />
                              {dropIndicator?.id === component.id &&
                                renderDropIndicator()}
                            </div>
                          ))}
                        </div>
                      </tr>
                    </tbody>
                  </table>
                );
              }

              // Normal flex layout
              return (
                <div key={rowIndex} className="relative group">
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

                  <div
                    className={`flex gap-2 ${
                      dropIndicator?.rowIndex === rowIndex ? "opacity-50" : ""
                    }`}
                  >
                    {rowComponents.map((component) => (
                      <div
                        key={component.id}
                        className={`flex-1 relative ${
                          rowComponents.length > 1 ? "max-w-[50%]" : ""
                        }`}
                      >
                        <FormComponent
                          component={component}
                          isSelected={selectedComponentId === component.id}
                          dropIndicator={dropIndicator}
                          onDragStart={onDragStart}
                          onDragOver={onDragOver}
                          onDragLeave={onDragLeave}
                          onDrop={onDrop}
                          onDragEnd={onDragEnd}
                          onClick={() => onSelectComponent(component.id)}
                          onMoveUp={() => onMoveComponent(component.id, "up")}
                          onMoveDown={() =>
                            onMoveComponent(component.id, "down")
                          }
                          onRemove={() => onRemoveComponent(component.id)}
                          renderComponent={renderComponent}
                          isTableView={false}
                        />
                        {dropIndicator?.id === component.id &&
                          renderDropIndicator()}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default FormCanvas;
