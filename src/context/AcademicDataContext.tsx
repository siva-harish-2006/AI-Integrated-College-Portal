import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface StudentRosterItem {
  registerNumber: string;
  rollNumber: string;
  name: string;
  status: 'P' | 'A' | 'OD';
  attendancePercentage: number;
}

export interface SubjectAttendanceRecord {
  code: string;
  name: string;
  conducted: number;
  attended: number;
  onduty: number;
  medicalLeave: number;
  restrictedHoliday: number;
  extraHours: string;
  percentage: string;
  faculty: string;
}

export interface StudentMarkRecord {
  registerNumber: string;
  studentName: string;
  rollNumber: string;
  courseCode: string;
  assessment: string; // 'Sessional-I' | 'Sessional-II' | 'Model Exam' | 'Assignment'
  marks: number;
  maxMarks: number;
  grade: string;
}

export interface RevaluationRequest {
  id: number;
  registerNumber: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  exam: string;
  originalMark: number;
  originalGrade: string;
  revisedMark?: number;
  revisedGrade?: string;
  reason: string;
  status: string; // 'Pending Faculty Review' | 'Faculty Approved' | 'Faculty Rejected' | 'HOD Approved Wating for Payment' | 'Completed'
  facultyRemarks?: string;
  reviewedDate?: string;
}

export interface BacklogRequest {
  id: number;
  registerNumber: string;
  studentName: string;
  rollNumber: string;
  courseCode: string;
  courseName: string;
  category: 'Backlog' | 'Arrear';
  semester: number;
  credits: number;
  attemptNumber: number;
  status: string; // 'Pending Advisor Approval' | 'Approved by Faculty Advisor' | 'Rejected' | 'Under Review'
  appliedDate: string;
  proctorRemarks?: string;
  feesStatus: 'Paid' | 'Pending';
}

export interface CourseWithdrawalRequest {
  id: number;
  registerNumber: string;
  studentName: string;
  courseCode: string;
  courseName: string;
  reason: string;
  status: 'Pending Faculty Approval' | 'Approved by Faculty Advisor' | 'Rejected';
  appliedDate: string;
  remarks?: string;
}

export interface OutingApprovalRequest {
  id: string;
  registerNumber: string;
  studentName: string;
  roomNumber: string;
  purpose: string;
  outDate: string;
  inDate: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  parentConsent: boolean;
  remarks?: string;
}

interface AcademicDataContextType {
  // Attendance
  subjectAttendance: SubjectAttendanceRecord[];
  updateSubjectAttendance: (code: string, conducted: number, attended: number, onduty: number) => void;
  dailyAttendanceRoster: Record<string, StudentRosterItem[]>; // courseCode -> student roster
  markStudentDailyStatus: (courseCode: string, registerNumber: string, status: 'P' | 'A' | 'OD') => void;
  markAllRosterStatus: (courseCode: string, status: 'P' | 'A' | 'OD') => void;
  saveDailyAttendance: (courseCode: string, date: string, period: number) => void;

  // Marks
  studentMarks: StudentMarkRecord[];
  updateStudentMark: (registerNumber: string, courseCode: string, assessment: string, newMark: number) => void;
  batchUpdateMarks: (updates: { registerNumber: string; courseCode: string; assessment: string; marks: number }[]) => void;

  // Revaluation
  revaluationRequests: RevaluationRequest[];
  approveRevaluation: (id: number, revisedMark: number, revisedGrade: string, remarks: string) => void;
  rejectRevaluation: (id: number, remarks: string) => void;
  addNewRevaluation: (req: Omit<RevaluationRequest, 'id' | 'status'>) => void;

  // Backlog
  backlogRequests: BacklogRequest[];
  approveBacklog: (id: number, remarks: string) => void;
  rejectBacklog: (id: number, remarks: string) => void;
  addNewBacklog: (req: Omit<BacklogRequest, 'id' | 'status'>) => void;

  // Course Withdrawal
  withdrawalRequests: CourseWithdrawalRequest[];
  approveWithdrawal: (id: number, remarks: string) => void;
  rejectWithdrawal: (id: number, remarks: string) => void;

  // Outing Passes
  outingRequests: OutingApprovalRequest[];
  approveOuting: (id: string, remarks?: string) => void;
  rejectOuting: (id: string, remarks?: string) => void;

  // Reset to default
  resetAllData: () => void;
}

