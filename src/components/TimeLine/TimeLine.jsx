// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Assignment from '../../assets/Assignment.svg';
// import Surveyor from '../../assets/Surveyor.svg';
// import JIR from '../../assets/JIR.svg';
// import ILA from '../../assets/ILA.svg';
// import LOR from '../../assets/LOR.svg';
// import Assessment from '../../assets/Assessment.svg';
// import Consent from '../../assets/Consent.svg';
// import FSR from '../../assets/FSR.svg';
// import Invoice from '../../assets/Invoice.svg';
// import DBND from '../../assets/DBND.svg';
// import Delivery from '../../assets/Delivery.svg';
// import Reconcilation from '../../assets/Reconcilation.svg';
// import Closed from '../../assets/Closed.svg';
// import CompletedIcon from '../../assets/Complete.svg';

// const steps = [
//   { icon: Assignment, label: 'Assignment', status: 'completed',path :"/timeline/assignment" },
//   { icon: Surveyor, label: 'Surveyor', status: 'current',path :"/timeline/surveyor"  },
//   { icon: JIR, label: 'JIR', status: 'pending',path :"/timeline/jir"  },
//   { icon: ILA, label: 'ILA Process', status: 'pending',path :"/timeline/ilaprocess"  },
//   { icon: LOR, label: 'LOR Process', status: 'pending',path :"/timeline/lorprocess"  },
//   { icon: Assessment, label: 'Assessment', status: 'pending',path :"/timeline/assessment"  },
//   { icon: Consent, label: 'Consent', status: 'pending' ,path :"/timeline/consent" },
//   { icon: FSR, label: 'FSR', status: 'pending',path :"/timeline/fsr"  },
//   { icon: Invoice, label: 'Invoice', status: 'pending',path :"/timeline/invoice"  },
//   { icon: DBND, label: 'BBND/DBND', status: 'pending' ,path :"/timeline/bbnddbnd" },
//   { icon: Delivery, label: 'Delivery', status: 'pending',path :"/timeline/delivery"  },
//   { icon: Reconcilation, label: 'Reconciliation', status: 'pending',path :"/timeline/reconciliation"  },
//   { icon: Closed, label: 'Closed', status: 'pending',path :"/timeline/close"  },
// ];

// const Timeline = () => {
//   const [currentStep, setCurrentStep] = useState(0);
//   const navigate = useNavigate();

//   useEffect(() => {
//     navigate(steps[currentStep].path);
//   }, [currentStep, navigate]);

//   const handleNext = () => {
//     if (currentStep < steps.length - 1) {
//       setCurrentStep((prev) => prev + 1);
//     }
//   };

//   const handleBack = () => {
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