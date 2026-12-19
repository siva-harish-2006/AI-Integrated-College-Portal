import { useState } from 'react';
import { Plus, X, Calendar, CheckCircle2 } from 'lucide-react';
import { useAcademicData } from '../context/AcademicDataContext';

export interface DataTableRow {
  id: number;
  courseCode: string;
  courseName: string;
  extraField?: string;
  status: string;
}

export type GenericModuleType =
  | 'phd'
  | 'withdrawal'
  | 'arrear'
  | 'backlog'
  | 'tpo'
  | 'onlinecourses'
  | 'onecredit'
  | 'internship'
  | 'noncgpa'
  | 'makeup'
  | 'transport'
  | 'hostel'
  | 'koha'
  | 'circulars'
  | 'feedback'
  | 'default';

interface GenericDataTableViewProps {
  title: string;
  buttonLabel?: string;
  extraColumnName?: string;
  initialData?: DataTableRow[];
  moduleType?: GenericModuleType;
  allowAdd?: boolean;
}

// Master reference data for selection dropdowns
const REGISTERED_COURSES = [
  { code: '212CSE3301', name: 'Design and Analysis of Algorithms', credits: 4.0, faculty: 'Dr. P. Sivakumar (Associate Professor, CSE)' },
  { code: '212CSE3302', name: 'Computer Networks', credits: 3.5, faculty: 'Dr. M. Kanthababu (Professor, CSE)' },
  { code: '212CSE3303', name: 'Operating Systems', credits: 4.0, faculty: 'Dr. R. Karthik (Assistant Professor, CSE)' },
  { code: '213CSE3301', name: 'Deep Learning', credits: 3.0, faculty: 'Dr. S. Anitha (Associate Professor, AI/DS)' },
  { code: 'CAT101', name: 'Basic Catering Service', credits: 1.5, faculty: 'Chef M. Rajendran (Catering Head)' }
];

const ARREAR_COURSES = [
  { code: '211MAT1101', name: 'Engineering Mathematics I', credits: 4.0 },
  { code: '211PHY1102', name: 'Physics for Computing', credits: 3.0 },
  { code: '212CSE2102', name: 'Data Structures', credits: 4.0 },
  { code: '212CSE2103', name: 'Digital Logic & Microprocessors', credits: 3.5 }
];

const BACKLOG_COURSES = [
  { code: '211CHM1101', name: 'Engineering Chemistry', credits: 3.0 },
  { code: '211ENG1101', name: 'Professional Communication', credits: 2.0 },
  { code: '212CSE2201', name: 'Discrete Mathematics', credits: 4.0 }
];

const PHD_DOMAINS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Computer Networks',
  'Cyber Security',
  'Cloud Computing',
  'Internet of Things'
];

const PHD_COURSES = [
  { code: '212RES01', name: 'Research Methodology & IPR' },
  { code: '212RES02', name: 'Advanced Machine Learning Algorithms' },
  { code: '212RES03', name: 'Cloud Security Architectures' },
  { code: '212RES04', name: 'Big Data Analytics' }
];

const TPO_COMPANIES = [
  'Zoho Corporation',
  'Tata Consultancy Services (TCS)',
  'Infosys Limited',
  'Wipro Technologies',
  'Cognizant Technology Solutions',
  'Larsen & Toubro (L&T)',
  'Robert Bosch'
];

const ONLINE_PLATFORMS = ['NPTEL', 'Coursera', 'SWAYAM', 'edX', 'Udemy'];
const ONLINE_COURSES_LIST = [
  { code: 'NPTEL24CS82', name: 'Cloud Computing and Distributed Systems', credits: 3.0 },
  { code: 'NPTEL24CS91', name: 'Deep Learning & Neural Networks', credits: 3.0 },
  { code: 'COURSERA-ML01', name: 'Machine Learning Specialization', credits: 4.0 },
  { code: 'SWAYAM24IT11', name: 'Data Science for Engineers', credits: 3.0 },
  { code: 'EDX-CYBER01', name: 'Cybersecurity Fundamentals', credits: 3.0 }
];

const ONE_CREDIT_COURSES = [
  { code: '212ONE01', name: 'DevOps & CI/CD Cloud Pipelines' },
  { code: '212ONE02', name: 'Prompt Engineering with Large Language Models' },
  { code: '212ONE03', name: 'Kubernetes & Microservices Architecture' },
  { code: '212ONE04', name: 'Full Stack Web3 & Smart Contracts' }
];

const INDUSTRY_EXPERTS = [
  'Dr. A. Sundaram (Principal Architect, RedHat)',
  'Mr. K. Rajesh (Staff Engineer, Google Cloud)',
  'Ms. P. Deepa (Lead DevOps Engineer, Microsoft)',
  'Mr. V. Arun (VP of Engineering, Zoho Corp)'
];

const NON_CGPA_ACTIVITIES = [
  'Hackathon',
  'Sports',
  'Cultural',
  'Technical Event',
  'Club Activity',
  'Certification',
  'Competition',
  'Workshop',
  'Seminar'
];

