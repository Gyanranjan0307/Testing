import React from 'react';

/**
 * Timeline component for displaying claim stages.
 * @param {Array} steps - Array of step objects (icon, label, status).
 * @param {Function} onStageClick - Callback when a stage is clicked, receives stageKey.
 */
const Timeline = ({ steps, onStageClick }) => {
  // Map for converting step label to stage key (as in ClaimDetailsPage)
  const stageMap = {
    'Assignment': 'assignment',
    'Surveyor': 'surveyor',
    'JIR': 'jir',
    'ILA Process': 'ila-process',
    'LOR Process': 'lor-process',
    'Assessment': 'assessment',
    'Consent': 'consent',
    'FSR': 'fsr',
    'Invoice': 'invoice',
    'BBND/DBND': 'bbnd-dbnd',
    'Delivery': 'delivery',
    'Reconciliation': 'reconciliation',
    'Closed': 'closed',
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-8">
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, idx) => {
          const stageKey = stageMap[step.label];
          // Make all steps clickable for navigation
          const isClickable = true;
          return (
            <div
              key={step.label}
              className="flex flex-col items-center flex-1 relative cursor-pointer"
              onClick={() => {
                if (isClickable && onStageClick && stageKey) {
                  console.log('Timeline click:', stageKey);
                  onStageClick(stageKey);
                }
              }}
            >
              <div className={`w-10 h-10 flex items-center justify-center rounded-full border mb-2 relative z-10 ${
                step.status === 'completed'
                  ? 'border-green-500 bg-green-50 text-green-600'
                  : step.status === 'current'
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-gray-300 bg-gray-100 text-gray-400'
              } ${isClickable ? 'hover:scale-110 transition-transform' : ''}`}>
                {step.status === 'completed' ? (
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                ) : step.status === 'current' ? (
                  <div className="w-5 h-5 flex items-center justify-center" style={{ filter: 'invert(31%) sepia(91%) saturate(5064%) hue-rotate(210deg) brightness(88%) contrast(103%)' }}>
                    {step.icon}
                  </div>
                ) : (
                  step.icon
                )}
              </div>
              <div className="text-center relative z-10" style={{
                fontFamily: 'Ubuntu Sans',
                fontWeight: 500,
                fontStyle: 'Medium',
                fontSize: '13px',
                lineHeight: '100%',
                letterSpacing: '0%',
                textAlign: 'center',
                verticalAlign: 'middle',
                color: step.status === 'completed' ? '#10B981' : (step.status === 'current' ? '#3B82F6' : 'var(--Text-Colot, rgba(58, 58, 58, 1))')
              }}>
                {step.label}
              </div>
              {idx < steps.length - 1 && (
                <div className="absolute left-1/2 right-[-50%] top-5 h-px z-0" style={{
                  backgroundImage: step.status === 'completed' ? 'none' : 'repeating-linear-gradient(to right, rgb(203, 212, 225) 0px, rgb(203, 212, 225) 4px, transparent 4px, transparent 8px)',
                  backgroundColor: step.status === 'completed' ? '#10B981' : 'transparent'
                }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
//     if (currentStep > 0) {
//       setCurrentStep((prev) => prev - 1);
//     }
//   };

//   const handleStepClick = (index) => {
//     if (index <= currentStep) {
//       setCurrentStep(index);
//     }
//   };

//   return (
//     <div className="w-full px-4 py-6">
//       <div className="bg-white rounded-xl shadow p-6 mb-8">
//         <div className="relative">
//           {/* Main container for steps */}
//           <div className="flex items-center justify-between">
//             {steps.map((step, idx) => {
//               const isCompleted = idx < currentStep;
//               const isActive = idx === currentStep;
//               const isClickable = idx <= currentStep;
//               const showLineBefore = idx > 0; // Don't show line before first step
//               const showLineAfter = idx < steps.length - 1; // Don't show line after last step

//               return (
//                 <div 
//                   key={step.label} 
//                   className="flex flex-col items-center flex-1 relative"
//                   onClick={() => isClickable && handleStepClick(idx)}
//                 >
//                   {/* Line before the step (except first step) */}
//                   {showLineBefore && (
//                     <div 
//                       className="absolute left-0 right-1/2 top-5 h-1 z-0"
//                       style={{ 
//                         backgroundImage: isCompleted 
//                           ? 'linear-gradient(to right, #10B981, #10B981)' // Solid green for completed
//                           : 'repeating-linear-gradient(to right, #10B981 0px, #10B981 4px, transparent 4px, transparent 8px)' // Dashed green
//                       }}
//                     />
//                   )}

//                   {/* Line after the step (except last step) */}
//                   {showLineAfter && (
//                     <div 
//                       className="absolute left-1/2 right-0 top-5 h-1 z-0"
//                       style={{ 
//                         backgroundImage: isCompleted 
//                           ? 'linear-gradient(to right, #10B981, #10B981)' // Solid green for completed
//                           : 'repeating-linear-gradient(to right, rgb(203, 212, 225) 0px, rgb(203, 212, 225) 4px, transparent 4px, transparent 8px)' // Dashed gray
//                       }}
//                     />
//                   )}

//                   {/* Step circle */}
//                   <div className={`w-10 h-10 flex items-center justify-center rounded-full border mb-2 relative z-10 ${
//                     isCompleted 
//                       ? 'border-green-500 bg-white' 
//                       : isActive
//                       ? 'border-blue-600 bg-white'
//                       : 'border-gray-300 bg-gray-100'
//                   } ${isClickable ? 'hover:scale-110 transition-transform cursor-pointer' : 'cursor-not-allowed'}`}>
//                     <img 
//                       src={isCompleted ? CompletedIcon : step.icon} 
//                       alt={step.label} 
//                       style={{ width: '20px', height: '20px' }} 
//                     />
//                   </div>

//                   {/* Step label */}
//                   <div className={`text-center relative z-10 ${
//                     isCompleted || isActive ? "text-black" : "text-gray-400"
//                   }`} style={{
//                     fontFamily: 'Ubuntu Sans',
//                     fontWeight: 500,
//                     fontStyle: 'Medium',
//                     fontSize: '13px',
//                     lineHeight: '100%',
//                     letterSpacing: '0%',
//                     verticalAlign: 'middle',
//                   }}>
//                     {step.label}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Navigation Buttons */}
//         <div className="flex justify-center gap-4 mt-6">
//           <button
//             onClick={handleBack}
//             disabled={currentStep === 0}
//             className={`px-4 py-2 text-sm font-medium rounded ${
//               currentStep === 0
//                 ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                 : "bg-blue-500 text-white hover:bg-blue-600"
//             }`}
//           >
//             ⬅ Back
//           </button>
//           <button
//             onClick={handleNext}
//             disabled={currentStep === steps.length - 1}
//             className={`px-4 py-2 text-sm font-medium rounded ${
//               currentStep === steps.length - 1
//                 ? "bg-gray-300 text-gray-500 cursor-not-allowed"
//                 : "bg-blue-500 text-white hover:bg-blue-600"
//             }`}
//           >
//             Next ➡
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Timeline;
// // -make this into two component one that display timeline and one for button next and beck