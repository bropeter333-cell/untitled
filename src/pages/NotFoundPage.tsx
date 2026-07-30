import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-24 text-center max-w-md mx-auto px-4 space-y-4">
      <div className="w-16 h-16 rounded-3xl bg-amber-500 text-slate-950 flex items-center justify-center mx-auto shadow-lg">
        <GraduationCap className="w-10 h-10" />
      </div>
      <h1 className="text-4xl font-extrabold font-serif text-slate-900 dark:text-white">404 - Page Not Found</h1>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        The METCO page or resource you requested could not be located on the server.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-teal-700 text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md hover:bg-teal-800 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
};
