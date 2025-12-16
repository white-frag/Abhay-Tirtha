import { Target, Heart, Sparkles, Calendar } from 'lucide-react';

export default function AboutPage() {
  const timeline = [
    { year: '2023', event: 'Project Conception & Land Acquisition', status: 'completed' },
    { year: '2024', event: 'Architectural Design & Approvals', status: 'completed' },
    { year: '2025', event: 'Foundation & Structural Work', status: 'in-progress' },
    { year: '2026', event: 'Temple Construction & Interiors', status: 'upcoming' },
    { year: '2027', event: 'Grand Opening & Consecration', status: 'upcoming' },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-orange-600">Abhay Tirtha</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A sacred mission to build a magnificent temple complex in Kolkata, honoring the divine legacy of Srila Prabhupada
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-orange-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To create a world-class spiritual destination that serves as a beacon of Krishna consciousness, attracting millions of souls seeking spiritual enlightenment and divine connection.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl border border-orange-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white mb-6">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To build a magnificent temple complex that honors Srila Prabhupada's legacy, provides comprehensive spiritual programs, and serves the community through devotional activities and prasadam distribution.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl border border-orange-100">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
              <p className="text-gray-600 leading-relaxed">
                Devotion, service, transparency, and inclusivity form the foundation of Abhay Tirtha. We believe in creating a sacred space where everyone feels welcome to experience divine love.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why <span className="text-orange-600">Abhay Tirtha?</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Sacred Heritage</h4>
                    <p className="text-gray-600">
                      Kolkata holds profound significance in Srila Prabhupada's life. It was here that he spent his youth, received spiritual guidance from his guru, and developed the vision that would transform millions of lives worldwide.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Architectural Marvel</h4>
                    <p className="text-gray-600">
                      The temple will feature stunning architecture that blends traditional Vedic design with modern engineering, creating a timeless monument that inspires awe and devotion for generations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Community Impact</h4>
                    <p className="text-gray-600">
                      Beyond worship, Abhay Tirtha will serve as a vibrant community center offering spiritual education, cultural programs, prasadam distribution, and a sanctuary for spiritual seekers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Global Significance</h4>
                    <p className="text-gray-600">
                      This temple will become a major pilgrimage destination, attracting devotees from around the world and serving as a powerful center for spreading Krishna consciousness.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-orange-200 to-orange-300 rounded-2xl flex items-center justify-center shadow-2xl">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-orange-600 text-6xl">🏛️</span>
                  </div>
                  <p className="text-orange-900 font-semibold text-lg">
                    Architectural Concept
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-orange-900 via-orange-800 to-orange-900 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-orange-800/50 px-4 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5 text-orange-200" />
              <span className="text-orange-200 font-semibold">Project Timeline</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Journey to Completion
            </h2>
            <p className="text-xl text-orange-100">
              A carefully planned roadmap to bring Abhay Tirtha to life
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-orange-700"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-orange-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-700">
                      <div className="text-orange-300 font-bold text-2xl mb-2">{item.year}</div>
                      <div className="text-white font-semibold text-lg mb-2">{item.event}</div>
                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        item.status === 'completed' ? 'bg-green-500/20 text-green-300' :
                        item.status === 'in-progress' ? 'bg-orange-500/20 text-orange-300' :
                        'bg-gray-500/20 text-gray-300'
                      }`}>
                        {item.status === 'completed' ? 'Completed' :
                         item.status === 'in-progress' ? 'In Progress' :
                         'Upcoming'}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      item.status === 'completed' ? 'bg-green-500' :
                      item.status === 'in-progress' ? 'bg-orange-500' :
                      'bg-gray-500'
                    } border-4 border-orange-900`}>
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                  </div>

                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Srila Prabhupada's Connection with Kolkata
          </h2>
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada, the founder-acharya of ISKCON, had deep roots in Kolkata. Born in 1896, he spent much of his early life in this vibrant city, which shaped his spiritual journey.
            </p>
            <p>
              It was in Kolkata where he first met his spiritual master, Srila Bhaktisiddhanta Sarasvati Thakura, who planted the seed of a worldwide mission in his heart. The instruction to spread Krishna consciousness in the English language, given during their first meeting in 1922, would eventually lead to the transformation of millions of lives across the globe.
            </p>
            <p>
              Abhay Tirtha stands as a fitting tribute to Srila Prabhupada's legacy, a place where his teachings will continue to inspire and guide future generations in their spiritual journey back to Godhead.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
