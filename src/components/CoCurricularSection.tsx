import React from 'react';
import { Shield, Music, Trophy, Laptop, Users, CheckCircle2 } from 'lucide-react';

export const CoCurricularSection: React.FC = () => {
  const activities = [
    {
      icon: Shield,
      title: 'METCO Military Cadet Corps',
      badge: 'Security & Leadership',
      description: 'Promotes high military drill precision, physical fitness, national patriotism, and security awareness. Regular regional champions.',
    },
    {
      icon: Music,
      title: 'College Wesleyan Choir & Brass Band',
      badge: 'Choral Excellence',
      description: 'Ministers rich Wesleyan hymns, traditional Ghanaian choral arrangements, and brass band performances at national functions.',
    },
    {
      icon: Trophy,
      title: 'Sports & Athletics Association',
      badge: 'Inter-College Games',
      description: 'Active teams in Football, Volleyball, Netball, Table Tennis, and Track & Field competing in Colleges of Education Sports Association (COESA) games.',
    },
    {
      icon: Laptop,
      title: 'EduTech & Innovation Society',
      badge: 'Digital Skills',
      description: 'Empowers trainees with coding skills, AI tool integration in lesson planning, 3D educational graphics, and digital media production.',
    },
    {
      icon: Users,
      title: 'Student Representative Council (SRC)',
      badge: 'Student Governance',
      description: 'Defends student welfare, organizes annual Wesleyan Cultural Nights, leadership seminars, and community outreach projects in Akyem Asene.',
    },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950 border border-teal-700 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <span>BEYOND THE CLASSROOM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif">
            Co-Curricular & Student Leadership
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Developing holistic leadership, discipline, cultural heritage, and sportsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((act, idx) => {
            const Icon = act.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700 hover:border-amber-400/60 transition-all space-y-4 hover:shadow-xl group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-teal-900/60 border border-teal-700 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-full uppercase">
                    {act.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-serif text-white">{act.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{act.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
