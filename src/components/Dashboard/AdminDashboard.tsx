import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import {
  StudentRecord,
  LecturerRecord,
  Department,
  Course,
  AdmissionApplication,
  NewsArticle,
  GalleryItem,
  WebsiteSettings,
} from '../../types';
import {
  Users,
  GraduationCap,
  Building2,
  BookOpen,
  FileCheck,
  Plus,
  Trash2,
  Check,
  X,
  Search,
  Settings,
  Image as ImageIcon,
  CheckCircle2,
  XCircle
} from 'lucide-react';

interface AdminDashboardProps {
  activeTab: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ activeTab }) => {
  const [stats, setStats] = useState<any>(null);
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [lecturers, setLecturers] = useState<LecturerRecord[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionApplication[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [modalType, setModalType] = useState<string | null>(null);

  // Form states
  const [studentForm, setStudentForm] = useState({ fullName: '', email: '', phone: '', programme: 'B.Ed. Upper Primary Education', level: '100' });
  const [courseForm, setCourseForm] = useState({ code: '', title: '', credits: 3, departmentName: 'Science & Mathematics Education', lecturerName: 'Dr. Kwame Nkrumah Osei', level: '100', semester: 'First Semester' });
  const [newsForm, setNewsForm] = useState({ title: '', category: 'Academics', summary: '', content: '', imageUrl: '/src/assets/images/metco_hero_campus_1785403089673.jpg', author: 'METCO Admin' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [sData, stdData, lecData, deptData, crsData, admData, newsData, galData, setts] = await Promise.all([
        api.getStats(),
        api.getStudents(),
        api.getLecturers(),
        api.getDepartments(),
        api.getCourses(),
        api.getAdmissions(),
        api.getNews(),
        api.getGallery(),
        api.getSettings(),
      ]);
      setStats(sData);
      setStudents(stdData);
      setLecturers(lecData);
      setDepartments(deptData);
      setCourses(crsData);
      setAdmissions(admData);
      setNews(newsData);
      setGallery(galData);
      setSettings(setts);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createStudent({
      indexNumber: `MET/2026/${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: studentForm.fullName,
      email: studentForm.email,
      phone: studentForm.phone,
      programme: studentForm.programme,
      level: studentForm.level as any,
      cgpa: 3.5,
      feePaid: 4500,
      feeTotal: 4500,
      status: 'Active',
    });
    setModalType(null);
    fetchData();
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createCourse({
      code: courseForm.code,
      title: courseForm.title,
      credits: Number(courseForm.credits),
      departmentName: courseForm.departmentName,
      lecturerName: courseForm.lecturerName,
      level: courseForm.level,
      semester: courseForm.semester,
    });
    setModalType(null);
    fetchData();
  };

  const handleCreateNews = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createNews({
      title: newsForm.title,
      category: newsForm.category as any,
      summary: newsForm.summary,
      content: newsForm.content,
      imageUrl: newsForm.imageUrl,
      author: newsForm.author,
      isFeatured: true,
    });
    setModalType(null);
    fetchData();
  };

  const handleUpdateAdmission = async (id: string, status: string) => {
    await api.updateAdmissionStatus(id, status);
    fetchData();
  };

  const handleDeleteCourse = async (id: string) => {
    await api.deleteCourse(id);
    fetchData();
  };

  const handleDeleteNews = async (id: string) => {
    await api.deleteNews(id);
    fetchData();
  };

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Overview Cards */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-amber-400 flex items-center justify-center font-bold">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
                {stats?.totalStudents || 2570}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Student Trainees</p>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
                {stats?.totalLecturers || 120}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Academic Staff</p>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
                {stats?.pendingAdmissions || 3}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Pending 2026 Applications</p>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">
                {stats?.totalDepartments || 5}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Academic Departments</p>
            </div>
          </div>

          {/* Recent Admissions Overview Table */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">
              Recent 2026/2027 Admission Applications
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 uppercase font-semibold">
                  <tr>
                    <th className="p-3">App No.</th>
                    <th className="p-3">Applicant Name</th>
                    <th className="p-3">Programme Applied</th>
                    <th className="p-3">WASSCE Agg.</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                  {admissions.map((adm) => (
                    <tr key={adm.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                      <td className="p-3 font-bold text-teal-700 dark:text-amber-400">{adm.applicationNo}</td>
                      <td className="p-3 font-medium">{adm.fullName}</td>
                      <td className="p-3">{adm.programme}</td>
                      <td className="p-3 font-bold">{adm.wassceAggregate}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          adm.status === 'Accepted' ? 'bg-emerald-100 text-emerald-800' :
                          adm.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {adm.status}
                        </span>
                      </td>
                      <td className="p-3 flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateAdmission(adm.id, 'Accepted')}
                          className="p-1 rounded bg-emerald-600 text-white hover:bg-emerald-700"
                          title="Accept"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleUpdateAdmission(adm.id, 'Rejected')}
                          className="p-1 rounded bg-red-600 text-white hover:bg-red-700"
                          title="Reject"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Students Tab */}
      {activeTab === 'students' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
              Student Trainees Directory
            </h2>
            <button
              onClick={() => setModalType('student')}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Register New Student</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 uppercase font-semibold">
                <tr>
                  <th className="p-3">Index No.</th>
                  <th className="p-3">Full Name</th>
                  <th className="p-3">Programme</th>
                  <th className="p-3">Level</th>
                  <th className="p-3">CGPA</th>
                  <th className="p-3">Fees Paid</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="p-3 font-bold text-teal-700 dark:text-amber-400">{s.indexNumber}</td>
                    <td className="p-3 font-medium">{s.fullName}</td>
                    <td className="p-3">{s.programme}</td>
                    <td className="p-3 font-bold">Level {s.level}</td>
                    <td className="p-3 font-bold text-emerald-600">{s.cgpa}</td>
                    <td className="p-3">GH¢ {s.feePaid} / {s.feeTotal}</td>
                    <td className="p-3">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-bold">
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
              Academic Courses Catalog
            </h2>
            <button
              onClick={() => setModalType('course')}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Course</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 uppercase font-semibold">
                <tr>
                  <th className="p-3">Code</th>
                  <th className="p-3">Course Title</th>
                  <th className="p-3">Credits</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Lecturer</th>
                  <th className="p-3">Level</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                {courses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="p-3 font-bold text-teal-700 dark:text-amber-400">{c.code}</td>
                    <td className="p-3 font-bold">{c.title}</td>
                    <td className="p-3 font-semibold">{c.credits} Credits</td>
                    <td className="p-3">{c.departmentName}</td>
                    <td className="p-3">{c.lecturerName}</td>
                    <td className="p-3">Level {c.level}</td>
                    <td className="p-3">
                      <button
                        onClick={() => handleDeleteCourse(c.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* News & Events Tab */}
      {activeTab === 'news' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
              Manage Campus News Articles
            </h2>
            <button
              onClick={() => setModalType('news')}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Post News Article</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((item) => (
              <div key={item.id} className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="bg-amber-100 text-amber-900 font-bold px-2.5 py-0.5 rounded-full">{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="font-bold text-base font-serif text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{item.summary}</p>
                <div className="pt-2 flex justify-between items-center border-t border-slate-100 dark:border-slate-700">
                  <span className="text-[11px] text-slate-400">Author: {item.author}</span>
                  <button onClick={() => handleDeleteNews(item.id)} className="text-red-600 hover:text-red-800 text-xs flex items-center gap-1 font-bold">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal Renderers */}
      {modalType === 'student' && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleCreateStudent} className="bg-white dark:bg-slate-800 max-w-md w-full p-6 rounded-3xl space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Register New Student Trainee</h3>
            <input
              type="text"
              placeholder="Full Name (e.g., Kwame Mensah)"
              value={studentForm.fullName}
              onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
              required
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={studentForm.email}
              onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
              required
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
            <input
              type="text"
              placeholder="Phone Number (+233)"
              value={studentForm.phone}
              onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalType(null)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950">Save Student</button>
            </div>
          </form>
        </div>
      )}

      {modalType === 'course' && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleCreateCourse} className="bg-white dark:bg-slate-800 max-w-md w-full p-6 rounded-3xl space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Add New Academic Course</h3>
            <input
              type="text"
              placeholder="Course Code (e.g. MAT 111)"
              value={courseForm.code}
              onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
              required
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
            <input
              type="text"
              placeholder="Course Title"
              value={courseForm.title}
              onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
              required
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalType(null)} className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950">Save Course</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
