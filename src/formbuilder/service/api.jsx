// Fixed api.js
const API_BASE_URL = 'https://localhost:7263/api';

const transformFormData = (formData) => {
  console.log('Original formData:', formData);
  
  const transformed = {
    form_id: formData.formId || 0,
    form_name: formData.formName || "Untitled Form",
    component: formData.components.map((comp, index) => {
      // Ensure we have valid data
      
      const baseProps = {
        formfield_id: formData.formId || 0,
        form_id: formData.formId || 0,
        field_type: comp.type || "input",
        field_label: comp.props?.label || comp.props?.text || `Field ${index + 1}`,
        field_placeholder: comp.props?.placeholder || "",
        is_required: Boolean(comp.props?.required),
        pattern: comp.props?.pattern || "",
        maxlength: parseInt(comp.props?.maxLength) || 0,
        minlength: parseInt(comp.props?.minLength) || 0,
        field_order: comp.order || `${index + 1}`,
        isintableview: Boolean(comp.props?.isInTableView),
        color: comp.props?.color || "",
        align: comp.props?.align || "",
        size: comp.props?.size || "",
        weight: comp.props?.weight || "",
        // Add props_data as JSON string for additional properties
        props_data: JSON.stringify({
          ...comp.props,
          // Exclude properties that are already mapped above
          label: undefined,
          placeholder: undefined,
          required: undefined,
          pattern: undefined,
          maxLength: undefined,
          minLength: undefined,
          isInTableView: undefined
        })
      };

      // Always include options field - either populated array or empty array
      if (comp.props?.options && Array.isArray(comp.props.options)) {
        // For components with actual options (checkbox, radio, select)
        baseProps.options = comp.props.options.map((opt, optIndex) => ({
          fieldoption_id: opt.id || 0,
          formfield_id: formData.formId || 0,
          fieldoption_value: opt.value || `option${optIndex + 1}`,
          fieldoption_label: opt.label || `Option ${optIndex + 1}`,
          fieldoption_checked: Boolean(opt.checked),
          layout: comp.props?.layout || "vertical"
        }));
      } else {
        // For components without options (text, email, password, etc.)
        baseProps.options = [];
      }

      return baseProps;
    })
  };
  
  console.log('Transformed data:', JSON.stringify(transformed));
  return transformed;
};
const makeRequest = async (data) => {
  try {
    const transformedData = transformFormData(data);
    
    // Validate required fields
    if (!transformedData.form_name || transformedData.form_name.trim() === '') {
      throw new Error('Form name is required');
    }
    
    if (!transformedData.component || transformedData.component.length === 0) {
      throw new Error('At least one form component is required');
    }

    // console.log('Sending request to:', `${API_BASE_URL}/Form`);
    // console.log('Request payload:', JSON.stringify(transformedData, null, 2));

    const response = await fetch(`${API_BASE_URL}/Form`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(transformedData),
    });

    // console.log('Response status:', response.status);
    // console.log('Response headers:', response.headers);

    const responseText = await response.text();
    // console.log('Response body:', responseText);

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`;
      
      // Try to parse error response
      try {
        const errorData = JSON.parse(responseText);
        if (errorData.message) {
          errorMessage += ` - ${errorData.message}`;
        }
        if (errorData.errors) {
          errorMessage += ` - Validation errors: ${JSON.stringify(errorData.errors)}`;
        }
        } catch (error) {
        errorMessage += ` - ${responseText}`;
      }
      
      throw new Error(errorMessage);
    }

    // Try to parse JSON response   
    try {
      return JSON.parse(responseText);
    } catch (error) {
      console.warn('Response is not valid JSON:', responseText);
      return { success: true, data: responseText };
    }

  } catch (error) {
    console.error('Request failed:', error);
    throw error;
  }
};

export const saveForm = (formData) => makeRequest(formData);
export const exportForm = (formData) => makeRequest(formData);

export const getAllForms = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/Form/getallform`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const responseData = await response.json();
    // console.log('Raw API Response:', responseData);

    if (responseData.status && Array.isArray(responseData.data)) {
      return responseData.data;
    } else {
      console.error('Unexpected API response format:', responseData);
      return [];
    }
  } catch (error) {
    console.error('Error fetching forms:', error);
    throw error;
  }
};

export const getFormById = async (formId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/Form/getallform?id=${formId}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const responseData = await response.json();
    // console.log('Raw Form Data:', responseData);
    
    if (responseData.status && Array.isArray(responseData.data) && responseData.data.length > 0) {
      return responseData.data[0];
    } else {
      console.error('Unexpected API response format:', responseData);
      throw new Error('Invalid or empty form data received');
    }
  } catch (error) {
    console.error('Error fetching form:', error);
    throw error;
  }
};

// src/service/api.js
export const submitFormData = async (formId, fields, components, formDataState) => {
  const formDataToSend = new FormData();
  // 1. Attach main JSON payload
  const payload = {
    form_id: parseInt(formId),
    fields,
  };
  formDataToSend.append("formData", JSON.stringify(payload));

  // 2. Attach files with field names like file_23
  components.forEach((comp) => {
    const id = comp.id;
    const value = formDataState[id];

    if (comp.type === "file" && value?.file) {
      formDataToSend.append(`file_${id}`, value.file);
    }

    if (comp.type === "file-multiple" && Array.isArray(value)) {
      value.forEach((fObj) => {
        if (fObj.file) {
          formDataToSend.append(`file_${id}`, fObj.file);
        }
      });
    }
  });
console.log(formDataToSend)
  // 3. Send as multipart/form-data (do NOT set Content-Type)
  const res = await fetch(`${API_BASE_URL}/Form/formdata`, {
    method: "POST",
    body: formDataToSend,
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API error: ${res.status} - ${err}`);
  }

  return await res.json();
};

export const fetchFormSubmissions = async () => {
  try {
    const response = await fetch('https://localhost:7263/api/Form/getformdata');
    if (!response.ok) {
      throw new Error('Failed to fetch form data');
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};
