import { useLanguage } from '../../contexts/LanguageContext';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onDonate: () => void;
}

export default function HeroSection({ onDonate }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <div className="relative bg-gradient-to-br from-orange-50 via-white to-orange-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold">
              Sacred Project of ISKCON Newtown
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Abhay <span className="text-orange-600">Tirtha</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed">
              {t('heroTagline')}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Join us in building a magnificent temple complex in Kolkata, a sacred space dedicated to the glory of Srila Prabhupada and the service of Lord Krishna.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onDonate}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>{t('donateNow')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                className="border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-50 transition-all"
              >
                Watch Vision Video
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-orange-600 text-6xl">🕉️</span>
                  </div>
                  <p className="text-orange-900 font-semibold text-lg">
                    Temple 3D Render
                  </p>
                  <p className="text-orange-800 text-sm mt-2">
                    Coming Soon
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full opacity-20 blur-3xl"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
