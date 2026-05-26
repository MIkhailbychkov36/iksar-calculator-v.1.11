import React from 'react';
import { useNavigate } from 'react-router';
import { useCalculator } from '../context/CalculatorContext';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import * as Slider from '@radix-ui/react-slider';

interface SliderRowProps {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit: string;
}

const SliderRow = ({ label, hint, value, onChange, min, max, step = 1, unit }: SliderRowProps) => (
  <div className="py-4">
    <div className="flex items-start justify-between mb-3 gap-4">
      <div>
        <label className="text-sm text-gray-700 font-medium">{label}</label>
        {hint && <p className="text-xs text-gray-400 mt-0.5">{hint}</p>}
      </div>
      <span className="text-lg font-bold text-[#1A6FD4] whitespace-nowrap flex-shrink-0">
        {value} {unit}
      </span>
    </div>
    <Slider.Root
      className="relative flex items-center select-none touch-none w-full h-5"
      value={[value]}
      onValueChange={([val]) => onChange(val)}
      min={min} max={max} step={step}
    >
      <Slider.Track className="bg-gray-300 relative grow rounded-full h-2">
        <Slider.Range className="absolute bg-[#1A6FD4] rounded-full h-full" />
      </Slider.Track>
      <Slider.Thumb
        className="block w-5 h-5 bg-white border-2 border-[#1A6FD4] rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#1A6FD4] focus:ring-offset-2"
        aria-label={label}
      />
    </Slider.Root>
  </div>
);

// Группы сценариев (должны совпадать с calculations.ts)
const DAILY_OP_SCENARIOS = [
  'inspections', 'equipmentMaintenance', 'assetMonitoring',
  'hazardDetection', 'siteMonitoring', 'qualityControl',
  'steelInspection', 'processMonitoring', 'safetyCompliance',
];
const MEASUREMENT_SCENARIOS = ['oilMeasurements', 'sediments'];
const PLANNED_SCENARIOS = [
  'inventory', 'maintenanceRepairs', 'operatorTraining',
  'safetyTraining', 'remoteAssistance', 'emergencyResponse',
];

