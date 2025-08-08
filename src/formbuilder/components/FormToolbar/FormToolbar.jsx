import React from "react";
import { FiSave, FiEye, FiDownload, FiTable } from "react-icons/fi";

const FormToolbar = ({ onPreview, onExport, onSave, onTableView }) => {
  return (
    <div className="flex float-right   py-3 mb-2 gap-4  top-0 z-50">
      {/* Preview */}
      <button
        onClick={onPreview}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md border-2 border-blue-600 text-blue-600 hover:bg-blue-600 transition  hover:text-white"
      >
        <FiEye className="text-lg" />
        Preview
      </button>

      {/* Export
      <button
        onClick={onExport}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md bg-green-50 text-green-600 hover:bg-green-100 transition"
      >
        <FiDownload className="text-lg" />
        Export
      </button> */}

      {/* Table View */}
      <button
        onClick={onTableView}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md text-blue-600 hover:bg-blue-600 transition border-2 border-blue-600  hover:text-white"
        title="Switch to Table View"
      >
        <FiTable className="text-lg" />
        Table View
      </button>
      {/* Save */}
      <button
        onClick={onSave}
        className="flex justify-center items-center gap-2 px-4 py-2 font-medium rounded-md bg-green-600 text-white hover:bg-green-700 transition"
      >
        <FiSave className="text-lg" />
        Save
      </button>
    </div>
  );
};

export default FormToolbar;
