import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { GraduationCap, ShieldCheck, UserCheck, CheckCircle2, AlertCircle } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickRole = async (role: UserRole) => {
    setLoading(true);
    setError('');
    try {
      await demoLogin(role);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 max-w-md mx-auto px-4 space-y-8">
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-800 flex items-center justify-center text-amber-300 mx-auto shadow-lg">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold font-serif text-slate-900 dark:text-white">METCO Portal Login</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Methodist College of Education • Akyem Asene Aboabo</p>
      </div>

      {/* Quick Demo Switcher */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2">
        <p className="text-[11px] font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider text-center">
          ⚡ Quick 1-Click Role Login:
        </p>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handleQuickRole('admin')}
            className="p-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-600 transition flex items-center justify-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Admin
          </button>
          <button
            onClick={() => handleQuickRole('lecturer')}
            className="p-2 rounded-xl bg-teal-700 text-white font-bold text-xs hover:bg-teal-800 transition flex items-center justify-center gap-1"
          >
            <UserCheck className="w-3.5 h-3.5 text-amber-300" /> Lecturer
          </button>
          <button
            onClick={() => handleQuickRole('student')}
            className="p-2 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900 transition flex items-center justify-center gap-1"
          >
            <GraduationCap className="w-3.5 h-3.5 text-cyan-300" /> Student
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-100 text-red-800 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Email Address</label>
          <input
            type="email"
            required
            placeholder="e.g. admin@metco.edu.gh"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Password</label>
          <input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs sm:text-sm shadow-md transition"
        >
          {loading ? 'Authenticating...' : 'Sign In to Portal'}
        </button>

        <div className="flex justify-between items-center pt-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/forgot-password" className="hover:underline">Forgot password?</Link>
          <Link to="/register" className="text-teal-700 dark:text-amber-400 font-bold hover:underline">Register account</Link>
        </div>
      </form>
    </div>
  );
};
