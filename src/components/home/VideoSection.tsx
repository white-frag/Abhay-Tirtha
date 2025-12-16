import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <div className="bg-gradient-to-br from-orange-900 via-orange-800 to-orange-900 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Hear from Our Leaders
          </h2>
          <p className="text-xl text-orange-100">
            Watch messages from senior ISKCON leaders about the vision of Abhay Tirtha
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <div className="aspect-video bg-gradient-to-br from-orange-700 to-orange-800 flex items-center justify-center relative group cursor-pointer">
            <div className="absolute inset-0 bg-black/20"></div>

            <div className="relative z-10 text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 transform transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-50">
                <Play className="w-12 h-12 text-orange-600 ml-1" />
              </div>
              <p className="text-white text-lg font-semibold">
                Click to Watch Vision Video
              </p>
            </div>

            <div className="absolute inset-0 border-4 border-white/20 rounded-2xl"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            {
              title: 'Message from GBC',
              duration: '5:32',
            },
            {
              title: 'Temple Architecture',
              duration: '8:15',
            },
            {
              title: "Srila Prabhupada's Kolkata",
              duration: '6:45',
            },
          ].map((video, index) => (
            <div
              key={index}
              className="bg-orange-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-700 hover:bg-orange-800/70 transition-all cursor-pointer group"
            >
              <div className="aspect-video bg-orange-700/50 rounded-lg mb-4 flex items-center justify-center">
                <Play className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-white font-semibold mb-2">{video.title}</h3>
              <p className="text-orange-200 text-sm">{video.duration}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
