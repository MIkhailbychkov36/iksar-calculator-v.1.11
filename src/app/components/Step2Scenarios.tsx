import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useCalculator } from '../context/CalculatorContext';
import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Route,
  Droplet,
  Layers,
  HardHat,
  Wrench,
  ShieldAlert,
  Eye,
  Gauge,
  Search,
  Building2,
  AlertTriangle,
  Zap,
  FlaskConical,
  FileText
} from 'lucide-react';

interface ScenarioCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

interface ScenarioConfig {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ScenarioCard = ({ title, description, icon, checked, onChange }: ScenarioCardProps) => {
  return (
    <div
      onClick={() => onChange(!checked)}
      className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
        checked
          ? 'border-[#1A6FD4] bg-[#1A6FD4]/5'
          : 'border-gray-700 bg-[#1a1d2e] hover:border-gray-600'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            onClick={(e) => e.stopPropagation()}
            className="w-5 h-5 rounded border-gray-600 text-[#1A6FD4] focus:ring-[#1A6FD4] focus:ring-offset-0 cursor-pointer"
          />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-[#1A6FD4]">{icon}</div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
          </div>
          <p className="text-gray-400 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

// Конфигурация сценариев для каждой отрасли
const industryScenarios: Record<string, ScenarioConfig[]> = {
  'Нефть и газ': [
    {
      id: 'inventory',
      title: 'Инвентаризация',
      description: 'Контрольные сличения, отбор проб, проверка документации',
      icon: <ClipboardList className="w-6 h-6" />
    },
    {
      id: 'inspections',
      title: 'Обходы и осмотры',
      description: 'Плановые обходы оборудования, фиксация отклонений',
      icon: <Route className="w-6 h-6" />
    },
    {
      id: 'oilMeasurements',
      title: 'Замеры уровня нефти',
      description: 'Уровень нефти и подтоварной воды, передача в АСКИД',
      icon: <Droplet className="w-6 h-6" />
    },
    {
      id: 'sediments',
      title: 'Донные отложения',
      description: 'Замеры по регламенту, формирование акта, паспорт оборудования',
      icon: <Layers className="w-6 h-6" />
    }
  ],
  'Энергетика': [
    {
      id: 'equipmentMaintenance',
      title: 'Обслуживание оборудования',
      description: 'Диагностика и ремонт турбин, трансформаторов, генераторов с AR-схемами',
      icon: <Wrench className="w-6 h-6" />
    },
    {
      id: 'assetMonitoring',
      title: 'Мониторинг активов',
      description: 'Тепловизионный контроль, вибродиагностика, отслеживание аномалий',
      icon: <Gauge className="w-6 h-6" />
    },
    {
      id: 'remoteAssistance',
      title: 'Удалённая экспертиза',
      description: 'Консультации специалистов с AR-аннотациями без выезда на объект',
      icon: <Eye className="w-6 h-6" />
    },
    {
      id: 'inspections',
      title: 'Инспекции инфраструктуры',
      description: 'Осмотры ЛЭП, подстанций, ветрогенераторов с AR-чек-листами',
      icon: <Zap className="w-6 h-6" />
    }
  ],
  'Металлургия': [
    {
      id: 'qualityControl',
      title: 'Контроль качества',
      description: 'AR-сравнение изделий с 3D-моделями, выявление дефектов в реальном времени',
      icon: <Search className="w-6 h-6" />
    },
    {
      id: 'steelInspection',
      title: 'Инспекция металла',
      description: 'Сканирование состава сплава, проверка геометрии, управление складом',
      icon: <Layers className="w-6 h-6" />
    },
    {
      id: 'processMonitoring',
      title: 'Мониторинг процессов',
      description: 'Визуализация температур, давления, скорости прокатки с AR-наложением',
      icon: <Gauge className="w-6 h-6" />
    },
    {
      id: 'maintenanceRepairs',
      title: 'Техобслуживание',
      description: 'AR-инструкции по ремонту доменных печей, прокатных станов',
      icon: <Wrench className="w-6 h-6" />
    }
  ],
  'Химическая промышленность': [
    {
      id: 'safetyCompliance',
      title: 'Контроль безопасности',
      description: 'AR-напоминания о СИЗ, LOTO-процедуры, визуализация опасных зон',
      icon: <ShieldAlert className="w-6 h-6" />
    },
    {
      id: 'equipmentMaintenance',
      title: 'Обслуживание реакторов',
      description: 'Пошаговые AR-инструкции, данные о давлении/температуре в реальном времени',
      icon: <FlaskConical className="w-6 h-6" />
    },
    {
      id: 'emergencyResponse',
      title: 'Аварийное реагирование',
      description: 'AR-планы эвакуации, тепловизор для поиска людей, карты химикатов',
      icon: <AlertTriangle className="w-6 h-6" />
    },
    {
      id: 'operatorTraining',
      title: 'Обучение операторов',
      description: 'AR-симуляции запусков, остановок, отработка процедур в безопасной среде',
      icon: <FileText className="w-6 h-6" />
    }
  ],
  'Горнодобывающая': [
    {
      id: 'hazardDetection',
      title: 'Выявление опасностей',
      description: 'AR-предупреждения о токсичных газах, нестабильности пород, слепых зонах',
      icon: <AlertTriangle className="w-6 h-6" />
    },
    {
      id: 'safetyTraining',
      title: 'Обучение безопасности',
      description: 'Иммерсивная отработка эвакуаций, работы с тяжёлой техникой, аварийных ситуаций',
      icon: <HardHat className="w-6 h-6" />
    },
    {
      id: 'equipmentMaintenance',
      title: 'Ремонт горной техники',
      description: 'AR-руководства по обслуживанию экскаваторов, буровых установок, конвейеров',
      icon: <Wrench className="w-6 h-6" />
    },
    {
      id: 'siteMonitoring',
      title: 'Мониторинг разработки',
      description: 'AR-наложение геологических данных, карт месторождений, датчиков безопасности',
      icon: <Building2 className="w-6 h-6" />
    }
  ]
};

export const Step2Scenarios = () => {
  const navigate = useNavigate();
  const { companyProfile, scenarios, setScenarios, setCurrentStep } = useCalculator();

  const currentScenarios = industryScenarios[companyProfile.industry] || industryScenarios['Нефть и газ'];

  // Инициализация сценариев при первом рендере или смене отрасли
  useEffect(() => {
    const initialScenarios: Record<string, boolean> = {};
    currentScenarios.forEach((scenario) => {
      initialScenarios[scenario.id] = scenarios[scenario.id] ?? false;
    });
    setScenarios(initialScenarios);
  }, [companyProfile.industry]);

  const handleNext = () => {
    setCurrentStep(3);
    navigate('/step3');
  };

  const handleBack = () => {
    setCurrentStep(1);
    navigate('/step1');
  };

  const handleScenarioChange = (scenarioId: string, checked: boolean) => {
    setScenarios({
      ...scenarios,
      [scenarioId]: checked,
    });
  };

  return (
    <div className="bg-[#0D0F14] rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border border-gray-800">
      <h2 className="text-2xl font-bold text-white mb-2">
        Шаг 2. Выберите сценарии
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        Отрасль: <span className="text-[#1A6FD4] font-medium">{companyProfile.industry}</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {currentScenarios.map((scenario) => (
          <ScenarioCard
            key={scenario.id}
            title={scenario.title}
            description={scenario.description}
            icon={scenario.icon}
            checked={scenarios[scenario.id] || false}
            onChange={(checked) => handleScenarioChange(scenario.id, checked)}
          />
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={handleBack}
          className="px-6 py-3 bg-transparent border border-gray-600 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Назад
        </button>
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
