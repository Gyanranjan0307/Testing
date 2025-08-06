export function transformBackendComponents(backendComponents) {
  return backendComponents.map((comp) => {
    let props = {};
    try {
      props = JSON.parse(comp.props_data || "{}");
    } catch (e) {
      // ✅ Best practice: Check if 'e' is an instance of Error
      if (e instanceof Error) {
        console.error("Invalid props_data for component:", comp.formfield_id, e.message);
      } else {
        // Handle cases where something else was thrown (e.g., a string, number, or plain object)
        console.error("Invalid props_data for component: Unexpected error type", comp.formfield_id, e);
      }
    }

    const transformedOptions =
      comp.options?.map((opt) => ({
        id: opt.fieldoption_id,
        value: opt.fieldoption_value,
        label: opt.fieldoption_label,
        checked: opt.fieldoption_checked,
      })) || [];

    return {
      id: comp.formfield_id.toString(),
      type: comp.field_type,
      props: {
        ...props,
        label: comp.field_label,
        placeholder: comp.field_placeholder,
        required: comp.is_required,
        pattern: comp.pattern,
        maxLength: comp.maxlength,
        minLength: comp.minlength,
        isInTableView: comp.isintableview || false,
        layout: comp.layout || "vertical",
        options: transformedOptions.length > 0 ? transformedOptions : props.options || [],
      },
      row: parseInt(comp.field_order?.charAt(0)) - 1 || 0,
      columnIndex: comp.field_order?.length > 1 ? comp.field_order.charCodeAt(1) - 97 : 0,
      order: comp.field_order,
    };
  });
}