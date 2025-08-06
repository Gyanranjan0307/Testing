import React from 'react';
import {
  FaFont,
  FaEnvelope,
  FaLock,
  FaHashtag,
  FaAlignLeft,
  FaCheckSquare,
  FaDotCircle,
  FaCaretDown,
  FaToggleOn,
  FaRegSquare,
  FaHeading,
  FaTag,
  FaUpload,
  FaFolderOpen,
  FaMinus,
  FaCalendarAlt,
} from 'react-icons/fa';

const COMPONENTS = [
  { type: 'input', label: 'Text Input', icon: <FaFont /> },
  { type: 'email', label: 'Email Input', icon: <FaEnvelope /> },
  { type: 'password', label: 'Password Input', icon: <FaLock /> },
  { type: 'number', label: 'Number Input', icon: <FaHashtag /> },
  { type: 'textarea', label: 'Text Area', icon: <FaAlignLeft /> },
  { type: 'checkbox', label: 'Checkbox', icon: <FaCheckSquare /> },
  { type: 'radio', label: 'Radio Group', icon: <FaDotCircle /> },
  { type: 'select', label: 'Dropdown', icon: <FaCaretDown /> },
  { type: 'toggle', label: 'Toggle Switch', icon: <FaToggleOn /> },
  { type: 'button', label: 'Button', icon: <FaRegSquare /> },
  { type: 'header', label: 'Header', icon: <FaHeading /> },
  { type: 'label', label: 'Label', icon: <FaTag /> },
  { type: 'file', label: 'File Upload', icon: <FaUpload /> },
  { type: 'file-multiple', label: 'Multiple File Upload', icon: <FaFolderOpen /> },
  { type: 'divider', label: 'Divider', icon: <FaMinus /> },
  { type: 'date', label: 'Date Picker', icon: <FaCalendarAlt /> },
];

const ComponentLibrary = ({ onDragStart }) => {
  return (
    <div className="w-64 bg-white border-r flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Components</h2>
      </div>
      <div className="overflow-y-auto flex-1 p-2">
        <div className="grid gap-2">
          {COMPONENTS.map(({ type, label, icon }) => (
            <div
              key={type}
              draggable
              onDragStart={(e) => onDragStart(e, null, type)}
              className="flex items-center gap-3 p-3 bg-white border rounded-lg shadow-sm hover:border-blue-500 hover:shadow-md cursor-move transition-all duration-200"
            >
              <span className="text-blue-900 text-lg">{icon}</span>
              <span className="text-sm font-medium text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComponentLibrary;
