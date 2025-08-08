import { useEffect, useState } from "react";
import { getFormById } from "../service/api";
import { transformBackendComponents } from "../utils/transformBackendComponents";

const useFormLoader = ({ urlFormId, locationState }) => {
  const [formId, setFormId] = useState(urlFormId || null);
  const [formName, setFormName] = useState("Untitled Form");
  const [components, setComponents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const loadFormData = async () => {
      setIsLoading(true);

      try {
        // Priority 1: Load from state
        if (locationState?.form) {
          const form = locationState.form;
          setFormName(form.form_name);
          setFormId(locationState.formId || urlFormId);
          setIsEditing(true);
          // Handle both old and new data structures
          const formComponents = form.components || form.component || [];
          const transformed = Array.isArray(formComponents) 
            ? formComponents 
            : transformBackendComponents(formComponents);
          setComponents(transformed);
        }

        // Priority 2: Load from localStorage by ID
        else if (urlFormId) {
          const response = await getFormById(urlFormId);
          setFormName(response.form_name);
          setFormId(urlFormId);
          setIsEditing(true);
          // Handle both old and new data structures
          const formComponents = response.components || response.component || [];
          const transformed = Array.isArray(formComponents) 
            ? formComponents 
            : transformBackendComponents(formComponents);
          setComponents(transformed);
        }

        // Priority 3: Load from localStorage for new forms
        else {
          const savedForm = localStorage.getItem("formBuilder");
          if (savedForm) {
            const { name, components: savedComponents } = JSON.parse(savedForm);
            setFormName(name || "Untitled Form");
            setComponents(savedComponents || []);
          }
        }
      } catch (error) {
        console.error("Failed to load form:", error);
        // If loading fails, start with empty form
        setFormName("Untitled Form");
        setComponents([]);
        setIsEditing(false);
      } finally {
        setIsLoading(false);
      }
    };

    loadFormData();
  }, [urlFormId, locationState]);

  // Save to localStorage for new forms (only when not editing existing form)
  useEffect(() => {
    if (!isEditing && !urlFormId) {
      localStorage.setItem("formBuilder", JSON.stringify({ name: formName, components }));
    }
  }, [formName, components, isEditing, urlFormId]);

  return {
    formId,
    setFormId,
    formName,
    setFormName,
    components,
    setComponents,
    isLoading,
    isEditing,
    setIsEditing,
  };
};

export default useFormLoader;
