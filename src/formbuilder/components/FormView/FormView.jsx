import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFormById } from "../../service/api";
import { submitFormData } from "../../service/api";
import FileViewerModal from "./Fileview";

const FormView = () => {
  const { formId } = useParams();
  const navigate = useNavigate();
  const [components, setComponents] = useState([]);
  const [formName, setFormName] = useState("");
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedTableFields, setSelectedTableFields] = useState([]);
  const [formErrors, setFormErrors] = useState({});
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedFileUrl, setSelectedFileUrl] = useState(null);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await getFormById(formId);
        setFormName(res.form_name);

        let parsedComponents = [];
        
        if (res.components && Array.isArray(res.components)) {
          parsedComponents = res.components.map((comp) => ({
            id: comp.id.toString(),
            type: comp.type,
            props: {
              ...comp.props,
              label: comp.props?.label || "",
              placeholder: comp.props?.placeholder || "",
              required: Boolean(comp.props?.required),
              pattern: comp.props?.pattern || "",
              maxLength: parseInt(comp.props?.maxLength) || 0,
              minLength: parseInt(comp.props?.minLength) || 0,
              isInTableView: Boolean(comp.props?.isInTableView),
              color: comp.props?.color || "",
              align: comp.props?.align || "",
              size: comp.props?.size || "",
              weight: comp.props?.weight || "",
              layout: comp.props?.layout || "vertical",
              options: comp.props?.options || []
            },
            row: comp.row || 0,
            columnIndex: comp.columnIndex || 0,
            options: comp.props?.options || []
          }));
        } else if (res.component && Array.isArray(res.component)) {
          parsedComponents = res.component.map((comp) => {
            let props = {};
            try {
              props = JSON.parse(comp.props_data || "{}");
            } catch (e) {
              console.error("Invalid props_data");
            }

            const mergedProps = {
              ...props,
              label: comp.field_label || props.label,
              placeholder: comp.field_placeholder || props.placeholder,
              required: comp.is_required || props.required,
              pattern: comp.pattern || props.pattern,
              maxLength: comp.maxlength || props.maxLength,
              minLength: comp.minlength || props.minLength,
              isInTableView: comp.isintableview || props.isInTableView || false,
              color: comp.color || props.color,
              align: comp.align || props.align,
              size: comp.size || props.size,
              weight: comp.weight || props.weight,
              layout: comp.layout || props.layout,
            };

            const options =
              comp.options?.map((opt) => ({
                ...opt,
                layout: opt.layout || props.layout || "vertical",
              })) || [];

            return {
              id: comp.formfield_id.toString(),
              type: comp.field_type,
              props: mergedProps,
              row: parseInt(comp.field_order?.charAt(0)) - 1 || 0,
              columnIndex:
                comp.field_order?.length > 1
                  ? comp.field_order.charCodeAt(1) - 97
                  : 0,
              options: options,
            };
          });
        }

        setComponents(parsedComponents);

        const tableFields = parsedComponents
          .filter((comp) => comp.props.isInTableView)
          .map((comp) => comp.id);
        setSelectedTableFields(tableFields);

        const initialData = {};
        parsedComponents.forEach((c) => {
          initialData[c.id] =
            c.type === "checkbox" ? [] : c.type === "file" || c.type === "file-multiple" ? null : "";
        });
        setFormData(initialData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching form:", err);
        setLoading(false);
      }
    };
    fetchForm();
  }, [formId]);

  // Group components into rows while maintaining their exact positions
  const rows = {};
  components.forEach((component) => {
    const row = component.row || 0;
    if (!rows[row]) {
      rows[row] = [];
    }
    rows[row].push(component);
  });

  // Sort rows and sort components within each row by columnIndex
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

  const handleChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleCheckboxChange = (id, value) => {
    setFormData((prev) => {
      const current = prev[id] || [];
      return {
        ...prev,
        [id]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      };
    });
  };

  const handleImageChange = (id, file) => {
    if (file) {
      const fileURL = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        [id]: {
          url: fileURL,
          name: file.name,
          type: file.type,
          file: file,
        },
      }));
    }
  };

  const handleMultipleImagesChange = (id, files) => {
    const fileArray = Array.from(files);
    const previews = fileArray.map((file) => ({
      url: URL.createObjectURL(file),
      name: file.name,
      type: file.type,
      file: file,
    }));

    setFormData((prev) => ({ ...prev, [id]: previews }));
  };

  const renderField = (component) => {
    const { type, props, options, id } = component;
    const value = formData[id];

    const inputClasses =
      "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500";
    const checkboxClasses =
      "h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded";

    switch (type) {
      case "input":
      case "email":
      case "password":
      case "number":
      case "date":
        return (
          <>
            <input
              type={type}
              className={inputClasses}
              placeholder={props.placeholder || ""}
              value={value}
              onChange={(e) => handleChange(id, e.target.value)}
              required={props.required}
              pattern={props.pattern}
              minLength={props.minLength}
              maxLength={props.maxLength}
              min={props.min}
              max={props.max}
              step={props.step}
            />
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
      case "textarea":
        return (
          <>
            <textarea
              rows={props.rows || 3}
              className={`${inputClasses} resize-y`}
              placeholder={props.placeholder || ""}
              value={value}
              onChange={(e) => handleChange(id, e.target.value)}
              required={props.required}
            />
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
      case "select":
        return (
          <>
            <select
              className={`${inputClasses} appearance-none bg-[url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwb2x5bGluZSBwb2ludHM9IjYgOSAxMiAxNSAxOCA5Ij48L3BvbHlsaW5lPjwvc3ZnPg==")] bg-no-repeat bg-[center_right_0.75rem]`}
              value={value}
              onChange={(e) => handleChange(id, e.target.value)}
              required={props.required}
            >
              <option value="">{props.placeholder || "Select an option"}</option>
              {options.map((o, index) => (
                <option key={o.id || o.fieldoption_id || index} value={o.value || o.fieldoption_value}>
                  {o.label || o.fieldoption_label}
                </option>
              ))}
            </select>
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
      case "checkbox":
        return (
          <>
            <fieldset className="space-y-2">
              {options.map((o, index) => (
                <div key={o.id || o.fieldoption_id || index} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`checkbox-${id}-${index}`}
                    className={`${checkboxClasses} mr-2`}
                    checked={formData[id]?.includes(o.value || o.fieldoption_value)}
                    onChange={() =>
                      handleCheckboxChange(id, o.value || o.fieldoption_value)
                    }
                  />
                  <label
                    htmlFor={`checkbox-${id}-${index}`}
                    className="text-sm text-gray-700"
                  >
                    {o.label || o.fieldoption_label}
                  </label>
                </div>
              ))}
            </fieldset>
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
      case "radio":
        return (
          <>
            <fieldset className="space-y-2">
              {options.map((o, index) => (
                <div key={o.id || o.fieldoption_id || index} className="flex items-center">
                  <input
                    type="radio"
                    id={`radio-${id}-${index}`}
                    name={`radio-${id}`}
                    value={o.value || o.fieldoption_value}
                    className={`${checkboxClasses.replace(
                      "rounded",
                      "rounded-full"
                    )} mr-2`}
                    checked={formData[id] === (o.value || o.fieldoption_value)}
                    onChange={() => handleChange(id, o.value || o.fieldoption_value)}
                    required={props.required}
                  />
                  <label
                    htmlFor={`radio-${id}-${index}`}
                    className="text-sm text-gray-700"
                  >
                    {o.label || o.fieldoption_label}
                  </label>
                </div>
              ))}
            </fieldset>
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
      case "file":
        return (
          <>
            <input
              type="file"
              onChange={(e) => handleImageChange(id, e.target.files[0])}
              className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4
                   file:rounded-md file:border-0 file:text-sm file:font-semibold
                   file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              required={props.required}
            />
            {value && value.url && (
              <div
                className="mt-2 text-blue-600 underline cursor-pointer text-sm"
                onClick={() => {
                  setSelectedFileUrl(value);
                  setViewerOpen(true);
                }}
              >
                {value.name || "Preview file"}
              </div>
            )}
          </>
        );
      case "file-multiple":
        return (
          <>
            <input
              type="file"
              multiple
              onChange={(e) => handleMultipleImagesChange(id, e.target.files)}
              className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0 file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              required={props.required}
            />
            {Array.isArray(value) && value.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {value.map((fileObj, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedFileUrl(fileObj);
                      setViewerOpen(true);
                    }}
                    className="text-blue-600 underline cursor-pointer text-sm"
                  >
                    {fileObj.name || `File ${index + 1}`}
                  </div>
                ))}
              </div>
            )}
          </>
        );
      case "button":
        return (
          <button
            type="button"
            className={`px-4 py-2 rounded-md font-medium text-white bg-${
              props.color || "blue"
            }-600 hover:bg-${
              props.color || "blue"
            }-700 focus:outline-none focus:ring-2 focus:ring-${
              props.color || "blue"
            }-500 focus:ring-offset-2`}
          >
            {props.text || props.label || "Button"}
          </button>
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
            {props.text || props.label || "Label"}
          </p>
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
            {props.text || props.label || "Header"}
          </HeaderTag>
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

  const handleEdit = (formId) => {
    navigate(`/edit/${formId}`, {
      state: { formId, formName, components },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const allFields = components
      .filter((c) => !["header", "label", "divider"].includes(c.type))
      .map((comp) => {
        const value = formData[comp.id];
        let field_value = "";

        if (comp.type === "file") {
          field_value = value?.name || "";
        } else if (comp.type === "file-multiple") {
          field_value = Array.isArray(value)
            ? value.map((v) => v.name).join(",")
            : "";
        } else if (comp.type === "checkbox") {
          field_value = Array.isArray(value) ? value.join(",") : "";
        } else if (comp.type === "radio" || comp.type === "select") {
          field_value = value || "";
        } else {
          field_value = value ?? "";
        }

        const fieldData = {
          formfield_id: parseInt(comp.id),
          field_value,
        };

        if (["radio", "checkbox", "select"].includes(comp.type)) {
          const option = comp.options?.find((opt) =>
            comp.type === "radio"
              ? (opt.value || opt.fieldoption_value) === value
              : value.includes(opt.value || opt.fieldoption_value)
          );
          fieldData.fieldoption_id = option ? (option.id || option.fieldoption_id) : null;
        } else {
          fieldData.fieldoption_id = null;
        }
        
        return fieldData;
      });

    try {
      await submitFormData(formId, allFields, components, formData);
      alert("Form submitted successfully!");
    } catch (err) {
      alert("Failed to submit form. See console.");
      console.error(err);
    }
  };

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">{formName}</h1>
          <p className="text-sm text-gray-500 mt-1">Form ID: {formId}</p>
        </div>
        <button
          onClick={() => handleEdit(formId)}
          className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
          Edit
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="overflow-y-auto p-6">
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
                              <label className="flex text-sm font-medium text-gray-700 mb-1">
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

            // Use grid layout for non-table rows
            return (
              <div
                key={rowIndex}
                className={`grid ${getGridColsClass(
                  rowComponents.length
                )} gap-4 mb-4 w-full ${wasPrevTable ? "mt-6" : ""}`}
              >
                {rowComponents.map((component) => (
                  <div
                    key={component.id}
                    className={`${
                      component.type === "button" ? "flex items-end" : ""
                    }`}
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
                ))}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Back
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Submit
          </button>
        </div>
      </form>
      <FileViewerModal
        isOpen={viewerOpen}
        file={selectedFileUrl}
        onClose={() => setViewerOpen(false)}
      />
    </div>
  );
};

export default FormView;