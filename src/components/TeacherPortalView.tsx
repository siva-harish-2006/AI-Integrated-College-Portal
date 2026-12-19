import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Edit3,
  Save,
  UserCheck,
  Award,
  FileText,
  ArrowRight,
  LogOut,
  Eye,
  RefreshCw,
  Search,
  Filter,
  ShieldCheck,
  Users,
  Check,
  X,
  FileSpreadsheet,
  GraduationCap,
  MessageSquare,
  Sparkles,
  Upload,
  FileUp
} from 'lucide-react';
import { useAcademicData, RevaluationRequest, BacklogRequest } from '../context/AcademicDataContext';
import { UniversityLogo } from './UniversityLogo';
import { TeacherKnowledgeHubView } from './TeacherKnowledgeHubView';

interface TeacherPortalViewProps {
  onLogout: () => void;
  onSwitchToStudentView: () => void;
}

type TeacherTab = 'overview' | 'attendance' | 'marks' | 'revaluation' | 'backlog' | 'withdrawals' | 'mentoring' | 'ai-hub';

export function TeacherPortalView({ onLogout, onSwitchToStudentView }: TeacherPortalViewProps) {
  const {
    subjectAttendance,
    updateSubjectAttendance,
    dailyAttendanceRoster,
    markStudentDailyStatus,
    markAllRosterStatus,
    saveDailyAttendance,
    studentMarks,
    updateStudentMark,
    revaluationRequests,
    approveRevaluation,
    rejectRevaluation,
    backlogRequests,
    approveBacklog,
    rejectBacklog,
    withdrawalRequests,
    approveWithdrawal,
    rejectWithdrawal,
    resetAllData
  } = useAcademicData();

  const [activeTab, setActiveTab] = useState<TeacherTab>('overview');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [openUploadModalTrigger, setOpenUploadModalTrigger] = useState<boolean>(false);

  const handleOpenUploadModal = () => {
    setActiveTab('ai-hub');
    setOpenUploadModalTrigger(true);
  };

  // Attendance states
  const [selectedCourseForAttendance, setSelectedCourseForAttendance] = useState('212CSE3301');
  const [attendanceDate, setAttendanceDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [attendancePeriod, setAttendancePeriod] = useState<number>(2);
  const [attendanceMode, setAttendanceMode] = useState<'daily' | 'cumulative'>('daily');

  // Cumulative edit state
  const [editingCumulativeCode, setEditingCumulativeCode] = useState<string | null>(null);
  const [editConducted, setEditConducted] = useState<number>(0);
  const [editAttended, setEditAttended] = useState<number>(0);
  const [editOnduty, setEditOnduty] = useState<number>(0);

  // Marks states
  const [selectedCourseForMarks, setSelectedCourseForMarks] = useState('212CSE3301');
  const [selectedAssessment, setSelectedAssessment] = useState('Sessional-I');
  const [marksSearchTerm, setMarksSearchTerm] = useState('');
  const [tempMarks, setTempMarks] = useState<Record<string, number>>({});

  // Revaluation modal state
  const [activeRevalModal, setActiveRevalModal] = useState<RevaluationRequest | null>(null);
  const [revisedMarkInput, setRevisedMarkInput] = useState<number>(50);
  const [revisedGradeInput, setRevisedGradeInput] = useState<string>('B+');
  const [revalRemarksInput, setRevalRemarksInput] = useState<string>('');
  const [revalFilter, setRevalFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  // Backlog state
  const [backlogFilter, setBacklogFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [backlogRemarksInput, setBacklogRemarksInput] = useState<Record<number, string>>({});

  // Mentoring notes
  const [mentoringNotes, setMentoringNotes] = useState<Record<string, string>>({
    '99240040820': 'Student is academically strong in algorithms and deep learning. Recommended extra practice for Computer Networks numericals.',
    '99240040825': 'Attendance shortage alert (<75%). Parent telephonic counseling conducted on 28-Sep. Promised improvement in October.'
  });
  const [editingNoteStudentId, setEditingNoteStudentId] = useState<string | null>(null);
  const [tempNoteText, setTempNoteText] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const currentRoster = dailyAttendanceRoster[selectedCourseForAttendance] || [];
  const currentCourseAttendance = subjectAttendance.find(s => s.code === selectedCourseForAttendance);

  // Handle commit daily attendance
  const handleCommitDailyAttendance = () => {
    saveDailyAttendance(selectedCourseForAttendance, attendanceDate, attendancePeriod);
    showToast(`✓ Attendance submitted for Period ${attendancePeriod} (${selectedCourseForAttendance}). Student records updated!`);
  };

  // Start editing cumulative
  const handleStartEditCumulative = (code: string) => {
    const target = subjectAttendance.find(s => s.code === code);
    if (target) {
      setEditingCumulativeCode(code);
      setEditConducted(target.conducted);
      setEditAttended(target.attended);
      setEditOnduty(target.onduty);
    }
  };

  const handleSaveCumulative = (code: string) => {
    updateSubjectAttendance(code, editConducted, editAttended, editOnduty);
    setEditingCumulativeCode(null);
    showToast(`✓ Attendance hours updated for ${code}. New percentage calculated and synced with Student portal.`);
  };

  // Handle Mark changes
  const handleInlineMarkChange = (regNo: string, valStr: string) => {
    const val = parseInt(valStr, 10);
    if (isNaN(val)) return;
    setTempMarks(prev => ({ ...prev, [regNo]: val }));
  };

  const handleSaveMarks = () => {
    Object.entries(tempMarks).forEach(([regNo, mark]) => {
      updateStudentMark(regNo, selectedCourseForMarks, selectedAssessment, mark);
    });
    setTempMarks({});
    showToast(`✓ Marks for ${selectedCourseForMarks} (${selectedAssessment}) saved and published to Student SIS!`);
  };

  // Reval modal open
  const openRevalScrutiny = (req: RevaluationRequest) => {
    setActiveRevalModal(req);
    const suggestedMark = Math.min(100, req.originalMark + 8);
    setRevisedMarkInput(suggestedMark);
    setRevisedGradeInput('B+');
    setRevalRemarksInput(`Verified answer script for ${req.courseCode}. Awarded +8 marks for question 14b & step evaluation. Upgraded.`);
  };

  const handleApproveRevaluation = () => {
    if (!activeRevalModal) return;
    approveRevaluation(activeRevalModal.id, revisedMarkInput, revisedGradeInput, revalRemarksInput);
    setActiveRevalModal(null);
    showToast(`✓ Revaluation approved for ${activeRevalModal.studentName} (${activeRevalModal.courseCode}). Grade upgraded to ${revisedGradeInput}!`);
  };

  const handleRejectRevaluation = () => {
    if (!activeRevalModal) return;
    rejectRevaluation(activeRevalModal.id, revalRemarksInput || 'Verified according to institutional valuation scheme. Marks affirmed.');
    setActiveRevalModal(null);
    showToast(`✓ Revaluation rejected for ${activeRevalModal.studentName}. Valuation confirmed.`);
  };

  // Filtered lists
  const filteredRevaluations = revaluationRequests.filter(r => {
    if (revalFilter === 'pending') return r.status.toLowerCase().includes('pending');
    if (revalFilter === 'approved') return r.status.toLowerCase().includes('approved');
    if (revalFilter === 'rejected') return r.status.toLowerCase().includes('rejected');
    return true;
  });

  const filteredBacklogs = backlogRequests.filter(b => {
    if (backlogFilter === 'pending') return b.status.toLowerCase().includes('pending');
    if (backlogFilter === 'approved') return b.status.toLowerCase().includes('approved');
    if (backlogFilter === 'rejected') return b.status.toLowerCase().includes('rejected');
    return true;
  });

  // Ward students metrics
  const totalStudentsInWard = 8;
  const pendingRevalCount = revaluationRequests.filter(r => r.status.toLowerCase().includes('pending')).length;
  const pendingBacklogCount = backlogRequests.filter(b => b.status.toLowerCase().includes('pending')).length;
  const pendingWithdrawalCount = withdrawalRequests.filter(w => w.status.toLowerCase().includes('pending')).length;

  return (
    <div className="min-h-screen bg-[#f4f6f9] flex flex-col font-sans text-slate-800">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-emerald-700 text-white text-xs px-4 py-3 rounded shadow-lg border border-emerald-600 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top University & Faculty Navigation Bar */}
      <header className="bg-gradient-to-r from-[#17a2b8] to-[#138496] text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          {/* Left Brand & Seal */}
          <div className="flex items-center gap-3 shrink-0">
            <UniversityLogo size="md" />
            <div>
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="text-base sm:text-lg font-bold tracking-tight">KARE SIS</span>
                <span className="bg-white/20 text-white text-[10px] font-semibold uppercase px-2 py-0.5 rounded tracking-wider">
                  Teacher / Faculty Portal
                </span>
              </div>
              <p className="text-[11px] text-sky-100 hidden sm:block whitespace-nowrap">
                Kalasalingam Academy of Research and Education &bull; Faculty Workbench
              </p>
            </div>
          </div>

          {/* Right Faculty Details & Controls */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 text-xs shrink-0">
            {/* Faculty Identity Badge */}
            <div className="bg-white/10 px-2.5 py-1 rounded border border-white/20 flex items-center gap-2 shrink-0">
              <div className="w-7 h-7 rounded-full bg-white text-[#138496] font-bold flex items-center justify-center text-xs shadow-xs shrink-0">
                SR
              </div>
              <div className="whitespace-nowrap">
                <div className="font-semibold text-white leading-tight">Ms. S. RESHNI</div>
                <div className="text-[10px] text-sky-100">
                  Asst. Prof / CSE &bull; <span className="font-mono">KARE-FAC-0492</span>
                </div>
              </div>
            </div>

            {/* Prominent Upload File for AI Chatbot Button */}
            <button
              onClick={handleOpenUploadModal}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer ring-2 ring-emerald-300/50 whitespace-nowrap shrink-0"
              title="Upload PDFs, timetable images, or documents for the AI Chatbot to answer from"
            >
              <Upload className="w-3.5 h-3.5 text-white" />
              <span>Upload for AI</span>
            </button>

            {/* Quick Switch to Student View Button */}
            <button
              onClick={onSwitchToStudentView}
              className="bg-amber-500 hover:bg-amber-600 text-white px-2.5 py-1.5 rounded font-medium text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Switch to Student View to see how changes appear to Antony Chris Brightson J"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Student Preview</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="bg-white/15 hover:bg-white/25 text-white px-2.5 py-1.5 rounded font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Sub-bar with Academic Metadata */}
        <div className="bg-[#0f6674] px-4 sm:px-6 py-1.5 text-[11px] text-sky-100 flex flex-wrap items-center justify-between gap-2 border-t border-sky-400/20">
          <div className="flex items-center gap-3">
            <span><strong>Academic Year:</strong> 2024-2025 (Even Semester)</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline"><strong>Advisor / Proctor Ward:</strong> Section 24S10 (Batch 2024 CSE)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded text-[10px] font-medium border border-emerald-400/30">
              ● Active Semester Session
            </span>
            <button
              onClick={resetAllData}
              className="text-sky-200 hover:text-white underline text-[10px] flex items-center gap-1 cursor-pointer"
              title="Reset test data to original defaults"
            >
              <RefreshCw className="w-2.5 h-2.5" /> Reset Demo Data
            </button>
          </div>
        </div>
      </header>

      {/* Main Tab Navigation Bar */}
      <div className="bg-white border-b border-slate-200 shadow-2xs sticky top-[62px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center overflow-x-auto scrollbar-none py-1 gap-0.5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          {/* Tab #2: Direct File Upload & AI Knowledge Hub */}
          <button
            onClick={() => setActiveTab('ai-hub')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'ai-hub'
                ? 'border-emerald-600 text-emerald-800 bg-emerald-50/60 font-bold'
                : 'border-transparent text-slate-700 hover:text-emerald-700 hover:bg-slate-50 font-semibold'
            }`}
          >
            <Upload className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Knowledge Base</span>
          </button>

          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'attendance'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Attendance</span>
          </button>

          <button
            onClick={() => setActiveTab('marks')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'marks'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Marks & CIA</span>
          </button>

          <button
            onClick={() => setActiveTab('revaluation')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'revaluation'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Revaluation</span>
            {pendingRevalCount > 0 && (
              <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {pendingRevalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('backlog')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'backlog'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Backlogs</span>
            {pendingBacklogCount > 0 && (
              <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {pendingBacklogCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('withdrawals')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'withdrawals'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Withdrawals</span>
            {pendingWithdrawalCount > 0 && (
              <span className="bg-sky-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {pendingWithdrawalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('mentoring')}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'mentoring'
                ? 'border-[#17a2b8] text-[#138496] bg-cyan-50/50'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Mentoring</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Body */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1">
        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW & DASHBOARD */}
        {/* ========================================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Welcome banner */}
            <div className="bg-white border border-slate-200 rounded-sm p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <span>Welcome back, Ms. S. RESHNI</span>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-medium px-2 py-0.5 rounded">
                    Verified Faculty
                  </span>
                </h1>
                <p className="text-xs text-slate-600">
                  Assistant Professor, Department of Computer Science and Engineering &bull; Section Advisor (24S10)
                </p>
                <div className="text-[11px] text-slate-500 pt-1 flex flex-wrap gap-4">
                  <span>Logged in via official single-entry login</span>
                  <span>&bull;</span>
                  <span className="text-cyan-700 font-medium">All changes persist in real-time to Student SIS</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleOpenUploadModal}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-4 py-2 rounded font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer ring-2 ring-emerald-300/40 hover:scale-[1.02]"
                >
                  <Upload className="w-4 h-4 text-white" />
                  <span>+ Upload File for AI Chatbot</span>
                </button>
                <button
                  onClick={() => setActiveTab('attendance')}
                  className="bg-[#17a2b8] hover:bg-[#138496] text-white text-xs px-3.5 py-2 rounded font-medium flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Mark Today's Attendance</span>
                </button>
                <button
                  onClick={() => setActiveTab('revaluation')}
                  className="bg-amber-600 hover:bg-amber-700 text-white text-xs px-3.5 py-2 rounded font-medium flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Review Revaluations ({pendingRevalCount})</span>
                </button>
              </div>
            </div>

            {/* Prominent AI Document & File Upload Center Card on Dashboard */}
            <div className="bg-gradient-to-r from-[#0f4c5c] to-[#138496] text-white rounded-sm p-5 shadow-sm border border-cyan-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-slate-900" />
                    Faculty AI Knowledge Center
                  </span>
                  <span className="bg-white/20 text-white text-[10px] font-medium px-2 py-0.5 rounded">
                    Qdrant Hybrid RAG &bull; Multimodal OCR
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold">
                  Upload Documents, Images, or PDFs for Student AI Chatbot
                </h2>
                <p className="text-xs text-cyan-100 leading-relaxed">
                  The student AI chatbot answers directly from documents, syllabus files, timetable images, and PDFs you upload. Students will only receive verified information based on your uploaded materials.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  onClick={handleOpenUploadModal}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-4 py-2.5 rounded font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer hover:scale-[1.02]"
                >
                  <FileUp className="w-4 h-4" />
                  <span>+ Upload File Now (PDF / Image / Text)</span>
                </button>
                <button
                  onClick={() => setActiveTab('ai-hub')}
                  className="bg-white/15 hover:bg-white/25 text-white text-xs px-3.5 py-2.5 rounded font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Manage Knowledge Base</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1 */}
              <div className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned Ward</span>
                  <Users className="w-5 h-5 text-cyan-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-slate-800">{totalStudentsInWard} Students</div>
                <div className="mt-1 text-xs text-slate-500 flex items-center justify-between">
                  <span>CSE Section 24S10</span>
                  <span className="text-emerald-600 font-medium">100% Registered</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Revaluation</span>
                  <Award className="w-5 h-5 text-amber-500" />
                </div>
                <div className="mt-2 text-2xl font-bold text-amber-700">{pendingRevalCount} Requests</div>
                <div className="mt-1 text-xs text-slate-500 flex items-center justify-between">
                  <span>Awaiting Scrutiny</span>
                  <button onClick={() => setActiveTab('revaluation')} className="text-amber-700 font-medium hover:underline cursor-pointer">
                    Approve →
                  </button>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Backlog Applications</span>
                  <FileText className="w-5 h-5 text-rose-500" />
                </div>
                <div className="mt-2 text-2xl font-bold text-rose-700">{pendingBacklogCount} Pending</div>
                <div className="mt-1 text-xs text-slate-500 flex items-center justify-between">
                  <span>Exam eligibility checks</span>
                  <button onClick={() => setActiveTab('backlog')} className="text-rose-700 font-medium hover:underline cursor-pointer">
                    Verify →
                  </button>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Class Avg Attendance</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="mt-2 text-2xl font-bold text-emerald-700">89.2%</div>
                <div className="mt-1 text-xs text-slate-500 flex items-center justify-between">
                  <span>Min requirement 75%</span>
                  <span className="text-rose-600 font-medium">1 Shortage</span>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Courses Managed by this Teacher */}
              <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
                <div className="bg-[#3c8dbc] text-white px-4 py-2.5 font-medium text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> Courses Handled in Current Semester
                  </span>
                  <span className="text-[11px] bg-sky-900/40 px-2 py-0.5 rounded">5 Courses</span>
                </div>
                <div className="divide-y divide-slate-100 text-xs">
                  {subjectAttendance.map((sub) => (
                    <div key={sub.code} className="p-3.5 flex items-center justify-between hover:bg-slate-50">
                      <div>
                        <div className="font-semibold text-slate-800 flex items-center gap-2">
                          <span className="font-mono text-cyan-700">{sub.code}</span>
                          <span>&bull;</span>
                          <span>{sub.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Conducted: {sub.conducted} hrs &bull; Attended: {sub.attended} hrs &bull; OD: {sub.onduty} hrs
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            parseFloat(sub.percentage) >= 75
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {sub.percentage}%
                        </span>
                        <button
                          onClick={() => {
                            setSelectedCourseForAttendance(sub.code);
                            setActiveTab('attendance');
                          }}
                          className="text-[#138496] hover:underline font-medium text-[11px] cursor-pointer"
                        >
                          Edit →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Immediate Approvals Action Center */}
              <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
                <div className="bg-[#3c8dbc] text-white px-4 py-2.5 font-medium text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Pending Student Applications
                  </span>
                  <span className="text-[11px] bg-sky-900/40 px-2 py-0.5 rounded">
                    {pendingRevalCount + pendingBacklogCount + pendingWithdrawalCount} Needs Action
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  {/* Revaluation item snippet */}
                  {revaluationRequests.filter(r => r.status.toLowerCase().includes('pending')).slice(0, 2).map(r => (
                    <div key={r.id} className="p-2.5 bg-amber-50/60 border border-amber-200 rounded text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-900">Revaluation: {r.courseCode}</span>
                        <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded font-medium">Pending Review</span>
                      </div>
                      <div className="text-[11px] text-slate-700">
                        Student: <strong>{r.studentName}</strong> ({r.registerNumber}) &bull; Current: {r.originalMark}/100 ({r.originalGrade})
                      </div>
                      <div className="text-[10px] text-slate-500 italic truncate">
                        "{r.reason}"
                      </div>
                      <div className="pt-1 flex justify-end">
                        <button
                          onClick={() => {
                            setActiveTab('revaluation');
                            openRevalScrutiny(r);
                          }}
                          className="bg-amber-600 hover:bg-amber-700 text-white text-[11px] px-2.5 py-1 rounded font-medium cursor-pointer"
                        >
                          Review & Scrutinize
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Backlog item snippet */}
                  {backlogRequests.filter(b => b.status.toLowerCase().includes('pending')).slice(0, 2).map(b => (
                    <div key={b.id} className="p-2.5 bg-rose-50/60 border border-rose-200 rounded text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-rose-900">{b.category} Registration: {b.courseCode}</span>
                        <span className="text-[10px] bg-rose-200 text-rose-900 px-1.5 py-0.2 rounded font-medium">Pending Approval</span>
                      </div>
                      <div className="text-[11px] text-slate-700">
                        Student: <strong>{b.studentName}</strong> &bull; Semester {b.semester} ({b.credits} credits) &bull; Attempt #{b.attemptNumber}
                      </div>
                      <div className="pt-1 flex justify-end gap-2">
                        <button
                          onClick={() => {
                            approveBacklog(b.id, 'Eligibility verified under R2024 regulations.');
                            showToast(`✓ Approved ${b.category} for ${b.studentName}`);
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] px-2.5 py-1 rounded font-medium cursor-pointer"
                        >
                          Quick Approve
                        </button>
                        <button
                          onClick={() => setActiveTab('backlog')}
                          className="text-slate-600 hover:underline text-[11px] font-medium cursor-pointer"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}

                  {pendingRevalCount === 0 && pendingBacklogCount === 0 && (
                    <div className="text-center py-6 text-slate-500 text-xs">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-1" />
                      All pending applications have been processed!
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: ATTENDANCE MANAGEMENT & EDITING */}
        {/* ========================================================================= */}
        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#138496]" />
                  <span>Attendance Management & Editing Workbench</span>
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Mark daily attendance or modify cumulative conducted/attended hours. Updates reflect directly on student screens.
                </p>
              </div>

              {/* Mode switch */}
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded">
                <button
                  onClick={() => setAttendanceMode('daily')}
                  className={`px-3 py-1 text-xs rounded font-medium cursor-pointer transition-colors ${
                    attendanceMode === 'daily'
                      ? 'bg-white text-[#138496] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Daily Period Marking
                </button>
                <button
                  onClick={() => setAttendanceMode('cumulative')}
                  className={`px-3 py-1 text-xs rounded font-medium cursor-pointer transition-colors ${
                    attendanceMode === 'cumulative'
                      ? 'bg-white text-[#138496] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Edit Cumulative Hours
                </button>
              </div>
            </div>

            {/* Sub-mode 1: Daily Period Attendance */}
            {attendanceMode === 'daily' && (
              <div className="space-y-4">
                {/* Filters / Selectors Bar */}
                <div className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Select Course / Paper:</label>
                    <select
                      value={selectedCourseForAttendance}
                      onChange={(e) => setSelectedCourseForAttendance(e.target.value)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white focus:border-[#138496] outline-none"
                    >
                      {subjectAttendance.map((sub) => (
                        <option key={sub.code} value={sub.code}>
                          {sub.code} - {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Date:</label>
                    <input
                      type="date"
                      value={attendanceDate}
                      onChange={(e) => setAttendanceDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white focus:border-[#138496] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Period / Hour:</label>
                    <select
                      value={attendancePeriod}
                      onChange={(e) => setAttendancePeriod(parseInt(e.target.value, 10))}
                      className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white focus:border-[#138496] outline-none"
                    >
                      <option value="1">Period 1 (08:45 AM - 09:40 AM)</option>
                      <option value="2">Period 2 (09:40 AM - 10:35 AM)</option>
                      <option value="3">Period 3 (10:55 AM - 11:50 AM)</option>
                      <option value="4">Period 4 (11:50 AM - 12:45 PM)</option>
                      <option value="5">Period 5 (01:45 PM - 02:40 PM)</option>
                      <option value="6">Period 6 (02:40 PM - 03:35 PM)</option>
                      <option value="7">Period 7 (03:35 PM - 04:30 PM)</option>
                    </select>
                  </div>

                  <div className="flex items-end gap-2">
                    <button
                      onClick={() => markAllRosterStatus(selectedCourseForAttendance, 'P')}
                      className="flex-1 bg-emerald-50 text-emerald-800 border border-emerald-300 hover:bg-emerald-100 py-1.5 rounded font-medium text-xs cursor-pointer transition-colors"
                    >
                      Mark All P
                    </button>
                    <button
                      onClick={() => markAllRosterStatus(selectedCourseForAttendance, 'A')}
                      className="flex-1 bg-rose-50 text-rose-800 border border-rose-300 hover:bg-rose-100 py-1.5 rounded font-medium text-xs cursor-pointer transition-colors"
                    >
                      Clear / All A
                    </button>
                  </div>
                </div>

                {/* Student Attendance List Table */}
                <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
                  <div className="bg-[#3c8dbc] text-white px-4 py-2 text-xs font-medium flex items-center justify-between">
                    <span>
                      Roster: Section 24S10 &bull; {selectedCourseForAttendance} ({currentCourseAttendance?.name})
                    </span>
                    <span className="text-[11px] bg-sky-900/40 px-2 py-0.5 rounded">
                      Total: {currentRoster.length} Students
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                          <th className="p-3 w-12 text-center">#</th>
                          <th className="p-3">Register Number</th>
                          <th className="p-3">Roll Number</th>
                          <th className="p-3">Student Name</th>
                          <th className="p-3 text-center">Current %</th>
                          <th className="p-3 text-center">Status for this Period</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {currentRoster.map((st, idx) => (
                          <tr
                            key={st.registerNumber}
                            className={`hover:bg-slate-50 transition-colors ${
                              st.registerNumber === '99240040820' ? 'bg-cyan-50/40 font-medium' : ''
                            }`}
                          >
                            <td className="p-3 text-center text-slate-400">{idx + 1}</td>
                            <td className="p-3 font-mono font-medium text-slate-800">
                              {st.registerNumber}
                              {st.registerNumber === '99240040820' && (
                                <span className="ml-1.5 text-[10px] bg-cyan-100 text-cyan-800 px-1.5 py-0.2 rounded font-sans">
                                  Default User
                                </span>
                              )}
                            </td>
                            <td className="p-3 font-mono text-slate-600">{st.rollNumber}</td>
                            <td className="p-3 font-semibold text-slate-800">{st.name}</td>
                            <td className="p-3 text-center">
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                  st.attendancePercentage >= 75
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {st.attendancePercentage.toFixed(1)}%
                              </span>
                            </td>
                            <td className="p-3 text-center">
                              <div className="inline-flex items-center rounded border border-slate-300 overflow-hidden shadow-2xs">
                                <button
                                  type="button"
                                  onClick={() => markStudentDailyStatus(selectedCourseForAttendance, st.registerNumber, 'P')}
                                  className={`px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                                    st.status === 'P'
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-white text-slate-600 hover:bg-slate-100'
                                  }`}
                                >
                                  P
                                </button>
                                <button
                                  type="button"
                                  onClick={() => markStudentDailyStatus(selectedCourseForAttendance, st.registerNumber, 'A')}
                                  className={`px-3 py-1 text-xs font-bold border-l border-r border-slate-300 transition-colors cursor-pointer ${
                                    st.status === 'A'
                                      ? 'bg-rose-600 text-white'
                                      : 'bg-white text-slate-600 hover:bg-slate-100'
                                  }`}
                                >
                                  A
                                </button>
                                <button
                                  type="button"
                                  onClick={() => markStudentDailyStatus(selectedCourseForAttendance, st.registerNumber, 'OD')}
                                  className={`px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                                    st.status === 'OD'
                                      ? 'bg-amber-500 text-white'
                                      : 'bg-white text-slate-600 hover:bg-slate-100'
                                  }`}
                                >
                                  OD
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Commit Attendance Bar */}
                  <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs text-slate-600">
                      <span>Marked summary: </span>
                      <strong className="text-emerald-700">
                        {currentRoster.filter(r => r.status === 'P').length} Present
                      </strong>
                      <span>, </span>
                      <strong className="text-rose-700">
                        {currentRoster.filter(r => r.status === 'A').length} Absent
                      </strong>
                      <span>, </span>
                      <strong className="text-amber-700">
                        {currentRoster.filter(r => r.status === 'OD').length} On-Duty
                      </strong>
                    </div>

                    <button
                      onClick={handleCommitDailyAttendance}
                      className="bg-[#17a2b8] hover:bg-[#138496] text-white text-xs px-5 py-2 rounded font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save & Submit Attendance</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-mode 2: Cumulative Hours Direct Editor */}
            {attendanceMode === 'cumulative' && (
              <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
                <div className="bg-[#3c8dbc] text-white px-4 py-2 text-xs font-medium flex items-center justify-between">
                  <span>Semester Subject Attendance Direct Hours Editor</span>
                  <span className="text-[11px] bg-sky-900/40 px-2 py-0.5 rounded">
                    Direct Edit Mode
                  </span>
                </div>

                <div className="p-4 overflow-x-auto">
                  <p className="text-xs text-slate-600 mb-4">
                    Modify the aggregate conducted hours, attended hours, and on-duty hours for any subject. The percentage will be recomputed immediately and displayed in the student's <strong>Semester Attendance Details</strong> screen.
                  </p>

                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                        <th className="p-3">Course Code</th>
                        <th className="p-3">Course Title</th>
                        <th className="p-3 text-center">Conducted Hours</th>
                        <th className="p-3 text-center">Attended Hours</th>
                        <th className="p-3 text-center">OD Hours</th>
                        <th className="p-3 text-center">Calculated %</th>
                        <th className="p-3 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {subjectAttendance.map((sub) => {
                        const isEditing = editingCumulativeCode === sub.code;

                        // Preview percentage if editing
                        const previewPct = isEditing
                          ? editConducted > 0
                            ? (((editAttended + editOnduty) / editConducted) * 100).toFixed(1)
                            : '100.0'
                          : sub.percentage;

                        return (
                          <tr key={sub.code} className="hover:bg-slate-50">
                            <td className="p-3 font-mono font-bold text-cyan-800">{sub.code}</td>
                            <td className="p-3 font-medium text-slate-800">{sub.name}</td>

                            <td className="p-3 text-center">
                              {isEditing ? (
                                <input
                                  type="number"
                                  min="1"
                                  value={editConducted}
                                  onChange={(e) => setEditConducted(parseInt(e.target.value, 10) || 0)}
                                  className="w-16 text-center border border-slate-300 rounded px-1.5 py-1 text-xs"
                                />
                              ) : (
                                <span className="font-semibold text-slate-700">{sub.conducted}</span>
                              )}
                            </td>

                            <td className="p-3 text-center">
                              {isEditing ? (
                                <input
                                  type="number"
                                  min="0"
                                  value={editAttended}
                                  onChange={(e) => setEditAttended(parseInt(e.target.value, 10) || 0)}
                                  className="w-16 text-center border border-slate-300 rounded px-1.5 py-1 text-xs"
                                />
                              ) : (
                                <span className="font-semibold text-emerald-700">{sub.attended}</span>
                              )}
                            </td>

                            <td className="p-3 text-center">
                              {isEditing ? (
                                <input
                                  type="number"
                                  min="0"
                                  value={editOnduty}
                                  onChange={(e) => setEditOnduty(parseInt(e.target.value, 10) || 0)}
                                  className="w-16 text-center border border-slate-300 rounded px-1.5 py-1 text-xs"
                                />
                              ) : (
                                <span className="font-semibold text-amber-700">{sub.onduty}</span>
                              )}
                            </td>

                            <td className="p-3 text-center">
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                  parseFloat(previewPct) >= 75
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-rose-100 text-rose-800'
                                }`}
                              >
                                {previewPct}%
                              </span>
                            </td>

                            <td className="p-3 text-center">
                              {isEditing ? (
                                <div className="flex items-center justify-center gap-1.5">
                                  <button
                                    onClick={() => handleSaveCumulative(sub.code)}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
                                  >
                                    <Save className="w-3 h-3" /> Save
                                  </button>
                                  <button
                                    onClick={() => setEditingCumulativeCode(null)}
                                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-1 rounded text-xs cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => handleStartEditCumulative(sub.code)}
                                  className="bg-cyan-50 hover:bg-cyan-100 text-[#138496] border border-cyan-200 px-3 py-1 rounded text-xs font-medium flex items-center gap-1 mx-auto cursor-pointer"
                                >
                                  <Edit3 className="w-3 h-3" /> Edit Hours
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: MARKS & INTERNAL ASSESSMENT (CIA) EDITING */}
        {/* ========================================================================= */}
        {activeTab === 'marks' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-[#138496]" />
                  <span>Internal Assessment Marks Entry & Publishing</span>
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Enter or modify student sessional/CIA marks. When saved, changes immediately update in the student's <strong>Mark Details</strong> view.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSaveMarks}
                  className="bg-[#17a2b8] hover:bg-[#138496] text-white text-xs px-4 py-2 rounded font-bold uppercase tracking-wider flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save & Publish All Marks</span>
                </button>
              </div>
            </div>

            {/* Selectors Bar */}
            <div className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Course / Subject:</label>
                <select
                  value={selectedCourseForMarks}
                  onChange={(e) => setSelectedCourseForMarks(e.target.value)}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white focus:border-[#138496] outline-none"
                >
                  {subjectAttendance.map((sub) => (
                    <option key={sub.code} value={sub.code}>
                      {sub.code} - {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Assessment Type:</label>
                <select
                  value={selectedAssessment}
                  onChange={(e) => setSelectedAssessment(e.target.value)}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white focus:border-[#138496] outline-none"
                >
                  <option value="Sessional-I">Sessional-I (Maximum Marks: 100)</option>
                  <option value="Sessional-II">Sessional-II (Maximum Marks: 100)</option>
                  <option value="Model Exam">Model Exam / CIA-3 (Maximum Marks: 100)</option>
                  <option value="Assignment">Assignment & Quiz Component (Maximum Marks: 10)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Search Student:</label>
                <div className="relative">
                  <input
                    type="text"
                    value={marksSearchTerm}
                    onChange={(e) => setMarksSearchTerm(e.target.value)}
                    placeholder="Search name or reg no..."
                    className="w-full border border-slate-300 rounded pl-7 pr-2.5 py-1.5 text-xs bg-white focus:border-[#138496] outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-2.5" />
                </div>
              </div>
            </div>

            {/* Marks Entry Table */}
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
              <div className="bg-[#3c8dbc] text-white px-4 py-2 text-xs font-medium flex items-center justify-between">
                <span>
                  Course: {selectedCourseForMarks} &bull; Assessment: {selectedAssessment}
                </span>
                <span className="text-[11px] bg-sky-900/40 px-2 py-0.5 rounded">
                  Max Marks: {selectedAssessment === 'Assignment' ? 10 : 100}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <th className="p-3 w-12 text-center">#</th>
                      <th className="p-3">Register Number</th>
                      <th className="p-3">Student Name</th>
                      <th className="p-3">Roll Number</th>
                      <th className="p-3 text-center">Enter Mark</th>
                      <th className="p-3 text-center">Grade</th>
                      <th className="p-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentRoster
                      .filter(
                        st =>
                          st.name.toLowerCase().includes(marksSearchTerm.toLowerCase()) ||
                          st.registerNumber.includes(marksSearchTerm)
                      )
                      .map((st, idx) => {
                        // Find current saved mark in context
                        const savedRecord = studentMarks.find(
                          m =>
                            m.registerNumber === st.registerNumber &&
                            m.courseCode === selectedCourseForMarks &&
                            m.assessment === selectedAssessment
                        );

                        const currentMarkVal =
                          tempMarks[st.registerNumber] !== undefined
                            ? tempMarks[st.registerNumber]
                            : savedRecord?.marks ?? 75;

                        const maxLimit = selectedAssessment === 'Assignment' ? 10 : 100;

                        const gradeLetter =
                          currentMarkVal >= maxLimit * 0.9
                            ? 'O'
                            : currentMarkVal >= maxLimit * 0.8
                            ? 'A+'
                            : currentMarkVal >= maxLimit * 0.7
                            ? 'A'
                            : currentMarkVal >= maxLimit * 0.6
                            ? 'B+'
                            : currentMarkVal >= maxLimit * 0.5
                            ? 'B'
                            : currentMarkVal >= maxLimit * 0.45
                            ? 'C'
                            : currentMarkVal >= maxLimit * 0.4
                            ? 'P'
                            : 'RA';

                        return (
                          <tr
                            key={st.registerNumber}
                            className={`hover:bg-slate-50 transition-colors ${
                              st.registerNumber === '99240040820' ? 'bg-cyan-50/40 font-medium' : ''
                            }`}
                          >
                            <td className="p-3 text-center text-slate-400">{idx + 1}</td>
                            <td className="p-3 font-mono font-medium text-slate-800">
                              {st.registerNumber}
                              {st.registerNumber === '99240040820' && (
                                <span className="ml-1.5 text-[10px] bg-cyan-100 text-cyan-800 px-1.5 py-0.2 rounded font-sans">
                                  Default Student
                                </span>
                              )}
                            </td>
                            <td className="p-3 font-semibold text-slate-800">{st.name}</td>
                            <td className="p-3 font-mono text-slate-600">{st.rollNumber}</td>

                            <td className="p-3 text-center">
                              <input
                                type="number"
                                min="0"
                                max={maxLimit}
                                value={currentMarkVal}
                                onChange={(e) => handleInlineMarkChange(st.registerNumber, e.target.value)}
                                className={`w-20 text-center border rounded px-2 py-1 text-xs font-bold outline-none ${
                                  tempMarks[st.registerNumber] !== undefined
                                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                                    : 'border-slate-300 text-slate-800 focus:border-[#138496]'
                                }`}
                              />
                            </td>

                            <td className="p-3 text-center">
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                  gradeLetter === 'RA'
                                    ? 'bg-rose-100 text-rose-800'
                                    : gradeLetter === 'O' || gradeLetter === 'A+'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-cyan-100 text-cyan-800'
                                }`}
                              >
                                {gradeLetter}
                              </span>
                            </td>

                            <td className="p-3 text-center">
                              {tempMarks[st.registerNumber] !== undefined ? (
                                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-medium">
                                  Unsaved Edit
                                </span>
                              ) : (
                                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-medium">
                                  Published
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>

              {/* Bottom save bar */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  <span>Class Statistics: </span>
                  <strong>8 Students Enrolled</strong> &bull; Average Mark:{' '}
                  <strong className="text-cyan-700">76.4/100</strong> &bull; Pass Percentage:{' '}
                  <strong className="text-emerald-700">100%</strong>
                </div>

                <button
                  onClick={handleSaveMarks}
                  className="bg-[#17a2b8] hover:bg-[#138496] text-white text-xs px-5 py-2 rounded font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save & Publish to SIS</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: REVALUATION APPROVAL */}
        {/* ========================================================================= */}
        {activeTab === 'revaluation' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>Revaluation & Answer Script Scrutiny Approvals</span>
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Review student revaluation petitions, examine valuation discrepancies, input revised marks, and grant faculty approvals.
                </p>
              </div>

              {/* Filter pills */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded text-xs">
                <button
                  onClick={() => setRevalFilter('all')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    revalFilter === 'all' ? 'bg-white font-bold text-slate-800 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  All ({revaluationRequests.length})
                </button>
                <button
                  onClick={() => setRevalFilter('pending')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    revalFilter === 'pending' ? 'bg-white font-bold text-amber-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Pending ({pendingRevalCount})
                </button>
                <button
                  onClick={() => setRevalFilter('approved')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    revalFilter === 'approved' ? 'bg-white font-bold text-emerald-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Approved
                </button>
                <button
                  onClick={() => setRevalFilter('rejected')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    revalFilter === 'rejected' ? 'bg-white font-bold text-rose-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Rejected
                </button>
              </div>
            </div>

            {/* Revaluation requests list */}
            <div className="space-y-3">
              {filteredRevaluations.map((req) => {
                const isPending = req.status.toLowerCase().includes('pending');
                const isApproved = req.status.toLowerCase().includes('approved');

                return (
                  <div
                    key={req.id}
                    className={`bg-white border rounded-sm p-4 shadow-xs transition-colors ${
                      isPending
                        ? 'border-amber-300 bg-amber-50/20'
                        : isApproved
                        ? 'border-emerald-200 bg-emerald-50/10'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded">
                            {req.courseCode}
                          </span>
                          <span className="text-sm font-bold text-slate-900">{req.courseName}</span>
                          <span className="text-xs text-slate-500">({req.exam})</span>
                        </div>

                        <div className="text-xs text-slate-600 flex flex-wrap items-center gap-3">
                          <span>
                            Student: <strong>{req.studentName}</strong> (
                            <span className="font-mono">{req.registerNumber}</span>)
                          </span>
                          <span>&bull;</span>
                          <span>
                            Original Mark: <strong>{req.originalMark}/100</strong> (Grade:{' '}
                            <span className="text-rose-700 font-bold">{req.originalGrade}</span>)
                          </span>
                          {req.revisedMark !== undefined && (
                            <>
                              <span>&bull;</span>
                              <span className="text-emerald-700 font-bold">
                                Revised: {req.revisedMark}/100 (Grade: {req.revisedGrade})
                              </span>
                            </>
                          )}
                        </div>

                        <div className="text-xs text-slate-700 bg-slate-50 p-2 rounded border border-slate-200 mt-2">
                          <span className="font-semibold text-slate-900">Student Claim: </span>
                          <span className="italic">"{req.reason}"</span>
                        </div>

                        {req.facultyRemarks && (
                          <div className="text-xs text-emerald-800 bg-emerald-50 p-2 rounded border border-emerald-200 mt-1">
                            <span className="font-semibold">Faculty Scrutiny Note: </span>
                            <span>{req.facultyRemarks}</span>
                          </div>
                        )}
                      </div>

                      {/* Right action / status */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 shrink-0">
                        <span
                          className={`px-3 py-1 rounded text-xs font-semibold ${
                            isPending
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : isApproved
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : 'bg-rose-100 text-rose-900 border border-rose-300'
                          }`}
                        >
                          {req.status}
                        </span>

                        {isPending && (
                          <button
                            onClick={() => openRevalScrutiny(req)}
                            className="bg-amber-600 hover:bg-amber-700 text-white text-xs px-3.5 py-1.5 rounded font-medium flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Scrutinize & Act</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredRevaluations.length === 0 && (
                <div className="bg-white border border-slate-200 rounded p-8 text-center text-slate-500 text-xs">
                  No revaluation applications in this filter.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: BACKLOG & ARREAR REGISTRATION APPROVAL */}
        {/* ========================================================================= */}
        {activeTab === 'backlog' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-rose-600" />
                  <span>Backlog & Arrear Examination Registration Approvals</span>
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Verify academic eligibility under R2024 autonomous regulations, approve exam hall entries, and sign advisor clearances.
                </p>
              </div>

              {/* Filter pills */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded text-xs">
                <button
                  onClick={() => setBacklogFilter('all')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    backlogFilter === 'all' ? 'bg-white font-bold text-slate-800 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  All ({backlogRequests.length})
                </button>
                <button
                  onClick={() => setBacklogFilter('pending')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    backlogFilter === 'pending' ? 'bg-white font-bold text-rose-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Pending ({pendingBacklogCount})
                </button>
                <button
                  onClick={() => setBacklogFilter('approved')}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    backlogFilter === 'approved' ? 'bg-white font-bold text-emerald-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Approved
                </button>
              </div>
            </div>

            {/* Backlog applications table */}
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <th className="p-3">Student Details</th>
                      <th className="p-3">Course Code & Name</th>
                      <th className="p-3 text-center">Category</th>
                      <th className="p-3 text-center">Semester / Credits</th>
                      <th className="p-3 text-center">Attempt</th>
                      <th className="p-3 text-center">Fees Status</th>
                      <th className="p-3 text-center">Current Status</th>
                      <th className="p-3 text-center">Advisor Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredBacklogs.map((req) => {
                      const isPending = req.status.toLowerCase().includes('pending');
                      const isApproved = req.status.toLowerCase().includes('approved');

                      return (
                        <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-3">
                            <div className="font-semibold text-slate-800">{req.studentName}</div>
                            <div className="font-mono text-[11px] text-slate-500">
                              {req.registerNumber} &bull; {req.rollNumber}
                            </div>
                          </td>

                          <td className="p-3">
                            <div className="font-mono font-bold text-cyan-800">{req.courseCode}</div>
                            <div className="text-slate-700">{req.courseName}</div>
                          </td>

                          <td className="p-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                req.category === 'Backlog'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {req.category}
                            </span>
                          </td>

                          <td className="p-3 text-center font-medium text-slate-700">
                            Sem {req.semester} &bull; {req.credits} cr
                          </td>

                          <td className="p-3 text-center font-bold text-slate-800">
                            #{req.attemptNumber}
                          </td>

                          <td className="p-3 text-center">
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-medium">
                              {req.feesStatus}
                            </span>
                          </td>

                          <td className="p-3 text-center">
                            <span
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                                isPending
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : isApproved
                                  ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                  : 'bg-rose-100 text-rose-900 border border-rose-300'
                              }`}
                            >
                              {req.status}
                            </span>
                          </td>

                          <td className="p-3 text-center">
                            {isPending ? (
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  onClick={() => {
                                    approveBacklog(req.id, 'Eligibility verified under R2024 regulations.');
                                    showToast(`✓ Approved ${req.category} for ${req.studentName}!`);
                                  }}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <Check className="w-3 h-3" /> Approve
                                </button>
                                <button
                                  onClick={() => {
                                    rejectBacklog(req.id, 'Requires remedial attendance prior to exam entry.');
                                    showToast(`✕ Rejected ${req.category} registration.`);
                                  }}
                                  className="bg-rose-600 hover:bg-rose-700 text-white px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <X className="w-3 h-3" /> Reject
                                </button>
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-400">Action Finalized</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: COURSE WITHDRAWALS */}
        {/* ========================================================================= */}
        {activeTab === 'withdrawals' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sky-600" />
                  <span>Course Withdrawal (Add/Drop Exemption) Approvals</span>
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Approve or decline student applications for withdrawing elective/practical courses under credit policies.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {withdrawalRequests.map((w) => {
                const isPending = w.status.toLowerCase().includes('pending');
                const isApproved = w.status.toLowerCase().includes('approved');

                return (
                  <div key={w.id} className="bg-white border border-slate-200 rounded-sm p-4 shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-cyan-800">{w.courseCode}</span>
                          <span className="font-semibold text-slate-800 text-sm">{w.courseName}</span>
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          Student: <strong>{w.studentName}</strong> ({w.registerNumber}) &bull; Applied: {w.appliedDate}
                        </div>
                        <div className="text-xs text-slate-700 bg-slate-50 p-2 rounded border border-slate-100 mt-1.5 italic">
                          "{w.reason}"
                        </div>
                        {w.remarks && (
                          <div className="text-xs text-emerald-800 mt-1 font-medium">
                            Advisor Note: {w.remarks}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-semibold ${
                            isPending
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : isApproved
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : 'bg-rose-100 text-rose-900 border border-rose-300'
                          }`}
                        >
                          {w.status}
                        </span>

                        {isPending && (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => {
                                approveWithdrawal(w.id, 'Approved for withdrawal.');
                                showToast(`✓ Course withdrawal approved for ${w.studentName}`);
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-2.5 py-1 rounded font-semibold cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => {
                                rejectWithdrawal(w.id, 'Minimum registered credits requirement violated.');
                                showToast(`✕ Course withdrawal rejected`);
                              }}
                              className="bg-rose-600 hover:bg-rose-700 text-white text-xs px-2.5 py-1 rounded font-semibold cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: PROCTOR WARD MENTORING */}
        {/* ========================================================================= */}
        {activeTab === 'mentoring' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm shadow-xs p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  <span>Proctor Ward Mentoring & Advisory Registry</span>
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Confidential mentoring logs, parent communications, and attendance shortage alerts for Section 24S10.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentRoster.map((st) => {
                const note = mentoringNotes[st.registerNumber] || 'No special remarks recorded. Student performing consistently.';
                const isShortage = st.attendancePercentage < 75;

                return (
                  <div
                    key={st.registerNumber}
                    className={`bg-white border rounded-sm p-4 shadow-xs space-y-2.5 ${
                      st.registerNumber === '99240040820' ? 'ring-2 ring-cyan-500/50' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                          <span>{st.name}</span>
                          {st.registerNumber === '99240040820' && (
                            <span className="text-[10px] bg-cyan-100 text-cyan-800 px-1.5 py-0.2 rounded">
                              Main Prototype Student
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 font-mono">
                          {st.registerNumber} &bull; Roll: {st.rollNumber}
                        </div>
                      </div>

                      <div className="text-right">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-bold ${
                            isShortage ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {st.attendancePercentage.toFixed(1)}% Attd
                        </span>
                        {isShortage && (
                          <div className="text-[10px] text-rose-600 font-bold mt-0.5">Shortage Warning</div>
                        )}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded border border-slate-200 text-xs text-slate-700">
                      <div className="font-semibold text-slate-800 mb-1 flex items-center justify-between">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 text-slate-500" /> Proctor Mentoring Note
                        </span>
                        <button
                          onClick={() => {
                            setEditingNoteStudentId(st.registerNumber);
                            setTempNoteText(note);
                          }}
                          className="text-[#138496] hover:underline text-[11px] font-medium cursor-pointer"
                        >
                          Edit Note
                        </button>
                      </div>

                      {editingNoteStudentId === st.registerNumber ? (
                        <div className="space-y-2 mt-2">
                          <textarea
                            value={tempNoteText}
                            onChange={(e) => setTempNoteText(e.target.value)}
                            rows={3}
                            className="w-full text-xs p-2 border border-slate-300 rounded bg-white outline-none focus:border-[#138496]"
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => {
                                setMentoringNotes(prev => ({ ...prev, [st.registerNumber]: tempNoteText }));
                                setEditingNoteStudentId(null);
                                showToast(`✓ Mentoring note updated for ${st.name}`);
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-2.5 py-1 rounded font-semibold cursor-pointer"
                            >
                              Save Note
                            </button>
                            <button
                              onClick={() => setEditingNoteStudentId(null)}
                              className="bg-slate-200 text-slate-700 text-xs px-2 py-1 rounded cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="italic text-slate-600">"{note}"</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {activeTab === 'ai-hub' && (
          <TeacherKnowledgeHubView initialOpenUploadModal={openUploadModalTrigger} />
        )}
      </main>

      {/* Revaluation Scrutiny Modal */}
      {activeRevalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-sm shadow-xl max-w-lg w-full border border-slate-200 overflow-hidden">
            <div className="bg-[#17a2b8] text-white px-5 py-3 font-semibold text-sm flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Award className="w-4 h-4" /> Revaluation & Answer Script Scrutiny
              </span>
              <button
                onClick={() => setActiveRevalModal(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-1">
                <div className="font-bold text-slate-800 text-sm">
                  {activeRevalModal.courseCode} - {activeRevalModal.courseName}
                </div>
                <div className="text-slate-600">
                  Student: <strong>{activeRevalModal.studentName}</strong> (
                  <span className="font-mono">{activeRevalModal.registerNumber}</span>)
                </div>
                <div className="text-slate-600">
                  Original Valuation Mark: <strong>{activeRevalModal.originalMark}/100</strong> (Grade:{' '}
                  <span className="text-rose-700 font-bold">{activeRevalModal.originalGrade}</span>)
                </div>
                <div className="text-slate-700 pt-1 italic">
                  "{activeRevalModal.reason}"
                </div>
              </div>

              {/* Scrutiny input */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Revised Mark (Out of 100):
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={revisedMarkInput}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10) || 0;
                      setRevisedMarkInput(val);
                      if (val >= 90) setRevisedGradeInput('O');
                      else if (val >= 80) setRevisedGradeInput('A+');
                      else if (val >= 70) setRevisedGradeInput('A');
                      else if (val >= 60) setRevisedGradeInput('B+');
                      else if (val >= 50) setRevisedGradeInput('B');
                      else if (val >= 45) setRevisedGradeInput('C');
                      else if (val >= 40) setRevisedGradeInput('P');
                      else setRevisedGradeInput('RA');
                    }}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs font-bold text-cyan-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Revised Grade:
                  </label>
                  <select
                    value={revisedGradeInput}
                    onChange={(e) => setRevisedGradeInput(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs font-bold text-cyan-800 bg-white"
                  >
                    <option value="O">O (Outstanding - 10)</option>
                    <option value="A+">A+ (Excellent - 9)</option>
                    <option value="A">A (Very Good - 8)</option>
                    <option value="B+">B+ (Good - 7)</option>
                    <option value="B">B (Above Average - 6)</option>
                    <option value="C">C (Average - 5)</option>
                    <option value="P">P (Pass - 4)</option>
                    <option value="RA">RA (Reappear - Fail)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Faculty Examiner Scrutiny Remarks:
                </label>
                <textarea
                  value={revalRemarksInput}
                  onChange={(e) => setRevalRemarksInput(e.target.value)}
                  rows={3}
                  placeholder="State reason for mark adjustment or verification finding..."
                  className="w-full border border-slate-300 rounded p-2 text-xs outline-none focus:border-[#138496]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={handleRejectRevaluation}
                  className="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 rounded font-semibold text-xs cursor-pointer"
                >
                  Reject & Confirm Original Mark
                </button>
                <button
                  onClick={handleApproveRevaluation}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded font-bold text-xs cursor-pointer shadow-xs"
                >
                  Approve & Upgrade Grade
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600">
        <div>
          <span>Designed and Maintained by </span>
          <a
            href="https://kalasalingam.ac.in"
            target="_blank"
            rel="noreferrer"
            className="text-[#138496] hover:underline"
          >
            Software Development Team, KARE.
          </a>
        </div>
        <div>Faculty Portal &bull; Institutional Autonomy System</div>
      </footer>
    </div>
  );
}
