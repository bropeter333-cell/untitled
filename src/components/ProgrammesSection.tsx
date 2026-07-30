import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Programme } from '../types';
import { api } from '../services/api';
import { BookOpen, Clock, CheckCircle2, ChevronRight, GraduationCap } from 'lucide-react';

export const ProgrammesSection: React.FC = () => {
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    api.getProgrammes().then(setProgrammes).catch(console.error);
  }, []);

  const filtered = filter === 'all' ? programmes : programmes.filter((p) => p.degreeType === filter);

  return (
    <section className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>ACADEMIC OFFERINGS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
            4-Year Bachelor of Education (B.Ed) Programmes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Accredited by Ghana Tertiary Education Commission (GTEC) and affiliated to the University of Ghana, Legon.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center items-center gap-2 pt-4">
            {['all', 'B.Ed', 'Diploma'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  filter === tab
                    ? 'bg-teal-700 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tab === 'all' ? 'All Degree Programmes' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Programme Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((prg) => (
            <div
              key={prg.id}
              className="bg-slate-50 dark:bg-slate-800/80 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:border-teal-500/50 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-300 font-extrabold text-xs px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
                    {prg.degreeType} Degree
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    {prg.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
                  {prg.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {prg.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Entry Requirements Summary:
                  </p>
                  <ul className="space-y-1.5">
                    {prg.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-4 flex items-center justify-between">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-amber-400 hover:underline"
                >
                  <span>Apply Online</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <span className="text-[11px] text-slate-400 font-medium">METCO Campus, Akyem Asene</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
