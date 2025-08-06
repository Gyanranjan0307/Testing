import React from 'react';

const ToggleField = ({
  label,
  required,
  checked,
  onChange,
  disabled,
  onLabel = 'ON',
  offLabel = 'OFF',
}) => {
  // Dynamic padding for label length
  const padding = Math.max(onLabel.length, offLabel.length) * 0.25 + 1;

  return (
    <div className="flex items-center justify-between w-full">
      {/* Label */}
      {label && (
        <span className={`text-sm font-medium ${disabled ? 'text-gray-400' : 'text-gray-700'}`}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </span>
      )}

      {/* Toggle Switch */}
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => !disabled && onChange?.(e.target.checked)}
          disabled={disabled}
          required={required}
        />
        <div
          className={`h-8 rounded-full transition-colors duration-200 flex items-center ${
            checked ? 'bg-blue-600 justify-end' : 'bg-gray-300 justify-start'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{
            paddingLeft: `${padding}rem`,
            paddingRight: `${padding}rem`,
            minWidth: `${padding * 2 + 2}rem`,
          }}
        >
          <span
            className={`text-xs font-semibold ${
              checked ? 'text-white' : 'text-gray-600'
            }`}
          >
            {checked ? onLabel : offLabel}
          </span>
        </div>
        <div
          className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-200 ${
            checked ? 'right-1' : 'left-1'
          } ${disabled ? 'opacity-70' : ''}`}
        />
      </label>
    </div>
  );
};

export default ToggleField;
