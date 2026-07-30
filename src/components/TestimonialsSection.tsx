import React from 'react';
import { Quote, Star } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Deborah Akosua Ohenewaa',
      role: 'Level 400 Student Teacher Trainee',
      program: 'B.Ed Science & Mathematics',
      quote: 'METCO provided me with top-tier science laboratory facilities and dedicated lecturers. The school internship at Oda Secondary School boosted my teaching confidence tremendously.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop',
    },
    {
      name: 'Mr. Ebenezer Kwaku Bio',
      role: 'Alumnus & Headteacher, Asene Model Basic School',
      program: 'Class of 2021',
      quote: 'The discipline, moral uprightness, and pedagogical rigor instilled in me at Methodist College of Education prepared me to excel as an educational administrator.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop',
    },
    {
      name: 'Grace Efua Boatemaa',
      role: 'Level 300 Trainee',
      program: 'B.Ed Early Childhood Education',
      quote: 'The practical play-based learning courses and supportive campus atmosphere in Akyem Asene Aboabo make METCO the best place to study early childhood education.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop',
    },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-teal-700 dark:text-amber-400 uppercase tracking-widest">
            TESTIMONIALS & SUCCESS STORIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-900 dark:text-white">
            What Our Trainees & Alumni Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-8 h-8 text-amber-500/20 absolute top-4 right-4" />
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white font-serif">{item.name}</h4>
                  <p className="text-[11px] text-teal-700 dark:text-amber-300 font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
