import React from 'react';
import { ProgrammesSection } from '../components/ProgrammesSection';
import { BookOpen, Award, CheckCircle2, Shield } from 'lucide-react';

export const AcademicsPage: React.FC = () => {
  return (
    <div className="py-12 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950">
          ACADEMIC EXCELLENCE
        </span>
        <h1 className="text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
          Academics & Teacher Education Curricula
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Explore our GTEC-accredited 4-year degree programmes designed to prepare leaders in Ghanaian basic education.
        </p>
      </div>

      <ProgrammesSection />

      {/* Academic Regulations & Affiliations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 space-y-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-400" />
            <div>
              <h3 className="text-xl font-bold font-serif">University of Ghana Affiliation & Assessment</h3>
              <p className="text-xs text-teal-300">Monitored by the Institute of Education, Legon</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Modular Semester System with Continuous Assessment (40%) and End-of-Semester Exams (60%).</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Full-Year Macro-Teaching Internship Practicum in public basic schools during Level 400.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
