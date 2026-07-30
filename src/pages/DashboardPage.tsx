import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { DashboardHeader } from '../components/Dashboard/DashboardHeader';
import { DashboardSidebar } from '../components/Dashboard/DashboardSidebar';
import { AdminDashboard } from '../components/Dashboard/AdminDashboard';
import { LecturerDashboard } from '../components/Dashboard/LecturerDashboard';
import { StudentDashboard } from '../components/Dashboard/StudentDashboard';
import { Navigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white font-serif">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-bold text-amber-300">Loading METCO Portal...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <DashboardHeader />
      <div className="flex-1 flex overflow-hidden">
        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-y-auto">
          {user.role === 'admin' && <AdminDashboard activeTab={activeTab} />}
          {user.role === 'lecturer' && <LecturerDashboard activeTab={activeTab} />}
          {user.role === 'student' && <StudentDashboard activeTab={activeTab} />}
        </main>
      </div>
    </div>
  );
};
