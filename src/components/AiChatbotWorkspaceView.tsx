import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  GraduationCap,
  RefreshCw,
  Bot,
  Paperclip,
  FileText,
  X,
  FileCheck
} from 'lucide-react';
import { useAiKnowledge } from '../context/AiKnowledgeContext';
import { StudentProfile } from '../types';
import { FormattedChatMessage } from '../utils/formatMessage';

interface AiChatbotWorkspaceViewProps {
  student: StudentProfile;
}

type SelectedYearTab = 'all' | 'year1' | 'year2' | 'year3' | 'year4';

export function AiChatbotWorkspaceView({ student }: AiChatbotWorkspaceViewProps) {
  const { chatMessages, sendMessage, clearChatHistory, isThinking, documents, addDocument } = useAiKnowledge();

  const [inputMessage, setInputMessage] = useState('');
  const [selectedYear, setSelectedYear] = useState<SelectedYearTab>('year1');
  const [isParsingAttachment, setIsParsingAttachment] = useState<boolean>(false);
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    size: string;
    title: string;
    category: string;
    content: string;
    wordCount?: number;
    doc?: any;
  } | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [showExtractedPreview, setShowExtractedPreview] = useState<boolean>(false);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isThinking]);

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsParsingAttachment(true);
    setShowExtractedPreview(false);

    try {
      const fLower = file.name.toLowerCase();
      const effectiveFileType =
        file.type ||
        (fLower.endsWith('.pdf')
          ? 'application/pdf'
          : fLower.match(/\.(png|jpg|jpeg|webp)$/i)
          ? 'image/jpeg'
          : 'application/octet-stream');

      const reader = new FileReader();
      reader.onload = async (event) => {
        const dataUrl = (event.target?.result as string) || '';
        try {
          const res = await fetch('/api/ai/parse-file', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              fileType: effectiveFileType,
              fileData: dataUrl
            })
          });

          if (!res.ok) {
            throw new Error(`Server returned ${res.status}`);
          }

          const parsedData = await res.json();
          const cleanTitle = parsedData.title || file.name.replace(/\.[^/.]+$/, '');
          const content = parsedData.content || `[File: ${file.name}]`;

          const indexedDoc = addDocument({
            title: cleanTitle,
            category: parsedData.category || 'Study Material & Notes',
            targetYear: 'Year 1',
            author: `Student Upload (${student.name})`,
            tags: ['Student Upload', 'Curriculum Material', 'KARE R2024'],
            content
          });

          setAttachedFile({
            name: file.name,
            size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
            title: cleanTitle,
            category: parsedData.category || 'Study Material',
            content,
            wordCount: parsedData.wordCount,
            doc: indexedDoc
          });

          const isTimetable =
            file.name.toLowerCase().includes('timetable') ||
            file.name.toLowerCase().includes('schedule') ||
            parsedData.category === 'Timetable & Class Schedule';

          if (!inputMessage.trim()) {
            setInputMessage(
              isTimetable
                ? 'What classes do I have on Monday?'
                : 'Can you give a brief summary of this file?'
            );
          }
        } catch {
          setUploadError('Could not parse file content. Please try another file.');
        } finally {
          setIsParsingAttachment(false);
        }
      };

      reader.readAsDataURL(file);
    } catch {
      setIsParsingAttachment(false);
      setUploadError('Failed to read file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputMessage.trim() && !attachedFile) || isThinking) return;

    const isTimetable = attachedFile?.name.toLowerCase().includes('timetable') || attachedFile?.name.toLowerCase().includes('schedule');
    const text = inputMessage.trim() || (isTimetable ? 'What classes do I have on Monday?' : 'Can you give a brief summary of this file?');
    const docToPass = attachedFile?.doc;

    setInputMessage('');
    setAttachedFile(null);
    await sendMessage(text, student, docToPass);
  };

  const handleStarterPrompt = async (promptText: string) => {
    if (isThinking) return;
    await sendMessage(promptText, student);
  };

  const starterPromptsByYear: Record<SelectedYearTab, string[]> = {
    all: [
      'What classes do I have on Monday?',
      'Show my weekly timetable schedule and lab hours',
      'Can we just talk? I had a rough day.',
      'I feel stressed about my exams, can you help me?',
      'How do I prepare for DAA (212CSE3301)?',
      'What is the minimum attendance required?'
    ],
    year1: [
      'What classes do I have on Monday?',
      'Show my weekly timetable and room venues',
      'Can we talk? I feel a bit overwhelmed with college.',
      'What are the rules for internal tests and continuous assessment?',
      'What are the strict rules for 75% attendance under R2024?'
    ],
    year2: [
      'What are the core units and lab components of 212CSE3301 (DAA)?',
      'How should I prepare for Smart India Hackathon (SIH) in 2nd year?',
      'Which professional electives should I choose under FFCS in Semester 3 & 4?',
      'How do I balance core subjects like OS, Networks, and Data Structures?'
    ],
    year3: [
      'How do I transfer 12-week NPTEL/SWAYAM course credits to my grade sheet?',
      'What is the step-by-step roadmap to get a Summer Internship at Zoho or L&T?',
      'What are the lab guidelines and PyTorch requirements for Deep Learning (213CSE3301)?',
      'When should I start practicing quantitative aptitude for placement screening?'
    ],
    year4: [
      'What are the requirements for the final year IEEE Capstone Project?',
      'How do I prepare for Super Dream campus placement coding rounds (> 10 LPA)?',
      'What is the policy for clearing arrear exams before graduation?',
      'How do I balance campus placement interviews with GATE preparation?'
    ]
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] h-full font-sans flex flex-col">
      <div className="bg-white rounded-md shadow-xs border border-slate-200 overflow-hidden flex flex-col flex-1 min-h-[520px]">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-[#17a2b8] to-[#138496] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white border border-white/30 shrink-0 font-bold text-xs shadow-inner">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold tracking-tight">
                  KARE Academic AI Chatbot
                </h2>
                <span className="bg-emerald-500/30 text-emerald-100 border border-emerald-400/30 text-[10px] font-semibold px-2 py-0.5 rounded uppercase">
                  Online
                </span>
              </div>
              <p className="text-[11px] text-sky-100">
                Autonomous R2024 Knowledge Base &bull; Grounded in Faculty Uploaded Documents &amp; Guidelines
              </p>
            </div>
          </div>

          <button
            onClick={clearChatHistory}
            title="Reset Conversation"
            className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-1.5 rounded transition-colors text-xs flex items-center gap-1.5 cursor-pointer font-medium"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Chat</span>
          </button>
        </div>

        {/* Student Context Bar */}
        <div className="bg-[#f0f9fa] border-b border-cyan-100 px-4 sm:px-6 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-slate-700">
            <GraduationCap className="w-4 h-4 text-[#138496]" />
            <span>
              Student: <strong>{student.name}</strong> ({student.registerNumber})
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-slate-600">
              B.Tech CSE &bull; Semester {student.semester} (Year 1)
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span>Section: <strong>{student.section}</strong></span>
            <span>&bull;</span>
            <span className="text-emerald-700 font-semibold">{documents.length} Teacher Uploaded &amp; R2024 Docs</span>
          </div>
        </div>

        {/* 4-Year Engineering Journey Navigator Tabs */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2 overflow-x-auto scrollbar-none flex items-center gap-1.5 shrink-0 text-xs">
          <span className="text-slate-500 font-semibold mr-1 shrink-0 text-[11px]">4-Year Plan:</span>

          <button
            onClick={() => setSelectedYear('year1')}
            className={`px-3 py-1 rounded font-medium transition-colors cursor-pointer shrink-0 ${
              selectedYear === 'year1'
                ? 'bg-[#17a2b8] text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Year 1: Foundation (Current)
          </button>

          <button
            onClick={() => setSelectedYear('year2')}
            className={`px-3 py-1 rounded font-medium transition-colors cursor-pointer shrink-0 ${
              selectedYear === 'year2'
                ? 'bg-[#17a2b8] text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Year 2: Core & Electives
          </button>

          <button
            onClick={() => setSelectedYear('year3')}
            className={`px-3 py-1 rounded font-medium transition-colors cursor-pointer shrink-0 ${
              selectedYear === 'year3'
                ? 'bg-[#17a2b8] text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Year 3: Internships & Tracks
          </button>

          <button
            onClick={() => setSelectedYear('year4')}
            className={`px-3 py-1 rounded font-medium transition-colors cursor-pointer shrink-0 ${
              selectedYear === 'year4'
                ? 'bg-[#17a2b8] text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Year 4: Capstone & Placements
          </button>

          <button
            onClick={() => setSelectedYear('all')}
            className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer shrink-0 ${
              selectedYear === 'all'
                ? 'bg-slate-800 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Regulations
          </button>
        </div>

        {/* Quick Question Chips for Selected Year */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-2 overflow-x-auto scrollbar-none flex items-center gap-2 shrink-0">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider shrink-0">
            Suggested:
          </span>
          {starterPromptsByYear[selectedYear].map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleStarterPrompt(prompt)}
              className="bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-700 text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer shadow-2xs shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Message Scrollable Feed */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 text-xs bg-[#fbfcfd] min-h-[380px]">
          {chatMessages.map((msg) => {
            const isAi = msg.sender === 'ai';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[92%] sm:max-w-[85%] ${isAi ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                    isAi
                      ? 'bg-gradient-to-tr from-[#17a2b8] to-[#138496] text-white shadow-2xs'
                      : 'bg-slate-700 text-white shadow-2xs'
                  }`}
                >
                  {isAi ? <Bot className="w-3.5 h-3.5 text-white" /> : 'YOU'}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div
                    className={`p-3.5 sm:p-4 rounded-lg leading-relaxed shadow-xs ${
                      isAi
                        ? 'bg-white text-slate-800 border border-slate-200'
                        : 'bg-[#17a2b8] text-white font-medium'
                    }`}
                  >
                    <FormattedChatMessage text={msg.text} />
                  </div>

                  <div
                    className={`text-[10px] text-slate-400 px-1 ${
                      isAi ? 'text-left' : 'text-right'
                    }`}
                  >
                    {isAi ? (msg.engine ? `KARE Academic AI Chatbot (${msg.engine})` : 'KARE Academic AI Chatbot') : 'Antony Chris Brightson J'} &bull; {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Thinking Indicator */}
          {isThinking && (
            <div className="flex gap-3 max-w-[80%] items-center text-slate-500 text-xs">
              <div className="w-7 h-7 rounded-full bg-cyan-100 text-[#138496] flex items-center justify-center shrink-0 animate-pulse">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-xs flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#138496]" />
                <span>Searching curriculum knowledge base & generating guidance...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Upload Attachment Status / Preview Bar */}
        {(attachedFile || isParsingAttachment || uploadError) && (
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 text-xs space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {isParsingAttachment && (
                <div className="flex items-center gap-2 text-[#138496] font-medium animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Extracting timetable schedules & document details via Gemini Vision...</span>
                </div>
              )}

              {attachedFile && !isParsingAttachment && (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-2 text-slate-700 bg-white border border-slate-200 px-3 py-1 rounded-md shadow-2xs">
                    <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="font-semibold">{attachedFile.name}</span>
                    <span className="text-slate-400">({attachedFile.size})</span>
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-200">
                      AI Extracted ({attachedFile.wordCount || attachedFile.content.split(/\s+/).length} words)
                    </span>
                    <button
                      type="button"
                      onClick={() => setAttachedFile(null)}
                      className="text-slate-400 hover:text-rose-600 ml-1 cursor-pointer"
                      title="Remove attachment"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowExtractedPreview(!showExtractedPreview)}
                    className="text-[#138496] hover:underline text-xs font-semibold cursor-pointer"
                  >
                    {showExtractedPreview ? 'Hide Extracted Data ▲' : 'View Extracted Data ▼'}
                  </button>
                </div>
              )}

              {uploadError && !isParsingAttachment && (
                <div className="text-rose-600 font-medium">
                  <span>{uploadError}</span>
                </div>
              )}
            </div>

            {/* Quick Action Pills when File is Attached */}
            {attachedFile && !isParsingAttachment && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-slate-500 font-medium">Ask specific:</span>
                <button
                  type="button"
                  onClick={() => setInputMessage('What classes do I have on Monday?')}
                  className="bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-700 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer"
                >
                  🕒 Monday Classes
                </button>
                <button
                  type="button"
                  onClick={() => setInputMessage('When is my DAA (212CSE3301) class?')}
                  className="bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-700 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer"
                >
                  💻 DAA Schedule
                </button>
                <button
                  type="button"
                  onClick={() => setInputMessage('Where and when is my lab session?')}
                  className="bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-700 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer"
                >
                  🔬 Lab Hours & Venue
                </button>
                <button
                  type="button"
                  onClick={() => setInputMessage('Can you give a brief summary of this uploaded file?')}
                  className="bg-white hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-slate-700 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer"
                >
                  📄 Brief Summary
                </button>
              </div>
            )}

            {/* Collapsible Extracted Raw Preview */}
            {showExtractedPreview && attachedFile && (
              <div className="p-3 bg-white border border-slate-200 rounded-md max-h-40 overflow-y-auto text-slate-800 font-mono text-[11px] whitespace-pre-wrap">
                {attachedFile.content}
              </div>
            )}
          </div>
        )}

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
        >
          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.doc,.txt,.md,.json,.csv,image/*,application/pdf"
            onChange={handleFileSelected}
            className="hidden"
          />

          {/* Attachment Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isParsingAttachment || isThinking}
            title="Upload Timetable PDF, Image, Syllabus, or Notes for AI extraction"
            className="p-2 rounded-md border border-slate-200 text-slate-500 hover:text-[#138496] hover:border-[#138496] hover:bg-cyan-50/50 transition-colors cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-50"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={
              attachedFile
                ? `Ask about schedule or details in "${attachedFile.name}"...`
                : "Ask about courses, attendance rules, timetable, or attach a file to extract..."
            }
            className="flex-1 border border-slate-300 rounded-md px-3.5 py-2 text-xs outline-none focus:border-[#138496] bg-slate-50 focus:bg-white transition-colors"
          />

          <button
            type="submit"
            disabled={(!inputMessage.trim() && !attachedFile) || isThinking || isParsingAttachment}
            className="bg-[#17a2b8] hover:bg-[#138496] disabled:bg-slate-300 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-md shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>
      </div>
    </div>
  );
}
