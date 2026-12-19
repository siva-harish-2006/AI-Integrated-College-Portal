import { useState, useRef } from 'react';
import { CalendarDays, Clock, MapPin, User, Printer, Upload, Sparkles, FileText, CheckCircle2, RefreshCw, X, AlertCircle } from 'lucide-react';
import { WEEKLY_TIMETABLE } from '../data/mockData';
import { useAiKnowledge } from '../context/AiKnowledgeContext';

export function TimetableView() {
  const { addDocument } = useAiKnowledge();
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const [activeDay, setActiveDay] = useState<string>('Monday');
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  // AI Timetable Upload State
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [extractedTimetable, setExtractedTimetable] = useState<{
    title: string;
    content: string;
    fileName: string;
    wordCount: number;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);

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

          const data = await res.json();
          const cleanTitle = data.title || file.name.replace(/\.[^/.]+$/, '');
          const content = data.content || '';

          // Add to knowledge base for AI chat to answer questions about it
          addDocument({
            title: cleanTitle,
            category: 'Timetable & Class Schedule',
            targetYear: 'All Years',
            author: 'Student Upload',
            tags: ['Timetable & Class Schedule', 'Student Upload', 'KARE R2024'],
            content
          });

          setExtractedTimetable({
            title: cleanTitle,
            content,
            fileName: file.name,
            wordCount: data.wordCount || content.split(/\s+/).length
          });
        } catch {
          setUploadError('Failed to extract timetable from file. Please ensure the file is an image or PDF.');
        } finally {
          setIsUploading(false);
        }
      };

      reader.readAsDataURL(file);
    } catch {
      setIsUploading(false);
      setUploadError('Failed to read file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hidden File Input for Timetable Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,image/*,.png,.jpg,.jpeg,.webp"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <CalendarDays className="w-4 h-4" />
              <span>Academic Timetable · Even Semester 2026-27</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Class Schedule & Laboratory Hours
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Section CSE-VI-C · Classroom: AB-301 (Academic Block III) · Total 28 Contact Hours
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* AI Upload Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="bg-[#17a2b8] hover:bg-[#138496] disabled:bg-slate-300 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Upload your section timetable PDF or photo to extract automatically"
            >
              {isUploading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Extracting AI Timetable...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Timetable (PDF / Image)</span>
                </>
              )}
            </button>

            <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setViewMode('day')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  viewMode === 'day' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Day View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('week')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  viewMode === 'week' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Weekly Grid
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer transition-colors"
              title="Print Timetable"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Upload Error Banner */}
        {uploadError && (
          <div className="mt-3 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{uploadError}</span>
            <button onClick={() => setUploadError(null)} className="ml-auto text-rose-500 hover:text-rose-800">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Extracted Timetable Success Banner */}
        {extractedTimetable && (
          <div className="mt-4 p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold text-emerald-900 text-xs">
                  AI Successfully Extracted Timetable from {extractedTimetable.fileName}
                </span>
                <span className="bg-emerald-200 text-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Synced with AI Chatbot
                </span>
              </div>
              <button
                onClick={() => setExtractedTimetable(null)}
                className="text-slate-400 hover:text-slate-600 text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="bg-white p-3 rounded-lg border border-emerald-100 max-h-60 overflow-y-auto text-slate-800 font-sans text-xs whitespace-pre-wrap leading-relaxed">
              {extractedTimetable.content}
            </div>
          </div>
        )}

        {/* Day Selectors */}
        {viewMode === 'day' && (
          <div className="flex items-center gap-2 pt-4 overflow-x-auto">
            {days.map((d) => (
              <button
                key={d}
                onClick={() => setActiveDay(d)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeDay === d
                    ? 'bg-rose-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Day View Display */}
      {viewMode === 'day' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              Schedule for {activeDay}
            </h3>
            <span className="text-xs font-mono text-slate-500">7 Periods Scheduled</span>
          </div>

          <div className="space-y-3">
            {WEEKLY_TIMETABLE[activeDay]?.map((slot) => (
              <div
                key={slot.period}
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-900 text-white font-bold flex flex-col items-center justify-center shrink-0 shadow-2xs font-mono">
                    <span className="text-[10px] text-amber-300 font-sans">PERIOD</span>
                    <span className="text-sm">{slot.period}</span>
                  </div>

                  <div>
                    <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <span>{slot.courseName}</span>
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-200/60 px-1.5 py-0.2 rounded font-semibold">
                        {slot.courseCode}
                      </span>
                      <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${
                        slot.type === 'Lab' ? 'bg-amber-100 text-amber-900' : 'bg-rose-50 text-rose-800'
                      }`}>
                        {slot.type}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 font-medium text-slate-700">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {slot.room}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 text-slate-400" />
                        {slot.faculty}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                    <Clock className="w-3.5 h-3.5 text-rose-800" />
                    <span>{slot.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weekly Matrix View */}
      {viewMode === 'week' && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Weekly Master Timetable Grid</h3>
            <p className="text-xs text-slate-500">Working hours: 08:45 AM to 04:30 PM</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse font-sans">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-[10px] font-mono uppercase tracking-wider">
                  <th className="p-3 border-r border-slate-200">Day</th>
                  <th className="p-2 border-r border-slate-200 text-center">P1<br /><span className="text-[9px] text-slate-400 font-normal">08:45-09:40</span></th>
                  <th className="p-2 border-r border-slate-200 text-center">P2<br /><span className="text-[9px] text-slate-400 font-normal">09:40-10:35</span></th>
                  <th className="p-2 border-r border-slate-200 text-center">P3<br /><span className="text-[9px] text-slate-400 font-normal">10:55-11:50</span></th>
                  <th className="p-2 border-r border-slate-200 text-center">P4<br /><span className="text-[9px] text-slate-400 font-normal">11:50-12:45</span></th>
                  <th className="p-2 border-r border-slate-200 text-center">P5<br /><span className="text-[9px] text-slate-400 font-normal">01:45-02:40</span></th>
                  <th className="p-2 border-r border-slate-200 text-center">P6<br /><span className="text-[9px] text-slate-400 font-normal">02:40-03:35</span></th>
                  <th className="p-2 text-center">P7<br /><span className="text-[9px] text-slate-400 font-normal">03:35-04:30</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[11px]">
                {days.map((day) => (
                  <tr key={day} className="hover:bg-slate-50/70">
                    <td className="p-3 font-bold text-slate-900 border-r border-slate-200 bg-slate-50/50">
                      {day}
                    </td>
                    {WEEKLY_TIMETABLE[day]?.map((slot) => (
                      <td key={slot.period} className="p-2 border-r border-slate-100 text-center">
                        <div className="font-bold text-slate-900 font-mono text-xs">{slot.courseCode}</div>
                        <div className="text-[10px] text-slate-500 truncate max-w-[120px] mx-auto">{slot.room}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
