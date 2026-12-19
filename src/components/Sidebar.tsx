import { useState } from 'react';
import {
  Gauge,
  Sparkles,
  Paperclip,
  Square,
  Settings,
  Check,
  Bell,
  Flag,
  Calendar,
  Building,
  CreditCard,
  Home,
  Bus,
  Lock,
  LogOut,
  ChevronRight,
  ChevronDown,
  Circle,
  Bot
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { NewBadge } from './NewBadge';

export type NavTabId =
  | 'dashboard'
  | 'ai-mentor'
  | 'exampapers'
  | 'revaluation'
  | 'semester-attendance'
  | 'semester-marks'
  | 'semester-registration'
  | 'hallticket'
  | 'coursereg'
  | 'phd'
  | 'withdrawal'
  | 'arrear'
  | 'backlog'
  | 'grade'
  | 'seating'
  | 'tpo'
  | 'onlinecourses'
  | 'onecredit'
  | 'internship'
  | 'noncgpa'
  | 'makeup'
  | 'fees'
  | 'feedback'
  | 'circulars'
  | 'koha'
  | 'hostel'
  | 'transport'
  | 'password'
  | 'calendar';

interface SidebarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  onLogout: () => void;
}

export function Sidebar({ activeTab, onSelectTab, onLogout }: SidebarProps) {
  const { hasUnread } = useNotifications();
  // Semester submenu collapsed by default; only shows details when user clicks the arrow/menu to expand
  const [semesterExpanded, setSemesterExpanded] = useState<boolean>(false);

  const isSemesterActive =
    activeTab === 'semester-attendance' ||
    activeTab === 'semester-marks' ||
    activeTab === 'semester-registration';

  return (
    <aside className="w-56 sm:w-60 bg-[#222d32] text-[#b8c7ce] flex flex-col shrink-0 select-none overflow-y-auto border-r border-[#1a2226] text-[13px] font-sans">
      <nav className="py-2 space-y-0.5">
        {/* Dashboard */}
        <button
          onClick={() => onSelectTab('dashboard')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'dashboard'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Gauge className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'dashboard' ? 'text-white' : 'text-[#8aa4af]'}`} />
            <span className="truncate">Dashboard</span>
          </div>
        </button>

        {/* Academic AI Chatbot (R2024 Trained) */}
        <button
          onClick={() => onSelectTab('ai-mentor')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'ai-mentor'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Bot className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">Academic AI Chatbot</span>
          </div>
          <span className="bg-[#17a2b8] text-white text-[9px] font-bold px-1.5 py-0.2 rounded uppercase">
            R2024
          </span>
        </button>

        {/* Exam Papers (Screenshot 1) */}
        <button
          onClick={() => onSelectTab('exampapers')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'exampapers'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Paperclip className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'exampapers' ? 'text-white' : 'text-[#8aa4af]'}`} />
            <span className="truncate">Exam Papers</span>
          </div>
          {hasUnread('exampapers') && <NewBadge />}
        </button>

        {/* Revaluation (Screenshot 2) */}
        <button
          onClick={() => onSelectTab('revaluation')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'revaluation'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'revaluation' ? 'text-white' : 'text-[#8aa4af]'}`} />
            <span className="truncate">Revaluation</span>
          </div>
        </button>

        {/* Semester Submenu (Collapsed by default; click down arrow/row to show details) */}
        <div>
          <button
            type="button"
            onClick={() => setSemesterExpanded(!semesterExpanded)}
            className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
              isSemesterActive
                ? 'bg-[#1e282c] text-white font-medium'
                : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
            }`}
            title={semesterExpanded ? 'Collapse Semester details' : 'Click down arrow to show Attendance, Marks & Registration details'}
          >
            <div className="flex items-center gap-3 truncate">
              <Settings className={`w-3.5 h-3.5 shrink-0 ${isSemesterActive ? 'text-white' : 'text-[#8aa4af]'}`} />
              <span className="truncate">Semester</span>
            </div>
            <div className="p-0.5 rounded hover:bg-white/10 transition-colors">
              {semesterExpanded ? (
                <ChevronDown className="w-3.5 h-3.5 text-white" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-[#8aa4af]" />
              )}
            </div>
          </button>

          {/* Sub-items (Only shown when expanded by user) */}
          {semesterExpanded && (
            <div className="bg-[#2c3b41] py-1 space-y-0.5">
              <button
                onClick={() => onSelectTab('semester-attendance')}
                className={`w-full flex items-center gap-3 pl-8 pr-4 py-2 text-xs transition-colors cursor-pointer text-left ${
                  activeTab === 'semester-attendance'
                    ? 'text-white font-bold bg-[#1e282c]'
                    : 'text-[#8aa4af] hover:text-white hover:bg-[#1e282c]'
                }`}
              >
                <Circle className="w-2.5 h-2.5 text-current stroke-[2.5]" />
                <span>Attendance Details</span>
              </button>

              <button
                onClick={() => onSelectTab('semester-marks')}
                className={`w-full flex items-center gap-3 pl-8 pr-4 py-2 text-xs transition-colors cursor-pointer text-left ${
                  activeTab === 'semester-marks'
                    ? 'text-white font-bold bg-[#1e282c]'
                    : 'text-[#8aa4af] hover:text-white hover:bg-[#1e282c]'
                }`}
              >
                <Circle className="w-2.5 h-2.5 text-current stroke-[2.5]" />
                <span>Mark Details</span>
              </button>

              <button
                onClick={() => onSelectTab('semester-registration')}
                className={`w-full flex items-center gap-3 pl-8 pr-4 py-2 text-xs transition-colors cursor-pointer text-left ${
                  activeTab === 'semester-registration'
                    ? 'text-white font-bold bg-[#1e282c]'
                    : 'text-[#8aa4af] hover:text-white hover:bg-[#1e282c]'
                }`}
              >
                <Circle className="w-2.5 h-2.5 text-current stroke-[2.5]" />
                <span>Registration</span>
              </button>
            </div>
          )}
        </div>

        {/* Hall Ticket */}
        <button
          onClick={() => onSelectTab('hallticket')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'hallticket'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Check className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Hall Ticket</span>
          </div>
          {hasUnread('hallticket') && <NewBadge />}
        </button>

        {/* Course Registration */}
        <button
          onClick={() => onSelectTab('coursereg')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'coursereg'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Bell className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Course Registration</span>
          </div>
        </button>

        {/* PhD Course Registration */}
        <button
          onClick={() => onSelectTab('phd')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'phd'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Bell className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">PhD Course Registration</span>
          </div>
        </button>

        {/* Coursewithdrawal */}
        <button
          onClick={() => onSelectTab('withdrawal')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'withdrawal'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Bell className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Coursewithdrawal</span>
          </div>
        </button>

        {/* Arrear Registration */}
        <button
          onClick={() => onSelectTab('arrear')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'arrear'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Check className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Arrear Registration</span>
          </div>
          {hasUnread('arrear') && <NewBadge />}
        </button>

        {/* Backlog Registration */}
        <button
          onClick={() => onSelectTab('backlog')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'backlog'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Bell className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Backlog Registration</span>
          </div>
        </button>

        {/* Grade */}
        <button
          onClick={() => onSelectTab('grade')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'grade'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Flag className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Grade</span>
          </div>
        </button>

        {/* Seating & Time Table */}
        <button
          onClick={() => onSelectTab('seating')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'seating'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Seating & Time Table</span>
          </div>
        </button>

        {/* Industrial Training TPO */}
        <button
          onClick={() => onSelectTab('tpo')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'tpo'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Industrial Training TPO</span>
          </div>
        </button>

        {/* Online Courses */}
        <button
          onClick={() => onSelectTab('onlinecourses')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'onlinecourses'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Online Courses</span>
          </div>
        </button>

        {/* One Credit */}
        <button
          onClick={() => onSelectTab('onecredit')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'onecredit'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">One Credit</span>
          </div>
        </button>

        {/* Online/Intern/IT Courses */}
        <button
          onClick={() => onSelectTab('internship')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'internship'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Online/Intern/IT Courses</span>
          </div>
        </button>

        {/* NonCGPA */}
        <button
          onClick={() => onSelectTab('noncgpa')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'noncgpa'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Square className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">NonCGPA</span>
          </div>
        </button>

        {/* Makeup */}
        <button
          onClick={() => onSelectTab('makeup')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'makeup'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Building className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Makeup</span>
          </div>
        </button>

        {/* Fees */}
        <button
          onClick={() => onSelectTab('fees')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'fees'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <CreditCard className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Fees</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[#8aa4af]" />
        </button>

        {/* Course Feedback */}
        <button
          onClick={() => onSelectTab('feedback')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'feedback'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Paperclip className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Course Feedback</span>
          </div>
          {hasUnread('feedback') && <NewBadge />}
        </button>

        {/* Circulars */}
        <button
          onClick={() => onSelectTab('circulars')}
          className="w-full flex items-center justify-between px-4 py-2.5 text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white transition-colors cursor-pointer text-left"
        >
          <div className="flex items-center gap-3 truncate">
            <Calendar className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Circulars</span>
          </div>
        </button>

        {/* Koha Automation */}
        <button
          onClick={() => onSelectTab('koha')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'koha'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Home className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Koha Automation</span>
          </div>
        </button>

        {/* Hostel Booking */}
        <button
          onClick={() => onSelectTab('hostel')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'hostel'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Home className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Hostel Booking</span>
          </div>
        </button>

        {/* Transport Booking */}
        <button
          onClick={() => onSelectTab('transport')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'transport'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Bus className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Transport Booking</span>
          </div>
        </button>

        {/* Change Password */}
        <button
          onClick={() => onSelectTab('password')}
          className={`w-full flex items-center justify-between px-4 py-2.5 transition-colors cursor-pointer text-left ${
            activeTab === 'password'
              ? 'bg-[#1e282c] text-white border-l-3 border-[#17a2b8] font-medium'
              : 'text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3 truncate">
            <Lock className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Change Password</span>
          </div>
        </button>

        {/* Academic Calendar */}
        <button
          onClick={() => onSelectTab('calendar')}
          className="w-full flex items-center justify-between px-4 py-2.5 text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white transition-colors cursor-pointer text-left"
        >
          <div className="flex items-center gap-3 truncate">
            <Calendar className="w-3.5 h-3.5 shrink-0 text-[#8aa4af]" />
            <span className="truncate">Academic Calendar</span>
          </div>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white transition-colors cursor-pointer text-left"
        >
          <LogOut className="w-3.5 h-3.5 text-[#8aa4af] shrink-0" />
          <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}
