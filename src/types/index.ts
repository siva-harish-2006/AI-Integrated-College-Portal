export type UserRole = 'student' | 'faculty' | 'authorizer';

export interface StudentProfile {
  registerNumber: string;
  rollNumber: string;
  name: string;
  degree: string;
  department: string;
  program: string;
  semester: number;
  section: string;
  batch: string;
  academicYear: string;
  regulation: string;
  dateOfBirth: string;
  gender: string;
  nationalityReligionCommunityCaste: string;
  bloodGroup: string;
  email: string;
  phone: string;
  aadharNumber: string;
  apaarId: string;
  abcId: string;
  facultyAdvisor: string;
  proctorName: string;
  proctorDesignation: string;
  proctorEmail: string;
  fatherName: string;
  motherName: string;
  parentPhone: string;
  address: string;
  hostelResident: boolean;
  hostelName?: string;
  roomNumber?: string;
  messType?: string;
  busUser: boolean;
  busRouteNo?: string;
  busStop?: string;
}

export interface AttendanceSubject {
  code: string;
  name: string;
  faculty: string;
  type: 'Theory' | 'Practical' | 'Embedded';
  totalHours: number;
  attendedHours: number;
  odHours: number;
  absentHours: number;
  percentage: number;
}

export interface DailyAttendanceRecord {
  id: string;
  date: string;
  day: string;
  period1: 'P' | 'A' | 'OD' | '-';
  period2: 'P' | 'A' | 'OD' | '-';
  period3: 'P' | 'A' | 'OD' | '-';
  period4: 'P' | 'A' | 'OD' | '-';
  period5: 'P' | 'A' | 'OD' | '-';
  period6: 'P' | 'A' | 'OD' | '-';
  period7: 'P' | 'A' | 'OD' | '-';
  period8: 'P' | 'A' | 'OD' | '-';
  remark?: string;
}

export interface CiaSubjectMarks {
  code: string;
  name: string;
  cia1: number; // out of 50
  cia2: number; // out of 50
  cia3: number; // out of 100 (Model)
  assignment: number; // out of 5
  quizAttendance: number; // out of 5
  totalInternal: number; // out of 50
  maxInternal: 50;
  gradeStatus: 'Good' | 'Satisfactory' | 'Needs Improvement';
}

export interface SemesterCourseGrade {
  code: string;
  title: string;
  credits: number;
  grade: 'O' | 'A+' | 'A' | 'B+' | 'B' | 'C' | 'P' | 'F';
  gradePoints: number;
  result: 'PASS' | 'FAIL';
  courseType: 'Core' | 'Elective' | 'Lab' | 'VAC';
}

export interface SemesterResult {
  semester: number;
  sgpa: number;
  totalCredits: number;
  monthYear: string;
  courses: SemesterCourseGrade[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: 'Professional Core' | 'Professional Elective' | 'Open Elective' | 'Laboratory' | 'VAC';
  credits: number;
  slot: string;
  faculty: string;
  room: string;
  availableSeats: number;
  isRegistered: boolean;
}

export interface TimetableSlot {
  period: number;
  time: string;
  courseCode: string;
  courseName: string;
  room: string;
  faculty: string;
  type: 'Theory' | 'Lab';
}

export interface ExamScheduleItem {
  courseCode: string;
  courseName: string;
  date: string;
  session: 'FN (09:30 AM - 12:30 PM)' | 'AN (01:30 PM - 04:30 PM)';
  hallNo: string;
  seatNo: string;
  status: 'Scheduled' | 'Completed';
}

export interface FeeItem {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending';
  receiptNo?: string;
  paidDate?: string;
  mode?: string;
}

export interface OutingPass {
  id: string;
  purpose: string;
  outDate: string;
  inDate: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  approvedBy?: string;
}

export interface BonafideApplication {
  id: string;
  purpose: string;
  otherPurpose?: string;
  appliedDate: string;
  status: 'Issued' | 'Processing';
  certificateNumber?: string;
}

export interface UniversityNotice {
  id: string;
  title: string;
  date: string;
  category: 'Exam Cell' | 'Academics' | 'Fee' | 'General' | 'Hostel';
  isImportant?: boolean;
  content: string;
}
