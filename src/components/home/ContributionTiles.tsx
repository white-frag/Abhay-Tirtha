import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useLanguage } from '../../contexts/LanguageContext';
import { Award, Crown, Heart, ArrowRight } from 'lucide-react';

interface Program {
  id: string;
  name: string;
  slug: string;
  description: string;
  type: string;
}

interface ContributionTilesProps {
  onProgramClick: (programId: string) => void;
}

export default function ContributionTiles({ onProgramClick }: ContributionTilesProps) {
  const { t } = useLanguage();
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    loadPrograms();
  }, []);

  async function loadPrograms() {
    const { data } = await supabase
      .from('donation_programs')
      .select('*')
      .eq('active', true)
      .order('sort_order');

    if (data) {
      setPrograms(data);
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'pioneer':
        return <Award className="w-12 h-12" />;
      case 'divine':
        return <Crown className="w-12 h-12" />;
      case 'sevak':
        return <Heart className="w-12 h-12" />;
      default:
        return <Heart className="w-12 h-12" />;
    }
  };

  const getGradient = (type: string) => {
    switch (type) {
      case 'pioneer':
        return 'from-orange-500 to-orange-600';
      case 'divine':
        return 'from-amber-500 to-orange-500';
      case 'sevak':
        return 'from-orange-600 to-red-500';
      default:
        return 'from-orange-500 to-orange-600';
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-orange-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('quickContribution')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Participate in this sacred offering through our specially designed seva programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div
              key={program.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group"
              onClick={() => onProgramClick(program.slug)}
            >
              <div className={`h-3 bg-gradient-to-r ${getGradient(program.type)}`}></div>

              <div className="p-8">
                <div className={`w-20 h-20 bg-gradient-to-br ${getGradient(program.type)} rounded-2xl flex items-center justify-center text-white mb-6 transform transition-transform group-hover:rotate-6`}>
                  {getIcon(program.type)}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {program.name}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed min-h-[4rem]">
                  {program.description}
                </p>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-3 rounded-full font-semibold hover:from-orange-600 hover:to-orange-700 transition-all flex items-center justify-center space-x-2">
                    <span>{t('contribute')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button className="px-4 py-3 border-2 border-orange-600 text-orange-600 rounded-full font-semibold hover:bg-orange-50 transition-all">
                    {t('knowMore')}
                  </button>
                </div>
              </div>

              <div className={`h-1 bg-gradient-to-r ${getGradient(program.type)} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
