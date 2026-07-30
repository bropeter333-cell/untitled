import React, { useState, useEffect } from 'react';
import { GalleryItem } from '../types';
import { api } from '../services/api';
import { Image as ImageIcon, Video, X, Play, ZoomIn, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [activeMedia, setActiveMedia] = useState<GalleryItem | null>(null);

  useEffect(() => {
    api.getGallery().then(setItems).catch(console.error);
  }, []);

  const categories = ['All', 'Campus Life', 'Graduation', 'Co-Curricular', 'Academics', 'Culture'];

  const filtered = activeTab === 'All' ? items : items.filter((i) => i.category === activeTab);

  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>CAMPUS VISUAL LIFE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
            METCO Life in Photos & Videos
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Capturing academic milestones, vibrant culture, cadet drills, and campus heritage at Akyem Asene Aboabo.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === cat
                    ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveMedia(item)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md bg-slate-950 aspect-video border border-slate-200 dark:border-slate-800"
            >
              <img
                src={item.type === 'video' ? item.thumbnailUrl || item.url : item.url}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-4 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="bg-teal-800/80 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    {item.category}
                  </span>
                  {item.type === 'video' ? (
                    <Play className="w-5 h-5 text-amber-400 fill-current" />
                  ) : (
                    <ZoomIn className="w-4 h-4 text-white opacity-80 group-hover:opacity-100" />
                  )}
                </div>
                <h4 className="font-bold text-sm font-serif line-clamp-1">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeMedia && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 space-y-4 p-4 sm:p-6">
            <button
              onClick={() => setActiveMedia(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            {activeMedia.type === 'video' ? (
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
                <iframe
                  src={activeMedia.url}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title={activeMedia.title}
                />
              </div>
            ) : (
              <div className="max-h-[70vh] flex justify-center bg-black rounded-2xl overflow-hidden">
                <img
                  src={activeMedia.url}
                  alt={activeMedia.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] object-contain"
                />
              </div>
            )}

            <div className="space-y-1">
              <span className="text-amber-400 text-xs font-bold uppercase">{activeMedia.category}</span>
              <h3 className="text-lg font-bold text-white font-serif">{activeMedia.title}</h3>
              <p className="text-xs text-slate-400">{activeMedia.date}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
