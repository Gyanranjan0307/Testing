import React from 'react';

const ButtonProperties = ({ component, onUpdate }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Button Text
        </label>
        <input
          type="text"
          value={component.props.text}
          onChange={(e) => onUpdate("text", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter button text"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Button Color
        </label>
        <select
          value={component.props.color}
          onChange={(e) => onUpdate("color", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="red">Red</option>
          <option value="yellow">Yellow</option>
          <option value="gray">Gray</option>
        </select>
      </div>
    </div>
  );
};

export default ButtonProperties; 