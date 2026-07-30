export type UserRole = 'admin' | 'lecturer' | 'student' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  department?: string;
  studentId?: string;
  staffId?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  headOfDept: string;
  description: string;
  programmesCount: number;
}

export interface Programme {
  id: string;
  departmentId: string;
  title: string;
  degreeType: 'B.Ed' | 'Diploma' | 'Certificate';
  duration: string;
  description: string;
  requirements: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  departmentId: string;
  departmentName: string;
  lecturerName: string;
  semester: string;
  level: string;
}

export interface StudentRecord {
  id: string;
  userId: string;
  indexNumber: string;
  fullName: string;
  email: string;
  phone: string;
  programme: string;
  level: '100' | '200' | '300' | '400';
  cgpa: number;
  feePaid: number;
  feeTotal: number;
  status: 'Active' | 'Deferred' | 'Graduated';
  avatar?: string;
}

export interface LecturerRecord {
  id: string;
  userId: string;
  staffNumber: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  qualification: string;
  coursesAssigned: string[];
  avatar?: string;
}

export interface AdmissionApplication {
  id: string;
  applicationNo: string;
  fullName: string;
  email: string;
  phone: string;
  programme: string;
  wassceAggregate: number;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Under Review';
  dateApplied: string;
  address: string;
  documents?: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Academics' | 'Campus Life' | 'Announcements' | 'Research' | 'Events';
  summary: string;
  content: string;
  imageUrl: string;
  author: string;
  date: string;
  isFeatured: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: 'Academic' | 'Cultural' | 'Sports' | 'Religious' | 'Ceremony';
  description: string;
  organizer: string;
  isUpcoming: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus Life' | 'Graduation' | 'Co-Curricular' | 'Academics' | 'Culture';
  type: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  date: string;
}

export interface HeroMedia {
  id: string;
  title: string;
  subtitle: string;
  mediaType: 'image' | 'video';
  url: string;
  ctaText: string;
  ctaLink: string;
  order: number;
  active: boolean;
}

export interface TimetableItem {
  id: string;
  courseCode: string;
  courseTitle: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  time: string;
  venue: string;
  lecturer: string;
  level: string;
}

export interface AcademicResult {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseTitle: string;
  credits: number;
  score: number;
  grade: 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D+' | 'D' | 'F';
  semester: string;
  academicYear: string;
}

export interface AttendanceRecord {
  id: string;
  courseCode: string;
  studentId: string;
  studentName: string;
  date: string;
  status: 'Present' | 'Absent' | 'Excused';
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  term: string;
  amount: number;
  paidAmount: number;
  status: 'Paid' | 'Partial' | 'Pending' | 'Overdue';
  referenceNo: string;
  date: string;
}

export interface Assignment {
  id: string;
  courseCode: string;
  title: string;
  description: string;
  dueDate: string;
  submittedCount: number;
  totalStudents: number;
  fileUrl?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  targetRole: 'All' | 'Student' | 'Lecturer' | 'Admin';
  priority: 'High' | 'Medium' | 'Low';
  date: string;
}

export interface WebsiteSettings {
  collegeName: string;
  motto: string;
  location: string;
  region: string;
  phone1: string;
  phone2: string;
  email: string;
  principalName: string;
  academicYear: string;
  currentSemester: string;
  whatsappNumber: string;
}
