import React from 'react';
import { Users, GraduationCap, Award, BookOpen, Building2 } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: Users,
      value: '2,500+',
      label: 'Student Teacher Trainees',
      description: 'Enrolled in B.Ed degree programmes',
    },
    {
      icon: GraduationCap,
      value: '120+',
      label: 'Expert Academic Faculty',
      description: 'Ph.D & M.Phil qualified lecturers',
    },
    {
      icon: Award,
      value: '100%',
      label: 'GTEC & UG Accredited',
      description: 'Affiliated to University of Ghana',
    },
    {
      icon: Building2,
      value: '75+ Years',
      label: 'Educational Legacy',
      description: 'Nurturing educators since 1952',
    },
  ];

  return (
    <section className="py-12 bg-teal-900 text-white relative z-20 -mt-8 max-w-7xl mx-auto rounded-2xl shadow-2xl px-6 sm:px-10 border border-teal-800">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-teal-800/80">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="pt-4 sm:pt-0 sm:px-4 text-center sm:text-left space-y-2">
              <div className="w-12 h-12 rounded-xl bg-teal-800/60 border border-teal-700 flex items-center justify-center text-amber-300 mx-auto sm:mx-0 shadow-inner">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-extrabold font-serif text-amber-300 tracking-tight">
                {item.value}
              </h3>
              <p className="text-base font-bold text-white leading-snug">{item.label}</p>
              <p className="text-xs text-teal-200">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
