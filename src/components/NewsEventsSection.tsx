import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { NewsArticle, EventItem } from '../types';
import { api } from '../services/api';
import { Newspaper, Calendar, Clock, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export const NewsEventsSection: React.FC = () => {
  const [newsList, setNewsList] = useState<NewsArticle[]>([]);
  const [eventsList, setEventsList] = useState<EventItem[]>([]);

  useEffect(() => {
    Promise.all([api.getNews(), api.getEvents()])
      .then(([newsData, eventsData]) => {
        setNewsList(newsData.slice(0, 3));
        setEventsList(eventsData.slice(0, 3));
      })
      .catch(console.error);
  }, []);

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>STAY INFORMED</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
              Latest News & Upcoming Events
            </h2>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 dark:text-amber-400 hover:underline"
          >
            <span>View All News & Events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* News Articles Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Newspaper className="w-5 h-5 text-teal-600 dark:text-amber-400" />
              <span>Campus News & Highlights</span>
            </h3>

            <div className="space-y-6">
              {newsList.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row gap-5"
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full sm:w-44 h-36 object-cover rounded-xl shrink-0"
                    />
                  )}
                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-1">
                        <span className="bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 px-2.5 py-0.5 rounded-full font-semibold">
                          {item.category}
                        </span>
                        <span>{item.date}</span>
                      </div>
                      <h4 className="font-bold text-base font-serif text-slate-900 dark:text-white line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1">
                        {item.summary}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">By {item.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Events Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <Calendar className="w-5 h-5 text-amber-500" />
              <span>Upcoming Events Calendar</span>
            </h3>

            <div className="space-y-4">
              {eventsList.map((evt) => (
                <div
                  key={evt.id}
                  className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 hover:border-amber-400/50 transition"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <span className="bg-amber-50 dark:bg-amber-950/80 px-2.5 py-0.5 rounded-md">
                      {evt.category}
                    </span>
                    <span>{evt.date}</span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 dark:text-white font-serif">
                    {evt.title}
                  </h4>

                  <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>{evt.time}</span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{evt.venue}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
