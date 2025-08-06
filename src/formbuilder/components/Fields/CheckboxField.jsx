// import React from 'react';

// const CheckboxField = ({ label, options, required, onChange }) => {
//   const handleChange = (index, checked) => {
//     const newOptions = [...options];
//     newOptions[index] = { ...newOptions[index], checked };
//     onChange(newOptions);
//   };

//   return (
//     <div className="space-y-2">
//       <label className="block text-sm font-medium text-gray-700">
//         {label} {required && <span className="text-red-500">*</span>}
//       </label>
//       <div className="flex flex-row flex-wrap gap-4">
//         {options.map((option, index) => (
//           <div key={option.value} className="flex items-center">
//             <input
//               type="checkbox"
//               id={`${option.value}-${index}`}
//               checked={option.checked}
//               onChange={(e) => handleChange(index, e.target.checked)}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//             <label
//               htmlFor={`${option.value}-${index}`}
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

// export default CheckboxField; 


import React from 'react';
const CheckboxField = ({
  label,
  options = [],
  required,
  layout = "vertical",
  onChange,
}) => {
  const normalizedOptions = options.map((opt, index) => ({
    label: opt.label ?? opt.fieldoption_label ?? `Option ${index + 1}`,
    value: opt.value ?? opt.fieldoption_value ?? `option${index + 1}`,
    checked: opt.checked ?? opt.fieldoption_checked ?? false,
  }));

  const handleChange = (index, checked) => {
    const updated = [...normalizedOptions];
    updated[index].checked = checked;
    onChange(updated);
  };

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
              type="checkbox"
              id={`${label}-${index}`}
              checked={option.checked}
              onChange={(e) => handleChange(index, e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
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
export default CheckboxField;