const ACHIEVEMENT_LEVELS = ['College', 'University', 'State', 'National', 'International'];

const TRANSPORT_ROUTES = [
  { code: 'ROUTE-14', name: 'Sivakasi ↔ KARE Campus', stop: 'Sivakasi New Bus Stand (07:45 AM)' },
  { code: 'ROUTE-08', name: 'Srivilliputtur ↔ KARE Campus', stop: 'Andal Temple Arch (08:15 AM)' },
  { code: 'ROUTE-05', name: 'Rajapalayam ↔ KARE Campus', stop: 'Old Bus Stand (08:00 AM)' },
  { code: 'ROUTE-01', name: 'Madurai (Periyar) ↔ KARE Campus', stop: 'Periyar Bus Stand (07:15 AM)' },
  { code: 'ROUTE-12', name: 'Virudhunagar ↔ KARE Campus', stop: 'Collectorate Office (07:30 AM)' },
  { code: 'ROUTE-18', name: 'Sattur ↔ KARE Campus', stop: 'Sattur Bypass Junction (07:35 AM)' }
];

const HOSTEL_BLOCKS = [
  'Bharathi Hostel Block B',
  'Bharathi Hostel Block A',
  'Thamarai Hostel Block',
  'Kurinji Hostel Block',
  'Malligai Hostel Block'
];

const HOSTEL_ROOM_TYPES = [
  '4-Sharing Attached Bath',
  '2-Sharing Non-AC',
  '3-Sharing AC',
  '4-Sharing Common Bath'
];

const MESS_TYPES = [
  'South Indian Non-Veg Mess',
  'South Indian Veg Mess',
  'Special Diet Mess'
];

const KOHA_LIBRARY_HOLDINGS = [
  { accNo: 'ACC-84920', title: 'Introduction to Algorithms (4th Edition)', author: 'Thomas H. Cormen' },
  { accNo: 'ACC-72109', title: 'Computer Networking: A Top-Down Approach', author: 'James F. Kurose' },
  { accNo: 'ACC-91044', title: 'Operating System Concepts (10th Edition)', author: 'Abraham Silberschatz' },
  { accNo: 'ACC-63401', title: 'Artificial Intelligence: A Modern Approach', author: 'Stuart Russell' },
  { accNo: 'ACC-51203', title: 'Deep Learning with Python', author: 'François Chollet' }
];

const CIRCULAR_CATEGORIES = ['Exam Cell', 'Academics', 'COE Office', 'Transport', 'Hostel', 'Fee'];

