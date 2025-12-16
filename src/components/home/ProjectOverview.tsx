import { useLanguage } from '../../contexts/LanguageContext';
import { Building2, Users, Calendar, MapPin } from 'lucide-react';

export default function ProjectOverview() {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'World-Class Temple',
      description: 'A magnificent architectural marvel combining traditional and modern design',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Community Space',
      description: 'Spaces for kirtan, lectures, prasadam distribution, and spiritual programs',
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Year-Round Festivals',
      description: 'Celebrating Krishna consciousness through grand festivals and events',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Sacred Location',
      description: 'Situated in Kolkata, a city deeply connected to Srila Prabhupada',
    },
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              {t('projectOverview')}
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Building a Monument of <span className="text-orange-600">Devotion</span>
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
              <p>
                Abhay Tirtha is a sacred project envisioned to create a grand temple complex in Kolkata, dedicated to Srila Prabhupada and Lord Krishna. This monumental offering will serve as a beacon of spiritual light for generations to come.
              </p>
              <p>
                Kolkata holds a special place in Srila Prabhupada's life. It was here that he spent his formative years, received spiritual guidance, and developed the vision that would eventually spread Krishna consciousness around the world.
              </p>
              <p>
                By contributing to Abhay Tirtha, you become part of a historic mission to honor Srila Prabhupada's legacy and provide a magnificent temple where thousands can experience the joy of devotional service.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl border border-orange-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white mb-4">
                  {highlight.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
