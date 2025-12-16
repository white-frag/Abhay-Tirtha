import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Image as ImageIcon, Video, Filter } from 'lucide-react';

interface Media {
  id: string;
  title: string;
  description: string;
  media_url: string;
  media_type: 'image' | 'video';
  category: string;
  thumbnail_url: string;
  upload_date: string;
}

export default function GalleryPage() {
  const [mediaItems, setMediaItems] = useState<Media[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);

  useEffect(() => {
    loadMedia();
  }, [selectedCategory]);

  async function loadMedia() {
    let query = supabase
      .from('media_gallery')
      .select('*')
      .eq('published', true)
      .order('upload_date', { ascending: false });

    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }

    const { data } = await query;

    if (data) {
      setMediaItems(data);
    }
  }

  const categories = [
    { value: 'all', label: 'All Media' },
    { value: 'temple_renders', label: 'Temple Renders' },
    { value: 'construction', label: 'Construction' },
    { value: 'events', label: 'Events' },
    { value: 'ceremonies', label: 'Ceremonies' },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Media <span className="text-orange-600">Gallery</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore images and videos documenting the journey of Abhay Tirtha
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center bg-white rounded-full p-1 shadow-lg flex-wrap">
              <Filter className="w-5 h-5 text-gray-400 mx-3" />
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    selectedCategory === category.value
                      ? 'bg-orange-600 text-white'
                      : 'text-gray-600 hover:text-orange-600'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {mediaItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mediaItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedMedia(item)}
                  className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-orange-100"
                >
                  <div className="aspect-video bg-gradient-to-br from-orange-200 to-orange-300 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {item.media_type === 'image' ? (
                        <ImageIcon className="w-16 h-16 text-orange-700" />
                      ) : (
                        <Video className="w-16 h-16 text-orange-700" />
                      )}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white font-semibold text-sm">Click to view</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                    {item.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(item.upload_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center shadow-xl border border-orange-100">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="w-12 h-12 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No media yet</h3>
              <p className="text-gray-600">Photos and videos will appear here soon.</p>
            </div>
          )}
        </div>
      </div>

      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center">
              {selectedMedia.media_type === 'image' ? (
                <ImageIcon className="w-24 h-24 text-orange-700" />
              ) : (
                <Video className="w-24 h-24 text-orange-700" />
              )}
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedMedia.title}</h2>
              <p className="text-gray-600 mb-4">{selectedMedia.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full font-semibold">
                  {selectedMedia.category.replace('_', ' ')}
                </span>
                <span>{new Date(selectedMedia.upload_date).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
