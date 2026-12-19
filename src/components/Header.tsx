import { Menu, LogOut, Sparkles } from 'lucide-react';
import { UniversityLogo } from './UniversityLogo';
import { StudentProfile } from '../types';

interface HeaderProps {
  student: StudentProfile;
  onLogout: () => void;
  onToggleSidebar?: () => void;
  onOpenProfile?: () => void;
  onOpenAiMentor?: () => void;
}

export function Header({ student, onLogout, onToggleSidebar, onOpenProfile, onOpenAiMentor }: HeaderProps) {
  return (
    <header className="h-[50px] bg-[#17a2b8] text-white flex items-center justify-between px-0 select-none shadow-xs z-30 shrink-0">
      {/* Left Brand Lockup (Matches Screenshot 2) */}
      <div className="flex items-center">
        <div className="w-56 sm:w-60 h-[50px] bg-[#138496] flex items-center gap-2.5 px-4 shrink-0">
          <UniversityLogo size="sm" />
          <div className="font-bold text-lg tracking-tight font-sans flex items-center">
            <span className="text-white">SIS-</span>
            <span className="text-[#e74c3c]">KARE</span>
          </div>
        </div>

        {/* Hamburger Toggle Button (3 horizontal bars) */}
        <button
          onClick={onToggleSidebar}
          className="h-[50px] px-4 text-white hover:bg-[#138496] transition-colors cursor-pointer flex items-center justify-center"
          title="Toggle Navigation"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Right User Lockup: Avatar Icon + Register Number 99240040820 (Matches Screenshot 2) */}
      <div className="flex items-center gap-2 sm:gap-3 pr-4">
        {onOpenAiMentor && (
          <button
            onClick={onOpenAiMentor}
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-xs px-2.5 py-1.5 rounded transition-colors cursor-pointer shadow-2xs"
            title="Open KARE Academic AI Chatbot"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span className="font-semibold hidden sm:inline">AI Chatbot</span>
            <span className="bg-amber-400 text-slate-900 text-[9px] font-bold px-1 rounded uppercase">
              R2024
            </span>
          </button>
        )}

        <button
          onClick={onOpenProfile}
          className="flex items-center gap-2 hover:bg-[#138496] px-2.5 py-1.5 rounded transition-colors cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 shadow-2xs shrink-0 overflow-hidden">
            <svg className="w-4 h-4 fill-current text-slate-500" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-white tracking-wide font-sans">
            {student.registerNumber}
          </span>
        </button>

        {/* Quick logout */}
        <button
          onClick={onLogout}
          title="Logout"
          className="p-1.5 hover:bg-[#138496] rounded transition-colors text-white/90 hover:text-white cursor-pointer ml-1"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
