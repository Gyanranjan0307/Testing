import React from 'react';
import { FiSave, FiEye, FiDownload, FiTable } from 'react-icons/fi';

const FormToolbar = ({ onPreview, onExport, onSave, onTableView }) => {
  return (
    <div className="bg-white grid grid-cols-2 sm:grid-cols-4 border-b px-4 py-3 gap-4 sticky top-0 z-50">
      {/* Save */}
      <button
        onClick={onSave}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
      >
        <FiSave className="text-lg" />
        Save
      </button>

      {/* Preview */}
      <button
        onClick={onPreview}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
      >
        <FiEye className="text-lg" />
        Preview
      </button>

      {/* Export */}
      <button
        onClick={onExport}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md bg-green-50 text-green-600 hover:bg-green-100 transition"
      >
        <FiDownload className="text-lg" />
        Export
      </button>

      {/* Table View */}
      <button
        onClick={onTableView}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md bg-gray-200 text-gray-800 hover:bg-gray-300 transition"
        title="Switch to Table View"
      >
        <FiTable className="text-lg" />
        Table View
      </button>
    </div>
  );
};

export default FormToolbar;
