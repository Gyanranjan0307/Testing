// localStorage-based form storage
const FORMS_STORAGE_KEY = 'formBuilder_forms';
const FORM_SUBMISSIONS_KEY = 'formBuilder_submissions';

// Helper functions for localStorage
const getFormsFromStorage = () => {
  try {
    const forms = localStorage.getItem(FORMS_STORAGE_KEY);
    return forms ? JSON.parse(forms) : [];
  } catch (error) {
    console.error('Error reading forms from localStorage:', error);
    return [];
  }
};

const saveFormsToStorage = (forms) => {
  try {
    localStorage.setItem(FORMS_STORAGE_KEY, JSON.stringify(forms));
  } catch (error) {
    console.error('Error saving forms to localStorage:', error);
    throw new Error('Failed to save forms to localStorage');
  }
};

const getSubmissionsFromStorage = () => {
  try {
    const submissions = localStorage.getItem(FORM_SUBMISSIONS_KEY);
    return submissions ? JSON.parse(submissions) : [];
  } catch (error) {
    console.error('Error reading submissions from localStorage:', error);
    return [];
  }
};

const saveSubmissionsToStorage = (submissions) => {
  try {
    localStorage.setItem(FORM_SUBMISSIONS_KEY, JSON.stringify(submissions));
  } catch (error) {
    console.error('Error saving submissions to localStorage:', error);
    throw new Error('Failed to save submissions to localStorage');
  }
};

// Generate unique ID for forms
const generateFormId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};

// Transform form data for storage (simplified version)
const transformFormData = (formData) => {
  console.log('Original formData:', formData);
  
  const transformed = {
    form_id: formData.formId || generateFormId(),
    form_name: formData.formName || "Untitled Form",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    components: formData.components.map((comp, index) => ({
      id: comp.id,
      type: comp.type || "input",
      order: comp.order || `${index + 1}`,
      row: comp.row || 1,
      columnIndex: comp.columnIndex || 0,
      props: {
        ...comp.props,
        label: comp.props?.label || comp.props?.text || `Field ${index + 1}`,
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
        options: comp.props?.options || [],
        layout: comp.props?.layout || "vertical"
      }
    }))
  };
  
  console.log('Transformed data:', JSON.stringify(transformed));
  return transformed;
};

// Save form to localStorage
export const saveForm = async (formData) => {
  try {
    const transformedData = transformFormData(formData);
    
    // Validate required fields
    if (!transformedData.form_name || transformedData.form_name.trim() === '') {
      throw new Error('Form name is required');
    }
    
    if (!transformedData.components || transformedData.components.length === 0) {
      throw new Error('At least one form component is required');
    }

    const existingForms = getFormsFromStorage();
    const existingFormIndex = existingForms.findIndex(form => form.form_id === transformedData.form_id);
    
    if (existingFormIndex >= 0) {
      // Update existing form
      existingForms[existingFormIndex] = {
        ...existingForms[existingFormIndex],
        ...transformedData,
        updated_at: new Date().toISOString()
      };
    } else {
      // Add new form
      existingForms.push(transformedData);
    }
    
    saveFormsToStorage(existingForms);
    
    return {
      success: true,
      formId: transformedData.form_id,
      message: existingFormIndex >= 0 ? 'Form updated successfully' : 'Form saved successfully'
    };

  } catch (error) {
    console.error('Save form failed:', error);
    throw error;
  }
};

// Export form (same as save for localStorage)
export const exportForm = async (formData) => {
  return await saveForm(formData);
};

// Get all forms from localStorage
export const getAllForms = async () => {
  try {
    const forms = getFormsFromStorage();
    return forms.map(form => ({
      form_id: form.form_id,
      form_name: form.form_name,
      created_at: form.created_at,
      updated_at: form.updated_at,
      component_count: form.components?.length || 0
    }));
  } catch (error) {
    console.error('Error fetching forms:', error);
    throw error;
  }
};

// Get form by ID from localStorage
export const getFormById = async (formId) => {
  try {
    const forms = getFormsFromStorage();
    const form = forms.find(f => f.form_id == formId);
    
    if (!form) {
      throw new Error('Form not found');
    }
    
    return form;
  } catch (error) {
    console.error('Error fetching form:', error);
    throw error;
  }
};

