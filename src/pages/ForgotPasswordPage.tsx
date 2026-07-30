import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, CheckCircle2 } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-16 max-w-md mx-auto px-4 space-y-6">
      <div className="text-center space-y-2">
        <KeyRound className="w-10 h-10 text-amber-500 mx-auto" />
        <h1 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">Reset METCO Password</h1>
        <p className="text-xs text-slate-500">Enter your official college email to receive reset instructions</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
        {sent ? (
          <div className="text-center py-4 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">Reset Email Dispatched!</h3>
            <p className="text-xs text-slate-500">Check your inbox for password reset instructions.</p>
            <Link to="/login" className="inline-block pt-2 text-xs font-bold text-teal-700 dark:text-amber-400">Return to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">College Email</label>
              <input
                type="email"
                required
                placeholder="e.g. student@metco.edu.gh"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
              />
            </div>
            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs">
              Send Password Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
