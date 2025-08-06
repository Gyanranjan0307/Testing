// import React from 'react';

// const RadioField = ({ label, options, required, value, onChange }) => {
//   return (
//     <div className="space-y-2">
//       <label className="block text-sm font-medium text-gray-700">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>
//       <div className="flex flex-row flex-wrap gap-4">
//         {options.map((option) => (
//           <div key={option.value} className="flex items-center">
//             <input
//               type="radio"
//               id={option.value}
//               name={label}
//               value={option.value}
//               checked={value === option.value}
//               onChange={(e) => onChange(e.target.value)}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
//             />
//             <label
//               htmlFor={option.value}
//               className="ml-2 block text-sm text-gray-700"
//             >
//               {option.label}
//             </label>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default RadioField; 

import React from 'react';
const RadioField = ({
  label,
  options = [],
  required,
  value,
  layout = "vertical",
  onChange,
}) => {
  const normalizedOptions = options.map((opt, index) => ({
    value: opt.value ?? opt.fieldoption_value ?? `option${index + 1}`,
    label: opt.label ?? opt.fieldoption_label ?? `Option ${index + 1}`,
    checked: opt.checked ?? opt.fieldoption_checked ?? false,
  }));

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div
        className={`flex ${
          layout === "horizontal"
            ? "flex-row items-center flex-wrap gap-4" // Added items-center and gap-4
            : "flex-col space-y-2"
        }`}
      >
        {normalizedOptions.map((option, index) => (
          <div 
            key={option.value || index} 
            className="flex items-center" // Ensure consistent alignment
          >
            <input
              type="radio"
              id={`${label}-${index}`}
              name={label}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
            />
            <label
              htmlFor={`${label}-${index}`}
              className="ml-2 block text-sm text-gray-700 whitespace-nowrap" // Added whitespace-nowrap
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RadioField;