const STORAGE_KEY = 'kare_academic_data_v1';

// Initial Subjects Attendance Data (matching Screenshot 4)
const INITIAL_SUBJECT_ATTENDANCE: SubjectAttendanceRecord[] = [
  { code: 'CAT101', name: 'Basic Catering Service', conducted: 35, attended: 34, onduty: 1, medicalLeave: 0, restrictedHoliday: 0, extraHours: '', percentage: '100.0', faculty: 'MR. R. MAYANDI' },
  { code: '213CSE3301', name: 'Deep Learning', conducted: 55, attended: 48, onduty: 3, medicalLeave: 0, restrictedHoliday: 0, extraHours: '', percentage: '93.0', faculty: 'Mr. R. MARI SELVAN' },
  { code: '212CSE3303', name: 'Operating Systems', conducted: 58, attended: 53, onduty: 2, medicalLeave: 0, restrictedHoliday: 0, extraHours: '', percentage: '95.0', faculty: 'Dr. A. PARIVAZHAGAN' },
  { code: '212CSE3302', name: 'Computer Networks', conducted: 57, attended: 48, onduty: 2, medicalLeave: 0, restrictedHoliday: 0, extraHours: '', percentage: '88.0', faculty: 'DR.S.DHANASEKARAN' },
  { code: '212CSE3301', name: 'Design and Analysis of Algorithms', conducted: 58, attended: 48, onduty: 3, medicalLeave: 0, restrictedHoliday: 0, extraHours: '', percentage: '88.0', faculty: 'Mrs. J. BENITA' }
];

// Initial Class Roster for CSE Section 24S10
const BASE_STUDENTS = [
  { registerNumber: '99240040820', rollNumber: '24BCSE082', name: 'ANTONY CHRIS BRIGHTSON J', attendancePercentage: 88.0 },
  { registerNumber: '99240040821', rollNumber: '24BCSE083', name: 'VIGNESH R', attendancePercentage: 85.5 },
  { registerNumber: '99240040822', rollNumber: '24BCSE084', name: 'KAVITHA M', attendancePercentage: 94.2 },
  { registerNumber: '99240040823', rollNumber: '24BCSE085', name: 'PRAVEEN KUMAR S', attendancePercentage: 78.4 },
  { registerNumber: '99240040824', rollNumber: '24BCSE086', name: 'SNEHA D', attendancePercentage: 91.0 },
  { registerNumber: '99240040825', rollNumber: '24BCSE087', name: 'DINESH KARTHIK V', attendancePercentage: 72.8 },
  { registerNumber: '99240040826', rollNumber: '24BCSE088', name: 'AKSHAYA L', attendancePercentage: 89.5 },
  { registerNumber: '99240040827', rollNumber: '24BCSE089', name: 'MOHAMMED AASIF K', attendancePercentage: 82.0 }
];

const INITIAL_ROSTER: Record<string, StudentRosterItem[]> = {
  '212CSE3301': BASE_STUDENTS.map(s => ({ ...s, status: 'P' })),
  '212CSE3302': BASE_STUDENTS.map(s => ({ ...s, status: s.registerNumber === '99240040825' ? 'A' : 'P' })),
  '212CSE3303': BASE_STUDENTS.map(s => ({ ...s, status: 'P' })),
  '213CSE3301': BASE_STUDENTS.map(s => ({ ...s, status: s.registerNumber === '99240040820' ? 'OD' : 'P' })),
  'CAT101': BASE_STUDENTS.map(s => ({ ...s, status: 'P' }))
};

