import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { GraduationCap, AlertCircle } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Science & Mathematics Education');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register({ name, email, password, role, phone, department });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 max-w-md mx-auto px-4 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold font-serif text-slate-900 dark:text-white">Create METCO Account</h1>
        <p className="text-xs text-slate-500">Register as Student Trainee or Lecturer</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-red-100 text-red-800 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Full Name</label>
          <input
            type="text"
            required
            placeholder="Kwame Mensah"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Email Address</label>
          <input
            type="email"
            required
            placeholder="kwame@metco.edu.gh"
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

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Account Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold"
            >
              <option value="student">Student Trainee</option>
              <option value="lecturer">Lecturer</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Phone No.</label>
            <input
              type="tel"
              placeholder="+233..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs sm:text-sm shadow-md transition"
        >
          {loading ? 'Creating Account...' : 'Complete Registration'}
        </button>

        <p className="text-center text-xs text-slate-500">
          Already registered? <Link to="/login" className="text-teal-700 dark:text-amber-400 font-bold hover:underline">Sign in here</Link>
        </p>
      </form>
    </div>
  );
};
