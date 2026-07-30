import React from 'react';
import { Quote, CheckCircle2, Shield, HeartHandshake, Compass } from 'lucide-react';

export const PrincipalWelcome: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Principal Photo Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img
                src="/src/assets/images/metco_principal_portrait_1785403102510.jpg"
                alt="METCO Principal Rev. Dr. Emmanuel Boakye"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="bg-amber-500 text-slate-950 font-extrabold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md w-max mb-1">
                  COLLEGE PRINCIPAL
                </span>
                <h3 className="text-xl font-bold font-serif">Rev. Dr. Emmanuel Boakye</h3>
                <p className="text-xs text-teal-300 font-medium">Principal, Methodist College of Education</p>
              </div>
            </div>

            {/* Floating Ghana Badge */}
            <div className="absolute -bottom-6 -right-4 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 max-w-[220px] hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-lg">
                  🇬🇭
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Akyem Asene Aboabo</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Eastern Region, Ghana</p>
                </div>
              </div>
            </div>
          </div>

          {/* Principal Message Text & Core Values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-amber-400 uppercase tracking-widest">
                <Compass className="w-4 h-4" />
                <span>WELCOME TO METCO GHANA</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900 dark:text-white leading-tight">
                Principal's Message to Prospective Trainees & Scholars
              </h2>
            </div>

            <div className="relative pl-6 border-l-4 border-amber-500 space-y-3">
              <Quote className="w-8 h-8 text-amber-500/30 absolute -top-3 -left-4" />
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "On behalf of the College Council, Academic Board, Staff, and Students, I warmly welcome you to Methodist College of Education (METCO) at Akyem Asene Aboabo. We are committed to nurturing disciplined, highly skilled, and compassionate teacher trainees equipped to transform basic education across Ghana and beyond."
              </p>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Our 4-year Bachelor of Education (B.Ed) degree curricula integrate rigorous academic mastery, modern ICT pedagogies, practical classroom internship, and sound moral values rooted in Wesleyan Christian traditions.
            </p>

            {/* Mission, Vision & Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                <h4 className="font-bold text-sm text-teal-700 dark:text-amber-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" />
                  <span>Our Vision</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  To be a world-class center of excellence for teacher education and innovation in Africa.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                <h4 className="font-bold text-sm text-teal-700 dark:text-amber-300 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Our Mission</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Providing holistic quality teacher education, research, and community service.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                <h4 className="font-bold text-sm text-teal-700 dark:text-amber-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Core Values</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Integrity, Discipline, Academic Excellence, and Servant Leadership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