// Initial Marks Data
const INITIAL_STUDENT_MARKS: StudentMarkRecord[] = [
  // Antony Chris Brightson J (matching Screenshot 3)
  { registerNumber: '99240040820', studentName: 'ANTONY CHRIS BRIGHTSON J', rollNumber: '24BCSE082', courseCode: 'CAT101', assessment: 'Sessional-I', marks: 78, maxMarks: 100, grade: 'A' },
  { registerNumber: '99240040820', studentName: 'ANTONY CHRIS BRIGHTSON J', rollNumber: '24BCSE082', courseCode: '213CSE3301', assessment: 'Sessional-I', marks: 74, maxMarks: 100, grade: 'B+' },
  { registerNumber: '99240040820', studentName: 'ANTONY CHRIS BRIGHTSON J', rollNumber: '24BCSE082', courseCode: '212CSE3303', assessment: 'Sessional-I', marks: 82, maxMarks: 100, grade: 'A+' },
  { registerNumber: '99240040820', studentName: 'ANTONY CHRIS BRIGHTSON J', rollNumber: '24BCSE082', courseCode: '212CSE3302', assessment: 'Sessional-I', marks: 66, maxMarks: 100, grade: 'B' },
  { registerNumber: '99240040820', studentName: 'ANTONY CHRIS BRIGHTSON J', rollNumber: '24BCSE082', courseCode: '212CSE3301', assessment: 'Sessional-I', marks: 84, maxMarks: 100, grade: 'A+' },

  // Vignesh R
  { registerNumber: '99240040821', studentName: 'VIGNESH R', rollNumber: '24BCSE083', courseCode: '212CSE3301', assessment: 'Sessional-I', marks: 72, maxMarks: 100, grade: 'B+' },
  { registerNumber: '99240040821', studentName: 'VIGNESH R', rollNumber: '24BCSE083', courseCode: '212CSE3302', assessment: 'Sessional-I', marks: 68, maxMarks: 100, grade: 'B' },
  { registerNumber: '99240040821', studentName: 'VIGNESH R', rollNumber: '24BCSE083', courseCode: '212CSE3303', assessment: 'Sessional-I', marks: 75, maxMarks: 100, grade: 'A' },
  { registerNumber: '99240040821', studentName: 'VIGNESH R', rollNumber: '24BCSE083', courseCode: '213CSE3301', assessment: 'Sessional-I', marks: 80, maxMarks: 100, grade: 'A' },

  // Kavitha M
  { registerNumber: '99240040822', studentName: 'KAVITHA M', rollNumber: '24BCSE084', courseCode: '212CSE3301', assessment: 'Sessional-I', marks: 94, maxMarks: 100, grade: 'O' },
  { registerNumber: '99240040822', studentName: 'KAVITHA M', rollNumber: '24BCSE084', courseCode: '212CSE3302', assessment: 'Sessional-I', marks: 88, maxMarks: 100, grade: 'A+' },
  { registerNumber: '99240040822', studentName: 'KAVITHA M', rollNumber: '24BCSE084', courseCode: '212CSE3303', assessment: 'Sessional-I', marks: 91, maxMarks: 100, grade: 'O' },
  { registerNumber: '99240040822', studentName: 'KAVITHA M', rollNumber: '24BCSE084', courseCode: '213CSE3301', assessment: 'Sessional-I', marks: 89, maxMarks: 100, grade: 'A+' },

  // Dinesh Karthik V
  { registerNumber: '99240040825', studentName: 'DINESH KARTHIK V', rollNumber: '24BCSE087', courseCode: '212CSE3301', assessment: 'Sessional-I', marks: 58, maxMarks: 100, grade: 'C' },
  { registerNumber: '99240040825', studentName: 'DINESH KARTHIK V', rollNumber: '24BCSE087', courseCode: '212CSE3302', assessment: 'Sessional-I', marks: 52, maxMarks: 100, grade: 'P' },
  { registerNumber: '99240040825', studentName: 'DINESH KARTHIK V', rollNumber: '24BCSE087', courseCode: '212CSE3303', assessment: 'Sessional-I', marks: 61, maxMarks: 100, grade: 'B' },
  { registerNumber: '99240040825', studentName: 'DINESH KARTHIK V', rollNumber: '24BCSE087', courseCode: '213CSE3301', assessment: 'Sessional-I', marks: 55, maxMarks: 100, grade: 'C' }
];

