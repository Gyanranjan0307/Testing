import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import ComponentLibrary from "../components/ComponentLibrary/ComponentLibrary";
import FormCanvas from "../components/FormCanvas/FormCanvas";
import PropertyPanel from "../components/PropertyPanel/PropertyPanel";
import InputField from "../components/Fields/InputField";
import TextareaField from "../components/Fields/TextareaField";
import ButtonField from "../components/Fields/ButtonField";
import HeaderField from "../components/Fields/HeaderField";
import ImageField from "../components/Fields/ImageField";
import DividerField from "../components/Fields/DividerField";
import CheckboxField from "../components/Fields/CheckboxField";
import RadioField from "../components/Fields/RadioField";
import SelectField from "../components/Fields/SelectField";
import ToggleField from "../components/Fields/ToggleField";
import DateField from "../components/Fields/DateField";
import LabelField from "../components/Fields/LabelField";
import FormToolbar from "../components/FormToolbar/FormToolbar";
import PreviewModal from "../components/PreviewModal/PreviewModal";
import { saveForm, exportForm, getFormById } from "../service/api";
import TableView from "../components/FormToolbar/Tableview";
import MultipleFileInput from "../components/Fields/MultiplefileField";
import useFormLoader from "../hooks/useFormLoader";
import useDragDrop from "../hooks/useDragDrop";
import { getDefaultProps } from "../utils/getDefaultProps";
import { transformBackendComponents } from "../utils/transformBackendComponents";
import SectionField from "../components/Fields/Sectionfield";
const FormBuilder = () => {
  const { formId: urlFormId } = useParams();
  const location = useLocation();
  const [selectedSectionChildId, setSelectedSectionChildId] = useState(null);
  const navigate = useNavigate();
  const [selectedComponentId, setSelectedComponentId] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const {
    formId,
    setFormId,
    formName,
    setFormName,
    components,
    setComponents,
    isLoading,
    isEditing,
    setIsEditing,
  } = useFormLoader({ urlFormId, locationState: location.state });
  const {
    draggedComponent,
    dropIndicator,
    setDraggedComponent,
    setDropIndicator,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDragEnd,
    handleDrop,
    isInsideSection
  } = useDragDrop({ 
    components, 
    setComponents,
    getDefaultProps,
    selectedComponentId
  });
  
 

  const moveComponent = (id, direction) => {
    const index = components.findIndex((c) => c.id === id);
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === components.length - 1)
    )
      return;

    const newComponents = [...components];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    [newComponents[index], newComponents[newIndex]] = [
      newComponents[newIndex],
      newComponents[index],
    ];
    setComponents(newComponents);
  };

  const removeComponent = (id) => {
    const componentToRemove = components.find((c) => c.id === id);
    if (!componentToRemove) return;

    // If it's a section, remove all its children first
    if (componentToRemove.type === "section") {
      // Remove the section and all its children
      const updatedComponents = components.filter((c) => c.id !== id);
      setComponents(updatedComponents);
      if (selectedComponentId === id) {
        setSelectedComponentId(null);
        setSelectedSectionChildId(null);
      }
      return;
    }

    const componentsInRow = components.filter(
      (c) => c.row === componentToRemove.row
    );

    const updatedComponents = components
      .filter((c) => c.id !== id)
      .map((c) => {
        if (
          c.row === componentToRemove.row &&
          c.columnIndex > componentToRemove.columnIndex
        ) {
          return { ...c, columnIndex: c.columnIndex - 1 };
        }
        if (c.row > componentToRemove.row) {
          if (componentsInRow.length === 1) {
            return { ...c, row: c.row - 1 };
          }
        }
        return c;
      });

    setComponents(updatedComponents);
    if (selectedComponentId === id) {
      setSelectedComponentId(null);
    }
  };

  const updateComponent = (id, props) => {
    setComponents(
      components.map((comp) =>
        comp.id === id ? { ...comp, props: { ...comp.props, ...props } } : comp
      )
    );
  };

  const updateSectionChild = (sectionId, childId, props) => {
    setComponents(prev => 
      prev.map(comp => 
        comp.id === sectionId
          ? {
              ...comp,
              children: comp.children.map(child => 
                child.id === childId ? { ...child, props: { ...child.props, ...props } } : child
              )
            }
          : comp
      )
    );
  };

  const addFieldToSection = (sectionId, fieldType) => {
    const section = components.find(c => c.id === sectionId);
    if (!section) return;

    const newField = {
      id: Date.now() + Math.random(),
      type: fieldType,
      props: getDefaultProps(fieldType),
      row: (section.children || []).length,
      columnIndex: 0
    };

    setComponents(prev => 
      prev.map(comp => 
        comp.id === sectionId
          ? {
              ...comp,
              children: [...(comp.children || []), newField]
            }
          : comp
      )
    );
  };

  const renderComponent = (component) => {
    const commonProps = {
      id: component.id,
      ...component.props,
      onChange: (value) => updateComponent(component.id, { value }),
      layout: component.props.layout || "vertical",
    };

    switch (component.type) {
      case "input":
      case "email":
      case "phone":
      case "number":
        return <InputField {...commonProps} />;
      case "textarea":
        return <TextareaField {...commonProps} />;
      case "button":
        return <ButtonField {...commonProps} />;
      case "header":
        return <HeaderField {...component.props} />;
      case "file":
        return <ImageField {...commonProps} />;
      case "file-multiple":
        return <MultipleFileInput {...commonProps} />;
      case "divider":
        return <DividerField {...component.props} />;
      case "checkbox":
        return <CheckboxField {...commonProps} />;
      case "radio":
        return <RadioField {...commonProps} />;
      case "select":
        return <SelectField {...commonProps} />;
      case "toggle":
        return <ToggleField {...commonProps} />;
      case "date":
        return <DateField {...commonProps} />;
      case "label":
        return <LabelField {...component.props} />;
        case "section":
  return (
    <SectionField
      key={component.id}
      id={component.id}
      label={component.props.label}
      isOpen={component.props.isOpen ?? true}
      childrenFields={component.children || []}
      isSelected={selectedComponentId === component.id}
      selectedChildId={selectedSectionChildId}
      onClick={() => {
        setSelectedComponentId(component.id);
        setSelectedSectionChildId(null);
      }}
      onToggle={(id) => {
        setComponents(prev =>
          prev.map(c =>
            c.id === id 
              ? { ...c, props: { ...c.props, isOpen: !c.props.isOpen } } 
              : c
          )
        );
      }}
      onRemoveChild={(childId) => {
        setComponents(prev => 
          prev.map(comp => 
            comp.id === component.id
              ? { 
                  ...comp, 
                  children: comp.children.filter(child => child.id !== childId) 
                }
              : comp
          )
        );
        if (selectedSectionChildId === childId) {
          setSelectedSectionChildId(null);
        }
      }}
      onSelectChild={(childId) => {
        setSelectedSectionChildId(childId);
        setSelectedComponentId(component.id);
      }}
      onUpdateSectionChild={(sectionId, updates) => {
        setComponents(prev => 
          prev.map(comp => 
            comp.id === sectionId
              ? { ...comp, ...updates }
              : comp
          )
        );
      }}
      renderComponent={renderComponent}
      // Pass all form builder functionality
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDragLeave={handleDragLeave}
      onDragEnd={handleDragEnd}
      dropIndicator={dropIndicator}
      onMoveComponent={(id, direction) => {
        if (!component.children) return;
        
        const childIndex = component.children.findIndex(c => c.id === id);
        if (
          (direction === "up" && childIndex === 0) ||
          (direction === "down" && childIndex === component.children.length - 1)
        ) return;

        const newIndex = direction === "up" ? childIndex - 1 : childIndex + 1;
        
        setComponents(prev =>
          prev.map(c =>
            c.id === component.id
              ? {
                  ...c,
                  children: (() => {
                    const newChildren = [...c.children];
                    [newChildren[childIndex], newChildren[newIndex]] = [
                      newChildren[newIndex],
                      newChildren[childIndex],
                    ];
                    return newChildren;
                  })(),
                }
              : c
          )
        );
      }}
      onCopyRow={(rowIndex) => {
        const rowFields = component.children?.filter(f => f.row === rowIndex) || [];
        setCopiedRow(rowFields);
      }}
      onPasteRow={(targetRowIndex) => {
        if (!copiedRow) return;

        const newFields = copiedRow.map(field => ({
          ...field,
          id: Date.now() + Math.random(),
          row: targetRowIndex + 1,
        }));

        // Update row numbers for fields below the insertion point
        const updatedChildren = (component.children || []).map(child => {
          if (child.row > targetRowIndex) {
            return { ...child, row: child.row + 1 };
          }
          return child;
        });

        setComponents(prev =>
          prev.map(c =>
            c.id === component.id
              ? {
                  ...c,
                  children: [
                    ...updatedChildren,
                    ...newFields,
                  ].sort((a, b) => a.row - b.row || a.columnIndex - b.columnIndex),
                }
              : c
          )
        );
      }}
      canPasteRow={!!copiedRow}
    />
  );
 
      default:
        return null;
    }
  };

  const prepareFormData = () => {
    const rows = components.reduce((acc, component) => {
      if (component.row === undefined) {
        acc.push([component]);
      } else {
        const rowIndex = acc.findIndex((row) =>
          row.some((c) => c.row === component.row)
        );

        if (rowIndex >= 0) {
          const sortedRow = [...acc[rowIndex], component].sort(
            (a, b) => a.columnIndex - b.columnIndex
          );
          acc[rowIndex] = sortedRow;
        } else {
          acc.push([component]);
        }
      }
      return acc;
    }, []);

    const componentsWithOrder = rows.flatMap((rowComponents, rowIndex) => {
      return rowComponents.map((component, colIndex) => {
        const rowNum = rowIndex + 1;
        const orderSuffix =
          rowComponents.length > 1 ? String.fromCharCode(97 + colIndex) : "";
        const order = `${rowNum}${orderSuffix}`;
        const isInTableView = selectedTableFields.includes(component.id);

        const updatedProps = {
          ...component.props,
          label: component.props.label || component.props.text || "",
          placeholder: component.props.placeholder || "",
          pattern: component.props.pattern || "",
          required: component.props.required || false,
          maxLength: component.props.maxLength || 0,
          minLength: component.props.minLength || 0,
          fieldOrder: order,
          isInTableView: isInTableView,
        };

        return {
          ...component,
          order,
          props: updatedProps,
        };
      });
    });

    return {
      formId: formId,
      formName,
      components: componentsWithOrder.map(
        ({ id, type, props, row, columnIndex, order }) => ({
          id,
          type,
          props,
          row,
          columnIndex,
          order,
        })
      ),
    };
  };

  const downloadFormJson = (formData) => {
    const blob = new Blob([JSON.stringify(formData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${formName.toLowerCase().replace(/\s+/g, "-")}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePreview = () => {
    setIsPreviewOpen(true);
  };

  const handleExport = async () => {
    if (!formName.trim()) {
      alert("Please enter a form name before exporting.");
      return;
    }

    const formData = prepareFormData();

    try {
      await exportForm(formData);
      downloadFormJson(formData);
    } catch (error) {
      console.error("Failed to export form:", error);
      alert("Failed to export form. Please try again.");
    }
  };
  // Add this to your state in FormBuilder.js
  const [copiedRow, setCopiedRow] = useState(null);
  const handleCopyRow = (rowIndex) => {
    const rowComponents = components.filter((comp) => comp.row === rowIndex);
    if (rowComponents.length > 0) {
      setCopiedRow(rowComponents);
    }
  };
  const handlePasteRow = (targetRowIndex) => {
    if (!copiedRow) return;

    // Create new components with new IDs and updated row numbers
    const newComponents = copiedRow.map((comp) => ({
      ...comp,
      id: Date.now() + Math.random(), // Generate new unique IDs
      row: targetRowIndex + 1, // Paste below the target row
    }));

    // Update the row numbers of components below the insertion point
    const updatedComponents = components.map((comp) => {
      if (comp.row > targetRowIndex) {
        return { ...comp, row: comp.row + 1 };
      }
      return comp;
    });

    setComponents(
      [...updatedComponents, ...newComponents].sort(
        (a, b) => a.row - b.row || a.columnIndex - b.columnIndex
      )
    );
  };

  const [showTableView, setShowTableView] = useState(false);
  const [selectedTableFields, setSelectedTableFields] = useState([]);

  const handleFieldSelect = (fieldId) => {
    setSelectedTableFields((prev) =>
      prev.includes(fieldId)
        ? prev.filter((id) => id !== fieldId)
        : [...prev, fieldId]
    );
  };
  const handleSave = async () => {
    if (!formName.trim()) {
      alert("Please enter a form name before saving.");
      return;
    }

    try {
      // Validate at least one component exists
      if (components.length === 0) {
        alert("Please add at least one field to the form before saving.");
        return;
      }

      const formData = prepareFormData();
      console.log("Prepared form data before transformation:", formData);

      const result = await saveForm(formData);

      // If this was a new form, update the formId
      if (!formId && result?.formId) {
        setFormId(result.formId);
        setIsEditing(true);
        localStorage.removeItem("formBuilder");
      }

      // Show success message
      console.log("save:-", formData);
      alert("Form saved successfully!");
      navigate("/forms", { state: { success: true } });
    } catch (error) {
      console.error("Failed to save form:", error);
      alert(`Failed to save form: ${error.message}`);
    }
  };
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-lg">Loading form...</div>
      </div>
    );
  }
  const selectedComponent = components.find(c => c.id === selectedComponentId);

  return (
    <div>
      <div className="flex justify-between  ">
        <h1 className="text-2xl font-bold mt-5 px-1">Form Builder</h1>
        <FormToolbar
          onPreview={handlePreview}
          onExport={handleExport}
          onSave={handleSave}
          onTableView={() => setShowTableView(true)}
        />
      </div>

      <div className="flex flex-col w-full h-[calc(100vh-240px)] ">
        <div className="flex flex-1 gap-2 overflow-hidden w-full">
          <ComponentLibrary onDragStart={handleDragStart} />

          <div className="flex bg-white flex-1 w-full flex-col min-w-0  rounded-xl">
            <div className=" p-3  bg-white mt-1 rounded-xl">
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="w-full text-xl text-gray-500 font-bold bg-transparent border-2 border-white rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-300"
                placeholder="Enter form name..."
              />
            </div>
            {showTableView && (
              <TableView
                fields={components}
                onFieldSelect={handleFieldSelect}
                selectedFields={selectedTableFields}
                onClose={() => setShowTableView(false)}
              />
            )}
            <div className="flex-1 overflow-y-auto pl-6 ">
              <FormCanvas
                formName={formName}
                onFormNameChange={setFormName}
                components={components}
                selectedComponentId={selectedComponentId}
                onSelectComponent={setSelectedComponentId}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onDragLeave={handleDragLeave}
                onDragEnd={handleDragEnd}
                dropIndicator={dropIndicator}
                onMoveComponent={moveComponent}
                onRemoveComponent={removeComponent}
                renderComponent={renderComponent}
                onCopyRow={handleCopyRow}
                onPasteRow={handlePasteRow}
                canPasteRow={!!copiedRow}
                selectedTableFields={selectedTableFields}
              />
            </div>
          </div>

          <div className="w-65 bg-white rounded-xl flex flex-col h-full overflow-y-auto">
          {selectedComponent && selectedComponent.type === "section" && selectedSectionChildId ? (
  // Show properties for the selected child field
  <PropertyPanel
    selectedComponent={
      selectedComponent.children.find(c => c.id === selectedSectionChildId)
    }
    onUpdateComponent={(id, props) => {
      updateSectionChild(selectedComponent.id, id, props);
    }}
  />
) : (
  // Show properties for the section itself
  <PropertyPanel
    selectedComponent={selectedComponent}
    onUpdateComponent={updateComponent}
  />
)}
          </div>
        </div>

        <PreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          formName={formName}
          components={components}
          selectedTableFields={selectedTableFields}
        />
      </div>
    </div>
  );
};

export default FormBuilder;
