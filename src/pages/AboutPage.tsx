import React from 'react';
import { Shield, BookOpen, Compass, Award, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-16 space-y-16">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950">
          ESTABLISHED 1952
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold font-serif text-slate-900 dark:text-white">
          About Methodist College of Education (METCO)
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Located at Akyem Asene Aboabo in the Eastern Region of Ghana, METCO has been a cornerstone of teacher education, academic excellence, and Christian moral leadership for over 70 years.
        </p>
      </section>

      {/* History & Founding */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 dark:text-white">
              Our Rich Legacy & Growth
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Founded under the auspices of the Methodist Church Ghana, Methodist College of Education was established to produce dedicated, patriotic, and disciplined teachers for basic schools across Ghana.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Over the decades, the college has evolved from granting 2-Year Certificate 'A' qualifications to offering 3-Year Diploma in Basic Education, and currently 4-Year Bachelor of Education (B.Ed.) degree programmes fully accredited by the Ghana Tertiary Education Commission (GTEC) and affiliated to the University of Ghana.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800">
            <img
              src="/src/assets/images/metco_hero_campus_1785403089673.jpg"
              alt="METCO Campus Heritage"
              referrerPolicy="no-referrer"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-center text-amber-300">
            Institutional Pillars & Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-800 border border-slate-700 space-y-2">
              <Shield className="w-8 h-8 text-amber-400" />
              <h3 className="font-bold text-lg font-serif">Christian Character</h3>
              <p className="text-xs text-slate-300">Imparting strong ethical principles, integrity, and humility in accordance with Wesleyan heritage.</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-800 border border-slate-700 space-y-2">
              <BookOpen className="w-8 h-8 text-emerald-400" />
              <h3 className="font-bold text-lg font-serif">Academic Excellence</h3>
              <p className="text-xs text-slate-300">Fostering critical thinking, practical research, and modern STEM pedagogical skills.</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-800 border border-slate-700 space-y-2">
              <Compass className="w-8 h-8 text-cyan-400" />
              <h3 className="font-bold text-lg font-serif">Community Service</h3>
              <p className="text-xs text-slate-300">Serving the educational needs of the Birim Central Municipality and rural Ghanaian schools.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
