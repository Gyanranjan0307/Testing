import React from 'react';

const DateProperties = ({ component, onUpdate }) => {
  const currentMode = component.props.mode || 'date';

  const handleModeChange = (e) => {
    const newMode = e.target.value;
    onUpdate("mode", newMode);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Label
        </label>
        <input
          type="text"
          value={component.props.label}
          onChange={(e) => onUpdate("label", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Input Type
        </label>
        <select
          value={currentMode}
          onChange={handleModeChange}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="date">Date only</option>
          <option value="time">Time only</option>
          <option value="datetime">Date and Time</option>
          <option value="daterange">Date Range</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Placeholder
        </label>
        {currentMode === 'daterange' ? (
          <div className="space-y-2">
            <input
              type="text"
              value={component.props.placeholder?.start || ''}
              onChange={(e) => onUpdate("placeholder", { ...component.props.placeholder, start: e.target.value })}
              placeholder="Start date placeholder"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              value={component.props.placeholder?.end || ''}
              onChange={(e) => onUpdate("placeholder", { ...component.props.placeholder, end: e.target.value })}
              placeholder="End date placeholder"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ) : (
          <input
            type="text"
            value={component.props.placeholder || ''}
            onChange={(e) => onUpdate("placeholder", e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )}
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="required"
          checked={component.props.required}
          onChange={(e) => onUpdate("required", e.target.checked)}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label
          htmlFor="required"
          className="ml-2 block text-sm text-gray-700"
        >
          Required
        </label>
      </div>
    </div>
  );
};

export default DateProperties;