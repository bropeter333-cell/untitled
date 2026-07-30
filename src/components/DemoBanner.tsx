import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { ShieldCheck, UserCheck, GraduationCap, UserX, CheckCircle2 } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { user, demoLogin } = useAuth();

  const handleSwitch = (role: UserRole) => {
    demoLogin(role);
  };

  return (
    <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-cyan-900 text-white text-xs py-2 px-4 shadow-inner border-b border-teal-700/40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="bg-amber-400 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            Quick Demo Sandbox
          </span>
          <span className="hidden sm:inline text-teal-200">
            Click any role to test instant JWT authentication & permissions:
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => handleSwitch('admin')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition text-xs font-semibold ${
              user?.role === 'admin'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
            <span>Admin</span>
            {user?.role === 'admin' && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />}
          </button>

          <button
            onClick={() => handleSwitch('lecturer')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition text-xs font-semibold ${
              user?.role === 'lecturer'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Lecturer</span>
            {user?.role === 'lecturer' && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />}
          </button>

          <button
            onClick={() => handleSwitch('student')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition text-xs font-semibold ${
              user?.role === 'student'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-cyan-300" />
            <span>Student</span>
            {user?.role === 'student' && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />}
          </button>

          <button
            onClick={() => handleSwitch('guest')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition text-xs font-semibold ${
              !user
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <UserX className="w-3.5 h-3.5 text-gray-300" />
            <span>Guest</span>
            {!user && <CheckCircle2 className="w-3.5 h-3.5 text-slate-950" />}
          </button>
        </div>
      </div>
    </div>
  );
};
