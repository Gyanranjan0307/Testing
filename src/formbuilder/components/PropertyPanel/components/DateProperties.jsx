import React from 'react';

const DateProperties = ({ component, onUpdate }) => {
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
          Placeholder
        </label>
        <input
          type="text"
          value={component.props.placeholder}
          onChange={(e) => onUpdate("placeholder", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Minimum Date
        </label>
        <input
          type="date"
          value={component.props.min}
          onChange={(e) => onUpdate("min", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Maximum Date
        </label>
        <input
          type="date"
          value={component.props.max}
          onChange={(e) => onUpdate("max", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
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