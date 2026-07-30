import React from 'react';
import { GraduationCap, Award, Calendar, CheckCircle2 } from 'lucide-react';

export const GraduationPage: React.FC = () => {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950">
          NATIONAL CONGREGATION
        </span>
        <h1 className="text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
          Graduation & Alumni Ceremonies
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Celebrating the academic achievements of newly qualified Bachelor of Education teacher trainees at Akyem Asene Aboabo.
        </p>
      </div>

      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="/src/assets/images/metco_graduation_ceremony_1785403117384.jpg"
          alt="METCO Graduation Ceremony"
          referrerPolicy="no-referrer"
          className="w-full h-[420px] object-cover brightness-[0.8]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex flex-col justify-end p-8 text-white space-y-2">
          <span className="bg-amber-500 text-slate-950 font-extrabold text-xs px-3 py-1 rounded-full w-max">
            18th Congregation Ceremony
          </span>
          <h2 className="text-3xl font-bold font-serif">Congratulations to the Class of 2026</h2>
          <p className="text-sm text-slate-200">Over 650 teachers awarded degrees affiliated to University of Ghana.</p>
        </div>
      </div>
    </div>
  );
};
