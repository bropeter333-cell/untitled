import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const DB_FILE = path.join(process.cwd(), 'data_store.json');

export interface DBData {
  users: any[];
  departments: any[];
  programmes: any[];
  courses: any[];
  students: any[];
  lecturers: any[];
  admissions: any[];
  news: any[];
  events: any[];
  gallery: any[];
  heroMedia: any[];
  timetables: any[];
  results: any[];
  attendance: any[];
  fees: any[];
  assignments: any[];
  announcements: any[];
  settings: any;
  contactMessages: any[];
}

// Initial Ghanaian Seed Data for METCO
const getInitialData = (): DBData => {
  const salt = bcrypt.genSaltSync(10);
  const adminPasswordHash = bcrypt.hashSync('admin123', salt);
  const lecturerPasswordHash = bcrypt.hashSync('lecturer123', salt);
  const studentPasswordHash = bcrypt.hashSync('student123', salt);

  return {
    users: [
      {
        id: 'usr_admin',
        name: 'Rev. Dr. Emmanuel Boakye',
        email: 'admin@metco.edu.gh',
        passwordHash: adminPasswordHash,
        role: 'admin',
        phone: '+233 24 456 7890',
        department: 'Administration',
        staffId: 'MET/ADM/001',
        status: 'active',
        createdAt: '2024-01-15'
      },
      {
        id: 'usr_lecturer1',
        name: 'Dr. Kwame Nkrumah Osei',
        email: 'lecturer@metco.edu.gh',
        passwordHash: lecturerPasswordHash,
        role: 'lecturer',
        phone: '+233 20 123 4567',
        department: 'Department of Science & Mathematics Education',
        staffId: 'MET/LEC/042',
        status: 'active',
        createdAt: '2024-02-01'
      },
      {
        id: 'usr_lecturer2',
        name: 'Mrs. Abena Mansa Frimpong',
        email: 'a.frimpong@metco.edu.gh',
        passwordHash: lecturerPasswordHash,
        role: 'lecturer',
        phone: '+233 27 987 6543',
        department: 'Department of Primary & Early Childhood Education',
        staffId: 'MET/LEC/058',
        status: 'active',
        createdAt: '2024-02-10'
      },
      {
        id: 'usr_student1',
        name: 'Kofi Mensah Addo',
        email: 'student@metco.edu.gh',
        passwordHash: studentPasswordHash,
        role: 'student',
        phone: '+233 55 333 1122',
        department: 'Department of Science & Mathematics Education',
        studentId: 'MET/2023/1048',
        status: 'active',
        createdAt: '2024-03-01'
      },
      {
        id: 'usr_student2',
        name: 'Ama Serwaa Ampofo',
        email: 'ama.ampofo@metco.edu.gh',
        passwordHash: studentPasswordHash,
        role: 'student',
        phone: '+233 54 888 9900',
        department: 'Department of Primary & Early Childhood Education',
        studentId: 'MET/2023/1102',
        status: 'active',
        createdAt: '2024-03-05'
      }
    ],
    departments: [
      {
        id: 'dept_1',
        name: 'Department of Science & Mathematics Education',
        code: 'SME',
        headOfDept: 'Dr. Kwame Nkrumah Osei',
        description: 'Focuses on pedagogical methodologies in Physics, Chemistry, Biology, Integrated Science, and Mathematics for Basic & JHS schools.',
        programmesCount: 3
      },
      {
        id: 'dept_2',
        name: 'Department of Primary & Early Childhood Education',
        code: 'PECE',
        headOfDept: 'Mrs. Abena Mansa Frimpong',
        description: 'Prepares early childhood and primary educators with modern child development theories, literacy techniques, and creative arts instruction.',
        programmesCount: 2
      },
      {
        id: 'dept_3',
        name: 'Department of Languages & Social Studies',
        code: 'LSS',
        headOfDept: 'Prof. Yaw Acheampong',
        description: 'Offers specialized teacher education in English Language, Ghanaian Languages (Twi/Fante), French, Social Studies, and Citizenship Education.',
        programmesCount: 3
      },
      {
        id: 'dept_4',
        name: 'Department of Technical & Vocational Education',
        code: 'TVE',
        headOfDept: 'Eng. Kweku Baah',
        description: 'Delivers hands-on teaching methodologies in Home Economics, Design & Technology, Agricultural Science, and Visual Arts.',
        programmesCount: 2
      },
      {
        id: 'dept_5',
        name: 'Department of Education & Professional Studies',
        code: 'EPS',
        headOfDept: 'Dr. Grace Asantewaa',
        description: 'Provides core pedagogical training, Educational Psychology, Curriculum Development, Assessment & Evaluation, and School Practice.',
        programmesCount: 1
      }
    ],
    programmes: [
      {
        id: 'prg_1',
        departmentId: 'dept_1',
        title: 'B.Ed. Upper Primary Education (Mathematics & Science)',
        degreeType: 'B.Ed',
        duration: '4 Years',
        description: 'Equips prospective teachers with high-level competencies in teaching Mathematics and Integrated Science at the upper primary level in Ghanaian schools.',
        requirements: ['WASSCE/SSSCE with C6 or better in 3 Core subjects including English & Core Maths', 'Credit passes in 3 Elective subjects including Physics, Chemistry, Biology or Elective Maths']
      },
      {
        id: 'prg_2',
        departmentId: 'dept_2',
        title: 'B.Ed. Early Childhood Education',
        degreeType: 'B.Ed',
        duration: '4 Years',
        description: 'Specialized 4-year degree preparing teachers to foster holistic physical, cognitive, emotional, and social development in Kindergarten to Lower Primary learners.',
        requirements: ['WASSCE passes A1-C6 in 3 Core subjects and 3 Elective subjects', 'Pass in General Knowledge in Art or Literature is an added advantage']
      },
      {
        id: 'prg_3',
        departmentId: 'dept_1',
        title: 'B.Ed. Junior High School (JHS) Education - Science & ICT',
        degreeType: 'B.Ed',
        duration: '4 Years',
        description: 'Prepares specialist JHS teachers capable of integrating Information Communication Technology into Integrated Science curriculum delivery.',
        requirements: ['WASSCE aggregate 24 or better', 'Credit pass in Elective Mathematics and Chemistry/Physics/ICT']
      },
      {
        id: 'prg_4',
        departmentId: 'dept_3',
        title: 'B.Ed. Junior High School (JHS) Education - Languages (English & Ghanaian Language)',
        degreeType: 'B.Ed',
        duration: '4 Years',
        description: 'Promotes linguistic proficiency and cultural heritage pedagogy in English Language and Ghanaian Languages (Twi).',
        requirements: ['WASSCE passes in Core English, Core Maths, Social Studies/Science', 'Credit pass in Literature in English or Ghanaian Language']
      }
    ],
    courses: [
      {
        id: 'crs_101',
        code: 'EDC 101',
        title: 'Foundations of Education & Child Development',
        credits: 3,
        departmentId: 'dept_5',
        departmentName: 'Education & Professional Studies',
        lecturerName: 'Dr. Grace Asantewaa',
        semester: 'First Semester',
        level: '100'
      },
      {
        id: 'crs_102',
        code: 'MAT 111',
        title: 'Basic Concepts in School Mathematics',
        credits: 3,
        departmentId: 'dept_1',
        departmentName: 'Science & Mathematics Education',
        lecturerName: 'Dr. Kwame Nkrumah Osei',
        semester: 'First Semester',
        level: '100'
      },
      {
        id: 'crs_201',
        code: 'SCI 205',
        title: 'Integrated Science Methods & Practicum',
        credits: 4,
        departmentId: 'dept_1',
        departmentName: 'Science & Mathematics Education',
        lecturerName: 'Dr. Kwame Nkrumah Osei',
        semester: 'Second Semester',
        level: '200'
      },
      {
        id: 'crs_202',
        code: 'ECE 214',
        title: 'Play and Creative Arts in Early Childhood',
        credits: 3,
        departmentId: 'dept_2',
        departmentName: 'Primary & Early Childhood Education',
        lecturerName: 'Mrs. Abena Mansa Frimpong',
        semester: 'Second Semester',
        level: '200'
      },
      {
        id: 'crs_301',
        code: 'ICT 301',
        title: 'Instructional Technology & E-Learning',
        credits: 3,
        departmentId: 'dept_1',
        departmentName: 'Science & Mathematics Education',
        lecturerName: 'Mr. Caleb Danso',
        semester: 'First Semester',
        level: '300'
      }
    ],
    students: [
      {
        id: 'std_1',
        userId: 'usr_student1',
        indexNumber: 'MET/2023/1048',
        fullName: 'Kofi Mensah Addo',
        email: 'student@metco.edu.gh',
        phone: '+233 55 333 1122',
        programme: 'B.Ed. Junior High School (JHS) Education - Science & ICT',
        level: '300',
        cgpa: 3.65,
        feePaid: 4500,
        feeTotal: 4500,
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop'
      },
      {
        id: 'std_2',
        userId: 'usr_student2',
        indexNumber: 'MET/2023/1102',
        fullName: 'Ama Serwaa Ampofo',
        email: 'ama.ampofo@metco.edu.gh',
        phone: '+233 54 888 9900',
        programme: 'B.Ed. Early Childhood Education',
        level: '200',
        cgpa: 3.82,
        feePaid: 3200,
        feeTotal: 4500,
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop'
      },
      {
        id: 'std_3',
        userId: 'usr_student3',
        indexNumber: 'MET/2024/2019',
        fullName: 'Emmanuel Kwesi Boadi',
        email: 'e.boadi@metco.edu.gh',
        phone: '+233 24 999 1111',
        programme: 'B.Ed. Upper Primary Education (Mathematics & Science)',
        level: '100',
        cgpa: 3.40,
        feePaid: 4500,
        feeTotal: 4500,
        status: 'Active',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop'
      }
    ],
    lecturers: [
      {
        id: 'lec_1',
        userId: 'usr_lecturer1',
        staffNumber: 'MET/LEC/042',
        fullName: 'Dr. Kwame Nkrumah Osei',
        email: 'lecturer@metco.edu.gh',
        phone: '+233 20 123 4567',
        department: 'Department of Science & Mathematics Education',
        qualification: 'Ph.D. in Science Education (KNUST), M.Phil. Physics',
        coursesAssigned: ['MAT 111', 'SCI 205'],
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop'
      },
      {
        id: 'lec_2',
        userId: 'usr_lecturer2',
        staffNumber: 'MET/LEC/058',
        fullName: 'Mrs. Abena Mansa Frimpong',
        email: 'a.frimpong@metco.edu.gh',
        phone: '+233 27 987 6543',
        department: 'Department of Primary & Early Childhood Education',
        qualification: 'M.Ed. Early Childhood Development (UCC)',
        coursesAssigned: ['ECE 214'],
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop'
      }
    ],
    admissions: [
      {
        id: 'adm_101',
        applicationNo: 'MET/ADM/2026/089',
        fullName: 'Kwaku Duah Agyemang',
        email: 'kwaku.agyemang@gmail.com',
        phone: '+233 55 123 9988',
        programme: 'B.Ed. Junior High School (JHS) Education - Science & ICT',
        wassceAggregate: 12,
        status: 'Accepted',
        dateApplied: '2026-06-12',
        address: 'P.O. Box 45, Oda, Eastern Region, Ghana'
      },
      {
        id: 'adm_102',
        applicationNo: 'MET/ADM/2026/142',
        fullName: 'Gifty Akosua Boateng',
        email: 'gifty.boateng@yahoo.com',
        phone: '+233 24 777 0011',
        programme: 'B.Ed. Early Childhood Education',
        wassceAggregate: 15,
        status: 'Under Review',
        dateApplied: '2026-07-04',
        address: 'H/No 14 Asene Aboabo, Akyem Asene, Ghana'
      },
      {
        id: 'adm_103',
        applicationNo: 'MET/ADM/2026/205',
        fullName: 'Samuel Yaw Owusu',
        email: 's.owusu@outlook.com',
        phone: '+233 50 666 4433',
        programme: 'B.Ed. Upper Primary Education (Mathematics & Science)',
        wassceAggregate: 18,
        status: 'Pending',
        dateApplied: '2026-07-21',
        address: 'P.O. Box 112, Koforidua, Ghana'
      }
    ],
    news: [
      {
        id: 'news_1',
        title: 'METCO Hosts 18th Annual National Congregation for Teacher Education',
        category: 'Academics',
        summary: 'Over 650 newly qualified teachers awarded Bachelor of Education degrees at the Akyem Asene Aboabo campus hall.',
        content: 'Methodist College of Education (METCO), located at Akyem Asene Aboabo in the Eastern Region of Ghana, successfully held its 18th Congregation Ceremony. The Principal commended the graduating class for maintaining high academic standards and ethical commitment to shaping the next generation of Ghanaian scholars.',
        imageUrl: '/src/assets/images/metco_graduation_ceremony_1785403117384.jpg',
        author: 'METCO Public Relations Office',
        date: '2026-07-15',
        isFeatured: true
      },
      {
        id: 'news_2',
        title: 'Commissioning of New State-of-the-Art Science & ICT Innovation Laboratory',
        category: 'Research',
        summary: 'The ultra-modern facility is equipped with modern computers, robotics kits, and smart digital teaching boards.',
        content: 'In line with METCO commitment to STEM teacher education, the Methodist Church Ghana leadership and college council commissioned a newly built ICT & Science laboratory at the main campus in Akyem Asene Aboabo.',
        imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop',
        author: 'ICT Directorate',
        date: '2026-06-28',
        isFeatured: true
      },
      {
        id: 'news_3',
        title: 'METCO Cadet Corps Emerges Champions at Eastern Regional Inter-College Parade',
        category: 'Campus Life',
        summary: 'The college cadet displayed outstanding precision drill and military discipline at Koforidua.',
        content: 'The METCO Military Cadet Corps delivered a stellar performance to secure 1st position among all tertiary colleges of education in the Eastern Region during the annual Peace and Security Drill Competition.',
        imageUrl: 'https://images.unsplash.com/photo-1526976668912-1a811878dd37?w=800&auto=format&fit=crop',
        author: 'Sports & Cadet Secretariat',
        date: '2026-05-18',
        isFeatured: false
      }
    ],
    events: [
      {
        id: 'evt_1',
        title: '2026/2027 Matriculation Ceremony for Fresh Students',
        date: '2026-09-12',
        time: '09:00 AM GMT',
        venue: 'Rev. J. A. Appiah Memorial Auditorium, Akyem Asene Aboabo',
        category: 'Ceremony',
        description: 'Official swearing-in and swearing-of-matriculation-oath for all admitted Level 100 B.Ed teacher trainees.',
        organizer: 'Office of the Academic Registrar',
        isUpcoming: true
      },
      {
        id: 'evt_2',
        title: 'National Workshop on STEM Pedagogy in Basic Schools',
        date: '2026-08-25',
        time: '10:00 AM GMT',
        venue: 'METCO ICT & Innovation Center',
        category: 'Academic',
        description: 'Keynote addresses and practical interactive break-out sessions led by Ministry of Education facilitators and University of Ghana professors.',
        organizer: 'Department of Science & Mathematics Education',
        isUpcoming: true
      },
      {
        id: 'evt_3',
        title: 'Annual Wesleyan Cultural & Heritage Night',
        date: '2026-10-04',
        time: '06:00 PM GMT',
        venue: 'METCO Forecourt, Asene Aboabo',
        category: 'Cultural',
        description: 'A vibrant display of Ghanaian traditional dances, choral music, drama, and culinary exhibitions by student regional groups.',
        organizer: 'Student Representative Council (SRC)',
        isUpcoming: true
      }
    ],
    gallery: [
      {
        id: 'gal_1',
        title: 'METCO Main Administrative Block & Green Lawns',
        category: 'Campus Life',
        type: 'image',
        url: '/src/assets/images/metco_hero_campus_1785403089673.jpg',
        date: '2026-07-01'
      },
      {
        id: 'gal_2',
        title: '18th Congregation Ceremony Gown Procession',
        category: 'Graduation',
        type: 'image',
        url: '/src/assets/images/metco_graduation_ceremony_1785403117384.jpg',
        date: '2026-07-15'
      },
      {
        id: 'gal_3',
        title: 'Science Practicum in Biology Laboratory',
        category: 'Academics',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop',
        date: '2026-06-20'
      },
      {
        id: 'gal_4',
        title: 'Cadet Corps March Pass Practice',
        category: 'Co-Curricular',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1526976668912-1a811878dd37?w=800&auto=format&fit=crop',
        date: '2026-05-18'
      },
      {
        id: 'gal_5',
        title: 'METCO College Choir Performing at Wesleyan Chapel',
        category: 'Culture',
        type: 'image',
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop',
        date: '2026-04-12'
      },
      {
        id: 'gal_6',
        title: 'Campus Tour & Digital Learning Documentary',
        category: 'Campus Life',
        type: 'video',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnailUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop',
        date: '2026-03-30'
      }
    ],
    heroMedia: [
      {
        id: 'hm_1',
        title: 'Empowering Future Educators with Discipline & Excellence',
        subtitle: 'Methodist College of Education, Akyem Asene Aboabo — Excellence in Teacher Education since 1952.',
        mediaType: 'image',
        url: '/src/assets/images/metco_hero_campus_1785403089673.jpg',
        ctaText: 'Explore Programmes',
        ctaLink: '/academics',
        order: 1,
        active: true
      },
      {
        id: 'hm_2',
        title: 'Admissions Open for 2026/2027 Academic Year',
        subtitle: 'Apply today for Bachelor of Education degree programmes accredited by GTEC and affiliated to University of Ghana.',
        mediaType: 'image',
        url: '/src/assets/images/metco_graduation_ceremony_1785403117384.jpg',
        ctaText: 'Apply Now Online',
        ctaLink: '/admissions',
        order: 2,
        active: true
      }
    ],
    timetables: [
      {
        id: 'tt_1',
        courseCode: 'MAT 111',
        courseTitle: 'Basic Concepts in School Mathematics',
        day: 'Monday',
        time: '08:00 AM - 10:00 AM',
        venue: 'Lecture Theatre 2',
        lecturer: 'Dr. Kwame Nkrumah Osei',
        level: '100'
      },
      {
        id: 'tt_2',
        courseCode: 'EDC 101',
        courseTitle: 'Foundations of Education & Child Development',
        day: 'Tuesday',
        time: '10:30 AM - 12:30 PM',
        venue: 'Auditorium Hall A',
        lecturer: 'Dr. Grace Asantewaa',
        level: '100'
      },
      {
        id: 'tt_3',
        courseCode: 'SCI 205',
        courseTitle: 'Integrated Science Methods & Practicum',
        day: 'Wednesday',
        time: '01:30 PM - 03:30 PM',
        venue: 'Science Lab 1',
        lecturer: 'Dr. Kwame Nkrumah Osei',
        level: '200'
      },
      {
        id: 'tt_4',
        courseCode: 'ICT 301',
        courseTitle: 'Instructional Technology & E-Learning',
        day: 'Thursday',
        time: '09:00 AM - 11:00 AM',
        venue: 'ICT Innovation Lab',
        lecturer: 'Mr. Caleb Danso',
        level: '300'
      }
    ],
    results: [
      {
        id: 'res_1',
        studentId: 'usr_student1',
        studentName: 'Kofi Mensah Addo',
        courseCode: 'MAT 111',
        courseTitle: 'Basic Concepts in School Mathematics',
        credits: 3,
        score: 88,
        grade: 'A',
        semester: 'First Semester',
        academicYear: '2024/2025'
      },
      {
        id: 'res_2',
        studentId: 'usr_student1',
        studentName: 'Kofi Mensah Addo',
        courseCode: 'SCI 205',
        courseTitle: 'Integrated Science Methods & Practicum',
        credits: 4,
        score: 82,
        grade: 'B+',
        semester: 'Second Semester',
        academicYear: '2024/2025'
      },
      {
        id: 'res_3',
        studentId: 'usr_student2',
        studentName: 'Ama Serwaa Ampofo',
        courseCode: 'ECE 214',
        courseTitle: 'Play and Creative Arts in Early Childhood',
        credits: 3,
        score: 91,
        grade: 'A',
        semester: 'Second Semester',
        academicYear: '2024/2025'
      }
    ],
    attendance: [
      {
        id: 'att_1',
        courseCode: 'MAT 111',
        studentId: 'usr_student1',
        studentName: 'Kofi Mensah Addo',
        date: '2026-07-20',
        status: 'Present'
      },
      {
        id: 'att_2',
        courseCode: 'SCI 205',
        studentId: 'usr_student1',
        studentName: 'Kofi Mensah Addo',
        date: '2026-07-22',
        status: 'Present'
      },
      {
        id: 'att_3',
        courseCode: 'ECE 214',
        studentId: 'usr_student2',
        studentName: 'Ama Serwaa Ampofo',
        date: '2026-07-21',
        status: 'Present'
      }
    ],
    fees: [
      {
        id: 'fee_1',
        studentId: 'usr_student1',
        studentName: 'Kofi Mensah Addo',
        term: '2025/2026 Academic Year',
        amount: 4500,
        paidAmount: 4500,
        status: 'Paid',
        referenceNo: 'MT-PAY-2025-9812',
        date: '2025-10-10'
      },
      {
        id: 'fee_2',
        studentId: 'usr_student2',
        studentName: 'Ama Serwaa Ampofo',
        term: '2025/2026 Academic Year',
        amount: 4500,
        paidAmount: 3200,
        status: 'Partial',
        referenceNo: 'MT-PAY-2025-4421',
        date: '2025-10-12'
      }
    ],
    assignments: [
      {
        id: 'asg_1',
        courseCode: 'MAT 111',
        title: 'Pedagogical Analysis of Algebra Teaching in JHS',
        description: 'Prepare a 5-page instructional lesson plan using concrete manipulatives for teaching linear equations to Grade 8 learners.',
        dueDate: '2026-08-10',
        submittedCount: 38,
        totalStudents: 45,
        fileUrl: '#'
      },
      {
        id: 'asg_2',
        courseCode: 'ECE 214',
        title: 'Early Childhood Learning Materials Portfolio',
        description: 'Design and showcase 3 eco-friendly play artifacts constructed from local materials for early literacy development.',
        dueDate: '2026-08-15',
        submittedCount: 29,
        totalStudents: 32,
        fileUrl: '#'
      }
    ],
    announcements: [
      {
        id: 'anc_1',
        title: 'Submission of Semester Course Examination Papers',
        message: 'All academic staff are kindly requested to submit moderated end-of-semester examination scripts to HODs by August 14.',
        targetRole: 'Lecturer',
        priority: 'High',
        date: '2026-07-28'
      },
      {
        id: 'anc_2',
        title: 'Registration Deadline for Second Semester Courses',
        message: 'Online portal registration for all Level 100-400 students will officially close on Friday, August 8 at 11:59 PM.',
        targetRole: 'Student',
        priority: 'Medium',
        date: '2026-07-25'
      }
    ],
    settings: {
      collegeName: 'Methodist College of Education (METCO)',
      motto: 'Knowledge, Character, and Service',
      location: 'Akyem Asene Aboabo',
      region: 'Eastern Region, Ghana',
      phone1: '+233 24 456 7890',
      phone2: '+233 20 123 4567',
      email: 'info@metco.edu.gh',
      principalName: 'Rev. Dr. Emmanuel Boakye',
      academicYear: '2025/2026',
      currentSemester: 'Second Semester',
      whatsappNumber: '+233244567890'
    },
    contactMessages: [
      {
        id: 'msg_1',
        name: 'John K. Mensah',
        email: 'jmensah@gmail.com',
        phone: '+233 24 000 1122',
        subject: 'Inquiry regarding B.Ed Science Admission Cutoff',
        message: 'Hello Admissions Office, I would like to inquire if a WASSCE aggregate of 16 is eligible for the B.Ed JHS Science programme.',
        date: '2026-07-29',
        status: 'Unread'
      }
    ]
  };
};

