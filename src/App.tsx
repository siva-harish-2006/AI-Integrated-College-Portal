import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar, NavTabId } from './components/Sidebar';
import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { ExamPapersView } from './components/ExamPapersView';
import { RevaluationView } from './components/RevaluationView';
import { SemesterAttendanceView } from './components/SemesterAttendanceView';
import { SemesterMarksView } from './components/SemesterMarksView';
import { SemesterRegistrationView } from './components/SemesterRegistrationView';
import { HallTicketView } from './components/HallTicketView';
import { GenericDataTableView } from './components/GenericDataTableView';
import { GradeView } from './components/GradeView';
import { SeatingTimetableView } from './components/SeatingTimetableView';
import { ChangePasswordView } from './components/ChangePasswordView';
import { FeePortalView } from './components/FeePortalView';
import { AcademicCalendarModal } from './components/AcademicCalendarModal';
import { CircularsModal } from './components/CircularsModal';
import { StudentProfileModal } from './components/StudentProfileModal';
import { CourseFeedbackView } from './components/CourseFeedbackView';
import { TeacherPortalView } from './components/TeacherPortalView';
import { StudentAiMentorModal } from './components/StudentAiMentorModal';
import { AiChatbotWorkspaceView } from './components/AiChatbotWorkspaceView';
import { FloatingAiChatButton } from './components/FloatingAiChatButton';
import { HostelTransportView } from './components/HostelTransportView';
import { TransportBookingView } from './components/TransportBookingView';
import { KohaLibraryView } from './components/KohaLibraryView';
import { useNotifications } from './context/NotificationContext';

import {
  STUDENT_PROFILE,
  FEE_ITEMS,
  OUTING_PASSES
} from './data/mockData';
import { UserRole } from './types';