// Initial Revaluation Requests (combines Screenshot 2 data + pending applications)
const INITIAL_REVALUATION_REQUESTS: RevaluationRequest[] = [
  {
    id: 1,
    registerNumber: '99240040820',
    studentName: 'ANTONY CHRIS BRIGHTSON J',
    courseCode: '212CSE2101',
    courseName: 'Database Management Systems',
    exam: 'EndSem-AprMay26',
    originalMark: 44,
    originalGrade: 'C',
    reason: 'Part-B Question 14(b) SQL Joins & Normalization answer was evaluated strictly; requesting re-totalling and answer script scrutiny.',
    status: 'Pending Faculty Review'
  },
  {
    id: 2,
    registerNumber: '99240040820',
    studentName: 'ANTONY CHRIS BRIGHTSON J',
    courseCode: '212CSE2301',
    courseName: 'Operating Systems',
    exam: 'EndSem',
    originalMark: 48,
    originalGrade: 'C',
    reason: 'Semaphore synchronization algorithm in Question 15(a) was fully written with pseudocode. Requesting review.',
    status: 'Pending Faculty Review'
  },
  {
    id: 3,
    registerNumber: '99240040821',
    studentName: 'VIGNESH R',
    courseCode: '212CSE3302',
    courseName: 'Computer Networks',
    exam: 'EndSem-AprMay26',
    originalMark: 41,
    originalGrade: 'P',
    reason: 'TCP congestion control window calculation diagram omitted from initial mark summation.',
    status: 'Pending Faculty Review'
  },
  {
    id: 4,
    registerNumber: '99240040825',
    studentName: 'DINESH KARTHIK V',
    courseCode: '213CSE3301',
    courseName: 'Deep Learning',
    exam: 'EndSem-AprMay26',
    originalMark: 38,
    originalGrade: 'RA',
    reason: 'Convolution layer arithmetic in Question 12(b) was accurate. Requesting re-evaluation to achieve pass grade.',
    status: 'Pending Faculty Review'
  }
];

// Initial Backlog Requests
const INITIAL_BACKLOG_REQUESTS: BacklogRequest[] = [
  {
    id: 101,
    registerNumber: '99240040820',
    studentName: 'ANTONY CHRIS BRIGHTSON J',
    rollNumber: '24BCSE082',
    courseCode: '211CHM1101',
    courseName: 'Engineering Chemistry',
    category: 'Backlog',
    semester: 1,
    credits: 3.0,
    attemptNumber: 1,
    status: 'Pending Advisor Approval',
    appliedDate: '01-10-2026',
    feesStatus: 'Paid'
  },
  {
    id: 102,
    registerNumber: '99240040820',
    studentName: 'ANTONY CHRIS BRIGHTSON J',
    rollNumber: '24BCSE082',
    courseCode: '212CSE2201',
    courseName: 'Discrete Mathematics',
    category: 'Backlog',
    semester: 2,
    credits: 4.0,
    attemptNumber: 1,
    status: 'Pending Advisor Approval',
    appliedDate: '02-10-2026',
    feesStatus: 'Paid'
  },
  {
    id: 103,
    registerNumber: '99240040823',
    studentName: 'PRAVEEN KUMAR S',
    rollNumber: '24BCSE085',
    courseCode: '211MAT1101',
    courseName: 'Engineering Mathematics I',
    category: 'Arrear',
    semester: 1,
    credits: 4.0,
    attemptNumber: 2,
    status: 'Pending Advisor Approval',
    appliedDate: '28-09-2026',
    feesStatus: 'Paid'
  },
  {
    id: 104,
    registerNumber: '99240040825',
    studentName: 'DINESH KARTHIK V',
    rollNumber: '24BCSE087',
    courseCode: '212CSE2102',
    courseName: 'Data Structures',
    category: 'Arrear',
    semester: 2,
    credits: 4.0,
    attemptNumber: 1,
    status: 'Pending Advisor Approval',
    appliedDate: '29-09-2026',
    feesStatus: 'Paid'
  }
];

// Initial Course Withdrawal Requests
const INITIAL_WITHDRAWAL_REQUESTS: CourseWithdrawalRequest[] = [
  {
    id: 201,
    registerNumber: '99240040820',
    studentName: 'ANTONY CHRIS BRIGHTSON J',
    courseCode: 'CAT101',
    courseName: 'Basic Catering Service',
    reason: 'High academic workload in core CSE courses; opting to fulfill open elective in Semester 4.',
    status: 'Pending Faculty Approval',
    appliedDate: '03-10-2026'
  },
  {
    id: 202,
    registerNumber: '99240040823',
    studentName: 'PRAVEEN KUMAR S',
    courseCode: '213NPT4102',
    courseName: 'Deep Reinforcement Learning (NPTEL)',
    reason: 'Clash with internal project work deadlines.',
    status: 'Pending Faculty Approval',
    appliedDate: '01-10-2026'
  }
];

