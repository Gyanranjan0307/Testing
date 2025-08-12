import React, { useState } from "react";
import { MdKeyboardArrowDown,MdOutlineKeyboardArrowUp  } from "react-icons/md";

const PreviewModal = ({
  isOpen,
  onClose,
  formName,
  components,
  selectedTableFields = [],
}) => {
  if (!isOpen) return null;

  // Local open/close state for sections inside preview
  const [openSections, setOpenSections] = useState({});
  const isSectionOpen = (section) =>
    openSections[section.id] ?? (section.props?.isOpen ?? true);
  const toggleSection = (section) =>
    setOpenSections((prev) => ({
      ...prev,
      [section.id]: !(prev[section.id] ?? (section.props?.isOpen ?? true)),
    }));

  const rows = {};
  components.forEach((component) => {
    const row = component.row || 0;
    if (!rows[row]) {
      rows[row] = [];
    }
    rows[row].push(component);
  });

  const sortedRows = Object.keys(rows)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .map((rowKey) => {
      return rows[rowKey].sort(
        (a, b) => (a.columnIndex || 0) - (b.columnIndex || 0)
      );
    });

  const getGridColsClass = (count) => {
    const gridMap = {
      1: "grid-cols-1",
      2: "grid-cols-2",
      3: "grid-cols-3",
      4: "grid-cols-4",
      5: "grid-cols-5",
    };
    return gridMap[count] || "grid-cols-1";
  };

  const renderField = (component) => {
    const { type, props } = component;

    const inputClasses =
      "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500";
    const checkboxClasses =
      "h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded";

    switch (type) {
      case "input":
      case "email":
      case "phone":
      case "number":
        return (
          <input
            type={type}
            placeholder={props.placeholder || ""}
            className={inputClasses}
            required={props.required}
            pattern={props.pattern}
            minLength={props.minLength}
            maxLength={props.maxLength}
            min={props.min}
            max={props.max}
            step={props.step}
          />
        );
      case "textarea":
        return (
          <textarea
            placeholder={props.placeholder || ""}
            rows={props.rows || 3}
            className={`${inputClasses} resize-y`}
            required={props.required}
          />
        );
      case "select":
        return (
          <select
            className={`${inputClasses} appearance-none bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5bGluZSBwb2ludHM9IjYgOSAxMiAxNSAxOCA5Ij48L3BvbHlsaW5lPjwvc3ZnPg==")] bg-no-repeat bg-[center_right_0.75rem]`}
            required={props.required}
            defaultValue=""
          >
            <option value="" disabled>
              {props.placeholder || "Select an option"}
            </option>
            {props.options?.map((opt, i) => (
              <option key={i} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      case "checkbox":
        return (
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-gray-700 mb-1">
              {props.label}
              {props.required && <span className="text-red-500 ml-1">*</span>}
            </legend>
            {props.options?.map((opt, i) => (
              <div key={i} className="flex items-center">
                <input
                  type="checkbox"
                  id={`checkbox-${component.id}-${i}`}
                  className={`${checkboxClasses} mr-2`}
                  defaultChecked={opt.checked}
                />
                <label
                  htmlFor={`checkbox-${component.id}-${i}`}
                  className="text-sm text-gray-700"
                >
                  {opt.label}
                </label>
              </div>
            ))}
          </fieldset>
        );
      case "radio":
        return (
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-gray-700 mb-1">
              {props.label}
              {props.required && <span className="text-red-500 ml-1">*</span>}
            </legend>
            {props.options?.map((opt, i) => (
              <div key={i} className="flex items-center">
                <input
                  type="radio"
                  id={`radio-${component.id}-${i}`}
                  name={`radio-${component.id}`}
                  value={opt.value}
                  className={`${checkboxClasses.replace(
                    "rounded",
                    "rounded-full"
                  )} mr-2`}
                  required={props.required}
                />
                <label
                  htmlFor={`radio-${component.id}-${i}`}
                  className="text-sm text-gray-700"
                >
                  {opt.label}
                </label>
              </div>
            ))}
          </fieldset>
        );
      case "date":
        return (
          <input
            type="date"
            className={inputClasses}
            required={props.required}
            min={props.min}
            max={props.max}
            placeholder={props.placeholder}
          />
        );
      case "toggle": {
        const [isChecked, setIsChecked] = useState(props.checked || false);
        const onLabel = props.onLabel || "ON";
        const offLabel = props.offLabel || "OFF";

        return (
          <div className="flex items-center  gap-4">
            <span
              className={`text-sm font-medium ${
                props.disabled ? "text-gray-400" : "text-gray-700"
              }`}
            >
              {props.label}
              {props.required && <span className="text-red-500 ml-1">*</span>}
            </span>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only"
                checked={isChecked}
                onChange={(e) => {
                  setIsChecked(e.target.checked);
                  props.onChange?.(e.target.checked);
                }}
                disabled={props.disabled}
                required={props.required}
              />

              <div
                className={`w-20 h-8 rounded-full relative transition-colors duration-200
                    ${isChecked ? "bg-blue-600" : "bg-gray-300"}
                    ${props.disabled ? "opacity-50 cursor-not-allowed" : ""}
                  `}
              >
                <span
                  className={`absolute left-2 top-1/2 transform -translate-y-1/2 text-xs font-semibold
                      ${isChecked ? "text-white" : "text-transparent"}
                    `}
                >
                  {onLabel}
                </span>

                <span
                  className={`absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-semibold
                      ${isChecked ? "text-transparent" : "text-gray-700"}
                    `}
                >
                  {offLabel}
                </span>
              </div>

              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform duration-200
                    ${isChecked ? "translate-x-14" : "translate-x-1"}
                    ${props.disabled ? "opacity-70" : ""}
                  `}
              />
            </label>
          </div>
        );
      }

      case "button":
        return (
          <button
            type={props.buttonType || "button"}
            className={`px-4 py-2 rounded-md font-medium text-white bg-${
              props.color || "blue"
            }-600 hover:bg-${
              props.color || "blue"
            }-700 focus:outline-none focus:ring-2 focus:ring-${
              props.color || "blue"
            }-500 focus:ring-offset-2`}
          >
            {props.text || "Button"}
          </button>
        );
      case "header":
        const HeaderTag = props.type || "h1";
        const sizeClasses = {
          "2xl": "text-2xl",
          xl: "text-xl",
          lg: "text-lg",
          md: "text-left",
          sm: "text-sm",
          xs: "text-xs",
        };
        const weightClasses = {
          bold: "font-bold",
          semibold: "font-semibold",
          medium: "font-medium",
          normal: "font-normal",
          light: "font-light",
        };
        return (
          <HeaderTag
            className={`${sizeClasses[props.size || "2xl"]} ${
              weightClasses[props.weight || "bold"]
            } text-${props.color || "gray"}-900 text-${
              props.align || "left"
            } my-2`}
          >
            {props.text || "Header"}
          </HeaderTag>
        );
      case "label":
        const labelSizeClasses = {
          xl: "text-xl",
          lg: "text-lg",
          base: "text-left",
          sm: "text-sm",
          xs: "text-xs",
        };
        return (
          <p
            className={`${labelSizeClasses[props.size || "base"]} font-${
              props.weight || "normal"
            } text-${props.color || "gray"}-900 text-${props.align || "left"} ${
              props.margin || "mb-4"
            } ${props.padding || "p-2"}`}
          >
            {props.text || "Label"}
          </p>
        );
      case "file":
        return (
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {props.label || "Upload Image"}{" "}
              {props.required && <span className="text-red-500">*</span>}
            </label>

            <input
              type="file"
              accept="*"
              required={props.required}
              className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4
                   file:rounded-md file:border-0 file:text-sm file:font-semibold
                   file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file && file.type.startsWith("image/")) {
                  const reader = new FileReader();
                  reader.onload = () => {
                    props.imageUrl = reader.result;
                    const previewImg = document.getElementById(
                      `preview-img-${component.id}`
                    );
                    if (previewImg) {
                      previewImg.src = reader.result;
                    }
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </div>
        );
      case "file-multiple":
        return (
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {props.label || "Upload Files"}{" "}
              {props.required && <span className="text-red-500">*</span>}
            </label>
            <input
              type="file"
              multiple
              accept={props.accept || "*/*"}
              required={props.required}
              className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0 file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                if (props.previewImages) {
                  const previewsContainer = document.getElementById(
                    `file-preview-${component.id}`
                  );
                  if (previewsContainer) {
                    previewsContainer.innerHTML = "";
                    files.forEach((file) => {
                      if (file.type.startsWith("image/")) {
                        const reader = new FileReader();
                        reader.onload = () => {
                          const img = document.createElement("img");
                          img.src = reader.result;
                          img.className = "w-20 h-20 object-cover rounded mr-2";
                          previewsContainer.appendChild(img);
                        };
                        reader.readAsDataURL(file);
                      }
                    });
                  }
                }
              }}
            />
            <div
              id={`file-preview-${component.id}`}
              className="flex gap-2 mt-2 flex-wrap"
            ></div>
          </div>
        );

      case "divider":
        const dividerStyles = {
          solid: "border-solid",
          dashed: "border-dashed",
          dotted: "border-dotted",
        };
        return (
          <div className={`my-${props.spacing || "4"}`}>
            {props.label ? (
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div
                    className={`w-full border-t border-${
                      props.color || "gray"
                    }-300 ${dividerStyles[props.type || "solid"]}`}
                  ></div>
                </div>
                <div
                  className={`relative flex justify-${
                    props.labelPosition || "center"
                  }`}
                >
                  <span
                    className={`px-2 bg-white text-sm text-${
                      props.color || "gray"
                    }-500`}
                  >
                    {props.label}
                  </span>
                </div>
              </div>
            ) : (
              <hr
                className={`border-t border-${props.color || "gray"}-300 ${
                  dividerStyles[props.type || "solid"]
                } my-${props.spacing || "4"}`}
              />
            )}
          </div>
        );
      default:
        return null;
    }
  };

  const nonLabelTypes = new Set([
    "checkbox",
    "radio",
    "button",
    "header",
    "label",
    "divider",
    "file",
    "file-multiple",
  ]);

  const renderComponentBlock = (component) => {
    return (
      <div className={`${component.type === "button" ? "flex items-end" : ""}`}>
        {!nonLabelTypes.has(component.type) && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {component.props.label}
            {component.props.required && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </label>
        )}

        {component.props.description && (
          <p className="text-xs text-gray-500 mb-1">
            {component.props.description}
          </p>
        )}

        {renderField(component)}

        {component.props.helperText && (
          <p className="mt-1 text-xs text-gray-500">
            {component.props.helperText}
          </p>
        )}
      </div>
    );
  };

  const renderSection = (section) => {
    const childRows = (section.children || []).reduce((acc, child) => {
      const r = child.row ?? 0;
      if (!acc[r]) acc[r] = [];
      acc[r].push({ ...child, row: r, columnIndex: child.columnIndex ?? 0 });
      return acc;
    }, {});

    const sortedChildRows = Object.keys(childRows)
      .map((k) => parseInt(k))
      .sort((a, b) => a - b)
      .map((r) => childRows[r].sort((a, b) => a.columnIndex - b.columnIndex));

    const open = isSectionOpen(section);

    return (
      <div className=" rounded-md bg-blue-50">
        <button
          type="button"
          className="w-full flex justify-between items-center p-3 bg-blue-50 cursor-pointer rounded-md"
          onClick={() => toggleSection(section)}
        >
          <span className="font-bold">{section.props?.label || "Untitled Section"}</span>
          <span>{open ? <MdOutlineKeyboardArrowUp /> : <MdKeyboardArrowDown/>}</span>
        </button>
        {open && (
          <div className="p-3 space-y-3 bg-white">
            {sortedChildRows.length === 0 ? (
              <div className="h-20 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">No fields</p>
              </div>
            ) : (
              sortedChildRows.map((rowChildren, idx) => (
                <div key={idx} className={`grid ${getGridColsClass(rowChildren.length)} gap-4`}>
                  {rowChildren.map((child) => (
                    <div key={child.id}>{renderComponentBlock(child)}</div>
                  ))}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
    <div className="fixed inset-0 bg-gray bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-xl font-semibold text-gray-800">
            Preview: {formName || "Untitled Form"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded-full hover:bg-gray-100"
            aria-label="Close modal"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <form onSubmit={(e) => e.preventDefault()}>
            {sortedRows.map((rowComponents, rowIndex) => {
              const isTableRow = rowComponents.every((c) =>
                selectedTableFields.includes(c.id)
              );

              const wasPrevTable =
                rowIndex > 0 &&
                sortedRows[rowIndex - 1].every((c) =>
                  selectedTableFields.includes(c.id)
                );

              if (isTableRow) {
                const wasNotPrevTable =
                  rowIndex > 0 &&
                  !sortedRows[rowIndex - 1].every((c) =>
                    selectedTableFields.includes(c.id)
                  );

                const columnCount = rowComponents.length;
                const columnWidth = `${100 / columnCount}%`;

                return (
                  <div
                    key={rowIndex}
                    className={`w-full ${wasNotPrevTable ? "mt-6" : ""}`}
                  >
                    <table className="w-full table-fixed border-collapse border border-gray-300">
                      <tbody>
                        <tr>
                          {rowComponents.map((component) => (
                            <td
                              key={component.id}
                              style={{ width: columnWidth }}
                              className="border border-gray-300 p-3 align-top"
                            >
                              {![
                                "checkbox",
                                "radio",
                                "button",
                                "header",
                                "label",
                                "divider",
                                "file",
                                "file-multiple",
                              ].includes(component.type) && (
                                <label className="flex  text-sm font-medium text-gray-700 mb-1">
                                  {component.props.label}
                                  {component.props.required && (
                                    <span className="text-red-500 ml-1">*</span>
                                  )}
                                </label>
                              )}

                              {component.props.description && (
                                <p className="text-xs text-gray-500 mb-1">
                                  {component.props.description}
                                </p>
                              )}

                              {renderField(component)}

                              {component.props.helperText && (
                                <p className="mt-1 text-xs text-gray-500 mb-0">
                                  {component.props.helperText}
                                </p>
                              )}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              }

              return (
                <div
                  key={rowIndex}
                  className={`grid ${getGridColsClass(
                    rowComponents.length
                  )} gap-4 mb-4 w-full ${wasPrevTable ? "mt-6" : ""}`}
                >
                  {rowComponents.map((component) => (
                    <div key={component.id}>
                      {component.type === "section"
                        ? renderSection(component)
                        : renderComponentBlock(component)}
                    </div>
                  ))}
                </div>
              );
            })}
          </form>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default PreviewModal;
