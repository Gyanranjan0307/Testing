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

        const parsedComponents = res.component.map((comp) => {
          let props = {};
          try {
            props = JSON.parse(comp.props_data || "{}");
          } catch (e) {
            console.error("Invalid props_data");
          }

          // Merge backend properties with props_data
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

          // Handle options layout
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

        setComponents(parsedComponents);

        // Set selected table fields
        const tableFields = parsedComponents
          .filter((comp) => comp.props.isInTableView)
          .map((comp) => comp.id);
        setSelectedTableFields(tableFields);

        // Initialize form data
        const initialData = {};
        parsedComponents.forEach((c) => {
          initialData[c.id] =
            c.type === "checkbox" ? [] : c.type === "image" ? null : "";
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

  const getGridColsClass = (count) => {
    const map = {
      1: "grid-cols-1",
      2: "grid-cols-2",
      3: "grid-cols-3",
      4: "grid-cols-4",
    };
    return map[count] || "grid-cols-1";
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
          file: file, // ✅ store file object for sending
        },
      }));
    }
  };
  

  const rows = {};
  components.forEach((c) => {
    const r = c.row || 0;
    if (!rows[r]) rows[r] = [];
    rows[r].push(c);
  });
 // Update the handleMultipleImagesChange function:
 const handleMultipleImagesChange = (id, files) => {
  const fileArray = Array.from(files);
  const previews = fileArray.map((file) => ({
    url: URL.createObjectURL(file),
    name: file.name,
    type: file.type,
    file: file, // ✅ store file object for sending
  }));

  setFormData((prev) => ({ ...prev, [id]: previews }));
};

  const sortedRows = Object.keys(rows)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .map((key) => rows[key].sort((a, b) => a.columnIndex - b.columnIndex));

  const renderInput = (c) => {
    const { type, props, options, id } = c;
    const value = formData[id];

    switch (type) {
      case "input":
      case "email":
      case "number":
      case "password":
      case "date":
        return (
          <>
            <input
              type={type}
              className="border p-2 w-full rounded"
              placeholder={props.placeholder}
              value={value}
              onChange={(e) => handleChange(id, e.target.value)}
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
              className="border p-2 w-full rounded"
              placeholder={props.placeholder}
              value={value}
              onChange={(e) => handleChange(id, e.target.value)}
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
              className="border p-2 w-full rounded"
              value={value}
              onChange={(e) => handleChange(id, e.target.value)}
            >
              <option value="">{props.placeholder}</option>
              {options.map((o) => (
                <option key={o.fieldoption_id} value={o.fieldoption_value}>
                  {o.fieldoption_label}
                </option>
              ))}
            </select>
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
      case "checkbox":
        const checkboxLayout =
          options[0]?.layout === "horizontal" ? "flex-row gap-4" : "flex-col";
        return (
          <>
            <div className={`flex ${checkboxLayout}`}>
              {options.map((o) => (
                <label
                  key={o.fieldoption_id}
                  className="flex items-center gap-2"
                >
                  <input
                    type="checkbox"
                    checked={formData[id]?.includes(o.fieldoption_value)}
                    onChange={() =>
                      handleCheckboxChange(id, o.fieldoption_value)
                    }
                  />
                  {o.fieldoption_label}
                </label>
              ))}
            </div>
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );

      case "radio":
        const radioLayout =
          options[0]?.layout === "horizontal" ? "flex-row gap-4" : "flex-col";
        return (
          <>
            <div className={`flex ${radioLayout}`}>
              {options.map((o) => (
                <label
                  key={o.fieldoption_id}
                  className="flex items-center gap-2"
                >
                  <input
                    type="radio"
                    name={id}
                    value={o.fieldoption_value}
                    checked={formData[id] === o.fieldoption_value}
                    onChange={() => handleChange(id, o.fieldoption_value)}
                  />
                  {o.fieldoption_label}
                </label>
              ))}
            </div>
            {formErrors[id] && (
              <p className="text-sm text-red-600 mt-1">{formErrors[id]}</p>
            )}
          </>
        );
        case "file":
          return (
            <>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {props.label || "Upload File"}
                {props.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              <input
                type="file"
                onChange={(e) => handleImageChange(id, e.target.files[0])}
                className="block w-full border border-gray-300 rounded px-3 py-2 text-sm"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {props.label || "Upload Multiple Files"}
                {props.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              <input
                type="file"
                multiple
                onChange={(e) => handleMultipleImagesChange(id, e.target.files)}
                className="block w-full border border-gray-300 rounded px-3 py-2 text-sm"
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
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {props.label || "Click Me"}
          </button>
        );
      case "label":
        return <p className="text-gray-700">{props.text}</p>;
      case "header":
        return <h3 className="text-xl font-semibold">{props.text}</h3>;
      case "divider":
        return <hr className="border-t border-gray-300" />;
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
  console.log("data submitted");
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

    if (["radio", "checkbox","select"].includes(comp.type)) {
      const option = comp.options?.find((opt) =>
        comp.type === "radio"
          ? opt.fieldoption_value === value
          : value.includes(opt.fieldoption_value)
      );
      fieldData.fieldoption_id = option ? option.fieldoption_id : null;
    } else {
      fieldData.fieldoption_id = null;
    }
console.log(fieldData);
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
        <h1 className="text-2xl font-bold">{formName}</h1>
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
        {sortedRows.map((rowComponents, rowIndex) => {
          const isTableRow = rowComponents.every((c) =>
            selectedTableFields.includes(c.id)
          );
          const wasPrevTable =
            rowIndex > 0 &&
            sortedRows[rowIndex - 1].every((c) =>
              selectedTableFields.includes(c.id)
            );
          const isNextTable =
            rowIndex < sortedRows.length - 1 &&
            sortedRows[rowIndex + 1].every((c) =>
              selectedTableFields.includes(c.id)
            );

          if (isTableRow) {
            const columnCount = rowComponents.length;
            const columnWidth = `${100 / columnCount}%`;

            return (
              <div
                key={rowIndex}
                className={`w-full ${
                  rowIndex > 0 && !wasPrevTable ? "mt-6" : ""
                } ${!isNextTable ? "mb-6" : ""}`}
              >
                <table className="w-full table-fixed border-collapse border border-gray-300">
                  <tbody>
                    <tr>
                      {rowComponents.map((component, index) => (
                        <td
                          key={component.id}
                          style={{ width: columnWidth }}
                          className={`p-3 align-top border-t border-b border-l ${
                            index === rowComponents.length - 1 ? "border-r" : ""
                          } border-gray-300`}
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
                          {renderInput(component)}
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
              )} gap-4 ${!wasPrevTable ? "mt-6" : ""} ${
                !isNextTable ? "mb-6" : ""
              }`}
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
                  {renderInput(component)}
                </div>
              ))}
            </div>
          );
        })}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-100"
          >
            Back
          </button>

          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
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
