import React from 'react';
import { Sparkles, Bot } from 'lucide-react';

interface FloatingAiChatButtonProps {
  onClick: () => void;
  unreadCount?: number;
}

export function FloatingAiChatButton({ onClick }: FloatingAiChatButtonProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={onClick}
        className="group relative flex items-center gap-2.5 bg-gradient-to-r from-[#17a2b8] to-[#138496] hover:from-[#138496] hover:to-[#0f6674] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer border border-white/20 select-none"
        title="Open KARE Academic AI Chatbot"
      >
        <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-amber-200 group-hover:scale-110 transition-transform">
          <Bot className="w-4 h-4 text-white" />
        </div>

        <div className="flex flex-col text-left">
          <span className="text-xs font-bold leading-tight tracking-wide flex items-center gap-1.5">
            <span>AI Chatbot</span>
            <span className="bg-amber-400 text-slate-900 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase">
              R2024
            </span>
          </span>
          <span className="text-[10px] text-sky-100 font-medium hidden sm:inline leading-none">
            Curriculum & Academic Assistant
          </span>
        </div>

        {/* Pulse glow indicator */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>
        </span>
      </button>
    </div>
  );
}
