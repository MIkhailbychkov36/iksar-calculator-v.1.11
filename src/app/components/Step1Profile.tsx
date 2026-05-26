import React from 'react';
import { useNavigate } from 'react-router';
import { useCalculator } from '../context/CalculatorContext';
import { ArrowRight } from 'lucide-react';

export const Step1Profile = () => {
  const navigate = useNavigate();
  const { companyProfile, setCompanyProfile, setCurrentStep } = useCalculator();

  const handleNext = () => {
    setCurrentStep(2);
    navigate('/step2');
  };

  const handleInputChange = (field: string, value: string | number) => {
    setCompanyProfile({
      ...companyProfile,
      [field]: value,
    });
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Шаг 1. Профиль предприятия
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Отрасль
          </label>
          <select
            value={companyProfile.industry}
            onChange={(e) => handleInputChange('industry', e.target.value)}
            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
          >
            <option>Нефть и газ</option>
            <option>Энергетика</option>
            <option>Металлургия</option>
            <option>Химическая промышленность</option>
            <option>Горнодобывающая</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Число объектов / площадок
          </label>
          <input
            type="number"
            value={companyProfile.numberOfSites}
            onChange={(e) =>
              handleInputChange('numberOfSites', parseInt(e.target.value) || 0)
            }
            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Среднее число сотрудников на объекте
          </label>
          <input
            type="number"
            value={companyProfile.employeesPerSite}
            onChange={(e) =>
              handleInputChange('employeesPerSite', parseInt(e.target.value) || 0)
            }
            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Стоимость чел/часа, руб
          </label>
          <input
            type="number"
            value={companyProfile.costPerHour}
            onChange={(e) =>
              handleInputChange('costPerHour', parseInt(e.target.value) || 0)
            }
            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Рабочих дней в году
          </label>
          <input
            type="number"
            value={companyProfile.workingDaysPerYear}
            onChange={(e) =>
              handleInputChange('workingDaysPerYear', parseInt(e.target.value) || 0)
            }
            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Число смен в сутки
          </label>
          <select
            value={companyProfile.shiftsPerDay}
            onChange={(e) =>
              handleInputChange('shiftsPerDay', parseInt(e.target.value))
            }
            className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={handleNext}
          className="px-6 py-3 bg-[#1A6FD4] text-white rounded-lg hover:bg-[#1558b0] transition-colors flex items-center gap-2"
        >
          Далее
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