// Submit form data to localStorage
export const submitFormData = async (formId, fields, components, formDataState) => {
  try {
    const submissions = getSubmissionsFromStorage();
    
    const submission = {
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      form_id: parseInt(formId),
      submitted_at: new Date().toISOString(),
      fields: fields,
      form_data: formDataState,
      files: []
    };

    // Handle file uploads (store file names and basic info)
    components.forEach((comp) => {
      const id = comp.id;
      const value = formDataState[id];

      if (comp.type === "file" && value?.file) {
        submission.files.push({
          field_id: id,
          file_name: value.file.name,
          file_size: value.file.size,
          file_type: value.file.type
        });
      }

      if (comp.type === "file-multiple" && Array.isArray(value)) {
        value.forEach((fObj) => {
          if (fObj.file) {
            submission.files.push({
              field_id: id,
              file_name: fObj.file.name,
              file_size: fObj.file.size,
              file_type: fObj.file.type
            });
          }
        });
      }
    });

    submissions.push(submission);
    saveSubmissionsToStorage(submissions);

    return {
      success: true,
      submission_id: submission.id,
      message: 'Form submitted successfully'
    };

  } catch (error) {
    console.error('Submit form data failed:', error);
    throw error;
  }
};

// Fetch form submissions from localStorage
export const fetchFormSubmissions = async () => {
  try {
    const submissions = getSubmissionsFromStorage();
    return submissions;
  } catch (error) {
    console.error('Error fetching form submissions:', error);
    return [];
  }
};

// Additional utility functions for localStorage management
export const deleteForm = async (formId) => {
  try {
    const forms = getFormsFromStorage();
    const filteredForms = forms.filter(form => form.form_id != formId);
    saveFormsToStorage(filteredForms);
    
    // Also delete related submissions
    const submissions = getSubmissionsFromStorage();
    const filteredSubmissions = submissions.filter(sub => sub.form_id != formId);
    saveSubmissionsToStorage(filteredSubmissions);
    
    return { success: true, message: 'Form deleted successfully' };
  } catch (error) {
    console.error('Error deleting form:', error);
    throw error;
  }
};

export const clearAllData = () => {
  try {
    localStorage.removeItem(FORMS_STORAGE_KEY);
    localStorage.removeItem(FORM_SUBMISSIONS_KEY);
    localStorage.removeItem("formBuilder"); // Clear temporary form builder data
    return { success: true, message: 'All data cleared successfully' };
  } catch (error) {
    console.error('Error clearing data:', error);
    throw error;
  }
};

// Export all data for backup
export const exportAllData = () => {
  try {
    const forms = getFormsFromStorage();
    const submissions = getSubmissionsFromStorage();
    const tempForm = localStorage.getItem("formBuilder");
    
    const exportData = {
      forms,
      submissions,
      tempForm: tempForm ? JSON.parse(tempForm) : null,
      exported_at: new Date().toISOString()
    };
    
    return exportData;
  } catch (error) {
    console.error('Error exporting data:', error);
    throw error;
  }
};

// Import data from backup
export const importData = (importData) => {
  try {
    if (importData.forms) {
      saveFormsToStorage(importData.forms);
    }
    
    if (importData.submissions) {
      saveSubmissionsToStorage(importData.submissions);
    }
    
    if (importData.tempForm) {
      localStorage.setItem("formBuilder", JSON.stringify(importData.tempForm));
    }
    
    return { success: true, message: 'Data imported successfully' };
  } catch (error) {
    console.error('Error importing data:', error);
    throw error;
  }
};

// Get storage statistics
export const getStorageStats = () => {
  try {
    const forms = getFormsFromStorage();
    const submissions = getSubmissionsFromStorage();
    
    return {
      forms_count: forms.length,
      submissions_count: submissions.length,
      total_storage_size: JSON.stringify({ forms, submissions }).length,
      forms: forms.map(f => ({ id: f.form_id, name: f.form_name, fields: f.components?.length || 0 }))
    };
  } catch (error) {
    console.error('Error getting storage stats:', error);
    return { forms_count: 0, submissions_count: 0, total_storage_size: 0, forms: [] };
  }
};