// Initial Outing Pass Requests
const INITIAL_OUTING_REQUESTS: OutingApprovalRequest[] = [
  {
    id: 'OP-2026-901',
    registerNumber: '99240040820',
    studentName: 'ANTONY CHRIS BRIGHTSON J',
    roomNumber: 'B-304 (Bharathi Hostel)',
    purpose: 'Weekend Home Visit to Tirunelveli for family function',
    outDate: '10-10-2026 05:00 PM',
    inDate: '12-10-2026 08:00 PM',
    status: 'Pending',
    parentConsent: true
  },
  {
    id: 'OP-2026-902',
    registerNumber: '99240040825',
    studentName: 'DINESH KARTHIK V',
    roomNumber: 'A-210 (Bharathi Hostel)',
    purpose: 'Purchasing hardware components for Robotics club project at Madurai',
    outDate: '11-10-2026 09:00 AM',
    inDate: '11-10-2026 07:00 PM',
    status: 'Pending',
    parentConsent: true
  }
];

const AcademicDataContext = createContext<AcademicDataContextType | null>(null);

function calculateGrade(mark: number, maxMarks: number = 100): string {
  const percentage = (mark / maxMarks) * 100;
  if (percentage >= 90) return 'O';
  if (percentage >= 80) return 'A+';
  if (percentage >= 70) return 'A';
  if (percentage >= 60) return 'B+';
  if (percentage >= 50) return 'B';
  if (percentage >= 45) return 'C';
  if (percentage >= 40) return 'P';
  return 'RA';
}

