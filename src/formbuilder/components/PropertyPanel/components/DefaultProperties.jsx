import React from 'react';
import { COUNTRIES } from '../../../utils/countries';

const DefaultProperties = ({ component, onUpdate }) => {
  // Components that can have validation
  const validatableComponents = [
    "input", "email", "phone", "number", "textarea",
    "checkbox", "radio", "select", "date", "image", "file", "file-multiple",
    "toggle", "section"
  ];

  return (
    <div className="space-y-4">
      {/* Label Property */}
      {component.type !== "divider" && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Label
          </label>
          <input
            type="text"
            value={component.props.label || ""}
            onChange={(e) => onUpdate("label", e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Input Fields Properties */}
      {["input", "email", "phone", "number", "textarea"].includes(component.type) && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Placeholder
          </label>
          <input
            type="text"
            value={component.props.placeholder || ""}
            onChange={(e) => onUpdate("placeholder", e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Phone specific properties */}
      {component.type === "phone" && (
        <>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="showFlag"
              checked={component.props.showFlag || false}
              onChange={(e) => onUpdate("showFlag", e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="showFlag" className="ml-2 block text-sm text-gray-700">
              Show Country Flag
            </label>
          </div>
          {component.props.showFlag && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <select
                value={component.props.countryCode || 'IN'}
                onChange={(e) => onUpdate("countryCode", e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name} ({c.dialCode})
                  </option>
                ))}
              </select>
            </div>
          )}
        </>
      )}

      {/* Number Field Properties */}
      {component.type === "number" && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Minimum Value
            </label>
            <input
              type="number"
              value={component.props.min}
              onChange={(e) => onUpdate("min", Number(e.target.value))}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Maximum Value
            </label>
            <input
              type="number"
              value={component.props.max}
              onChange={(e) => onUpdate("max", Number(e.target.value))}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </>
      )}
      {/* File / File-Multiple Specific */}
      {["file", "file-multiple"].includes(component.type) && (
        <>
          {/* <div>
            <label className="block text-sm font-medium text-gray-700">Accept File Types</label>
            <input
              type="text"
              placeholder="e.g., image/*,application/pdf"
              value={component.props.accept || ""}
              onChange={(e) => onUpdate("accept", e.target.value)}
              className="mt-1 block w-full px-3 py-2 border rounded-md"
            />
          </div> */}

          {component.type === "file-multiple" && (
            <>
              {/* <div>
                <label className="block text-sm font-medium text-gray-700">Max Files</label>
                <input
                  type="number"
                  value={component.props.maxFiles || ""}
                  onChange={(e) => onUpdate("maxFiles", Number(e.target.value))}
                  className="mt-1 block w-full px-3 py-2 border rounded-md"
                />
              </div> */}

              {/* <div>
                <label className="block text-sm font-medium text-gray-700">Max Size (MB)</label>
                <input
                  type="number"
                  value={component.props.maxSizeMB || ""}
                  onChange={(e) => onUpdate("maxSizeMB", Number(e.target.value))}
                  className="mt-1 block w-full px-3 py-2 border rounded-md"
                />
              </div> */}

              {/* <div className="flex items-center">
                <input
                  type="checkbox"
                  id="previewImages"
                  checked={component.props.previewImages || false}
                  onChange={(e) => onUpdate("previewImages", e.target.checked)}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor="previewImages" className="ml-2 text-sm text-gray-700">
                  Show image previews
                </label>
              </div> */}
            </>
          )}
        </>
      )}
      

      {/* Toggle Field Properties */}
      {component.type === "toggle" && (
        <div className="space-y-4">
          
          {/* ON/OFF labels */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">ON Text</label>
              <input
                type="text"
                value={component.props.onLabel || 'ON'}
                onChange={(e) => onUpdate("onLabel", e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">OFF Text</label>
              <input
                type="text"
                value={component.props.offLabel || 'OFF'}
                onChange={(e) => onUpdate("offLabel", e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Checkboxes: Default ON & Disabled */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="toggleDefault"
                checked={component.props.checked || false}
                onChange={(e) => onUpdate("checked", e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="toggleDefault" className="ml-2 block text-sm text-gray-700">
                Default ON
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="toggleDisabled"
                checked={component.props.disabled || false}
                onChange={(e) => onUpdate("disabled", e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="toggleDisabled" className="ml-2 block text-sm text-gray-700">
                Disabled
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Date Field Properties */}
      {component.type === "date" && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Min Date
            </label>
            <input
              type="date"
              value={component.props.min || ""}
              onChange={(e) => onUpdate("min", e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Max Date
            </label>
            <input
              type="date"
              value={component.props.max || ""}
              onChange={(e) => onUpdate("max", e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </>
      )}

      {/* Pattern for Text Input */}
      {/* {component.type === "input" && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Pattern (Regex)
          </label>
          <input
            type="text"
            value={component.props.pattern || ""}
            onChange={(e) => onUpdate("pattern", e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., [A-Za-z]+"
          />
        </div>
      )} */}

      {/* Validation Section - Available for all validatable components */}
      {validatableComponents.includes(component.type) && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Validation
          </label>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="required"
              checked={component.props.required || false}
              onChange={(e) => onUpdate("required", e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="required" className="ml-2 block text-sm text-gray-700">
              Required
            </label>
          </div>
        </div>
      )}
    </div>
  );
};

export default DefaultProperties; 