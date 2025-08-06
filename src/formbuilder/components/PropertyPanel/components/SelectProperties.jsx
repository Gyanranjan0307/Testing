import React from 'react';
import OptionsProperties from './OptionsProperties';

const SelectProperties = ({ component, onUpdate }) => {
  return (
    <div className="space-y-4">
      <OptionsProperties component={component} onUpdate={onUpdate} />
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Default Text
        </label>
        <input
          type="text"
          value={component.props.placeholder || "Select an option"}
          onChange={(e) => onUpdate("placeholder", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter default text"
        />
      </div>
    </div>
  );
};

export default SelectProperties; 