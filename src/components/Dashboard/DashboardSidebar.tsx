import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  FileCheck,
  Newspaper,
  Calendar,
  Image as ImageIcon,
  Clock,
  Award,
  DollarSign,
  FileText,
  Settings,
  MessageSquare,
  ShieldCheck,
  CheckSquare
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const DashboardSidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const role = user?.role || 'student';

  const adminNav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: GraduationCap },
    { id: 'lecturers', label: 'Lecturers', icon: Users },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'admissions', label: 'Admissions', icon: FileCheck },
    { id: 'news', label: 'News & Events', icon: Newspaper },
    { id: 'gallery', label: 'Hero & Gallery', icon: ImageIcon },
    { id: 'settings', label: 'Site Settings', icon: Settings },
  ];

  const lecturerNav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'my-courses', label: 'My Courses', icon: BookOpen },
    { id: 'results', label: 'Upload Results', icon: Award },
    { id: 'attendance', label: 'Log Attendance', icon: CheckSquare },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'timetable', label: 'Timetable', icon: Clock },
  ];

  const studentNav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: GraduationCap },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'results', label: 'Academic Results', icon: Award },
    { id: 'fees', label: 'Fee Payments', icon: DollarSign },
    { id: 'timetable', label: 'Timetable', icon: Clock },
    { id: 'assignments', label: 'Assignments', icon: FileText },
  ];

  const items = role === 'admin' ? adminNav : role === 'lecturer' ? lecturerNav : studentNav;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-60px)] p-4 space-y-6 border-r border-slate-800 shrink-0">
      <div className="px-3 py-2 bg-slate-800/80 rounded-2xl border border-slate-700/80 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 flex items-center justify-center text-white font-bold">
          <GraduationCap className="w-6 h-6 text-amber-300" />
        </div>
        <div>
          <h2 className="text-xs font-bold text-white uppercase tracking-wider font-serif">METCO Portal</h2>
          <p className="text-[11px] text-teal-400 capitalize">{role} Workspace</p>
        </div>
      </div>

      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
