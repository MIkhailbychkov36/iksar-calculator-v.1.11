import React from 'react';
import { Outlet } from 'react-router';
import { useCalculator } from '../context/CalculatorContext';
import { ProgressStepper } from '../components/ProgressStepper';

export const Calculator = () => {
  const { currentStep } = useCalculator();

  return (
    <div className="min-h-screen bg-[#0D0F14] py-12 px-4">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Рассчитайте экономический эффект от внедрения ИКСАРа
        </h1>
        <p className="text-lg text-gray-400 mb-8">
          Введите параметры вашего производства — получите расчёт экономии в рублях, часах
          и FTE за 2 минуты
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="bg-[#1a1d2e] px-4 py-2 rounded-lg text-sm text-gray-300 border border-gray-700">
            Включён в реестр отечественного ПО
          </div>
          <div className="bg-[#1a1d2e] px-4 py-2 rounded-lg text-sm text-gray-300 border border-gray-700">
            Более 30 внедрений в промышленности
          </div>
        </div>

        {/* Progress Stepper */}
        <ProgressStepper currentStep={currentStep} />
      </div>

      {/* Step Content */}
      <Outlet />
    </div>
  );
};
