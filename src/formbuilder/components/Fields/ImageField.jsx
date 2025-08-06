import React, { useRef, useState } from "react";

const FileUploadField = ({ label, onChange, required }) => {
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    setFileName(file.name);
    onChange?.(file); // pass file to parent

    // If it's an image, preview it
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setPreviewUrl(e.target.result);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    setFileName("");
    setPreviewUrl(null);
    fileInputRef.current.value = "";
    onChange?.(null);
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="*" // accept all types
        onChange={handleChange}
        required={required}
        className="block w-full text-sm file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700
          hover:file:bg-blue-100"
      />

      {fileName && (
        <div className="text-sm text-gray-800 mt-2 flex justify-between items-center">
          <span>{fileName}</span>
          <button
            type="button"
            onClick={handleRemove}
            className="text-red-600 hover:underline text-xs"
          >
            Remove
          </button>
        </div>
      )}

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview"
          className="mt-2 w-32 h-32 object-cover rounded border"
        />
      )}
    </div>
  );
};

export default FileUploadField;
