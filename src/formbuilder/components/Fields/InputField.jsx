import React from 'react';
import { COUNTRIES, getCountryByCode } from '../../utils/countries';

const InputField = ({
  label,
  type,
  placeholder,
  required,
  value,
  onChange,
  min,
  max,
  step,
  pattern,
  errorMessage,
  size = "default",
  variant = "outline",
  showFlag,
  countryCode,
}) => {
  const [error, setError] = React.useState("");
  const [touched, setTouched] = React.useState(false);

  const getSizeClasses = () => {
    switch (size) {
      case "small":
        return "px-2 py-1 text-sm";
      case "large":
        return "px-4 py-3 text-lg";
      default:
        return "px-3 py-2";
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case "filled":
        return "bg-gray-100 border-transparent focus:bg-white";
      case "flushed":
        return "border-0 border-b-2 rounded-none px-0";
      default:
        return "bg-white border-gray-300";
    }
  };

  const baseClasses = "block w-full border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500";
  const inputClasses = `${baseClasses} ${getSizeClasses()} ${getVariantClasses()}`;

  const validate = (val) => {
    if (required && !val) {
      return errorMessage || "This field is required";
    }
    if (pattern && val && !new RegExp(pattern).test(val)) {
      return errorMessage || "Invalid format";
    }
    if (type === "number") {
      const numVal = Number(val);
      if (min !== undefined && numVal < min) {
        return errorMessage || `Value must be at least ${min}`;
      }
      if (max !== undefined && numVal > max) {
        return errorMessage || `Value must be at most ${max}`;
      }
    }
    if (type === "tel") {
      const onlyDigits = (val || '').replace(/\D/g, '');
      if (min !== undefined && onlyDigits.length < min) {
        return errorMessage || `Phone must be at least ${min} digits`;
      }
      if (max !== undefined && onlyDigits.length > max) {
        return errorMessage || `Phone must be at most ${max} digits`;
      }
    }
    return "";
  };

  const handleChange = (val) => {
    if (type === 'tel') {
      // Allow only digits, spaces, +, -, and parentheses
      val = val.replace(/[^\d\s+\-()]/g, '');
    }
    const validationError = validate(val);
    setError(validationError);
    onChange(val);
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validate(value));
  };

  if (type === 'tel') {
    const country = getCountryByCode(countryCode || 'IN') || COUNTRIES[0];
    return (
      <div className="space-y-2">
        <label className={`block font-medium text-gray-700 ${size === "small" ? "text-sm" : size === "large" ? "text-lg" : "text-left"}`}>
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="flex items-stretch gap-2">
          {showFlag && (
            <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md bg-gray-50">
              <span>{country.flag}</span>
              <span className="text-gray-700 text-sm">{country.dialCode}</span>
            </div>
          )}
          <input
            type="tel"
            value={value || ''}
            onChange={(e) => handleChange(e.target.value)}
            onBlur={handleBlur}
            placeholder={placeholder || `Enter ${phoneMin || ''}-${phoneMax || ''} digit number`}
            required={required}
            className={`${inputClasses}`}
          />
        </div>
        {touched && error && (
          <p className={`text-red-600 ${size === "small" ? "text-sm" : size === "large" ? "text-left" : "text-left"}`}>
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <label className={`block font-medium text-gray-700 ${size === "small" ? "text-sm" : size === "large" ? "text-lg" : "text-left"}`}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={value || ""}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
        pattern={pattern}
        className={`${inputClasses} ${
          touched && error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {touched && error && (
        <p className={`text-red-600 ${size === "small" ? "text-sm" : size === "large" ? "text-left" : "text-left"}`}>
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField; 