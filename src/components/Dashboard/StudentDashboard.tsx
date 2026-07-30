import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { StudentRecord, AcademicResult, FeeRecord, TimetableItem, Assignment, AttendanceRecord } from '../../types';
import { GraduationCap, Award, DollarSign, Clock, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface StudentDashboardProps {
  activeTab: string;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ activeTab }) => {
  const [results, setResults] = useState<AcademicResult[]>([]);
  const [fees, setFees] = useState<FeeRecord[]>([]);
  const [timetables, setTimetables] = useState<TimetableItem[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    Promise.all([
      api.getResults(),
      api.getFees(),
      api.getTimetables(),
      api.getAssignments(),
      api.getAttendance(),
    ]).then(([rData, fData, tData, asgData, attData]) => {
      setResults(rData);
      setFees(fData);
      setTimetables(tData);
      setAssignments(asgData);
      setAttendance(attData);
    });
  }, []);

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Student Profile Card */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-teal-700/50">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold text-2xl shadow-lg border-2 border-white">
            KM
          </div>
          <div className="space-y-1">
            <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border border-amber-400/40">
              Teacher Trainee
            </span>
            <h2 className="text-2xl font-bold font-serif">Kofi Mensah Addo</h2>
            <p className="text-xs text-teal-200">Index No: MET/2023/1048 • Level 300 Trainee</p>
            <p className="text-xs text-slate-300 font-medium">B.Ed. Science & ICT Education</p>
          </div>
        </div>

        <div className="flex gap-4 text-center">
          <div className="p-3.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md">
            <p className="text-xs text-teal-200">Cumulative GPA</p>
            <p className="text-2xl font-extrabold text-amber-300 font-serif">3.65</p>
          </div>
          <div className="p-3.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md">
            <p className="text-xs text-teal-200">Fee Payment Status</p>
            <p className="text-xl font-bold text-emerald-400">GH¢ 0.00 Owed</p>
          </div>
        </div>
      </div>

      {/* Academic Results Tab */}
      {(activeTab === 'overview' || activeTab === 'results') && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Academic Transcript & Semester Results</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-700/50 uppercase font-semibold text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="p-3">Course Code</th>
                  <th className="p-3">Course Title</th>
                  <th className="p-3">Credits</th>
                  <th className="p-3">Score</th>
                  <th className="p-3">Grade</th>
                  <th className="p-3">Academic Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                {results.map((r) => (
                  <tr key={r.id}>
                    <td className="p-3 font-bold text-teal-700 dark:text-amber-400">{r.courseCode}</td>
                    <td className="p-3 font-medium">{r.courseTitle}</td>
                    <td className="p-3 font-bold">{r.credits}</td>
                    <td className="p-3 font-bold">{r.score} / 100</td>
                    <td className="p-3 font-extrabold text-amber-500 text-sm">{r.grade}</td>
                    <td className="p-3">{r.academicYear}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fee Statement Tab */}
      {activeTab === 'fees' && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-500" />
            <span>Financial Statements & Payment Receipts</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-700/50 uppercase font-semibold text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="p-3">Academic Term</th>
                  <th className="p-3">Receipt Ref No.</th>
                  <th className="p-3">Total Amount</th>
                  <th className="p-3">Amount Paid</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Payment Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                {fees.map((f) => (
                  <tr key={f.id}>
                    <td className="p-3 font-bold">{f.term}</td>
                    <td className="p-3 font-mono text-teal-700 dark:text-amber-400">{f.referenceNo}</td>
                    <td className="p-3 font-bold">GH¢ {f.amount}</td>
                    <td className="p-3 font-bold text-emerald-600">GH¢ {f.paidAmount}</td>
                    <td className="p-3">
                      <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                        {f.status}
                      </span>
                    </td>
                    <td className="p-3">{f.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Timetable Tab */}
      {activeTab === 'timetable' && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-600" />
            <span>My Lecture Timetable</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timetables.map((t) => (
              <div key={t.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-500">{t.day}</span>
                  <span className="font-semibold text-slate-500">{t.time}</span>
                </div>
                <h4 className="font-bold text-sm font-serif text-slate-900 dark:text-white">{t.courseCode} - {t.courseTitle}</h4>
                <p className="text-xs text-slate-500">Venue: {t.venue} • Lecturer: {t.lecturer}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
