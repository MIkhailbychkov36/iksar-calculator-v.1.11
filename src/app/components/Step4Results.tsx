import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCalculator } from '../context/CalculatorContext';
import { calculateROI } from '../utils/calculations';
import { Clock, TrendingDown, Users, Calendar, ArrowLeft } from 'lucide-react';

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  accent?: boolean;
}

const MetricCard = ({ icon, title, value, subtitle, accent }: MetricCardProps) => (
  <div className={`rounded-xl p-6 border-2 ${accent ? 'bg-[#1A6FD4]/10 border-[#1A6FD4]' : 'bg-[#1a1d2e] border-[#1A6FD4]'}`}>
    <div className="flex items-center gap-3 mb-4">
      <div className="text-[#1A6FD4]">{icon}</div>
      <h3 className="text-sm text-gray-400">{title}</h3>
    </div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <p className="text-sm text-gray-500">{subtitle}</p>
  </div>
);

const CTAForm = () => {
  const [formData, setFormData] = useState({ name: '', company: '', contact: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-white rounded-xl p-6 text-center space-y-3">
        <div className="text-4xl">✅</div>
        <p className="font-semibold text-gray-900">Заявка отправлена!</p>
        <p className="text-sm text-gray-500">Свяжемся с вами в течение 1 рабочего дня.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 space-y-4">
      <input
        type="text" placeholder="Ваше имя"
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
        required
        className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
      />
      <input
        type="text" placeholder="Компания"
        value={formData.company}
        onChange={e => setFormData({ ...formData, company: e.target.value })}
        required
        className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
      />
      <input
        type="text" placeholder="Email или телефон"
        value={formData.contact}
        onChange={e => setFormData({ ...formData, contact: e.target.value })}
        required
        className="w-full h-12 px-4 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-[#1A6FD4] focus:border-transparent outline-none"
      />
      <button
        onClick={handleSubmit}
        className="w-full h-12 bg-[#1A6FD4] text-white rounded-lg hover:bg-[#1558b0] transition-colors font-medium"
      >
        Получить детальный расчёт →
      </button>
      <p className="text-xs text-gray-500 text-center">
        Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
      </p>
    </div>
  );
};

export const Step4Results = () => {
  const navigate = useNavigate();
  const { companyProfile, scenarios, generalParameters, scenarioParameters, setCurrentStep } = useCalculator();
  const results = calculateROI(companyProfile, scenarios, generalParameters, scenarioParameters);

  const fmt = (n: number) => n.toLocaleString('ru-RU');

  const tableRows = [
    {
      label: 'Экономия на оформлении документов',
      hint: 'Сокращение времени на 75% благодаря цифровым формам и автозаполнению',
      saving: results.breakdownTable.documentationSavings,
    },
    {
      label: 'Снижение потерь от ошибок',
      hint: 'Снижение % ошибок на 85% за счёт валидации данных в реальном времени',
      saving: results.breakdownTable.errorReductionSavings,
    },
    {
      label: 'Экономия на поиске информации',
      hint: 'Сокращение времени поиска на 65% — инструкции и регламенты в AR',
      saving: results.breakdownTable.searchTimeSavings,
    },
    {
      label: 'Снижение повторных операций',
      hint: 'Снижение на 70% за счёт пошагового контроля выполнения',
      saving: results.breakdownTable.retrySavings,
    },
    {
      label: 'Оптимизация численности на операцию',
      hint: 'ИКСАР позволяет сократить число сотрудников на выезде с 2 до 1',
      saving: results.breakdownTable.staffOptimizationSavings,
    },
  ].filter(r => r.saving > 0);

  return (
    <div className="space-y-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-2 text-center">Ваш расчёт готов</h2>
        <p className="text-gray-400 text-center mb-10">
          {companyProfile.industry} · {companyProfile.numberOfSites} объектов · {companyProfile.costPerHour.toLocaleString('ru-RU')} ₽/час
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <MetricCard
            icon={<Clock className="w-6 h-6" />}
            title="Экономия чел/часов в год"
            value={`${fmt(results.totalHoursSaved)} ч`}
            subtitle="по всем объектам"
            accent
          />
          <MetricCard
            icon={<TrendingDown className="w-6 h-6" />}
            title="Прямая экономия ФОТ"
            value={`${fmt(results.totalCostSaved)} ₽`}
            subtitle="в год"
            accent
          />
          <MetricCard
            icon={<Users className="w-6 h-6" />}
            title="Высвобождение FTE"
            value={results.fteReleased.toString()}
            subtitle="штатных единиц"
          />
          <MetricCard
            icon={<Calendar className="w-6 h-6" />}
            title="Срок окупаемости"
            value={`${results.paybackMonths} мес`}
            subtitle="при стоимости проекта ~30% от годового эффекта"
          />
        </div>

        {/* Таблица эффектов */}
        <div className="bg-[#1a1d2e] rounded-xl overflow-hidden mb-8">
          <h3 className="text-xl font-bold text-white p-6 border-b border-gray-700">
            Детализация эффектов
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#14161f] text-gray-400 text-sm">
                  <th className="text-left p-4 font-medium">Эффект</th>
                  <th className="text-right p-4 font-medium">Экономия, ₽/год</th>
                  <th className="text-right p-4 font-medium">% от итого</th>
                </tr>
              </thead>
              <tbody className="text-white">
                {tableRows.map((row, i) => (
                  <tr key={i} className={`border-t border-gray-800 ${i % 2 === 1 ? 'bg-[#14161f]/50' : ''}`}>
                    <td className="p-4">
                      <div className="font-medium">{row.label}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{row.hint}</div>
                    </td>
                    <td className="p-4 text-right text-green-400 font-semibold">{fmt(row.saving)} ₽</td>
                    <td className="p-4 text-right text-gray-400">
                      {results.totalCostSaved > 0
                        ? Math.round((row.saving / results.totalCostSaved) * 100)
                        : 0}%
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-[#1A6FD4] bg-[#1A6FD4]/10">
                  <td className="p-4 font-bold">Итого</td>
                  <td className="p-4 text-right font-bold text-green-400">{fmt(results.totalCostSaved)} ₽</td>
                  <td className="p-4 text-right font-bold text-white">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Кнопка назад */}
        <div className="flex justify-start mb-4">
          <button
            onClick={() => { setCurrentStep(3); navigate('/step3'); }}
            className="px-6 py-3 bg-transparent border border-gray-600 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Изменить параметры
          </button>
        </div>
      </div>

      {/* CTA блок */}
      <div className="bg-gradient-to-r from-[#1A6FD4] to-[#0D4A8F] rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Хотите детальный расчёт под ваш проект?
            </h2>
            <p className="text-gray-200 mb-6">
              Наши эксперты уточнят параметры и подготовят персональное коммерческое предложение
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white"><span className="text-green-400">✓</span><span>Бесплатно</span></div>
              <div className="flex items-center gap-2 text-white"><span className="text-green-400">✓</span><span>Ответим в течение 1 рабочего дня</span></div>
            </div>
          </div>
          <CTAForm />
        </div>
      </div>
    </div>
  );
};
