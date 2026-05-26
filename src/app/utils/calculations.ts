import {
  CompanyProfile,
  Scenarios,
  GeneralParameters,
  ScenarioParameters,
} from '../context/CalculatorContext';

export interface CalculationResults {
  totalHoursSaved: number;
  totalCostSaved: number;
  fteReleased: number;
  paybackMonths: number;
  breakdownTable: {
    documentationSavings: number;
    errorReductionSavings: number;
    searchTimeSavings: number;
    retrySavings: number;
    staffOptimizationSavings: number;
  };
}

// Какие сценарии относятся к каким группам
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

export const calculateROI = (
  profile: CompanyProfile,
  scenarios: Scenarios,
  general: GeneralParameters,
  sp: ScenarioParameters
): CalculationResults => {
  const { numberOfSites, costPerHour, workingDaysPerYear } = profile;

  const selectedScenarios = Object.entries(scenarios)
    .filter(([, v]) => v)
    .map(([k]) => k);

  if (selectedScenarios.length === 0) {
    return {
      totalHoursSaved: 0, totalCostSaved: 0,
      fteReleased: 0, paybackMonths: 0,
      breakdownTable: { documentationSavings: 0, errorReductionSavings: 0, searchTimeSavings: 0, retrySavings: 0, staffOptimizationSavings: 0 },
    };
  }

  // ─── Подсчёт общего числа операций в год по всем объектам ───
  let totalOpsPerYear = 0;

  const hasDailyOps = selectedScenarios.some(s => DAILY_OP_SCENARIOS.includes(s));
  const hasMeasurements = selectedScenarios.some(s => MEASUREMENT_SCENARIOS.includes(s));
  const hasPlanned = selectedScenarios.some(s => PLANNED_SCENARIOS.includes(s));

  if (hasDailyOps) {
    totalOpsPerYear += sp.inspectionsPerDay * workingDaysPerYear * numberOfSites;
  }
  if (hasMeasurements) {
    totalOpsPerYear += sp.measurementsPerDay * sp.unitsPerSite * workingDaysPerYear * numberOfSites;
  }
  if (hasPlanned) {
    totalOpsPerYear += sp.plannedOpsPerYear * numberOfSites;
  }

  // ─── 1. Экономия на документировании ───
  // ИКСАР сокращает время оформления на 75%
  const docReduction = 0.75;
  const docHoursSaved = (totalOpsPerYear * general.documentationTime * docReduction) / 60;
  const documentationSavings = docHoursSaved * costPerHour;

  // ─── 2. Экономия от снижения ошибок ───
  // ИКСАР снижает % ошибок на 85%
  const errorsWithout = totalOpsPerYear * (general.errorRate / 100);
  const errorsWithIksar = errorsWithout * 0.15;
  const errorsSaved = errorsWithout - errorsWithIksar;
  const errorHoursSaved = (errorsSaved * general.errorCorrectionTime) / 60;
  const errorReductionSavings = errorHoursSaved * costPerHour;

  // ─── 3. Экономия на поиске информации ───
  // ~35% операций требуют поиска; ИКСАР сокращает это время на 65%
  const searchOps = totalOpsPerYear * 0.35;
  const searchHoursSaved = (searchOps * general.documentSearchTime * 0.65) / 60;
  const searchTimeSavings = searchHoursSaved * costPerHour;

  // ─── 4. Экономия от снижения повторных операций ───
  // ИКСАР снижает повторы на 70%
  const retriesWithout = totalOpsPerYear * (general.retryRate / 100);
  const retriesWithIksar = retriesWithout * 0.30;
  const retriesSaved = retriesWithout - retriesWithIksar;
  // Повтор = полная длительность операции, не только документирование
  const avgOpDuration = hasDailyOps
    ? sp.operationDurationMin
    : hasPlanned
    ? sp.durationPerPlannedOpMin
    : 30;
  const retryHoursSaved = (retriesSaved * avgOpDuration) / 60;
  const retrySavings = retryHoursSaved * costPerHour;

  // ─── 5. Экономия за счёт оптимизации числа сотрудников ───
  // ИКСАР позволяет сократить число сотрудников на операцию с 2 до 1 (только для сценариев с hasDailyOps или hasMeasurements)
  let staffOptimizationSavings = 0;
  if (hasDailyOps && sp.staffPerOperation > 1) {
    const dailyOps = sp.inspectionsPerDay * workingDaysPerYear * numberOfSites;
    const staffSaved = sp.staffPerOperation - 1;
    const hoursPerOp = sp.operationDurationMin / 60;
    staffOptimizationSavings += dailyOps * staffSaved * hoursPerOp * costPerHour;
  }
  if (hasMeasurements && sp.staffPerOperation > 1) {
    const measOps = sp.measurementsPerDay * sp.unitsPerSite * workingDaysPerYear * numberOfSites;
    const staffSaved = sp.staffPerOperation - 1;
    const hoursPerOp = 0.5; // замер ~30 мин
    staffOptimizationSavings += measOps * staffSaved * hoursPerOp * costPerHour;
  }

  // ─── Итоги ───
  const totalHoursSaved = docHoursSaved + errorHoursSaved + searchHoursSaved + retryHoursSaved;
  const totalCostSaved = documentationSavings + errorReductionSavings + searchTimeSavings + retrySavings + staffOptimizationSavings;

  const fteReleased = totalHoursSaved / (workingDaysPerYear * 8);

  // Срок окупаемости: стоимость проекта ~30% от годового эффекта → = 0.3 * 12 = 3.6 мес
  const paybackMonths = totalCostSaved > 0 ? Math.round((totalCostSaved * 0.3 / totalCostSaved) * 12) : 0;

  return {
    totalHoursSaved: Math.round(totalHoursSaved),
    totalCostSaved: Math.round(totalCostSaved),
    fteReleased: Math.round(fteReleased * 10) / 10,
    paybackMonths,
    breakdownTable: {
      documentationSavings: Math.round(documentationSavings),
      errorReductionSavings: Math.round(errorReductionSavings),
      searchTimeSavings: Math.round(searchTimeSavings),
      retrySavings: Math.round(retrySavings),
      staffOptimizationSavings: Math.round(staffOptimizationSavings),
    },
  };
};
