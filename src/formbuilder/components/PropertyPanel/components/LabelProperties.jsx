import React from 'react';

const LabelProperties = ({ component, onUpdate }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Label Text
        </label>
        <input
          type="text"
          value={component.props.text}
          onChange={(e) => onUpdate("text", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter label text"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Text Size
        </label>
        <select
          value={component.props.size}
          onChange={(e) => onUpdate("size", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="xs">Extra Small</option>
          <option value="sm">Small</option>
          <option value="base">Base</option>
          <option value="lg">Large</option>
          <option value="xl">Extra Large</option>
          <option value="2xl">2X Large</option>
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
          <option value="gray-900">Dark Gray</option>
          <option value="gray-700">Gray</option>
          <option value="blue-600">Blue</option>
          <option value="green-600">Green</option>
          <option value="red-600">Red</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Font Weight
        </label>
        <select
          value={component.props.weight}
          onChange={(e) => onUpdate("weight", e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="normal">Normal</option>
          <option value="medium">Medium</option>
          <option value="semibold">Semibold</option>
          <option value="bold">Bold</option>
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
    </div>
  );
};

export default LabelProperties; 