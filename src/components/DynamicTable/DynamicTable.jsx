import React from "react";

const DynamicTable = ({ columns, data, handleDrag }) => {
  const visibleColumns = columns.filter((col) => col.visible);

  return (
    <div className="rounded-lg border border-gray-200 shadow-sm bg-white overflow-auto">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-[#F9FAFB] text-gray-700 text-[13px] font-semibold uppercase tracking-wide">
          <tr>
            {visibleColumns.map((col, index) => (
              <th
                key={col.field}
                className="px-4 py-3 whitespace-nowrap text-left border-b border-gray-200 cursor-move"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", index);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  const draggedIndex = parseInt(e.dataTransfer.getData("text/plain"));
                  handleDrag(draggedIndex, index);
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-[14px]">
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-gray-50">
              {visibleColumns.map((col) => (
                <td
                  key={col.field}
                  className="px-4 py-3 whitespace-nowrap text-gray-800 text-sm"
                >
                  {row[col.field]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicTable;
