import {
  StudentProfile,
  AttendanceSubject,
  DailyAttendanceRecord,
  CiaSubjectMarks,
  SemesterResult,
  Course,
  TimetableSlot,
  ExamScheduleItem,
  FeeItem,
  OutingPass,
  BonafideApplication,
  UniversityNotice
} from '../types';

export const STUDENT_PROFILE: StudentProfile = {
  registerNumber: '99240040820',
  rollNumber: '24BCSE082',
  name: 'ANTONY CHRIS BRIGHTSON J',
  degree: 'B.Tech.',
  department: 'Computer Science and Engineering',
  program: 'B.Tech. / Computer Science and Engineering',
  semester: 2,
  section: '24S10',
  batch: '2024',
  academicYear: '2024-2025 (Academic Year)',
  regulation: 'R2024 (Autonomous Curriculum)',
  dateOfBirth: '02/11/2006',
  gender: 'Male',
  nationalityReligionCommunityCaste: 'INDIAN/CHRISTIAN/BC/CHRISTAIN NADAR',
  bloodGroup: 'O+ Positive',
  email: 'brightson.m@klu.ac.in',
  phone: '+91 98421 77319',
  aadharNumber: '727781705255',
  apaarId: '7721-9482-1049-3821',
  abcId: '200399300786',
  facultyAdvisor: 'Ms. S. RESHNI(8248925441)',
  proctorName: 'Ms. S. RESHNI',
  proctorDesignation: 'Assistant Professor / CSE',
  proctorEmail: 's.reshni@klu.ac.in',
  fatherName: 'JEYAKARAN T',
  motherName: 'J. Mary',
  parentPhone: '+91 94432 18920',
  address: 'JEYAKARAN T\n6/174,\nRC CHRUCH STREET\nTIRUNELVELI\nTAMILNADU\nINDIA - 627105',
  hostelResident: false,
  hostelName: 'Bharathi Boys Hostel',
  roomNumber: 'B-304',
  messType: 'Special Non-Veg Mess',
  busUser: true,
  busRouteNo: 'Route #14',
  busStop: 'Tirunelveli Junction'
};

export const ATTENDANCE_SUBJECTS: AttendanceSubject[] = [
  {
    code: 'CSE301',
    name: 'Compiler Design',
    faculty: 'Dr. S. Karthikeyan',
    type: 'Theory',
    totalHours: 42,
    attendedHours: 36,
    odHours: 2,
    absentHours: 4,
    percentage: 90.5
  },
  {
    code: 'CSE302',
    name: 'Cloud Computing & DevOps Architecture',
    faculty: 'Dr. M. Deepa Lakshmi',
    type: 'Theory',
    totalHours: 38,
    attendedHours: 32,
    odHours: 1,
    absentHours: 5,
    percentage: 86.8
  },
  {
    code: 'CSE303',
    name: 'Deep Learning & Neural Networks',
    faculty: 'Dr. P. Arulmozhi',
    type: 'Theory',
    totalHours: 40,
    attendedHours: 31,
    odHours: 1,
    absentHours: 8,
    percentage: 80.0
  },
  {
    code: 'CSE304',
    name: 'Full Stack Web Development & Microservices',
    faculty: 'Prof. R. Venkatesh',
    type: 'Theory',
    totalHours: 36,
    attendedHours: 30,
    odHours: 2,
    absentHours: 4,
    percentage: 88.9
  },
  {
    code: 'CSE305',
    name: 'Cryptography and Network Security',
    faculty: 'Dr. K. Senthil Kumar',
    type: 'Theory',
    totalHours: 39,
    attendedHours: 28,
    odHours: 1,
    absentHours: 10,
    percentage: 74.4 // slightly below 75% to showcase real institutional alert mechanism
  },
  {
    code: 'CSE306',
    name: 'Cloud Computing & Containerization Lab',
    faculty: 'Prof. J. Albert Raj',
    type: 'Practical',
    totalHours: 24,
    attendedHours: 22,
    odHours: 0,
    absentHours: 2,
    percentage: 91.7
  },
  {
    code: 'CSE307',
    name: 'Deep Learning Laboratory',
    faculty: 'Dr. P. Arulmozhi',
    type: 'Practical',
    totalHours: 24,
    attendedHours: 21,
    odHours: 1,
    absentHours: 2,
    percentage: 91.7
  },
  {
    code: 'ENG301',
    name: 'Executive Communication & Soft Skills',
    faculty: 'Mrs. T. Anitha',
    type: 'Theory',
    totalHours: 18,
    attendedHours: 16,
    odHours: 0,
    absentHours: 2,
    percentage: 88.9
  }
];

