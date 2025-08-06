import React from 'react';

const DividerProperties = ({ component, onUpdate }) => {
  return (
    <div className="p-4">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Divider Style
        </label>
        <select
          className="w-full p-2 border border-gray-300 rounded"
          value={component.props?.style || 'solid'}
          onChange={(e) => onUpdate({ ...component, props: { ...component.props, style: e.target.value } })}
        >
          <option value="solid">Solid</option>
          <option value="dashed">Dashed</option>
          <option value="dotted">Dotted</option>
        </select>
      </div>
    </div>
  );
};

export default DividerProperties;