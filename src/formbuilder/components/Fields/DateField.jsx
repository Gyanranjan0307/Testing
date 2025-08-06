import React from 'react';

const DateField = ({ label, required, value, onChange, placeholder, mode = 'date' }) => {
  const getInputType = () => {
    switch(mode) {
      case 'date': return 'text';
      case 'time': return 'text';
      case 'datetime': return 'text';
      case 'daterange': return 'text';
      default: return 'text';
    }
  };

  // Format date for display while maintaining editability
  const formatDateValue = (dateString) => {
    if (!dateString) return '';
    if (mode === 'time') return dateString.slice(11, 16); // HH:MM format
    if (mode === 'datetime') return dateString.slice(0, 16).replace('T', ' '); // YYYY-MM-DD HH:MM
    return dateString.slice(0, 10); // YYYY-MM-DD format
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {mode === 'daterange' ? (
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={value?.start ? formatDateValue(value.start) : ''}
            onChange={(e) => onChange({ ...value, start: e.target.value })}
            placeholder={placeholder?.start || 'Start date'}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            onFocus={(e) => e.target.type = 'date'}
            onBlur={(e) => e.target.type = 'text'}
          />
          <span>to</span>
          <input
            type="text"
            value={value?.end ? formatDateValue(value.end) : ''}
            onChange={(e) => onChange({ ...value, end: e.target.value })}
            placeholder={placeholder?.end || 'End date'}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            onFocus={(e) => e.target.type = 'date'}
            onBlur={(e) => e.target.type = 'text'}
          />
        </div>
      ) : (
        <input
          type={getInputType()}
          value={value ? formatDateValue(value) : ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          onFocus={(e) => {
            if (mode === 'date') e.target.type = 'date';
            else if (mode === 'time') e.target.type = 'time';
            else if (mode === 'datetime') e.target.type = 'datetime-local';
          }}
          onBlur={(e) => e.target.type = 'text'}
        />
      )}
    </div>
  );
};

export default DateField;