export function AcademicDataProvider({ children }: { children: ReactNode }) {
  // Load state from localStorage or fallback
  const [subjectAttendance, setSubjectAttendance] = useState<SubjectAttendanceRecord[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_attendance`);
      return saved ? JSON.parse(saved) : INITIAL_SUBJECT_ATTENDANCE;
    } catch {
      return INITIAL_SUBJECT_ATTENDANCE;
    }
  });

  const [dailyAttendanceRoster, setDailyAttendanceRoster] = useState<Record<string, StudentRosterItem[]>>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_roster`);
      return saved ? JSON.parse(saved) : INITIAL_ROSTER;
    } catch {
      return INITIAL_ROSTER;
    }
  });

  const [studentMarks, setStudentMarks] = useState<StudentMarkRecord[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_marks`);
      return saved ? JSON.parse(saved) : INITIAL_STUDENT_MARKS;
    } catch {
      return INITIAL_STUDENT_MARKS;
    }
  });

  const [revaluationRequests, setRevaluationRequests] = useState<RevaluationRequest[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_revaluation`);
      return saved ? JSON.parse(saved) : INITIAL_REVALUATION_REQUESTS;
    } catch {
      return INITIAL_REVALUATION_REQUESTS;
    }
  });

  const [backlogRequests, setBacklogRequests] = useState<BacklogRequest[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_backlog`);
      return saved ? JSON.parse(saved) : INITIAL_BACKLOG_REQUESTS;
    } catch {
      return INITIAL_BACKLOG_REQUESTS;
    }
  });

  const [withdrawalRequests, setWithdrawalRequests] = useState<CourseWithdrawalRequest[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_withdrawal`);
      return saved ? JSON.parse(saved) : INITIAL_WITHDRAWAL_REQUESTS;
    } catch {
      return INITIAL_WITHDRAWAL_REQUESTS;
    }
  });

  const [outingRequests, setOutingRequests] = useState<OutingApprovalRequest[]>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_outing`);
      return saved ? JSON.parse(saved) : INITIAL_OUTING_REQUESTS;
    } catch {
      return INITIAL_OUTING_REQUESTS;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_attendance`, JSON.stringify(subjectAttendance));
      localStorage.setItem(`${STORAGE_KEY}_roster`, JSON.stringify(dailyAttendanceRoster));
      localStorage.setItem(`${STORAGE_KEY}_marks`, JSON.stringify(studentMarks));
      localStorage.setItem(`${STORAGE_KEY}_revaluation`, JSON.stringify(revaluationRequests));
      localStorage.setItem(`${STORAGE_KEY}_backlog`, JSON.stringify(backlogRequests));
      localStorage.setItem(`${STORAGE_KEY}_withdrawal`, JSON.stringify(withdrawalRequests));
      localStorage.setItem(`${STORAGE_KEY}_outing`, JSON.stringify(outingRequests));
    } catch (e) {
      console.error('Failed to sync academic state:', e);
    }
  }, [subjectAttendance, dailyAttendanceRoster, studentMarks, revaluationRequests, backlogRequests, withdrawalRequests, outingRequests]);

  // Attendance Handlers
  const updateSubjectAttendance = (code: string, conducted: number, attended: number, onduty: number) => {
    setSubjectAttendance((prev) =>
      prev.map((item) => {
        if (item.code === code) {
          const totalAttended = attended + onduty;
          const pct = conducted > 0 ? ((totalAttended / conducted) * 100).toFixed(1) : '100.0';
          return {
            ...item,
            conducted,
            attended,
            onduty,
            percentage: pct
          };
        }
        return item;
      })
    );
  };

  const markStudentDailyStatus = (courseCode: string, registerNumber: string, status: 'P' | 'A' | 'OD') => {
    setDailyAttendanceRoster((prev) => {
      const current = prev[courseCode] || BASE_STUDENTS.map(s => ({ ...s, status: 'P' as const }));
      const updated = current.map((st) => (st.registerNumber === registerNumber ? { ...st, status } : st));
      return { ...prev, [courseCode]: updated };
    });
  };

  const markAllRosterStatus = (courseCode: string, status: 'P' | 'A' | 'OD') => {
    setDailyAttendanceRoster((prev) => {
      const current = prev[courseCode] || BASE_STUDENTS.map(s => ({ ...s, status: 'P' as const }));
      const updated = current.map((st) => ({ ...st, status }));
      return { ...prev, [courseCode]: updated };
    });
  };

  const saveDailyAttendance = (courseCode: string, _date: string, _period: number) => {
    // When teacher commits a daily attendance hour:
    // Count present + OD for Brightson J (99240040820)
    const roster = dailyAttendanceRoster[courseCode] || [];
    const brightson = roster.find(r => r.registerNumber === '99240040820');

    setSubjectAttendance((prev) =>
      prev.map((sub) => {
        if (sub.code === courseCode) {
          const newConducted = sub.conducted + 1;
          const newAttended = brightson?.status === 'P' ? sub.attended + 1 : sub.attended;
          const newOD = brightson?.status === 'OD' ? sub.onduty + 1 : sub.onduty;
          const pct = ((newAttended + newOD) / newConducted * 100).toFixed(1);
          return {
            ...sub,
            conducted: newConducted,
            attended: newAttended,
            onduty: newOD,
            percentage: pct
          };
        }
        return sub;
      })
    );
  };

  // Marks Handlers
  const updateStudentMark = (registerNumber: string, courseCode: string, assessment: string, newMark: number) => {
    const validMark = Math.max(0, Math.min(100, newMark));
    const grade = calculateGrade(validMark);

    setStudentMarks((prev) => {
      const exists = prev.some(
        (m) => m.registerNumber === registerNumber && m.courseCode === courseCode && m.assessment === assessment
      );
      if (exists) {
        return prev.map((m) =>
          m.registerNumber === registerNumber && m.courseCode === courseCode && m.assessment === assessment
            ? { ...m, marks: validMark, grade }
            : m
        );
      } else {
        const student = BASE_STUDENTS.find(s => s.registerNumber === registerNumber);
        return [
          ...prev,
          {
            registerNumber,
            studentName: student?.name || 'STUDENT',
            rollNumber: student?.rollNumber || '',
            courseCode,
            assessment,
            marks: validMark,
            maxMarks: 100,
            grade
          }
        ];
      }
    });
  };

  const batchUpdateMarks = (updates: { registerNumber: string; courseCode: string; assessment: string; marks: number }[]) => {
    setStudentMarks((prev) => {
      const next = [...prev];
      for (const u of updates) {
        const validMark = Math.max(0, Math.min(100, u.marks));
        const grade = calculateGrade(validMark);
        const idx = next.findIndex(
          (m) => m.registerNumber === u.registerNumber && m.courseCode === u.courseCode && m.assessment === u.assessment
        );
        if (idx >= 0) {
          next[idx] = { ...next[idx], marks: validMark, grade };
        } else {
          const student = BASE_STUDENTS.find(s => s.registerNumber === u.registerNumber);
          next.push({
            registerNumber: u.registerNumber,
            studentName: student?.name || 'STUDENT',
            rollNumber: student?.rollNumber || '',
            courseCode: u.courseCode,
            assessment: u.assessment,
            marks: validMark,
            maxMarks: 100,
            grade
          });
        }
      }
      return next;
    });
  };

  // Revaluation Handlers
  const approveRevaluation = (id: number, revisedMark: number, revisedGrade: string, remarks: string) => {
    const today = new Date().toLocaleDateString('en-GB');
    setRevaluationRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: `Faculty Approved — Upgraded to ${revisedGrade} (${revisedMark}/100)`,
              revisedMark,
              revisedGrade,
              facultyRemarks: remarks,
              reviewedDate: today
            }
          : req
      )
    );
  };

  const rejectRevaluation = (id: number, remarks: string) => {
    const today = new Date().toLocaleDateString('en-GB');
    setRevaluationRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: 'Faculty Rejected — Valuation Confirmed',
              facultyRemarks: remarks,
              reviewedDate: today
            }
          : req
      )
    );
  };

  const addNewRevaluation = (req: Omit<RevaluationRequest, 'id' | 'status'>) => {
    setRevaluationRequests((prev) => [
      ...prev,
      {
        ...req,
        id: Date.now(),
        status: 'Pending Faculty Review'
      }
    ]);
  };

  // Backlog Handlers
  const approveBacklog = (id: number, remarks: string) => {
    setBacklogRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: 'Approved by Faculty Advisor',
              proctorRemarks: remarks || 'Eligible under R2024 regulations. Approved for End Sem exams.'
            }
          : req
      )
    );
  };

  const rejectBacklog = (id: number, remarks: string) => {
    setBacklogRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: 'Rejected by Advisor',
              proctorRemarks: remarks || 'Credit limit exceeded or prerequisite pending.'
            }
          : req
      )
    );
  };

  const addNewBacklog = (req: Omit<BacklogRequest, 'id' | 'status'>) => {
    setBacklogRequests((prev) => [
      ...prev,
      {
        ...req,
        id: Date.now(),
        status: 'Pending Advisor Approval'
      }
    ]);
  };

  // Course Withdrawal Handlers
  const approveWithdrawal = (id: number, remarks: string) => {
    setWithdrawalRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: 'Approved by Faculty Advisor',
              remarks: remarks || 'Course withdrawal approved per academic council guidelines.'
            }
          : req
      )
    );
  };

  const rejectWithdrawal = (id: number, remarks: string) => {
    setWithdrawalRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: 'Rejected',
              remarks: remarks || 'Minimum registered credits (16) required.'
            }
          : req
      )
    );
  };

  // Outing Pass Handlers
  const approveOuting = (id: string, remarks?: string) => {
    setOutingRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: 'Approved', remarks: remarks || 'Approved by Proctor' } : req))
    );
  };

  const rejectOuting = (id: string, remarks?: string) => {
    setOutingRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: 'Rejected', remarks: remarks || 'Parent consent unverified' } : req))
    );
  };

  const resetAllData = () => {
    setSubjectAttendance(INITIAL_SUBJECT_ATTENDANCE);
    setDailyAttendanceRoster(INITIAL_ROSTER);
    setStudentMarks(INITIAL_STUDENT_MARKS);
    setRevaluationRequests(INITIAL_REVALUATION_REQUESTS);
    setBacklogRequests(INITIAL_BACKLOG_REQUESTS);
    setWithdrawalRequests(INITIAL_WITHDRAWAL_REQUESTS);
    setOutingRequests(INITIAL_OUTING_REQUESTS);
  };

  return (
    <AcademicDataContext.Provider
      value={{
        subjectAttendance,
        updateSubjectAttendance,
        dailyAttendanceRoster,
        markStudentDailyStatus,
        markAllRosterStatus,
        saveDailyAttendance,
        studentMarks,
        updateStudentMark,
        batchUpdateMarks,
        revaluationRequests,
        approveRevaluation,
        rejectRevaluation,
        addNewRevaluation,
        backlogRequests,
        approveBacklog,
        rejectBacklog,
        addNewBacklog,
        withdrawalRequests,
        approveWithdrawal,
        rejectWithdrawal,
        outingRequests,
        approveOuting,
        rejectOuting,
        resetAllData
      }}
    >
      {children}
    </AcademicDataContext.Provider>
  );
}

export function useAcademicData() {
  const context = useContext(AcademicDataContext);
  if (!context) {
    throw new Error('useAcademicData must be used within an AcademicDataProvider');
  }
  return context;
}