export function GenericDataTableView({
  title,
  buttonLabel,
  extraColumnName = 'Exam Type',
  initialData = [],
  moduleType = 'default',
  allowAdd = true
}: GenericDataTableViewProps) {
  const { backlogRequests, addNewBacklog, withdrawalRequests } = useAcademicData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntries, setShowEntries] = useState('5');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [data, setData] = useState<DataTableRow[]>(initialData);
  const [formError, setFormError] = useState('');

  // Fallback state
  const [fallbackCode, setFallbackCode] = useState('');
  const [fallbackName, setFallbackName] = useState('');

  // PhD Form States
  const [phdArea, setPhdArea] = useState(PHD_DOMAINS[0]);
  const [phdCourseCode, setPhdCourseCode] = useState(PHD_COURSES[0].code);
  const [phdType, setPhdType] = useState('Full Time');

  // Withdrawal Form States
  const [withdrawalCourseCode, setWithdrawalCourseCode] = useState(REGISTERED_COURSES[0].code);
  const [withdrawalReason, setWithdrawalReason] = useState('Academic workload');
  const [withdrawalOtherText, setWithdrawalOtherText] = useState('');

  // Arrear Form States
  const [arrearCourseCode, setArrearCourseCode] = useState(ARREAR_COURSES[0].code);
  const [arrearExam, setArrearExam] = useState('End Semester Examination');

  // Backlog Form States
  const [backlogCourseCode, setBacklogCourseCode] = useState(BACKLOG_COURSES[0].code);
  const [backlogCategory, setBacklogCategory] = useState('Backlog');

  // TPO Form States
  const [tpoCompany, setTpoCompany] = useState(TPO_COMPANIES[0]);
  const [tpoType, setTpoType] = useState('Internship');
  const [tpoDuration, setTpoDuration] = useState('6 Weeks');
  const [tpoAcademicYear, setTpoAcademicYear] = useState('2025-2026');
  const [tpoStartDate, setTpoStartDate] = useState('2026-06-01');
  const [tpoEndDate, setTpoEndDate] = useState('2026-07-15');

  // Online Courses Form States
  const [onlinePlatform, setOnlinePlatform] = useState(ONLINE_PLATFORMS[0]);
  const [onlineCourseCode, setOnlineCourseCode] = useState(ONLINE_COURSES_LIST[0].code);

  // One Credit Form States
  const [oneCreditCode, setOneCreditCode] = useState(ONE_CREDIT_COURSES[0].code);
  const [oneCreditExpert, setOneCreditExpert] = useState(INDUSTRY_EXPERTS[0]);
  const [oneCreditMode, setOneCreditMode] = useState('Hybrid');

  // Non-CGPA Form States
  const [nonCgpaActivity, setNonCgpaActivity] = useState(NON_CGPA_ACTIVITIES[0]);
  const [nonCgpaLevel, setNonCgpaLevel] = useState(ACHIEVEMENT_LEVELS[2]);
  const [nonCgpaDate, setNonCgpaDate] = useState('2026-09-15');
  const [nonCgpaTitle, setNonCgpaTitle] = useState('Smart India Hackathon Finalist');

  // Makeup Exam Form States
  const [makeupCourseCode, setMakeupCourseCode] = useState(REGISTERED_COURSES[0].code);
  const [makeupReason, setMakeupReason] = useState('Medical');
  const [makeupExam, setMakeupExam] = useState('CIA-I');

  // Feedback Form States
  const [feedbackCourseCode, setFeedbackCourseCode] = useState(REGISTERED_COURSES[0].code);
  const [feedbackRating, setFeedbackRating] = useState('5 — Excellent');
  const [feedbackComments, setFeedbackComments] = useState('');

  // Transport Form States
  const [transportRouteCode, setTransportRouteCode] = useState(TRANSPORT_ROUTES[0].code);
  const [transportStop, setTransportStop] = useState(TRANSPORT_ROUTES[0].stop);
  const [transportPassType, setTransportPassType] = useState('Semester Pass (Even 2026-27)');

  // Hostel Form States
  const [hostelBlock, setHostelBlock] = useState(HOSTEL_BLOCKS[0]);
  const [hostelRoomType, setHostelRoomType] = useState(HOSTEL_ROOM_TYPES[0]);
  const [hostelMess, setHostelMess] = useState(MESS_TYPES[0]);

  // Koha Library States
  const [kohaAccNo, setKohaAccNo] = useState(KOHA_LIBRARY_HOLDINGS[0].accNo);
  const [kohaActionType, setKohaActionType] = useState('Book Issue');

  // Circulars Form States
  const [circularRef, setCircularRef] = useState('CIR-2026-095');
  const [circularTitle, setCircularTitle] = useState('');
  const [circularCategory, setCircularCategory] = useState(CIRCULAR_CATEGORIES[0]);

  // Compute effective data incorporating shared teacher/student state
  const effectiveData: DataTableRow[] = (() => {
    if (moduleType === 'backlog') {
      const studentBacklogs = backlogRequests
        .filter((b) => b.registerNumber === '99240040820')
        .map((b) => ({
          id: b.id,
          courseCode: b.courseCode,
          courseName: `${b.courseName} (${b.credits} Credits)`,
          extraField: b.category,
          status: b.status
        }));
      return studentBacklogs.length > 0 ? studentBacklogs : data;
    }
    if (moduleType === 'withdrawal') {
      const studentWithdrawals = withdrawalRequests
        .filter((w) => w.registerNumber === '99240040820')
        .map((w) => ({
          id: w.id,
          courseCode: w.courseCode,
          courseName: w.courseName,
          extraField: w.reason,
          status: w.status
        }));
      return studentWithdrawals.length > 0 ? studentWithdrawals : data;
    }
    return data;
  })();

  const filtered = effectiveData.filter((item) =>
    item.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.courseName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageSize = parseInt(showEntries, 10);
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * pageSize;
  const pagedItems = filtered.slice(startIndex, startIndex + pageSize);

  const handleExportCSV = () => {
    const headers = ['Id', 'Course Code', 'Course Name', ...(extraColumnName ? [extraColumnName] : []), 'Status'];
    const rows = filtered.map((item) =>
      [
        item.id,
        `"${item.courseCode}"`,
        `"${item.courseName}"`,
        ...(extraColumnName ? [`"${item.extraField || ''}"`] : []),
        `"${item.status}"`
      ].join(',')
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${title.replace(/\s+/g, '_').toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    let newEntry: DataTableRow;

    if (moduleType === 'phd') {
      const courseObj = PHD_COURSES.find((c) => c.code === phdCourseCode) || PHD_COURSES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: courseObj.name,
        extraField: `${phdArea} (${phdType})`,
        status: 'Dean Research Approved'
      };
    } else if (moduleType === 'withdrawal') {
      const courseObj = REGISTERED_COURSES.find((c) => c.code === withdrawalCourseCode) || REGISTERED_COURSES[0];
      const finalReason = withdrawalReason === 'Other' ? withdrawalOtherText.trim() || 'Other' : withdrawalReason;
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: courseObj.name,
        extraField: finalReason,
        status: 'Withdrawal Approved'
      };
    } else if (moduleType === 'arrear') {
      const isDuplicate = data.some((d) => d.courseCode.toUpperCase() === arrearCourseCode.toUpperCase());
      if (isDuplicate) {
        setFormError(`Course ${arrearCourseCode} is already registered for arrear examinations.`);
        return;
      }
      const courseObj = ARREAR_COURSES.find((c) => c.code === arrearCourseCode) || ARREAR_COURSES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: `${courseObj.name} (${courseObj.credits} Credits)`,
        extraField: arrearExam,
        status: 'Submitted - Fee Pending'
      };
    } else if (moduleType === 'backlog') {
      const courseObj = BACKLOG_COURSES.find((c) => c.code === backlogCourseCode) || BACKLOG_COURSES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: `${courseObj.name} (${courseObj.credits} Credits)`,
        extraField: backlogCategory,
        status: 'Pending Advisor Approval'
      };
      addNewBacklog({
        registerNumber: '99240040820',
        studentName: 'ANTONY CHRIS BRIGHTSON J',
        rollNumber: '24BCSE082',
        courseCode: courseObj.code,
        courseName: courseObj.name,
        category: 'Backlog',
        semester: 2,
        credits: courseObj.credits,
        attemptNumber: 1,
        appliedDate: new Date().toLocaleDateString('en-GB'),
        feesStatus: 'Paid'
      });
    } else if (moduleType === 'tpo' || moduleType === 'internship') {
      if (tpoStartDate && tpoEndDate && tpoStartDate > tpoEndDate) {
        setFormError('End Date must be greater than or equal to Start Date.');
        return;
      }
      newEntry = {
        id: data.length + 1,
        courseCode: `INT-${data.length + 101}`,
        courseName: `${tpoCompany} — ${tpoType} (${tpoDuration})`,
        extraField: `${tpoCompany}, ${tpoAcademicYear}`,
        status: 'TPO Verified / Grade Pending'
      };
    } else if (moduleType === 'onlinecourses') {
      const courseObj = ONLINE_COURSES_LIST.find((c) => c.code === onlineCourseCode) || ONLINE_COURSES_LIST[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: courseObj.name,
        extraField: `${onlinePlatform} (${courseObj.credits} Credits)`,
        status: 'Credit Transfer Approved'
      };
    } else if (moduleType === 'onecredit') {
      const courseObj = ONE_CREDIT_COURSES.find((c) => c.code === oneCreditCode) || ONE_CREDIT_COURSES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: `${courseObj.name} [${oneCreditMode}]`,
        extraField: oneCreditExpert,
        status: 'Approved / Enrolled'
      };
    } else if (moduleType === 'noncgpa') {
      newEntry = {
        id: data.length + 1,
        courseCode: `NCGPA-${data.length + 1}`,
        courseName: `${nonCgpaTitle} (${nonCgpaActivity})`,
        extraField: `${nonCgpaLevel} Level — ${nonCgpaDate}`,
        status: 'Activity Points Credited'
      };
    } else if (moduleType === 'makeup') {
      const courseObj = REGISTERED_COURSES.find((c) => c.code === makeupCourseCode) || REGISTERED_COURSES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: courseObj.name,
        extraField: `${makeupExam} (${makeupReason})`,
        status: 'COE Permission Granted'
      };
    } else if (moduleType === 'feedback') {
      const courseObj = REGISTERED_COURSES.find((c) => c.code === feedbackCourseCode) || REGISTERED_COURSES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: courseObj.code,
        courseName: courseObj.name,
        extraField: `${feedbackRating.split('—')[1]?.trim() || feedbackRating}`,
        status: 'Submitted'
      };
    } else if (moduleType === 'transport') {
      const routeObj = TRANSPORT_ROUTES.find((r) => r.code === transportRouteCode) || TRANSPORT_ROUTES[0];
      newEntry = {
        id: data.length + 1,
        courseCode: routeObj.code,
        courseName: routeObj.name,
        extraField: `${transportStop.trim() || routeObj.stop} (${transportPassType})`,
        status: 'Approved / Active'
      };
    } else if (moduleType === 'hostel') {
      newEntry = {
        id: data.length + 1,
        courseCode: hostelBlock.split(' ')[0].toUpperCase() + '-ALLOT',
        courseName: hostelBlock,
        extraField: `${hostelRoomType} & ${hostelMess}`,
        status: 'HOD Approved'
      };
    } else if (moduleType === 'koha') {
      const bookObj = KOHA_LIBRARY_HOLDINGS.find((b) => b.accNo === kohaAccNo) || KOHA_LIBRARY_HOLDINGS[0];
      newEntry = {
        id: data.length + 1,
        courseCode: bookObj.accNo,
        courseName: bookObj.title,
        extraField: `${bookObj.author} (${kohaActionType})`,
        status: 'Issued / Active'
      };
    } else if (moduleType === 'circulars') {
      newEntry = {
        id: data.length + 1,
        courseCode: circularRef.trim() || 'CIR-2026-095',
        courseName: circularTitle.trim() || 'Official Academic Notice',
        extraField: `${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} (${circularCategory})`,
        status: 'Published'
      };
    } else {
      const trimmedCode = fallbackCode.trim();
      if (!trimmedCode) {
        setFormError('Please enter a valid course code.');
        return;
      }
      newEntry = {
        id: data.length + 1,
        courseCode: trimmedCode.toUpperCase(),
        courseName: fallbackName.trim() || 'Academic Course',
        extraField: 'Regular',
        status: 'Submitted - Pending Approval'
      };
    }

    setData([newEntry, ...data]);
    setIsModalOpen(false);
    setFallbackCode('');
    setFallbackName('');
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs">
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 p-5 space-y-4">
        {/* Title and Top-Right Action Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
          <h2 className="text-base text-slate-800 font-normal">
            {title}
          </h2>

          {allowAdd && buttonLabel && (
            <button
              onClick={() => {
                setFormError('');
                setIsModalOpen(true);
              }}
              className="bg-[#337ab7] hover:bg-[#286090] text-white font-medium text-xs px-3.5 py-1.5 rounded-[3px] shadow-2xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              <span>{buttonLabel}</span>
            </button>
          )}
        </div>

        {/* Informational Banner for Institutional Allotment (When adding courses is not allowed) */}
        {!allowAdd && (
          <div className="bg-sky-50 border border-sky-200/80 p-2.5 rounded-[2px] text-xs text-sky-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#3c8dbc] shrink-0" />
            <span>
              <strong>College Course Allocation:</strong> Courses are pre-allotted directly by the institution and HOD for the current semester curriculum. Students cannot manually add or alter registered courses.
            </span>
          </div>
        )}

        {/* DataTables Controls Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1">
            <button
              onClick={() => navigator.clipboard.writeText(JSON.stringify(data, null, 2))}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              Copy
            </button>
            <button
              onClick={handleExportCSV}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              CSV
            </button>
            <button
              onClick={() => window.print()}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              Print
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-slate-700 font-normal">Search:</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-slate-300 rounded-[2px] px-2 py-1 text-xs outline-none focus:border-[#3c8dbc] bg-white w-40 sm:w-48"
            />
          </div>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto border-t border-b border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-800 font-bold text-xs bg-white">
                <th className="py-2.5 px-3 border-r border-slate-100 w-16">
                  <div className="flex items-center justify-between">
                    <span>Id</span>
                    <span className="text-slate-400 text-[10px]">⇅</span>
                  </div>
                </th>
                <th className="py-2.5 px-4 border-r border-slate-100 w-44">
                  <div className="flex items-center justify-between">
                    <span>Course Code</span>
                    <span className="text-slate-400 text-[10px]">⇅</span>
                  </div>
                </th>
                <th className="py-2.5 px-4 border-r border-slate-100">
                  <div className="flex items-center justify-between">
                    <span>Course Name</span>
                    <span className="text-slate-400 text-[10px]">⇅</span>
                  </div>
                </th>
                {extraColumnName && (
                  <th className="py-2.5 px-4 border-r border-slate-100 w-48">
                    <div className="flex items-center justify-between">
                      <span>{extraColumnName}</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                )}
                <th className="py-2.5 px-4 w-44">
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <span className="text-slate-400 text-[10px]">⇅</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {pagedItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={extraColumnName ? 5 : 4}
                    className="py-5 px-4 text-center text-slate-700 bg-white"
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                pagedItems.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 border-r border-slate-100 font-normal">{row.id}</td>
                    <td className="py-2.5 px-4 border-r border-slate-100 font-mono font-medium">{row.courseCode}</td>
                    <td className="py-2.5 px-4 border-r border-slate-100">{row.courseName}</td>
                    {extraColumnName && (
                      <td className="py-2.5 px-4 border-r border-slate-100 font-normal">{row.extraField}</td>
                    )}
                    <td className="py-2.5 px-4">
                      <span className="bg-[#00c0ef] text-white text-[11px] font-bold px-2 py-0.5 rounded-[3px] inline-block shadow-2xs">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination & Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700 pt-1">
          <div className="flex items-center gap-2">
            <span>Show</span>
            <select
              value={showEntries}
              onChange={(e) => {
                setShowEntries(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-slate-300 rounded-[2px] px-2 py-0.5 text-xs bg-white outline-none cursor-pointer"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
            <span>entries</span>
            <span className="ml-3 text-slate-600">
              {filtered.length === 0
                ? 'Showing 0 to 0 of 0 entries'
                : `Showing ${startIndex + 1} to ${Math.min(startIndex + pageSize, filtered.length)} of ${filtered.length} entries`}
            </span>
          </div>

          <div className="flex items-center">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={validPage <= 1}
              className={`px-3 py-1 border border-slate-300 rounded-l-[3px] text-xs ${
                validPage <= 1
                  ? 'text-slate-400 bg-slate-50 cursor-not-allowed'
                  : 'text-slate-700 bg-white hover:bg-slate-100 cursor-pointer'
              }`}
            >
              Previous
            </button>
            <span className="px-3 py-1 bg-[#337ab7] text-white border border-[#337ab7] font-bold text-xs select-none">
              {validPage}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={validPage >= totalPages}
              className={`px-3 py-1 border border-slate-300 rounded-r-[3px] text-xs ${
                validPage >= totalPages
                  ? 'text-slate-400 bg-slate-50 cursor-not-allowed'
                  : 'text-slate-700 bg-white hover:bg-slate-100 cursor-pointer'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Tailored Modal for Each Module Type */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-100">
          <div className="bg-white rounded-xs max-w-md w-full p-5 shadow-2xl border border-slate-300 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="text-sm font-bold text-slate-900">{buttonLabel}</h3>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setFormError('');
                }}
                className="text-slate-400 hover:text-slate-700 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {formError && (
              <div className="p-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded">
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-3">
              {/* 3. PhD Registration */}
              {moduleType === 'phd' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Research Area</label>
                    <select
                      value={phdArea}
                      onChange={(e) => setPhdArea(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {PHD_DOMAINS.map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={phdCourseCode}
                      onChange={(e) => setPhdCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {PHD_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Auto course details */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-[2px] space-y-1">
                    <div className="text-[11px] text-slate-500 font-mono">
                      <span className="font-semibold text-slate-700">Course Code: </span>
                      {phdCourseCode}
                    </div>
                    <div className="text-[11px] text-slate-800">
                      <span className="font-semibold text-slate-700">Course Name: </span>
                      {PHD_COURSES.find((c) => c.code === phdCourseCode)?.name}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Research Type</label>
                    <select
                      value={phdType}
                      onChange={(e) => setPhdType(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Full Time">Full Time</option>
                      <option value="Part Time">Part Time</option>
                    </select>
                  </div>
                </>
              )}

              {/* 4. Course Withdrawal */}
              {moduleType === 'withdrawal' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={withdrawalCourseCode}
                      onChange={(e) => setWithdrawalCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {REGISTERED_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Reason</label>
                    <select
                      value={withdrawalReason}
                      onChange={(e) => setWithdrawalReason(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Academic workload">Academic workload</option>
                      <option value="Personal reason">Personal reason</option>
                      <option value="Medical reason">Medical reason</option>
                      <option value="Timetable conflict">Timetable conflict</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {withdrawalReason === 'Other' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Enter reason</label>
                      <input
                        type="text"
                        value={withdrawalOtherText}
                        onChange={(e) => setWithdrawalOtherText(e.target.value)}
                        placeholder="Please specify specific withdrawal cause"
                        className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs focus:border-[#3c8dbc] outline-none"
                        required
                      />
                    </div>
                  )}
                </>
              )}

              {/* 5. Arrear Registration */}
              {moduleType === 'arrear' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={arrearCourseCode}
                      onChange={(e) => setArrearCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {ARREAR_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Automatically show Course Code, Name, Credits */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-[2px] space-y-1">
                    <div className="text-[11px] text-slate-600 font-mono">
                      <span className="font-semibold text-slate-700">Course Code: </span>
                      {arrearCourseCode}
                    </div>
                    <div className="text-[11px] text-slate-800">
                      <span className="font-semibold text-slate-700">Course Name: </span>
                      {ARREAR_COURSES.find((c) => c.code === arrearCourseCode)?.name}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-700">Credits: </span>
                      {ARREAR_COURSES.find((c) => c.code === arrearCourseCode)?.credits.toFixed(1)} Credits
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Exam</label>
                    <select
                      value={arrearExam}
                      onChange={(e) => setArrearExam(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="End Semester Examination">End Semester Examination</option>
                      <option value="Arrear Examination">Arrear Examination</option>
                    </select>
                  </div>
                </>
              )}

              {/* 6. Backlog Registration */}
              {moduleType === 'backlog' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={backlogCourseCode}
                      onChange={(e) => setBacklogCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {BACKLOG_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Automatically display course details */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-[2px] space-y-1">
                    <div className="text-[11px] text-slate-600 font-mono">
                      <span className="font-semibold text-slate-700">Course Code: </span>
                      {backlogCourseCode}
                    </div>
                    <div className="text-[11px] text-slate-800">
                      <span className="font-semibold text-slate-700">Course Name: </span>
                      {BACKLOG_COURSES.find((c) => c.code === backlogCourseCode)?.name}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      <span className="font-semibold text-slate-700">Credits: </span>
                      {BACKLOG_COURSES.find((c) => c.code === backlogCourseCode)?.credits.toFixed(1)} Credits
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Exam Category</label>
                    <select
                      value={backlogCategory}
                      onChange={(e) => setBacklogCategory(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Regular">Regular</option>
                      <option value="Arrear">Arrear</option>
                      <option value="Backlog">Backlog</option>
                    </select>
                  </div>
                </>
              )}

              {/* 7. TPO / Industrial Training */}
              {(moduleType === 'tpo' || moduleType === 'internship') && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Company</label>
                    <select
                      value={tpoCompany}
                      onChange={(e) => setTpoCompany(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {TPO_COMPANIES.map((comp) => (
                        <option key={comp} value={comp}>{comp}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Training Type</label>
                    <select
                      value={tpoType}
                      onChange={(e) => setTpoType(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Internship">Internship</option>
                      <option value="Industrial Training">Industrial Training</option>
                      <option value="In-Plant Training">In-Plant Training</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Duration</label>
                      <select
                        value={tpoDuration}
                        onChange={(e) => setTpoDuration(e.target.value)}
                        className="w-full border border-slate-300 px-2 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                      >
                        <option value="2 Weeks">2 Weeks</option>
                        <option value="4 Weeks">4 Weeks</option>
                        <option value="6 Weeks">6 Weeks</option>
                        <option value="8 Weeks">8 Weeks</option>
                        <option value="3 Months">3 Months</option>
                        <option value="6 Months">6 Months</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Year</label>
                      <select
                        value={tpoAcademicYear}
                        onChange={(e) => setTpoAcademicYear(e.target.value)}
                        className="w-full border border-slate-300 px-2 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                      >
                        <option value="2025-2026">2025-2026</option>
                        <option value="2024-2025">2024-2025</option>
                        <option value="2023-2024">2023-2024</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Start Date</label>
                      <input
                        type="date"
                        value={tpoStartDate}
                        onChange={(e) => setTpoStartDate(e.target.value)}
                        className="w-full border border-slate-300 px-2 py-1 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">End Date</label>
                      <input
                        type="date"
                        value={tpoEndDate}
                        onChange={(e) => setTpoEndDate(e.target.value)}
                        className="w-full border border-slate-300 px-2 py-1 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {/* 8. Online Courses */}
              {moduleType === 'onlinecourses' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Platform</label>
                    <select
                      value={onlinePlatform}
                      onChange={(e) => setOnlinePlatform(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {ONLINE_PLATFORMS.map((plat) => (
                        <option key={plat} value={plat}>{plat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={onlineCourseCode}
                      onChange={(e) => setOnlineCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {ONLINE_COURSES_LIST.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Credits: Automatically calculated/displayed */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-[2px] space-y-1">
                    <div className="text-[11px] text-slate-600 font-mono">
                      <span className="font-semibold text-slate-700">Course Code: </span>
                      {onlineCourseCode}
                    </div>
                    <div className="text-[11px] text-slate-800">
                      <span className="font-semibold text-slate-700">Equivalent Credits: </span>
                      <strong className="text-emerald-700">
                        {ONLINE_COURSES_LIST.find((c) => c.code === onlineCourseCode)?.credits.toFixed(1)} Credits
                      </strong>
                    </div>
                  </div>
                </>
              )}

              {/* 9. One Credit */}
              {moduleType === 'onecredit' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={oneCreditCode}
                      onChange={(e) => setOneCreditCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {ONE_CREDIT_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Industry Expert</label>
                    <select
                      value={oneCreditExpert}
                      onChange={(e) => setOneCreditExpert(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {INDUSTRY_EXPERTS.map((exp) => (
                        <option key={exp} value={exp}>{exp}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mode</label>
                    <div className="flex gap-4 pt-1">
                      {['Offline', 'Online', 'Hybrid'].map((mode) => (
                        <label key={mode} className="flex items-center gap-1.5 cursor-pointer text-xs text-slate-700">
                          <input
                            type="radio"
                            name="oneCreditMode"
                            value={mode}
                            checked={oneCreditMode === mode}
                            onChange={(e) => setOneCreditMode(e.target.value)}
                            className="text-[#337ab7] focus:ring-0 cursor-pointer"
                          />
                          <span>{mode}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* 10. Non-CGPA */}
              {moduleType === 'noncgpa' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Activity Type</label>
                    <select
                      value={nonCgpaActivity}
                      onChange={(e) => setNonCgpaActivity(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {NON_CGPA_ACTIVITIES.map((act) => (
                        <option key={act} value={act}>{act}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Achievement Level</label>
                    <select
                      value={nonCgpaLevel}
                      onChange={(e) => setNonCgpaLevel(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {ACHIEVEMENT_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>{lvl}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Activity Date</label>
                    <input
                      type="date"
                      value={nonCgpaDate}
                      onChange={(e) => setNonCgpaDate(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Event / Club Title</label>
                    <input
                      type="text"
                      value={nonCgpaTitle}
                      onChange={(e) => setNonCgpaTitle(e.target.value)}
                      placeholder="e.g. National Level Hackathon 2026"
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs focus:border-[#3c8dbc] outline-none"
                      required
                    />
                  </div>
                </>
              )}

              {/* 11. Makeup Examination */}
              {moduleType === 'makeup' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={makeupCourseCode}
                      onChange={(e) => setMakeupCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {REGISTERED_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Reason</label>
                    <select
                      value={makeupReason}
                      onChange={(e) => setMakeupReason(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Medical">Medical</option>
                      <option value="Approved Academic Activity">Approved Academic Activity</option>
                      <option value="University Event">University Event</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Exam</label>
                    <select
                      value={makeupExam}
                      onChange={(e) => setMakeupExam(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="CIA-I">CIA-I</option>
                      <option value="CIA-II">CIA-II</option>
                      <option value="Model Exam">Model Exam</option>
                      <option value="End Semester Exam">End Semester Exam</option>
                    </select>
                  </div>
                </>
              )}

              {/* 13. Course Feedback */}
              {moduleType === 'feedback' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                    <select
                      value={feedbackCourseCode}
                      onChange={(e) => setFeedbackCourseCode(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {REGISTERED_COURSES.map((c) => (
                        <option key={c.code} value={c.code}>{c.code} — {c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Faculty: Automatically populated based on course */}
                  <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-[2px] space-y-1">
                    <span className="text-[11px] text-slate-500 block font-semibold">Faculty in Charge:</span>
                    <span className="text-xs text-slate-800 font-medium">
                      {REGISTERED_COURSES.find((c) => c.code === feedbackCourseCode)?.faculty}
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Rating</label>
                    <select
                      value={feedbackRating}
                      onChange={(e) => setFeedbackRating(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="1 — Poor">1 — Poor</option>
                      <option value="2 — Below Average">2 — Below Average</option>
                      <option value="3 — Average">3 — Average</option>
                      <option value="4 — Good">4 — Good</option>
                      <option value="5 — Excellent">5 — Excellent</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Feedback</label>
                    <textarea
                      value={feedbackComments}
                      onChange={(e) => setFeedbackComments(e.target.value)}
                      rows={3}
                      placeholder="Enter detailed suggestions regarding pedagogy, curriculum coverage and lab experiments..."
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs focus:border-[#3c8dbc] outline-none"
                    />
                  </div>
                </>
              )}

              {/* Transport Booking */}
              {moduleType === 'transport' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">University Bus Route</label>
                    <select
                      value={transportRouteCode}
                      onChange={(e) => {
                        const code = e.target.value;
                        setTransportRouteCode(code);
                        const match = TRANSPORT_ROUTES.find((r) => r.code === code);
                        if (match) setTransportStop(match.stop);
                      }}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {TRANSPORT_ROUTES.map((r) => (
                        <option key={r.code} value={r.code}>
                          {r.code} — {r.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Designated Boarding Stop</label>
                    <input
                      type="text"
                      value={transportStop}
                      onChange={(e) => setTransportStop(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs focus:border-[#3c8dbc] outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Pass Duration</label>
                    <select
                      value={transportPassType}
                      onChange={(e) => setTransportPassType(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Semester Pass (Even 2026-27)">Semester Pass (Even 2026-27)</option>
                      <option value="Annual Transit Pass">Annual Transit Pass</option>
                      <option value="Monthly Pass">Monthly Pass</option>
                    </select>
                  </div>
                </>
              )}

              {/* Hostel Booking */}
              {moduleType === 'hostel' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Hostel Block</label>
                    <select
                      value={hostelBlock}
                      onChange={(e) => setHostelBlock(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {HOSTEL_BLOCKS.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Room Sharing Preference</label>
                    <select
                      value={hostelRoomType}
                      onChange={(e) => setHostelRoomType(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {HOSTEL_ROOM_TYPES.map((rt) => (
                        <option key={rt} value={rt}>{rt}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mess Plan</label>
                    <select
                      value={hostelMess}
                      onChange={(e) => setHostelMess(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {MESS_TYPES.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Koha Automation */}
              {moduleType === 'koha' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Library Holding / Title</label>
                    <select
                      value={kohaAccNo}
                      onChange={(e) => setKohaAccNo(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {KOHA_LIBRARY_HOLDINGS.map((b) => (
                        <option key={b.accNo} value={b.accNo}>
                          {b.accNo} — {b.title} ({b.author})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Action Request</label>
                    <select
                      value={kohaActionType}
                      onChange={(e) => setKohaActionType(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      <option value="Book Issue">Book Issue</option>
                      <option value="Renewal Request">Renewal Request</option>
                      <option value="Stack Room Reservation">Stack Room Reservation</option>
                    </select>
                  </div>
                </>
              )}

              {/* Circulars */}
              {moduleType === 'circulars' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Circular Reference No</label>
                    <input
                      type="text"
                      value={circularRef}
                      onChange={(e) => setCircularRef(e.target.value)}
                      placeholder="e.g. CIR-2026-095"
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs font-mono focus:border-[#3c8dbc] outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Subject / Notification Title</label>
                    <input
                      type="text"
                      value={circularTitle}
                      onChange={(e) => setCircularTitle(e.target.value)}
                      placeholder="e.g. Schedule of Internal Examinations"
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs focus:border-[#3c8dbc] outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Category / Issuing Authority</label>
                    <select
                      value={circularCategory}
                      onChange={(e) => setCircularCategory(e.target.value)}
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                    >
                      {CIRCULAR_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Default Fallback Form */}
              {moduleType === 'default' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course Code</label>
                    <input
                      type="text"
                      value={fallbackCode}
                      onChange={(e) => setFallbackCode(e.target.value)}
                      placeholder="e.g. 212CSE3302"
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Course Name</label>
                    <input
                      type="text"
                      value={fallbackName}
                      onChange={(e) => setFallbackName(e.target.value)}
                      placeholder="e.g. Advanced Operating Systems"
                      className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setFormError('');
                  }}
                  className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-[2px] text-xs cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#337ab7] hover:bg-[#286090] text-white rounded-[2px] text-xs font-bold cursor-pointer transition-colors shadow-2xs"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
