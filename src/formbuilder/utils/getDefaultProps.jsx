// src/utils/getDefaultProps.js
export function getDefaultProps(type) {
    const commonProps = {
      required: false,
      errorMessage: "",
    };
  
    switch (type) {
      case "input":
        return {
          ...commonProps,
          label: "Text Input",
          type: "text",
          placeholder: "Enter text",
          pattern: "",
        };
      case "email":
        return {
          ...commonProps,
          label: "Email Input",
          type: "email",
          placeholder: "Enter email",
          pattern: "[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$",
        };
      case "password":
        return {
          ...commonProps,
          label: "Password Input",
          type: "password",
          placeholder: "Enter password",
          minLength: 8,
          pattern: "^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{8,}$",
        };
      case "number":
        return {
          ...commonProps,
          label: "Number Input",
          type: "number",
          placeholder: "Enter number",
          min: 0,
          max: 100,
          step: 1,
        };
      case "textarea":
        return {
          ...commonProps,
          label: "Text Area",
          placeholder: "Enter text",
          rows: 4,
        };
      case "button":
        return {
          ...commonProps,
          text: "Button",
          buttonType: "button",
          color: "blue",
          size: "default",
          variant: "solid",
        };
      case "header":
        return {
          text: "Header Text",
          type: "h1",
          color: "gray-900",
          align: "left",
          size: "2xl",
          weight: "bold",
        };
      case "file":
        return {
          label: "File",
          imageUrl: "",
          altText: "",
          width: "full",
          height: "auto",
        };
      case "file-multiple":
        return {
          label: "Upload Multiple Files",
          accept: "*/*",
          maxFiles: 5,
          maxSizeMB: 5,
          previewImages: true,
          required: false,
        };
      case "divider":
        return {
          type: "solid",
          color: "gray-300",
          thickness: "1",
          spacing: "4",
          label: "",
          labelPosition: "center",
        };
      case "checkbox":
        return {
          ...commonProps,
          label: "Checkbox Group",
          options: [
            { value: "option1", label: "Option 1", checked: false },
            { value: "option2", label: "Option 2", checked: false },
          ],
          layout: "vertical",
        };
      case "radio":
        return {
          ...commonProps,
          label: "Radio Group",
          options: [
            { value: "option1", label: "Option 1" },
            { value: "option2", label: "Option 2" },
          ],
          value: "",
          layout: "vertical",
        };
      case "select":
        return {
          ...commonProps,
          label: "Select",
          options: [
            { value: "option1", label: "Option 1" },
            { value: "option2", label: "Option 2" },
          ],
          placeholder: "Select an option",
          value: "",
          isMulti: false,
          isClearable: true,
        };
      case "toggle":
        return {
          ...commonProps,
          label: "Toggle",
          checked: false,
          onText: "On",
          offText: "Off",
          size: "default",
        };
      case "date":
        return {
          ...commonProps,
          label: "Date & Time",
          value: "",
          min: "",
          max: "",
          placeholder: "Select date",
          format: "YYYY-MM-DD",
          showTime: false,
        };
      case "label":
        return {
          text: "Label Text",
          size: "base",
          color: "gray-900",
          weight: "normal",
          align: "left",
          margin: "mb-4",
          padding: "p-2",
        };
      default:
        return commonProps;
    }
  }
  