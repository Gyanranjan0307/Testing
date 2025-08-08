export function transformBackendComponents(backendComponents) {
  // If components are already in the new format, return them as is
  if (Array.isArray(backendComponents) && backendComponents.length > 0) {
    const firstComponent = backendComponents[0];
    if (firstComponent.id && firstComponent.type && firstComponent.props) {
      // This is already in the new format
      return backendComponents;
    }
  }

  // Transform from old API format to new format
  return backendComponents.map((comp) => {
    let props = {};
    
    // Handle props_data if it exists (old format)
    if (comp.props_data) {
      try {
        props = JSON.parse(comp.props_data || "{}");
      } catch (e) {
        if (e instanceof Error) {
          console.error("Invalid props_data for component:", comp.formfield_id, e.message);
        } else {
          console.error("Invalid props_data for component: Unexpected error type", comp.formfield_id, e);
        }
      }
    }

    // Handle options transformation
    const transformedOptions = comp.options?.map((opt) => ({
      id: opt.fieldoption_id || opt.id,
      value: opt.fieldoption_value || opt.value,
      label: opt.fieldoption_label || opt.label,
      checked: opt.fieldoption_checked || opt.checked,
    })) || [];

    return {
      id: (comp.formfield_id || comp.id || Date.now() + Math.random()).toString(),
      type: comp.field_type || comp.type || "input",
      props: {
        ...props,
        label: comp.field_label || comp.props?.label || "",
        placeholder: comp.field_placeholder || comp.props?.placeholder || "",
        required: Boolean(comp.is_required || comp.props?.required),
        pattern: comp.pattern || comp.props?.pattern || "",
        maxLength: parseInt(comp.maxlength || comp.props?.maxLength) || 0,
        minLength: parseInt(comp.minlength || comp.props?.minLength) || 0,
        isInTableView: Boolean(comp.isintableview || comp.props?.isInTableView),
        layout: comp.layout || comp.props?.layout || "vertical",
        options: transformedOptions.length > 0 ? transformedOptions : (props.options || comp.props?.options || []),
        // Include other props that might exist
        color: comp.color || comp.props?.color || "",
        align: comp.align || comp.props?.align || "",
        size: comp.size || comp.props?.size || "",
        weight: comp.weight || comp.props?.weight || "",
      },
      row: parseInt(comp.field_order?.charAt(0)) - 1 || comp.row || 0,
      columnIndex: comp.field_order?.length > 1 ? comp.field_order.charCodeAt(1) - 97 : comp.columnIndex || 0,
      order: comp.field_order || comp.order || "1",
    };
  });
}