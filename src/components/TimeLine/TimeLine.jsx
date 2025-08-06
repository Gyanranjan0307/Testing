import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MdPendingActions,
  MdAssignment,
  MdDocumentScanner,
  MdOutlineInventory,
  MdLocalShipping,
  MdDoneAll,
  MdOutlinePayment,
  MdCheckCircle,
} from "react-icons/md";

const steps = [
  { label: "Appointment (DOA)", path: "/timeline/Appointment", icon: MdAssignment },
  { label: "Claim (PROU)", path: "/timeline/claims", icon: MdDocumentScanner },
  { label: "Survey", path: "/timeline/Surveyor", icon: MdLocalShipping },
  { label: "ILA Process", path: "/timeline/ILP", icon: MdAssignment },
  { label: "LOR Process", path: "/timeline/LOR", icon: MdAssignment },
  { label: "Consent", path: "/timeline/Consent", icon: MdPendingActions },
  { label: "FSR", path: "/timeline/FSR", icon: MdDoneAll },
  { label: "Invoice", path: "/timeline/Invoice", icon: MdOutlineInventory },
  { label: "Assessment", path: "/timeline/Assessment", icon: MdAssignment },
  { label: "BBND / DBND", path: "/timeline/BBND-DBND", icon: MdDocumentScanner },
  { label: "Delivery", path: "/timeline/Delivery", icon: MdLocalShipping },
  { label: "Reconciliation", path: "/timeline/Reconciliation", icon: MdOutlinePayment },
  { label: "Closed", path: "/timeline/Close", icon: MdCheckCircle },
];

const Timeline = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    navigate(steps[currentStep].path);
  }, [currentStep, navigate]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleStepClick = (index) => {
    if (index <= currentStep) {
      setCurrentStep(index);
    }
  };

  return (
    <div className="w-full px-4 py-6">
      <div className="bg-white shadow rounded-md p-4 overflow-hidden">
        {/* Progress line container */}
        <div className="relative w-full flex justify-between items-center">
          {/* Line behind steps */}
          <div className="absolute top-5 left-[5%] right-[5%] h-1 bg-gray-300 rounded-full z-0">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Steps */}
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index < currentStep;
            const isActive = index === currentStep;

            return (
              <div
                key={index}
                className="relative z-10 flex flex-col items-center text-center w-full max-w-[75px] cursor-pointer"
                onClick={() => handleStepClick(index)}
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full text-white text-xl border-2 transition
                  ${
                    isCompleted || isActive
                      ? "bg-gradient-to-r from-pink-500 to-orange-500 border-orange-400"
                      : "bg-gray-700 border-gray-500 text-gray-300 cursor-not-allowed"
                  }`}
                >
                  <Icon />
                </div>
                <div
                  className={`mt-1 text-[10px] font-medium leading-tight truncate ${
                    isCompleted || isActive ? "text-black" : "text-gray-400"
                  }`}
                  title={step.label}
                >
                  {step.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-6 flex-wrap">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`px-4 py-2 text-sm font-medium rounded ${
              currentStep === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            ⬅ Back
          </button>
          <button
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            className={`px-4 py-2 text-sm font-medium rounded ${
              currentStep === steps.length - 1
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            Next ➡
          </button>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