export const DAILY_ATTENDANCE_LOG: DailyAttendanceRecord[] = [
  { id: '1', date: '04-10-2026', day: 'Friday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Full attendance' },
  { id: '2', date: '03-10-2026', day: 'Thursday', period1: 'P', period2: 'P', period3: 'A', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Absent in P3 (Crypto)' },
  { id: '3', date: '02-10-2026', day: 'Wednesday', period1: '-', period2: '-', period3: '-', period4: '-', period5: '-', period6: '-', period7: '-', period8: '-', remark: 'Gandhi Jayanti - Holiday' },
  { id: '4', date: '01-10-2026', day: 'Tuesday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Full attendance' },
  { id: '5', date: '30-09-2026', day: 'Monday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'OD', period6: 'OD', period7: 'OD', period8: '-', remark: 'OD: Smart India Hackathon internal scrutiny' },
  { id: '6', date: '27-09-2026', day: 'Friday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Full attendance' },
  { id: '7', date: '26-09-2026', day: 'Thursday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Full attendance' },
  { id: '8', date: '25-09-2026', day: 'Wednesday', period1: 'P', period2: 'A', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Medical leave hour' },
  { id: '9', date: '24-09-2026', day: 'Tuesday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Full attendance' },
  { id: '10', date: '23-09-2026', day: 'Monday', period1: 'P', period2: 'P', period3: 'P', period4: 'P', period5: 'P', period6: 'P', period7: 'P', period8: '-', remark: 'Full attendance' }
];

export const CIA_MARKS_DATA: CiaSubjectMarks[] = [
  {
    code: 'CSE301',
    name: 'Compiler Design',
    cia1: 44,
    cia2: 46,
    cia3: 88,
    assignment: 4.8,
    quizAttendance: 5.0,
    totalInternal: 46.2,
    maxInternal: 50,
    gradeStatus: 'Good'
  },
  {
    code: 'CSE302',
    name: 'Cloud Computing & DevOps Architecture',
    cia1: 42,
    cia2: 45,
    cia3: 82,
    assignment: 4.5,
    quizAttendance: 4.8,
    totalInternal: 44.0,
    maxInternal: 50,
    gradeStatus: 'Good'
  },
  {
    code: 'CSE303',
    name: 'Deep Learning & Neural Networks',
    cia1: 40,
    cia2: 41,
    cia3: 79,
    assignment: 4.5,
    quizAttendance: 4.5,
    totalInternal: 41.5,
    maxInternal: 50,
    gradeStatus: 'Good'
  },
  {
    code: 'CSE304',
    name: 'Full Stack Web Development & Microservices',
    cia1: 48,
    cia2: 47,
    cia3: 92,
    assignment: 5.0,
    quizAttendance: 5.0,
    totalInternal: 48.5,
    maxInternal: 50,
    gradeStatus: 'Good'
  },
  {
    code: 'CSE305',
    name: 'Cryptography and Network Security',
    cia1: 37,
    cia2: 39,
    cia3: 74,
    assignment: 4.0,
    quizAttendance: 4.2,
    totalInternal: 38.6,
    maxInternal: 50,
    gradeStatus: 'Satisfactory'
  },
  {
    code: 'CSE306',
    name: 'Cloud Computing & Containerization Lab',
    cia1: 48,
    cia2: 49,
    cia3: 94,
    assignment: 5.0,
    quizAttendance: 5.0,
    totalInternal: 48.8,
    maxInternal: 50,
    gradeStatus: 'Good'
  },
  {
    code: 'CSE307',
    name: 'Deep Learning Laboratory',
    cia1: 46,
    cia2: 47,
    cia3: 90,
    assignment: 4.8,
    quizAttendance: 5.0,
    totalInternal: 47.6,
    maxInternal: 50,
    gradeStatus: 'Good'
  },
  {
    code: 'ENG301',
    name: 'Executive Communication & Soft Skills',
    cia1: 45,
    cia2: 47,
    cia3: 86,
    assignment: 4.9,
    quizAttendance: 4.8,
    totalInternal: 46.0,
    maxInternal: 50,
    gradeStatus: 'Good'
  }
];

export const SEMESTER_RESULTS_HISTORY: SemesterResult[] = [
  {
    semester: 1,
    sgpa: 8.42,
    totalCredits: 22,
    monthYear: 'DECEMBER 2023',
    courses: [
      { code: 'MAT101', title: 'Matrices and Advanced Calculus', credits: 4, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'PHY101', title: 'Engineering Physics', credits: 3, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'CSE101', title: 'Programming for Problem Solving using C', credits: 4, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Core' },
      { code: 'EEE101', title: 'Basic Electrical and Electronics Engineering', credits: 3, grade: 'B+', gradePoints: 7, result: 'PASS', courseType: 'Core' },
      { code: 'ENG101', title: 'Technical English & Professional Skills', credits: 2, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'PHY102', title: 'Physics Laboratory', credits: 1.5, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE102', title: 'Programming in C Laboratory', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'WKS101', title: 'Engineering Practices Workshop', credits: 1.5, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Lab' },
      { code: 'EVS101', title: 'Environmental Science & Sustainability', credits: 1, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'VAC' }
    ]
  },
  {
    semester: 2,
    sgpa: 8.65,
    totalCredits: 23,
    monthYear: 'MAY 2024',
    courses: [
      { code: 'MAT102', title: 'Differential Equations and Complex Variables', credits: 4, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CHY101', title: 'Engineering Chemistry & Materials', credits: 3, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'CSE103', title: 'Python Programming & Problem Solving', credits: 4, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Core' },
      { code: 'CSE104', title: 'Digital Principles and Computer Architecture', credits: 3, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'MEC101', title: 'Engineering Graphics & CAD Design', credits: 3, grade: 'B+', gradePoints: 7, result: 'PASS', courseType: 'Core' },
      { code: 'CSE105', title: 'Python Programming Laboratory', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CHY102', title: 'Chemistry Laboratory', credits: 1.5, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'TAM101', title: 'Heritage of Tamils (Tamil Marabu)', credits: 1.5, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'VAC' },
      { code: 'LIB101', title: 'Information Literacy & Open Source', credits: 1, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'VAC' }
    ]
  },
  {
    semester: 3,
    sgpa: 8.58,
    totalCredits: 24,
    monthYear: 'DECEMBER 2024',
    courses: [
      { code: 'MAT201', title: 'Discrete Mathematics and Graph Theory', credits: 4, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'CSE201', title: 'Data Structures and Algorithms', credits: 4, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Core' },
      { code: 'CSE202', title: 'Object Oriented Programming using Java', credits: 3, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CSE203', title: 'Database Management Systems', credits: 3, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'ECE201', title: 'Microprocessors and Interfacing', credits: 3, grade: 'B+', gradePoints: 7, result: 'PASS', courseType: 'Core' },
      { code: 'CSE204', title: 'Data Structures Laboratory', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE205', title: 'DBMS and SQL Laboratory', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE206', title: 'Java Programming Laboratory', credits: 2, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Lab' },
      { code: 'TAM102', title: 'Tamils and Technology', credits: 1, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'VAC' }
    ]
  },
  {
    semester: 4,
    sgpa: 8.82,
    totalCredits: 25,
    monthYear: 'MAY 2025',
    courses: [
      { code: 'MAT202', title: 'Probability, Statistics & Random Processes', credits: 4, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CSE207', title: 'Operating Systems & System Programming', credits: 4, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Core' },
      { code: 'CSE208', title: 'Computer Networks and Protocols', credits: 3, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CSE209', title: 'Design and Analysis of Algorithms', credits: 4, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'CSE210', title: 'Software Engineering & Agile Methodologies', credits: 3, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CSE211', title: 'Operating Systems & Linux Kernel Lab', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE212', title: 'Networks Simulation Laboratory', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE213', title: 'Competitive Coding & Algorithms Lab', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'NSS101', title: 'National Service Scheme & Community Service', credits: 1, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'VAC' }
    ]
  },
  {
    semester: 5,
    sgpa: 8.94,
    totalCredits: 24,
    monthYear: 'DECEMBER 2025',
    courses: [
      { code: 'CSE311', title: 'Theory of Computation & Automata', credits: 4, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CSE312', title: 'Artificial Intelligence & Expert Systems', credits: 3, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Core' },
      { code: 'CSE313', title: 'Internet of Things (IoT) Systems', credits: 3, grade: 'A+', gradePoints: 9, result: 'PASS', courseType: 'Core' },
      { code: 'CSE314', title: 'Mobile Application Development (Flutter/Android)', credits: 3, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Elective' },
      { code: 'MGT301', title: 'Principles of Management & Engineering Economics', credits: 3, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'Core' },
      { code: 'CSE315', title: 'Artificial Intelligence Laboratory', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE316', title: 'Mobile Applications Development Lab', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Lab' },
      { code: 'CSE317', title: 'Industrial Internship / Summer Project', credits: 2, grade: 'O', gradePoints: 10, result: 'PASS', courseType: 'Core' },
      { code: 'CIP101', title: 'Constitution of India and Professional Ethics', credits: 2, grade: 'A', gradePoints: 8, result: 'PASS', courseType: 'VAC' }
    ]
  }
];

export const FFCS_COURSES: Course[] = [
  {
    id: 'c1',
    code: 'CSE301',
    title: 'Compiler Design',
    category: 'Professional Core',
    credits: 4,
    slot: 'Slot A (Mon 08:45, Tue 09:40, Wed 10:55, Fri 11:50)',
    faculty: 'Dr. S. Karthikeyan',
    room: 'AB-301 (Academic Block III)',
    availableSeats: 4,
    isRegistered: true
  },
  {
    id: 'c2',
    code: 'CSE302',
    title: 'Cloud Computing & DevOps Architecture',
    category: 'Professional Core',
    credits: 3,
    slot: 'Slot B (Mon 09:40, Wed 11:50, Thu 08:45)',
    faculty: 'Dr. M. Deepa Lakshmi',
    room: 'AB-302',
    availableSeats: 8,
    isRegistered: true
  },
  {
    id: 'c3',
    code: 'CSE303',
    title: 'Deep Learning & Neural Networks',
    category: 'Professional Core',
    credits: 4,
    slot: 'Slot C (Tue 10:55, Thu 09:40, Fri 08:45)',
    faculty: 'Dr. P. Arulmozhi',
    room: 'AB-304',
    availableSeats: 2,
    isRegistered: true
  },
  {
    id: 'c4',
    code: 'CSE304',
    title: 'Full Stack Web Development & Microservices',
    category: 'Professional Elective',
    credits: 3,
    slot: 'Slot D (Mon 11:50, Wed 01:45, Fri 09:40)',
    faculty: 'Prof. R. Venkatesh',
    room: 'AB-305',
    availableSeats: 6,
    isRegistered: true
  },
  {
    id: 'c5',
    code: 'CSE305',
    title: 'Cryptography and Network Security',
    category: 'Professional Core',
    credits: 3,
    slot: 'Slot E (Tue 01:45, Thu 10:55, Fri 01:45)',
    faculty: 'Dr. K. Senthil Kumar',
    room: 'AB-301',
    availableSeats: 5,
    isRegistered: true
  },
  {
    id: 'c6',
    code: 'CSE306',
    title: 'Cloud Computing & Containerization Lab',
    category: 'Laboratory',
    credits: 1.5,
    slot: 'Slot L1 (Mon 02:40 - 04:30)',
    faculty: 'Prof. J. Albert Raj',
    room: 'Turing Computer Lab IV',
    availableSeats: 12,
    isRegistered: true
  },
  {
    id: 'c7',
    code: 'CSE307',
    title: 'Deep Learning Laboratory',
    category: 'Laboratory',
    credits: 1.5,
    slot: 'Slot L2 (Thu 02:40 - 04:30)',
    faculty: 'Dr. P. Arulmozhi',
    room: 'AI & GPU Supercomputing Lab',
    availableSeats: 10,
    isRegistered: true
  },
  {
    id: 'c8',
    code: 'ENG301',
    title: 'Executive Communication & Soft Skills',
    category: 'VAC',
    credits: 1,
    slot: 'Slot F (Wed 02:40)',
    faculty: 'Mrs. T. Anitha',
    room: 'Lang Lab II',
    availableSeats: 15,
    isRegistered: true
  },
  // Electives available to add
  {
    id: 'c9',
    code: 'CSE421',
    title: 'Blockchain Architecture & Smart Contracts',
    category: 'Professional Elective',
    credits: 3,
    slot: 'Slot G (Tue 02:40, Thu 01:45)',
    faculty: 'Dr. N. Rajesh',
    room: 'AB-402',
    availableSeats: 18,
    isRegistered: false
  },
  {
    id: 'c10',
    code: 'CSE422',
    title: 'Natural Language Processing & LLMs',
    category: 'Professional Elective',
    credits: 3,
    slot: 'Slot H (Mon 01:45, Fri 02:40)',
    faculty: 'Dr. G. Suganya',
    room: 'AB-405',
    availableSeats: 14,
    isRegistered: false
  },
  {
    id: 'c11',
    code: 'ECE391',
    title: 'Robotics, Sensors and Actuators',
    category: 'Open Elective',
    credits: 3,
    slot: 'Slot OE (Wed 03:35, Fri 03:35)',
    faculty: 'Dr. V. Murugesh (ECE Dept)',
    room: 'ECE Seminar Hall',
    availableSeats: 22,
    isRegistered: false
  },
  {
    id: 'c12',
    code: 'MBA310',
    title: 'Entrepreneurship & Startup Fundamentals',
    category: 'Open Elective',
    credits: 3,
    slot: 'Slot OE2 (Tue 03:35, Thu 03:35)',
    faculty: 'Dr. S. Sivakumar (KARE Business School)',
    room: 'KBS Hall 1',
    availableSeats: 30,
    isRegistered: false
  }
];

export const WEEKLY_TIMETABLE: Record<string, TimetableSlot[]> = {
  Monday: [
    { period: 1, time: '08:45 - 09:40', courseCode: 'CSE301', courseName: 'Compiler Design', room: 'AB-301', faculty: 'Dr. S. Karthikeyan', type: 'Theory' },
    { period: 2, time: '09:40 - 10:35', courseCode: 'CSE302', courseName: 'Cloud Computing & DevOps', room: 'AB-302', faculty: 'Dr. M. Deepa Lakshmi', type: 'Theory' },
    { period: 3, time: '10:55 - 11:50', courseCode: 'CSE303', courseName: 'Deep Learning', room: 'AB-304', faculty: 'Dr. P. Arulmozhi', type: 'Theory' },
    { period: 4, time: '11:50 - 12:45', courseCode: 'CSE304', courseName: 'Full Stack Web Dev', room: 'AB-305', faculty: 'Prof. R. Venkatesh', type: 'Theory' },
    { period: 5, time: '01:45 - 02:40', courseCode: 'CSE305', courseName: 'Cryptography & Security', room: 'AB-301', faculty: 'Dr. K. Senthil Kumar', type: 'Theory' },
    { period: 6, time: '02:40 - 03:35', courseCode: 'CSE306', courseName: 'Cloud Lab (Session 1)', room: 'Turing Lab IV', faculty: 'Prof. J. Albert Raj', type: 'Lab' },
    { period: 7, time: '03:35 - 04:30', courseCode: 'CSE306', courseName: 'Cloud Lab (Session 2)', room: 'Turing Lab IV', faculty: 'Prof. J. Albert Raj', type: 'Lab' }
  ],
  Tuesday: [
    { period: 1, time: '08:45 - 09:40', courseCode: 'CSE304', courseName: 'Full Stack Web Dev', room: 'AB-305', faculty: 'Prof. R. Venkatesh', type: 'Theory' },
    { period: 2, time: '09:40 - 10:35', courseCode: 'CSE301', courseName: 'Compiler Design', room: 'AB-301', faculty: 'Dr. S. Karthikeyan', type: 'Theory' },
    { period: 3, time: '10:55 - 11:50', courseCode: 'CSE303', courseName: 'Deep Learning', room: 'AB-304', faculty: 'Dr. P. Arulmozhi', type: 'Theory' },
    { period: 4, time: '11:50 - 12:45', courseCode: 'CSE302', courseName: 'Cloud Computing & DevOps', room: 'AB-302', faculty: 'Dr. M. Deepa Lakshmi', type: 'Theory' },
    { period: 5, time: '01:45 - 02:40', courseCode: 'CSE305', courseName: 'Cryptography & Security', room: 'AB-301', faculty: 'Dr. K. Senthil Kumar', type: 'Theory' },
    { period: 6, time: '02:40 - 03:35', courseCode: 'ENG301', courseName: 'Soft Skills Practice', room: 'Lang Lab II', faculty: 'Mrs. T. Anitha', type: 'Theory' },
    { period: 7, time: '03:35 - 04:30', courseCode: 'LIB301', courseName: 'Library / Research Hour', room: 'Central Library', faculty: 'Chief Librarian', type: 'Theory' }
  ],
  Wednesday: [
    { period: 1, time: '08:45 - 09:40', courseCode: 'CSE302', courseName: 'Cloud Computing & DevOps', room: 'AB-302', faculty: 'Dr. M. Deepa Lakshmi', type: 'Theory' },
    { period: 2, time: '09:40 - 10:35', courseCode: 'CSE305', courseName: 'Cryptography & Security', room: 'AB-301', faculty: 'Dr. K. Senthil Kumar', type: 'Theory' },
    { period: 3, time: '10:55 - 11:50', courseCode: 'CSE301', courseName: 'Compiler Design', room: 'AB-301', faculty: 'Dr. S. Karthikeyan', type: 'Theory' },
    { period: 4, time: '11:50 - 12:45', courseCode: 'CSE303', courseName: 'Deep Learning', room: 'AB-304', faculty: 'Dr. P. Arulmozhi', type: 'Theory' },
    { period: 5, time: '01:45 - 02:40', courseCode: 'CSE304', courseName: 'Full Stack Web Dev', room: 'AB-305', faculty: 'Prof. R. Venkatesh', type: 'Theory' },
    { period: 6, time: '02:40 - 03:35', courseCode: 'ENG301', courseName: 'Executive Communication', room: 'Lang Lab II', faculty: 'Mrs. T. Anitha', type: 'Theory' },
    { period: 7, time: '03:35 - 04:30', courseCode: 'CSE399', courseName: 'Mentoring & Proctor Meet', room: 'Staff Room 204', faculty: 'Dr. K. Senthil Kumar', type: 'Theory' }
  ],
  Thursday: [
    { period: 1, time: '08:45 - 09:40', courseCode: 'CSE302', courseName: 'Cloud Computing & DevOps', room: 'AB-302', faculty: 'Dr. M. Deepa Lakshmi', type: 'Theory' },
    { period: 2, time: '09:40 - 10:35', courseCode: 'CSE303', courseName: 'Deep Learning', room: 'AB-304', faculty: 'Dr. P. Arulmozhi', type: 'Theory' },
    { period: 3, time: '10:55 - 11:50', courseCode: 'CSE305', courseName: 'Cryptography & Security', room: 'AB-301', faculty: 'Dr. K. Senthil Kumar', type: 'Theory' },
    { period: 4, time: '11:50 - 12:45', courseCode: 'CSE301', courseName: 'Compiler Design', room: 'AB-301', faculty: 'Dr. S. Karthikeyan', type: 'Theory' },
    { period: 5, time: '01:45 - 02:40', courseCode: 'CSE304', courseName: 'Full Stack Web Dev', room: 'AB-305', faculty: 'Prof. R. Venkatesh', type: 'Theory' },
    { period: 6, time: '02:40 - 03:35', courseCode: 'CSE307', courseName: 'Deep Learning Lab (S1)', room: 'GPU Supercomputing Lab', faculty: 'Dr. P. Arulmozhi', type: 'Lab' },
    { period: 7, time: '03:35 - 04:30', courseCode: 'CSE307', courseName: 'Deep Learning Lab (S2)', room: 'GPU Supercomputing Lab', faculty: 'Dr. P. Arulmozhi', type: 'Lab' }
  ],
  Friday: [
    { period: 1, time: '08:45 - 09:40', courseCode: 'CSE303', courseName: 'Deep Learning', room: 'AB-304', faculty: 'Dr. P. Arulmozhi', type: 'Theory' },
    { period: 2, time: '09:40 - 10:35', courseCode: 'CSE304', courseName: 'Full Stack Web Dev', room: 'AB-305', faculty: 'Prof. R. Venkatesh', type: 'Theory' },
    { period: 3, time: '10:55 - 11:50', courseCode: 'CSE301', courseName: 'Compiler Design', room: 'AB-301', faculty: 'Dr. S. Karthikeyan', type: 'Theory' },
    { period: 4, time: '11:50 - 12:45', courseCode: 'CSE302', courseName: 'Cloud Computing & DevOps', room: 'AB-302', faculty: 'Dr. M. Deepa Lakshmi', type: 'Theory' },
    { period: 5, time: '01:45 - 02:40', courseCode: 'CSE305', courseName: 'Cryptography & Security', room: 'AB-301', faculty: 'Dr. K. Senthil Kumar', type: 'Theory' },
    { period: 6, time: '02:40 - 03:35', courseCode: 'SPT101', courseName: 'Sports / Physical Education', room: 'KARE Sports Stadium', faculty: 'Physical Director', type: 'Theory' },
    { period: 7, time: '03:35 - 04:30', courseCode: 'CLB101', courseName: 'Technical Clubs (ACM/IEEE)', room: 'Seminar Hall 3', faculty: 'Club Faculty Advisor', type: 'Theory' }
  ]
};

export const EXAM_SCHEDULE: ExamScheduleItem[] = [
  { courseCode: 'CSE301', courseName: 'Compiler Design', date: '18-11-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'Exam Hall 304, AB-III', seatNo: 'R3-C2-Desk 14', status: 'Scheduled' },
  { courseCode: 'CSE302', courseName: 'Cloud Computing & DevOps Architecture', date: '21-11-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'Exam Hall 304, AB-III', seatNo: 'R3-C2-Desk 14', status: 'Scheduled' },
  { courseCode: 'CSE303', courseName: 'Deep Learning & Neural Networks', date: '24-11-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'Exam Hall 304, AB-III', seatNo: 'R3-C2-Desk 14', status: 'Scheduled' },
  { courseCode: 'CSE304', courseName: 'Full Stack Web Development & Microservices', date: '27-11-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'Exam Hall 304, AB-III', seatNo: 'R3-C2-Desk 14', status: 'Scheduled' },
  { courseCode: 'CSE305', courseName: 'Cryptography and Network Security', date: '30-11-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'Exam Hall 304, AB-III', seatNo: 'R3-C2-Desk 14', status: 'Scheduled' },
  { courseCode: 'CSE306', courseName: 'Cloud Computing & Containerization Lab', date: '04-12-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'Turing Lab IV', seatNo: 'System Terminal #24', status: 'Scheduled' },
  { courseCode: 'CSE307', courseName: 'Deep Learning Laboratory', date: '07-12-2026', session: 'FN (09:30 AM - 12:30 PM)', hallNo: 'GPU Supercomputing Lab', seatNo: 'Workstation #12', status: 'Scheduled' }
];

export const FEE_ITEMS: FeeItem[] = [
  { id: 'FEE-2026-01', title: 'Semester VI Tuition & Academic Development Fee', amount: 85000, dueDate: '15-08-2026', status: 'Paid', receiptNo: 'KARE/2026/TF/84920', paidDate: '12-08-2026', mode: 'SBI NetBanking (Ref: SBIN82910482)' },
  { id: 'FEE-2026-02', title: 'Even Semester Hosteller Mess & Room Rent (Bharathi Hostel)', amount: 48000, dueDate: '20-08-2026', status: 'Paid', receiptNo: 'KARE/2026/HF/29410', paidDate: '14-08-2026', mode: 'HDFC UPI (Ref: 429184029184)' },
  { id: 'FEE-2026-03', title: 'End Semester Examination Fee (Theory & Practical Courses)', amount: 3850, dueDate: '25-10-2026', status: 'Pending' },
  { id: 'FEE-2026-04', title: 'Value Added & Special Certification Training Fee', amount: 2500, dueDate: '30-10-2026', status: 'Pending' }
];

export const OUTING_PASSES: OutingPass[] = [
  { id: 'OP-9821', purpose: 'Weekend Home Visit to Madurai with parent consent', outDate: '27-09-2026 05:00 PM', inDate: '29-09-2026 07:30 PM', status: 'Approved', approvedBy: 'Dr. K. Senthil Kumar (Proctor)' },
  { id: 'OP-9740', purpose: 'Book purchase & project hardware materials in Sivakasi', outDate: '14-09-2026 04:30 PM', inDate: '14-09-2026 08:30 PM', status: 'Approved', approvedBy: 'Mr. R. Muthiah (Hostel Warden)' }
];

export const BONAFIDE_APPLICATIONS: BonafideApplication[] = [
  { id: 'BF-2026-881', purpose: 'Applying for Indian Passport renewal at RPO Madurai', appliedDate: '18-09-2026', status: 'Issued', certificateNumber: 'KARE/CERT/2026/08492' },
  { id: 'BF-2026-904', purpose: 'Education Loan Subsidy verification for State Bank of India', appliedDate: '28-09-2026', status: 'Issued', certificateNumber: 'KARE/CERT/2026/09120' }
];

export const UNIVERSITY_NOTICES: UniversityNotice[] = [
  {
    id: 'n1',
    title: 'End Semester Examination Nov/Dec 2026 Schedule & Hall Ticket Release',
    date: '03-10-2026',
    category: 'Exam Cell',
    isImportant: true,
    content: 'The Office of the Controller of Examinations (CoE) announces the finalized timetable for B.Tech End Semester Examinations (Nov/Dec 2026). Hall tickets can be downloaded directly from the SIS portal. Mandatory 75% attendance is verified.'
  },
  {
    id: 'n2',
    title: 'FFCS Phase-II Add / Drop Period Notification for Winter 2026-27',
    date: '01-10-2026',
    category: 'Academics',
    isImportant: true,
    content: 'Students wishing to alter elective courses or laboratory slots under the Fully Flexible Credit System (FFCS) may do so before 10th October 2026. Ensure minimum 16 and maximum 28 registered credits.'
  },
  {
    id: 'n3',
    title: 'Exam Fee Payment Deadline Extension for Regular & Arrear Papers',
    date: '28-09-2026',
    category: 'Fee',
    isImportant: false,
    content: 'Last date for online payment of End Semester Examination fee without fine is extended up to 25th October 2026. Payments can be completed online via SIS payment gateway.'
  },
  {
    id: 'n4',
    title: 'Hostel Night Study Hours and Wi-Fi Bandwidth Upgrade',
    date: '24-09-2026',
    category: 'Hostel',
    isImportant: false,
    content: 'Hostel study halls will remain open until 02:00 AM with high-speed Wi-Fi during the exam preparation period. Students are advised to maintain silent study protocol.'
  },
  {
    id: 'n5',
    title: '38th Annual Convocation 2026 - Registration Guidelines',
    date: '15-09-2026',
    category: 'General',
    isImportant: false,
    content: 'Graduands of academic batch 2022-2026 are invited to register for the 38th Annual Convocation ceremony to be held at KARE University Auditorium.'
  }
];
