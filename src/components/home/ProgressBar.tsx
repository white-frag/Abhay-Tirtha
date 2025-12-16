import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useLanguage } from '../../contexts/LanguageContext';
import { TrendingUp } from 'lucide-react';

export default function ProgressBar() {
  const { t } = useLanguage();
  const [fundsRaised, setFundsRaised] = useState(25000000);
  const [target, setTarget] = useState(50000000);

  useEffect(() => {
    loadProgress();
  }, []);

  async function loadProgress() {
    const { data: settings } = await supabase
      .from('site_settings')
      .select('key, value')
      .in('key', ['funds_raised', 'fundraising_goal']);

    if (settings) {
      const raisedSetting = settings.find((s) => s.key === 'funds_raised');
      const goalSetting = settings.find((s) => s.key === 'fundraising_goal');

      // Only apply values from the database when they are present and greater than zero.
      // This avoids overwriting demo values (e.g. during development) when DB has 0.
      if (raisedSetting && raisedSetting.value?.amount > 0) {
        setFundsRaised(raisedSetting.value.amount);
      }
      if (goalSetting && goalSetting.value?.amount > 0) {
        setTarget(goalSetting.value.amount);
      }
    }
  }

  const percentage = Math.min((fundsRaised / target) * 100, 100);

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    }
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 shadow-xl border border-orange-100">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <TrendingUp className="w-8 h-8 text-orange-600" />
            <h2 className="text-3xl font-bold text-gray-900">Campaign Progress</h2>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm text-gray-600 mb-1">{t('fundsRaised')}</p>
                <p className="text-3xl font-bold text-orange-600">{formatCurrency(fundsRaised)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 mb-1">{t('target')}</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(target)}</p>
              </div>
            </div>

            <div className="relative">
              <div className="h-6 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${percentage}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-orange-600 text-white px-4 py-2 rounded-full text-base font-semibold shadow-2xl">
                {percentage.toFixed(1)}%
              </div>
            </div>

            <div className="flex justify-center pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600">Donors Contributing</p>
                <p className="text-2xl font-bold text-orange-600">1,234</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