export default function App() {
  const { markModuleAsRead } = useNotifications();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false); // Starts on Login screen
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [wasFaculty, setWasFaculty] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<NavTabId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false);
  const [isCircularsOpen, setIsCircularsOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isAiMentorOpen, setIsAiMentorOpen] = useState<boolean>(false);
  const [hostelMode, setHostelMode] = useState<'table' | 'portal'>('table');
  const [transportMode, setTransportMode] = useState<'table' | 'portal'>('table');
  const [kohaMode, setKohaMode] = useState<'table' | 'portal'>('table');

  // Automatically mark module as read when opened by the student
  useEffect(() => {
    if (activeTab) {
      markModuleAsRead(activeTab);
    }
  }, [activeTab, markModuleAsRead]);

  const handleLoginSuccess = (role: UserRole) => {
    setUserRole(role);
    if (role === 'faculty') {
      setWasFaculty(true);
    } else {
      setWasFaculty(false);
    }
    setIsAuthenticated(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setWasFaculty(false);
  };

  // If not authenticated, render Login Page (Screenshot 1)
  if (!isAuthenticated) {
    return <LoginView onLoginSuccess={handleLoginSuccess} />;
  }

  // If logged in as Teacher/Faculty, render TeacherPortalView
  if (userRole === 'faculty') {
    return (
      <TeacherPortalView
        onLogout={handleLogout}
        onSwitchToStudentView={() => setUserRole('student')}
      />
    );
  }

  // Inside SIS Portal (Screenshots 2, 3, 4, etc.)
  return (
    <div className="h-screen overflow-hidden bg-[#f4f6f9] flex flex-col font-sans text-slate-800">
      {/* Teacher Preview Banner if viewing student screen */}
      {wasFaculty && (
        <div className="bg-amber-600 text-white text-xs px-4 py-2 flex items-center justify-between font-medium shadow-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-bold">👁️ Faculty Preview Mode:</span>
            <span>Viewing Student SIS Portal as Antony Chris Brightson J (99240040820). Changes you made as Teacher are reflected below.</span>
          </div>
          <button
            onClick={() => setUserRole('faculty')}
            className="bg-white text-amber-800 hover:bg-amber-50 px-3 py-1 rounded text-xs font-bold shadow-2xs transition-colors cursor-pointer"
          >
            ← Return to Teacher Workbench
          </button>
        </div>
      )}

      {/* Top Navbar Header */}
      <Header
        student={STUDENT_PROFILE}
        onLogout={handleLogout}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenAiMentor={() => setIsAiMentorOpen(true)}
      />

      {/* Main Workspace (Sidebar + Dynamic View) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Menu */}
        {sidebarOpen && (
          <Sidebar
            activeTab={activeTab}
            onSelectTab={(tab) => {
              if (tab === 'calendar') {
                setIsCalendarOpen(true);
              } else {
                setActiveTab(tab);
              }
            }}
            onLogout={handleLogout}
          />
        )}

        {/* Dynamic Viewport */}
        <main className="flex-1 overflow-y-auto bg-[#f4f6f9] flex flex-col justify-between">
          <div className="flex-1">
            {/* Dashboard */}
            {activeTab === 'dashboard' && (
              <DashboardView
                student={STUDENT_PROFILE}
                onOpenCirculars={() => setIsCircularsOpen(true)}
              />
            )}

            {/* Academic AI Chatbot (R2024 Trained) */}
            {activeTab === 'ai-mentor' && (
              <AiChatbotWorkspaceView student={STUDENT_PROFILE} />
            )}

            {/* Exam Papers (Screenshot 1) */}
            {activeTab === 'exampapers' && (
              <ExamPapersView />
            )}

            {/* Revaluation (Screenshot 2) */}
            {activeTab === 'revaluation' && (
              <RevaluationView />
            )}

            {/* Semester -> Attendance Details (Screenshot 4) */}
            {activeTab === 'semester-attendance' && (
              <SemesterAttendanceView />
            )}

            {/* Semester -> Mark Details (Screenshot 3) */}
            {activeTab === 'semester-marks' && (
              <SemesterMarksView />
            )}

            {/* Semester -> Registration (Image 1 from latest prompt) */}
            {activeTab === 'semester-registration' && (
              <SemesterRegistrationView />
            )}

            {/* Hall Ticket (Image 2 from latest prompt) */}
            {activeTab === 'hallticket' && (
              <HallTicketView student={STUDENT_PROFILE} />
            )}

            {/* Course Registration (Pre-allotted by the college, no student apply option) */}
            {activeTab === 'coursereg' && (
              <GenericDataTableView
                title="List course Registered"
                extraColumnName="Course Type"
                allowAdd={false}
                initialData={[
                  { id: 1, courseCode: '212CSE3301', courseName: 'Design and Analysis of Algorithms', extraField: 'Integrated Course Theory', status: 'HOD Approved' },
                  { id: 2, courseCode: '212CSE3302', courseName: 'Computer Networks', extraField: 'Integrated Course Theory', status: 'HOD Approved' },
                  { id: 3, courseCode: '212CSE3303', courseName: 'Operating Systems', extraField: 'Integrated Course Theory', status: 'HOD Approved' },
                  { id: 4, courseCode: '213CSE3301', courseName: 'Deep Learning', extraField: 'Integrated Course Theory', status: 'HOD Approved' },
                  { id: 5, courseCode: 'CAT101', courseName: 'Basic Catering Service', extraField: 'Theory', status: 'HOD Approved' }
                ]}
              />
            )}

            {/* PhD Course Registration (Image 3 from latest prompt) */}
            {activeTab === 'phd' && (
              <GenericDataTableView
                title="List phd Registered"
                buttonLabel="New phd"
                extraColumnName="Exam Type"
                moduleType="phd"
              />
            )}

            {/* Coursewithdrawal (Image 4 from latest prompt) */}
            {activeTab === 'withdrawal' && (
              <GenericDataTableView
                title="List coursewithdrawal Registered"
                buttonLabel="Apply Course withdrawal"
                extraColumnName={undefined}
                moduleType="withdrawal"
              />
            )}

            {/* Arrear Registration */}
            {activeTab === 'arrear' && (
              <GenericDataTableView
                title="List Arrear Registered"
                buttonLabel="Apply Arrear Registration"
                extraColumnName="Exam"
                moduleType="arrear"
              />
            )}

            {/* Backlog Registration */}
            {activeTab === 'backlog' && (
              <GenericDataTableView
                title="List Backlog Registered"
                buttonLabel="Apply Backlog Registration"
                extraColumnName="Exam Category"
                moduleType="backlog"
              />
            )}

            {/* Grade */}
            {activeTab === 'grade' && (
              <GradeView />
            )}

            {/* Seating & Time Table */}
            {activeTab === 'seating' && (
              <SeatingTimetableView />
            )}

            {/* Industrial Training TPO */}
            {activeTab === 'tpo' && (
              <GenericDataTableView
                title="List Industrial Training TPO Registered"
                buttonLabel="Submit TPO Record"
                extraColumnName="Organization"
                moduleType="tpo"
                initialData={[
                  { id: 1, courseCode: '212INT2101', courseName: 'Zoho Corporation - Summer Internship', extraField: 'Zoho Corp, Chennai', status: 'Approved / Grade O' }
                ]}
              />
            )}

            {/* Online Courses (NPTEL / Swayam) */}
            {activeTab === 'onlinecourses' && (
              <GenericDataTableView
                title="List Online Courses Registered"
                buttonLabel="Register NPTEL Course"
                extraColumnName="Platform"
                moduleType="onlinecourses"
                initialData={[
                  { id: 1, courseCode: 'NPTEL24CS82', courseName: 'Cloud Computing and Distributed Systems', extraField: 'NPTEL / IIT Kharagpur', status: 'Credit Transfer Approved' }
                ]}
              />
            )}

            {/* One Credit Courses */}
            {activeTab === 'onecredit' && (
              <GenericDataTableView
                title="List One Credit Courses Registered"
                buttonLabel="Apply One Credit"
                extraColumnName="Industry Expert"
                moduleType="onecredit"
              />
            )}

            {/* Online / Intern / IT Courses */}
            {activeTab === 'internship' && (
              <GenericDataTableView
                title="List online/intern/it courses Registered"
                buttonLabel="Apply Online/Intern/IT Courses"
                extraColumnName="Company / Domain"
                moduleType="internship"
                initialData={[
                  { id: 1, courseCode: '212INT3301', courseName: 'Full Stack Microservices Internship', extraField: 'Zoho Corporation, Chennai', status: 'HOD Approved' },
                  { id: 2, courseCode: '213NPT4102', courseName: 'Deep Reinforcement Learning (NPTEL/Swayam)', extraField: 'IIT Madras (12 Weeks)', status: 'HOD Approved' },
                  { id: 3, courseCode: '212ITC2201', courseName: 'Industrial IoT & Edge Computing', extraField: 'L&T Technology Services', status: 'HOD Approved' }
                ]}
              />
            )}

            {/* NonCGPA */}
            {activeTab === 'noncgpa' && (
              <GenericDataTableView
                title="List NonCGPA Registered"
                buttonLabel="Add NonCGPA Activity"
                extraColumnName="Club / Activity"
                moduleType="noncgpa"
                initialData={[
                  { id: 1, courseCode: 'NCGPA-01', courseName: 'Smart India Hackathon Finalist', extraField: 'Innovation Club', status: 'Verified' }
                ]}
              />
            )}

            {/* Makeup Examination */}
            {activeTab === 'makeup' && (
              <GenericDataTableView
                title="List Makeup Registered"
                buttonLabel="Apply Makeup Examination"
                extraColumnName="Reason"
                moduleType="makeup"
              />
            )}

            {/* Fees */}
            {activeTab === 'fees' && (
              <div className="p-4 sm:p-6">
                <FeePortalView
                  initialFees={FEE_ITEMS}
                  student={STUDENT_PROFILE}
                />
              </div>
            )}

            {/* Course Feedback — Evaluates all courses in current semester */}
            {activeTab === 'feedback' && (
              <CourseFeedbackView />
            )}

            {/* Hostel Booking */}
            {activeTab === 'hostel' && (
              <div className="space-y-3">
                <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Hostel Services:</span>
                  <div className="flex items-center gap-1.5 bg-slate-100 p-0.5 rounded">
                    <button
                      onClick={() => setHostelMode('table')}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        hostelMode === 'table' ? 'bg-[#3c8dbc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Official SIS Table
                    </button>
                    <button
                      onClick={() => setHostelMode('portal')}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        hostelMode === 'portal' ? 'bg-[#3c8dbc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Outing Pass & Gate Pass Portal
                    </button>
                  </div>
                </div>
                {hostelMode === 'table' ? (
                  <GenericDataTableView
                    title="List hostel booking Registered"
                    buttonLabel="Apply Hostel Booking"
                    extraColumnName="Hostel & Room"
                    moduleType="hostel"
                    initialData={[
                      { id: 1, courseCode: 'MH-03', courseName: 'Bharathi Hostel Block B', extraField: 'Room 312 (Attached Bath, 4-Share)', status: 'HOD Approved' }
                    ]}
                  />
                ) : (
                  <div className="p-4 sm:p-6">
                    <HostelTransportView
                      student={STUDENT_PROFILE}
                      initialPasses={OUTING_PASSES}
                      onNavigateToTransport={() => setActiveTab('transport')}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Transport Booking */}
            {activeTab === 'transport' && (
              <div className="space-y-3">
                <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Transport Services:</span>
                  <div className="flex items-center gap-1.5 bg-slate-100 p-0.5 rounded">
                    <button
                      onClick={() => setTransportMode('table')}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        transportMode === 'table' ? 'bg-[#3c8dbc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Official SIS Table
                    </button>
                    <button
                      onClick={() => setTransportMode('portal')}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        transportMode === 'portal' ? 'bg-[#3c8dbc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Route Finder & Digital Pass
                    </button>
                  </div>
                </div>
                {transportMode === 'table' ? (
                  <GenericDataTableView
                    title="List transport booking Registered"
                    buttonLabel="Apply Transport Booking"
                    extraColumnName="Route / Boarding Stop"
                    moduleType="transport"
                    initialData={[
                      { id: 1, courseCode: 'ROUTE-14', courseName: 'Sivakasi ↔ KARE Campus', extraField: 'Sivakasi New Bus Stand (07:45 AM)', status: 'Approved / Active' }
                    ]}
                  />
                ) : (
                  <div className="p-4 sm:p-6">
                    <TransportBookingView student={STUDENT_PROFILE} />
                  </div>
                )}
              </div>
            )}

            {/* Koha Automation */}
            {activeTab === 'koha' && (
              <div className="space-y-3">
                <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Central Library Koha System:</span>
                  <div className="flex items-center gap-1.5 bg-slate-100 p-0.5 rounded">
                    <button
                      onClick={() => setKohaMode('table')}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        kohaMode === 'table' ? 'bg-[#3c8dbc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Official SIS Table
                    </button>
                    <button
                      onClick={() => setKohaMode('portal')}
                      className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                        kohaMode === 'portal' ? 'bg-[#3c8dbc] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      OPAC Catalog & Book Renewals
                    </button>
                  </div>
                </div>
                {kohaMode === 'table' ? (
                  <GenericDataTableView
                    title="List koha automation Registered"
                    buttonLabel="New koha automation"
                    extraColumnName="Accession & Author"
                    moduleType="koha"
                    initialData={[
                      { id: 1, courseCode: 'ACC-84920', courseName: 'Introduction to Algorithms (4th Edition)', extraField: 'Thomas H. Cormen (Due: 15-Oct-2026)', status: 'Issued / Active' },
                      { id: 2, courseCode: 'ACC-72109', courseName: 'Computer Networking: A Top-Down Approach', extraField: 'James F. Kurose (Due: 20-Oct-2026)', status: 'Renewed' },
                      { id: 3, courseCode: 'ACC-91044', courseName: 'Operating System Concepts (10th Edition)', extraField: 'Abraham Silberschatz (Due: 28-Oct-2026)', status: 'Issued / Active' }
                    ]}
                  />
                ) : (
                  <div className="p-4 sm:p-6">
                    <KohaLibraryView />
                  </div>
                )}
              </div>
            )}

            {/* Circulars */}
            {activeTab === 'circulars' && (
              <GenericDataTableView
                title="List circulars Registered"
                buttonLabel="New Circular"
                extraColumnName="Date & Category"
                moduleType="circulars"
                initialData={[
                  { id: 1, courseCode: 'CIR-2026-089', courseName: 'End Semester Theory & Practical Examination Schedule - August 2026', extraField: '04-Oct-2026 (Exam Cell)', status: 'Published' },
                  { id: 2, courseCode: 'CIR-2026-088', courseName: 'Extension of Revaluation & Answer Script Scrutiny Portal', extraField: '01-Oct-2026 (COE Office)', status: 'Published' },
                  { id: 3, courseCode: 'CIR-2026-085', courseName: 'IQAC Course & Faculty Feedback Submission Mandatory Notice', extraField: '28-Sep-2026 (Academics)', status: 'Published' },
                  { id: 4, courseCode: 'CIR-2026-081', courseName: 'Semester Transit Bus Route & Pass Renewal Notification', extraField: '20-Sep-2026 (Transport)', status: 'Published' }
                ]}
              />
            )}

            {/* Change Password */}
            {activeTab === 'password' && (
              <ChangePasswordView />
            )}
          </div>

          {/* Bottom Footer Bar */}
          <footer className="bg-white border-t border-slate-200 px-6 py-3 flex flex-col sm:flex-row items-center justify-between text-xs text-[#333] shrink-0 font-sans">
            <div>
              <span>Designed and Maintained by </span>
              <a
                href="https://kalasalingam.ac.in"
                target="_blank"
                rel="noreferrer"
                className="text-[#3c8dbc] hover:underline font-normal"
              >
                Software Development Team, KARE.
              </a>
            </div>
            <div className="text-slate-600 mt-1 sm:mt-0 font-sans">
              KARE SIS — Frontend UI/UX Prototype &bull; Version 1.0.0
            </div>
          </footer>
        </main>
      </div>

      {/* Modals */}
      <AcademicCalendarModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
      />

      <CircularsModal
        isOpen={isCircularsOpen}
        onClose={() => setIsCircularsOpen(false)}
      />

      <StudentProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        student={STUDENT_PROFILE}
      />

      {/* 4-Year Academic & Career Mentor AI Floating Button and Modal */}
      {activeTab !== 'ai-mentor' && (
        <FloatingAiChatButton onClick={() => setIsAiMentorOpen(true)} />
      )}
      <StudentAiMentorModal
        isOpen={isAiMentorOpen}
        onClose={() => setIsAiMentorOpen(false)}
        student={STUDENT_PROFILE}
      />
    </div>
  );
}