class DBManager {
  private data: DBData;

  constructor() {
    this.data = this.loadData();
  }

  private loadData(): DBData {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(fileContent);
      }
    } catch (e) {
      console.error('Error loading DB file, re-initializing seed data:', e);
    }
    const initial = getInitialData();
    this.saveData(initial);
    return initial;
  }

  public saveData(customData?: DBData) {
    if (customData) {
      this.data = customData;
    }
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving DB file:', e);
    }
  }

  public get<K extends keyof DBData>(key: K): DBData[K] {
    return this.data[key];
  }

  public set<K extends keyof DBData>(key: K, value: DBData[K]) {
    this.data[key] = value;
    this.saveData();
  }

  public addItem<K extends keyof DBData>(key: K, item: any) {
    if (Array.isArray(this.data[key])) {
      (this.data[key] as any[]).unshift(item);
      this.saveData();
    }
  }

  public updateItem<K extends keyof DBData>(key: K, id: string, updatedFields: Partial<any>) {
    if (Array.isArray(this.data[key])) {
      const arr = this.data[key] as any[];
      const idx = arr.findIndex((i) => i.id === id);
      if (idx !== -1) {
        arr[idx] = { ...arr[idx], ...updatedFields };
        this.saveData();
        return arr[idx];
      }
    }
    return null;
  }

  public deleteItem<K extends keyof DBData>(key: K, id: string) {
    if (Array.isArray(this.data[key])) {
      const arr = this.data[key] as any[];
      this.data[key] = arr.filter((i) => i.id !== id) as any;
      this.saveData();
      return true;
    }
    return false;
  }
}

export const db = new DBManager();
