import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Award, Crown, Heart, Check } from 'lucide-react';

interface Program {
  id: string;
  name: string;
  slug: string;
  description: string;
  type: string;
}

interface Tier {
  id: string;
  program_id: string;
  name: string;
  amount_inr: number;
  amount_usd: number;
  benefits: string[];
}

interface SevaProgramsPageProps {
  onNavigate: (page: string) => void;
}

export default function SevaProgramsPage({ onNavigate }: SevaProgramsPageProps) {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [tiers, setTiers] = useState<{ [key: string]: Tier[] }>({});
  const [selectedCurrency, setSelectedCurrency] = useState<'INR' | 'USD'>('INR');

  useEffect(() => {
    loadPrograms();
  }, []);

  async function loadPrograms() {
    const { data: programsData } = await supabase
      .from('donation_programs')
      .select('*')
      .eq('active', true)
      .order('sort_order');

    if (programsData) {
      setPrograms(programsData);

      const tiersMap: { [key: string]: Tier[] } = {};
      for (const program of programsData) {
        const { data: tiersData } = await supabase
          .from('donation_tiers')
          .select('*')
          .eq('program_id', program.id)
          .order('sort_order');

        if (tiersData) {
          tiersMap[program.id] = tiersData;
        }
      }
      setTiers(tiersMap);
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

  const formatAmount = (amountInr: number, amountUsd: number) => {
    if (selectedCurrency === 'INR') {
      return `₹${amountInr.toLocaleString('en-IN')}`;
    }
    return `$${amountUsd.toLocaleString('en-US')}`;
  };

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Seva <span className="text-orange-600">Contribution Programs</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Join thousands of devotees in this sacred offering. Choose a seva program that resonates with your heart and become part of Abhay Tirtha's eternal legacy.
            </p>

            <div className="inline-flex bg-white rounded-full p-1 shadow-lg">
              <button
                onClick={() => setSelectedCurrency('INR')}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCurrency === 'INR'
                    ? 'bg-orange-600 text-white'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                INR (₹)
              </button>
              <button
                onClick={() => setSelectedCurrency('USD')}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCurrency === 'USD'
                    ? 'bg-orange-600 text-white'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          <div className="space-y-20">
            {programs.map((program) => (
              <div key={program.id} className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100">
                <div className={`h-2 bg-gradient-to-r ${getGradient(program.type)}`}></div>

                <div className="p-12">
                  <div className="flex items-center space-x-6 mb-8">
                    <div className={`w-20 h-20 bg-gradient-to-br ${getGradient(program.type)} rounded-2xl flex items-center justify-center text-white`}>
                      {getIcon(program.type)}
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-gray-900">{program.name}</h2>
                      <p className="text-gray-600 text-lg mt-2">{program.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tiers[program.id]?.map((tier) => (
                      <div
                        key={tier.id}
                        className="border-2 border-orange-200 rounded-2xl p-6 hover:border-orange-500 hover:shadow-xl transition-all cursor-pointer group"
                      >
                        <div className="text-center mb-6">
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                          <div className={`text-4xl font-bold bg-gradient-to-r ${getGradient(program.type)} text-transparent bg-clip-text`}>
                            {formatAmount(tier.amount_inr, tier.amount_usd)}
                          </div>
                        </div>

                        <ul className="space-y-3 mb-6">
                          {tier.benefits && tier.benefits.length > 0 ? (
                            tier.benefits.map((benefit, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm">{benefit}</span>
                              </li>
                            ))
                          ) : (
                            <>
                              <li className="flex items-start space-x-2">
                                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm">Name inscribed in Roll of Honour</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm">Receipt for 80G tax benefit</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700 text-sm">Lifetime spiritual benefits</span>
                              </li>
                            </>
                          )}
                        </ul>

                        <button
                          onClick={() => onNavigate('donate')}
                          className={`w-full bg-gradient-to-r ${getGradient(program.type)} text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transition-all transform group-hover:scale-105`}
                        >
                          Contribute Now
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                question: 'What are the spiritual benefits of contributing?',
                answer: 'Contributing to temple construction is considered one of the most auspicious activities in Vedic tradition. Your donation helps spread Krishna consciousness and provides a sacred space for countless souls to engage in devotional service for generations to come.',
              },
              {
                question: 'Will I receive a tax exemption certificate?',
                answer: 'Yes, all donations are eligible for 80G tax benefits. You will receive an official receipt immediately after your contribution, which can be used for tax deduction purposes.',
              },
              {
                question: 'Can I contribute in installments?',
                answer: 'Absolutely! We offer flexible payment plans and recurring donation options. You can choose to contribute monthly, quarterly, or at your convenience.',
              },
              {
                question: 'How will my name be displayed in the Roll of Honour?',
                answer: 'Your name (or chosen name) will be inscribed in our digital and physical Roll of Honour. You can choose to remain anonymous if preferred. Pioneer and Divine Members receive special recognition.',
              },
              {
                question: 'Are international donations accepted?',
                answer: 'Yes, we accept donations from devotees worldwide. We support multiple currencies and international payment methods including credit cards, PayPal, and wire transfers.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-orange-50 rounded-xl p-6 border border-orange-100">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
