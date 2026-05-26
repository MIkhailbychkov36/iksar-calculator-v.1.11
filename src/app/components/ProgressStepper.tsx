import React from 'react';
import { Check } from 'lucide-react';

interface ProgressStepperProps {
  currentStep: number;
}

const steps = [
  { number: 1, label: 'Профиль' },
  { number: 2, label: 'Сценарии' },
  { number: 3, label: 'Параметры' },
  { number: 4, label: 'Результаты' },
];

export const ProgressStepper = ({ currentStep }: ProgressStepperProps) => {
  return (
    <div className="w-full max-w-3xl mx-auto mb-12">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  step.number < currentStep
                    ? 'bg-[#1A6FD4] text-white'
                    : step.number === currentStep
                    ? 'bg-[#1A6FD4] text-white'
                    : 'bg-gray-700 text-gray-400'
                }`}
              >
                {step.number < currentStep ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span>{step.number}</span>
                )}
              </div>
              <span
                className={`mt-2 text-sm ${
                  step.number <= currentStep ? 'text-white' : 'text-gray-500'
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-4 mb-6">
                <div
                  className={`h-full transition-all ${
                    step.number < currentStep ? 'bg-[#1A6FD4]' : 'bg-gray-700'
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