export const Step3Parameters = () => {
  const navigate = useNavigate();
  const {
    scenarios,
    generalParameters, setGeneralParameters,
    scenarioParameters, setScenarioParameters,
    setCurrentStep,
  } = useCalculator();

  const selected = Object.entries(scenarios).filter(([, v]) => v).map(([k]) => k);
  const hasDailyOps = selected.some(s => DAILY_OP_SCENARIOS.includes(s));
  const hasMeasurements = selected.some(s => MEASUREMENT_SCENARIOS.includes(s));
  const hasPlanned = selected.some(s => PLANNED_SCENARIOS.includes(s));

  const sp = scenarioParameters;
  const setSP = (patch: Partial<typeof sp>) => setScenarioParameters({ ...sp, ...patch });
  const gp = generalParameters;
  const setGP = (patch: Partial<typeof gp>) => setGeneralParameters({ ...gp, ...patch });

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Шаг 3. Параметры процессов</h2>

      {/* Общие параметры — всегда видны */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">Общие параметры</h3>
        <p className="text-sm text-gray-400 mb-4">Применяются ко всем выбранным сценариям</p>
        <div className="bg-gray-50 rounded-xl p-6 divide-y divide-gray-200">
          <SliderRow
            label="Время оформления одного документа вручную"
            hint="Чек-лист, акт, журнал — среднее по всем операциям"
            value={gp.documentationTime}
            onChange={val => setGP({ documentationTime: val })}
            min={5} max={120} unit="мин"
          />
          <SliderRow
            label="% ошибок при ручном вводе данных"
            hint="Опечатки, пропуски, неверные значения"
            value={gp.errorRate}
            onChange={val => setGP({ errorRate: val })}
            min={1} max={30} unit="%"
          />
          <SliderRow
            label="Время исправления одной ошибки"
            hint="Поиск, пересогласование, переоформление"
            value={gp.errorCorrectionTime}
            onChange={val => setGP({ errorCorrectionTime: val })}
            min={15} max={240} unit="мин"
          />
          <SliderRow
            label="Время поиска документа / инструкции"
            hint="Регламент, схема, предыдущий акт"
            value={gp.documentSearchTime}
            onChange={val => setGP({ documentSearchTime: val })}
            min={5} max={60} unit="мин"
          />
          <SliderRow
            label="% операций, требующих повтора из-за ошибки"
            value={gp.retryRate}
            onChange={val => setGP({ retryRate: val })}
            min={1} max={25} unit="%"
          />
        </div>
      </div>

      {/* Параметры ежедневных операций / обходов */}
      {hasDailyOps && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Обходы и регулярные операции</h3>
          <p className="text-sm text-gray-400 mb-4">Инспекции, ТО, контроль качества, мониторинг</p>
          <div className="bg-gray-50 rounded-xl p-6 divide-y divide-gray-200">
            <SliderRow
              label="Операций в сутки на один объект"
              hint="Обходов, осмотров, проверок"
              value={sp.inspectionsPerDay}
              onChange={val => setSP({ inspectionsPerDay: val })}
              min={1} max={10} unit="шт"
            />
            <SliderRow
              label="Среднее время одной операции"
              hint="От выхода до закрытия документа"
              value={sp.operationDurationMin}
              onChange={val => setSP({ operationDurationMin: val })}
              min={15} max={240} unit="мин"
            />
            <SliderRow
              label="Число сотрудников на одну операцию"
              hint="Без ИКСАР — сколько человек выходит"
              value={sp.staffPerOperation}
              onChange={val => setSP({ staffPerOperation: val })}
              min={1} max={5} unit="чел"
            />
          </div>
        </div>
      )}

      {/* Параметры замеров */}
      {hasMeasurements && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Замеры и измерения</h3>
          <p className="text-sm text-gray-400 mb-4">Уровни, объёмы, концентрации, отложения</p>
          <div className="bg-gray-50 rounded-xl p-6 divide-y divide-gray-200">
            <SliderRow
              label="Замеров в сутки на единицу оборудования"
              hint="Резервуар, ёмкость, точка измерения"
              value={sp.measurementsPerDay}
              onChange={val => setSP({ measurementsPerDay: val })}
              min={1} max={8} unit="шт"
            />
            <SliderRow
              label="Единиц оборудования на объекте"
              hint="Резервуаров, ёмкостей, точек"
              value={sp.unitsPerSite}
              onChange={val => setSP({ unitsPerSite: val })}
              min={1} max={50} unit="шт"
            />
            <SliderRow
              label="Число сотрудников на один замер"
              hint="Без ИКСАР"
              value={sp.staffPerOperation}
              onChange={val => setSP({ staffPerOperation: val })}
              min={1} max={5} unit="чел"
            />
          </div>
        </div>
      )}

      {/* Параметры плановых операций */}
      {hasPlanned && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Плановые операции</h3>
          <p className="text-sm text-gray-400 mb-4">Инвентаризации, ТО по регламенту, обучение, удалённая экспертиза</p>
          <div className="bg-gray-50 rounded-xl p-6 divide-y divide-gray-200">
            <SliderRow
              label="Плановых операций в год на объект"
              hint="Инвентаризаций, плановых ТО, учений"
              value={sp.plannedOpsPerYear}
              onChange={val => setSP({ plannedOpsPerYear: val })}
              min={1} max={24} unit="шт"
            />
            <SliderRow
              label="Длительность одной плановой операции"
              hint="Вместе с оформлением документации"
              value={sp.durationPerPlannedOpMin}
              onChange={val => setSP({ durationPerPlannedOpMin: val })}
              min={30} max={480} step={30} unit="мин"
            />
          </div>
        </div>
      )}

      <div className="flex justify-between mt-8">
        <button
          onClick={() => { setCurrentStep(2); navigate('/step2'); }}
          className="px-6 py-3 bg-transparent border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Назад
        </button>
        <button
          onClick={() => { setCurrentStep(4); navigate('/results'); }}
          className="px-8 py-3 bg-[#1A6FD4] text-white rounded-lg hover:bg-[#1558b0] transition-colors flex items-center gap-2 text-lg"
        >
          Рассчитать
          <BarChart3 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
