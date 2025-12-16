import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Calendar, Image as ImageIcon, Video } from 'lucide-react';

interface ConstructionUpdate {
  id: string;
  title: string;
  description: string;
  update_date: string;
  media_urls: Array<{ url: string; type: 'image' | 'video' }>;
  milestone: string;
}

interface Donor {
  full_name: string;
}

export default function ProgressPage() {
  const [updates, setUpdates] = useState<ConstructionUpdate[]>([]);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [selectedMilestone, setSelectedMilestone] = useState<string>('all');

  useEffect(() => {
    loadUpdates();
    loadDonors();
  }, [selectedMilestone]);

  async function loadUpdates() {
    let query = supabase
      .from('construction_updates')
      .select('*')
      .eq('published', true)
      .order('update_date', { ascending: false });

    if (selectedMilestone !== 'all') {
      query = query.eq('milestone', selectedMilestone);
    }

    const { data } = await query;

    if (data) {
      setUpdates(data);
    }
  }

  async function loadDonors() {
    const { data } = await supabase
      .from('donors')
      .select('full_name')
      .eq('is_anonymous', false)
      .order('created_at', { ascending: false })
      .limit(50);

    if (data) {
      setDonors(data);
    }
  }

  const milestones = [
    { value: 'all', label: 'All Updates' },
    { value: 'Foundation', label: 'Foundation' },
    { value: 'Structure', label: 'Structure' },
    { value: 'Interiors', label: 'Interiors' },
    { value: 'Finishing', label: 'Finishing' },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Construction <span className="text-orange-600">Progress</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Follow the journey of Abhay Tirtha from foundation to completion. Transparency is our commitment to you.
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white rounded-full p-1 shadow-lg flex-wrap">
              {milestones.map((milestone) => (
                <button
                  key={milestone.value}
                  onClick={() => setSelectedMilestone(milestone.value)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    selectedMilestone === milestone.value
                      ? 'bg-orange-600 text-white'
                      : 'text-gray-600 hover:text-orange-600'
                  }`}
                >
                  {milestone.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {updates.length > 0 ? (
              updates.map((update) => (
                <div key={update.id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-orange-100">
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                          {update.milestone}
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900">{update.title}</h2>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-500">
                        <Calendar className="w-5 h-5" />
                        <span>{new Date(update.update_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed mb-6">{update.description}</p>

                    {update.media_urls && update.media_urls.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {update.media_urls.map((media, index) => (
                          <div key={index} className="aspect-video bg-gradient-to-br from-orange-200 to-orange-300 rounded-xl flex items-center justify-center">
                            {media.type === 'image' ? (
                              <ImageIcon className="w-12 h-12 text-orange-700" />
                            ) : (
                              <Video className="w-12 h-12 text-orange-700" />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center shadow-xl border border-orange-100">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-12 h-12 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No updates yet</h3>
                <p className="text-gray-600">Construction updates will appear here as the project progresses.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-orange-900 via-orange-800 to-orange-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Roll of Honour
            </h2>
            <p className="text-xl text-orange-100">
              Honoring our generous donors who are making Abhay Tirtha a reality
            </p>
          </div>

          {donors.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {donors.map((donor, index) => (
                <div
                  key={index}
                  className="bg-orange-800/50 backdrop-blur-sm rounded-xl p-6 text-center border border-orange-700 hover:bg-orange-800/70 transition-all"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-2xl font-bold">{donor.full_name.charAt(0)}</span>
                  </div>
                  <p className="text-white font-semibold">{donor.full_name}</p>
                  <p className="text-orange-200 text-sm">Generous Donor</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <p className="text-orange-200 text-lg">Donor names will appear here once contributions are made.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
