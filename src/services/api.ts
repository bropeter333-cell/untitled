import { User, UserRole, WebsiteSettings, Department, Programme, Course, StudentRecord, LecturerRecord, AdmissionApplication, NewsArticle, EventItem, GalleryItem, HeroMedia, TimetableItem, AcademicResult, AttendanceRecord, FeeRecord, Assignment, Announcement } from '../types';

const API_BASE = '/api';

const getHeaders = (token?: string | null) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  const authToken = token || localStorage.getItem('metco_token');
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  return headers;
};

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'An error occurred while processing request');
  }
  return data as T;
}

export const api = {
  // Auth
  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  async register(data: { name: string; email: string; password: string; role?: UserRole; phone?: string; department?: string }): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getCurrentUser(): Promise<{ user: User }> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Settings
  async getSettings(): Promise<WebsiteSettings> {
    const res = await fetch(`${API_BASE}/settings`);
    return handleResponse(res);
  },

  async updateSettings(settings: Partial<WebsiteSettings>): Promise<WebsiteSettings> {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(settings),
    });
    return handleResponse(res);
  },

  // Departments & Programmes
  async getDepartments(): Promise<Department[]> {
    const res = await fetch(`${API_BASE}/departments`);
    return handleResponse(res);
  },

  async createDepartment(data: Partial<Department>): Promise<Department> {
    const res = await fetch(`${API_BASE}/departments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteDepartment(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/departments/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async getProgrammes(): Promise<Programme[]> {
    const res = await fetch(`${API_BASE}/programmes`);
    return handleResponse(res);
  },

  async createProgramme(data: Partial<Programme>): Promise<Programme> {
    const res = await fetch(`${API_BASE}/programmes`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  // Courses
  async getCourses(): Promise<Course[]> {
    const res = await fetch(`${API_BASE}/courses`);
    return handleResponse(res);
  },

  async createCourse(data: Partial<Course>): Promise<Course> {
    const res = await fetch(`${API_BASE}/courses`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteCourse(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/courses/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // News & Events
  async getNews(): Promise<NewsArticle[]> {
    const res = await fetch(`${API_BASE}/news`);
    return handleResponse(res);
  },

  async createNews(data: Partial<NewsArticle>): Promise<NewsArticle> {
    const res = await fetch(`${API_BASE}/news`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteNews(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/news/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async getEvents(): Promise<EventItem[]> {
    const res = await fetch(`${API_BASE}/events`);
    return handleResponse(res);
  },

  async createEvent(data: Partial<EventItem>): Promise<EventItem> {
    const res = await fetch(`${API_BASE}/events`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteEvent(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Gallery
  async getGallery(): Promise<GalleryItem[]> {
    const res = await fetch(`${API_BASE}/gallery`);
    return handleResponse(res);
  },

  async createGalleryItem(data: Partial<GalleryItem>): Promise<GalleryItem> {
    const res = await fetch(`${API_BASE}/gallery`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteGalleryItem(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/gallery/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Hero Media
  async getHeroMedia(): Promise<HeroMedia[]> {
    const res = await fetch(`${API_BASE}/hero`);
    return handleResponse(res);
  },

  async createHeroMedia(data: Partial<HeroMedia>): Promise<HeroMedia> {
    const res = await fetch(`${API_BASE}/hero`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteHeroMedia(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/hero/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admissions
  async submitAdmission(data: { fullName: string; email: string; phone: string; programme: string; wassceAggregate?: number; address?: string }): Promise<{ message: string; applicationNo: string; application: AdmissionApplication }> {
    const res = await fetch(`${API_BASE}/admissions/apply`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async checkAdmissionStatus(appNo: string): Promise<AdmissionApplication> {
    const res = await fetch(`${API_BASE}/admissions/status/${encodeURIComponent(appNo)}`);
    return handleResponse(res);
  },

  async getAdmissions(): Promise<AdmissionApplication[]> {
    const res = await fetch(`${API_BASE}/admissions`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async updateAdmissionStatus(id: string, status: string): Promise<AdmissionApplication> {
    const res = await fetch(`${API_BASE}/admissions/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    return handleResponse(res);
  },

  // Contact
  async submitContact(data: { name: string; email: string; phone?: string; subject?: string; message: string }): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getContactMessages(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/contact`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Students & Lecturers
  async getStudents(): Promise<StudentRecord[]> {
    const res = await fetch(`${API_BASE}/students`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async createStudent(data: Partial<StudentRecord>): Promise<StudentRecord> {
    const res = await fetch(`${API_BASE}/students`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getLecturers(): Promise<LecturerRecord[]> {
    const res = await fetch(`${API_BASE}/lecturers`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Timetables, Results, Attendance, Fees, Assignments, Announcements
  async getTimetables(): Promise<TimetableItem[]> {
    const res = await fetch(`${API_BASE}/timetables`);
    return handleResponse(res);
  },

  async getResults(): Promise<AcademicResult[]> {
    const res = await fetch(`${API_BASE}/results`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async createResult(data: Partial<AcademicResult>): Promise<AcademicResult> {
    const res = await fetch(`${API_BASE}/results`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getAttendance(): Promise<AttendanceRecord[]> {
    const res = await fetch(`${API_BASE}/attendance`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async logAttendance(data: Partial<AttendanceRecord>): Promise<AttendanceRecord> {
    const res = await fetch(`${API_BASE}/attendance`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getFees(): Promise<FeeRecord[]> {
    const res = await fetch(`${API_BASE}/fees`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async getAssignments(): Promise<Assignment[]> {
    const res = await fetch(`${API_BASE}/assignments`);
    return handleResponse(res);
  },

  async createAssignment(data: Partial<Assignment>): Promise<Assignment> {
    const res = await fetch(`${API_BASE}/assignments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getAnnouncements(): Promise<Announcement[]> {
    const res = await fetch(`${API_BASE}/announcements`);
    return handleResponse(res);
  },

  async createAnnouncement(data: Partial<Announcement>): Promise<Announcement> {
    const res = await fetch(`${API_BASE}/announcements`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async getStats(): Promise<any> {
    const res = await fetch(`${API_BASE}/stats`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async getUsers(): Promise<User[]> {
    const res = await fetch(`${API_BASE}/users`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  }
};
