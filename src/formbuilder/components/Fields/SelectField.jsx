import React from 'react';

const SelectField = ({ 
  label, 
  options, 
  required, 
  value, 
  onChange, 
  placeholder,
  errorMessage 
}) => {
  const [error, setError] = React.useState("");
  const [touched, setTouched] = React.useState(false);

  const validate = (val) => {
    if (required && !val) {
      return errorMessage || "Please select an option";
    }
    return "";
  };

  const handleChange = (val) => {
    const validationError = validate(val);
    setError(validationError);
    onChange(val);
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validate(value));
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        value={value || ""}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        required={required}
        className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          touched && error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        <option value="" disabled>
          {placeholder || "Select an option"}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {touched && error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default SelectField; 