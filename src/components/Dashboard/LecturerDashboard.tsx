import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Course, AcademicResult, AttendanceRecord, Assignment, TimetableItem } from '../../types';
import { BookOpen, Award, CheckSquare, FileText, Clock, Plus, CheckCircle2 } from 'lucide-react';

interface LecturerDashboardProps {
  activeTab: string;
}

export const LecturerDashboard: React.FC<LecturerDashboardProps> = ({ activeTab }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [results, setResults] = useState<AcademicResult[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [timetables, setTimetables] = useState<TimetableItem[]>([]);

  // Grade upload form
  const [gradeForm, setGradeForm] = useState({
    studentId: 'usr_student1',
    studentName: 'Kofi Mensah Addo',
    courseCode: 'MAT 111',
    courseTitle: 'Basic Concepts in School Mathematics',
    credits: 3,
    score: 85,
    grade: 'A',
    semester: 'First Semester',
    academicYear: '2025/2026',
  });

  // Attendance form
  const [attForm, setAttForm] = useState({
    courseCode: 'MAT 111',
    studentId: 'usr_student1',
    studentName: 'Kofi Mensah Addo',
    status: 'Present',
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    Promise.all([
      api.getCourses(),
      api.getResults(),
      api.getAttendance(),
      api.getAssignments(),
      api.getTimetables(),
    ]).then(([cData, rData, aData, asgData, tData]) => {
      setCourses(cData);
      setResults(rData);
      setAttendance(aData);
      setAssignments(asgData);
      setTimetables(tData);
    });
  }, []);

  const handleGradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createResult(gradeForm as any);
    setMessage('Academic Result uploaded successfully!');
    setTimeout(() => setMessage(''), 3000);
    const updatedResults = await api.getResults();
    setResults(updatedResults);
  };

  const handleAttendanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.logAttendance(attForm as any);
    setMessage('Attendance record logged successfully!');
    setTimeout(() => setMessage(''), 3000);
    const updatedAtt = await api.getAttendance();
    setAttendance(updatedAtt);
  };

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {message && (
        <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2 border border-emerald-300 shadow-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{message}</span>
        </div>
      )}

      {/* Lecturer Overview */}
      {(activeTab === 'overview' || activeTab === 'my-courses') && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-600" />
            <span>My Assigned Courses & Modules</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((crs) => (
              <div key={crs.id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                <div className="flex justify-between items-center">
                  <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full">{crs.code}</span>
                  <span className="text-xs font-bold text-slate-500">{crs.credits} Credit Hours</span>
                </div>
                <h3 className="font-bold text-lg font-serif text-slate-900 dark:text-white">{crs.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">Department: {crs.departmentName}</p>
                <div className="pt-2 flex justify-between text-xs text-slate-500">
                  <span>Semester: {crs.semester}</span>
                  <span>Level: {crs.level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grade Uploader Tab */}
      {activeTab === 'results' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="font-bold text-base font-serif text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Post Student Examination Grade</span>
            </h3>

            <form onSubmit={handleGradeSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Student Name</label>
                <input
                  type="text"
                  value={gradeForm.studentName}
                  onChange={(e) => setGradeForm({ ...gradeForm, studentName: e.target.value })}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Course Code</label>
                <input
                  type="text"
                  value={gradeForm.courseCode}
                  onChange={(e) => setGradeForm({ ...gradeForm, courseCode: e.target.value })}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Score (0-100)</label>
                  <input
                    type="number"
                    value={gradeForm.score}
                    onChange={(e) => setGradeForm({ ...gradeForm, score: Number(e.target.value) })}
                    className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase">Grade</label>
                  <select
                    value={gradeForm.grade}
                    onChange={(e) => setGradeForm({ ...gradeForm, grade: e.target.value as any })}
                    className="w-full p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-bold"
                  >
                    <option value="A">A (Excellent 80-100)</option>
                    <option value="B+">B+ (Very Good 75-79)</option>
                    <option value="B">B (Good 70-74)</option>
                    <option value="C+">C+ (Credit 65-69)</option>
                    <option value="C">C (Pass 60-64)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs transition">
                Submit Grade Entry
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="font-bold text-base font-serif text-slate-900 dark:text-white">Posted Student Grade Log</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-700/50 uppercase font-semibold">
                  <tr>
                    <th className="p-2.5">Student</th>
                    <th className="p-2.5">Course</th>
                    <th className="p-2.5">Score</th>
                    <th className="p-2.5">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {results.map((r) => (
                    <tr key={r.id}>
                      <td className="p-2.5 font-medium">{r.studentName}</td>
                      <td className="p-2.5 font-bold text-teal-700">{r.courseCode}</td>
                      <td className="p-2.5 font-bold">{r.score}</td>
                      <td className="p-2.5 font-extrabold text-amber-500">{r.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Timetable Tab */}
      {activeTab === 'timetable' && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-600" />
            <span>Lecture Timetable Schedule</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-700/50 uppercase font-semibold">
                <tr>
                  <th className="p-3">Day</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Course Code</th>
                  <th className="p-3">Title</th>
                  <th className="p-3">Venue</th>
                  <th className="p-3">Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {timetables.map((tt) => (
                  <tr key={tt.id}>
                    <td className="p-3 font-bold text-amber-500">{tt.day}</td>
                    <td className="p-3 font-semibold">{tt.time}</td>
                    <td className="p-3 font-bold text-teal-700">{tt.courseCode}</td>
                    <td className="p-3">{tt.courseTitle}</td>
                    <td className="p-3">{tt.venue}</td>
                    <td className="p-3 font-bold">Level {tt.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
