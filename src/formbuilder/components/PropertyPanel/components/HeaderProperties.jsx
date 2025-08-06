import React from 'react';

const HeaderProperties = ({ component, onUpdate }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Header Text
        </label>
        <input
          type="text"
          value={component.props.text}
          onChange={(e) => onUpdate("text", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter header text"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Header Type
        </label>
        <select
          value={component.props.type}
          onChange={(e) => onUpdate("type", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="h1">Heading 1 (Largest)</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
          <option value="h4">Heading 4</option>
          <option value="h5">Heading 5</option>
          <option value="h6">Heading 6 (Smallest)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Text Alignment
        </label>
        <select
          value={component.props.align}
          onChange={(e) => onUpdate("align", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Text Color
        </label>
        <select
          value={component.props.color}
          onChange={(e) => onUpdate("color", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="black">Black</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="red">Red</option>
          <option value="gray">Gray</option>
        </select>
      </div>
    </div>
  );
};

export default HeaderProperties; 