import React, { useState } from "react";

const MultipleFileInput = ({ label = "Upload Files", required = false, id }) => {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);

    const imagePreviews = [];

    selectedFiles.forEach((file) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          imagePreviews.push(reader.result);
          if (imagePreviews.length === selectedFiles.length) {
            setPreviews(imagePreviews);
          }
        };
        reader.readAsDataURL(file);
      }
    });

    if (!selectedFiles.some((f) => f.type.startsWith("image/"))) {
      setPreviews([]);
    }
  };

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type="file"
        id={id}
        multiple
        required={required}
        accept="*"
        className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4
          file:rounded-md file:border-0 file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
        onChange={handleFileChange}
      />

      {/* Previews */}
      {previews.length > 0 && (
        <div className="flex gap-2 flex-wrap mt-2">
          {previews.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Preview ${i + 1}`}
              className="w-24 h-24 object-cover rounded border border-gray-300"
            />
          ))}
        </div>
      )}

      {/* File names */}
      {files.length > 0 && (
        <ul className="text-sm text-gray-600 mt-1 list-disc list-inside">
          {files.map((file, i) => (
            <li key={i}>{file.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MultipleFileInput;
