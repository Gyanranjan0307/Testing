import React from 'react';

const ToggleField = ({ label, required, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between">
      <label className="flex items-center cursor-pointer">
        <div className="mr-3">
          <span className="text-sm font-medium text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
          </span>
        </div>
        <div className="relative">
          <input
            type="checkbox"
            className="sr-only"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            required={required}
          />
          <div
            className={`block w-14 h-8 rounded-full transition-colors duration-200 ease-in-out ${
              checked ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          />
          <div
            className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-200 ease-in-out ${
              checked ? 'transform translate-x-6' : ''
            }`}
          />
        </div>
      </label>
    </div>
  );
};

export default ToggleField; 