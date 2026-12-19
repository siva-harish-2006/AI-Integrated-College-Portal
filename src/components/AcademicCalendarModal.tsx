import { useState } from 'react';
import { Calendar, X, Filter } from 'lucide-react';

interface AcademicCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AcademicCalendarModal({ isOpen, onClose }: AcademicCalendarModalProps) {
  const [selectedSemester, setSelectedSemester] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('All');

  if (!isOpen) return null;

  const keyEvents = [
    { date: '15-Jul-2026', month: 'July 2026', semester: 'Even Semester 2025-26', title: 'Commencement of Classes for Even Semester', type: 'Academic' },
    { date: '21-Aug-2026 to 26-Aug-2026', month: 'August 2026', semester: 'Even Semester 2025-26', title: 'Continuous Internal Assessment (CIA-1)', type: 'Exam' },
    { date: '02-Oct-2026', month: 'October 2026', semester: 'Even Semester 2025-26', title: 'Gandhi Jayanti (National Holiday)', type: 'Holiday' },
    { date: '12-Oct-2026 to 17-Oct-2026', month: 'October 2026', semester: 'Even Semester 2025-26', title: 'Continuous Internal Assessment (CIA-2)', type: 'Exam' },
    { date: '25-Oct-2026', month: 'October 2026', semester: 'Even Semester 2025-26', title: 'Last date for End-Semester Exam Fee Payment', type: 'Deadline' },
    { date: '02-Nov-2026 to 07-Nov-2026', month: 'November 2026', semester: 'Even Semester 2025-26', title: 'Model Examinations / CIA-3 (Full Syllabus)', type: 'Exam' },
    { date: '10-Nov-2026', month: 'November 2026', semester: 'Even Semester 2025-26', title: 'Last Working Day & Final Attendance Scrutiny Lock (75% Threshold)', type: 'Critical' },
    { date: '12-Nov-2026', month: 'November 2026', semester: 'Even Semester 2025-26', title: 'Issue of End-Semester Examination Hall Tickets', type: 'Exam' },
    { date: '18-Nov-2026 to 08-Dec-2026', month: 'November 2026', semester: 'Even Semester 2025-26', title: 'End-Semester Theory & Practical Examinations', type: 'Exam' },
    { date: '10-Dec-2026 to 03-Jan-2027', month: 'December 2026', semester: 'Odd Semester 2026-27', title: 'Winter Vacation / Industrial Internship Period', type: 'Vacation' },
    { date: '04-Jan-2027', month: 'January 2027', semester: 'Odd Semester 2026-27', title: 'Re-opening of Next Academic Semester', type: 'Academic' }
  ];

  const filteredEvents = keyEvents.filter((item) => {
    const matchesSemester = selectedSemester === 'All' || item.semester === selectedSemester;
    const matchesType = selectedType === 'All' || item.type === selectedType;
    const matchesMonth = selectedMonth === 'All' || item.month === selectedMonth;
    return matchesSemester && matchesType && matchesMonth;
  });

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-rose-800" />
            <h3 className="text-base font-bold text-slate-900 font-cinzel">
              KARE Academic Calendar 2026 - 2027
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Key milestone schedule approved by the Academic Council for Autonomous Engineering Programs (Regulation R2021).
        </p>

        {/* Selection Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Semester</label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:border-rose-900 cursor-pointer"
            >
              <option value="All">All Semesters</option>
              <option value="Even Semester 2025-26">Even Semester 2025-26</option>
              <option value="Odd Semester 2026-27">Odd Semester 2026-27</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Event Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:border-rose-900 cursor-pointer"
            >
              <option value="All">All Event Types</option>
              <option value="Exam">Examinations & CIA</option>
              <option value="Academic">Academic Milestones</option>
              <option value="Holiday">Holidays</option>
              <option value="Deadline">Fee Deadlines</option>
              <option value="Critical">Attendance Lock</option>
              <option value="Vacation">Vacation Period</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:border-rose-900 cursor-pointer"
            >
              <option value="All">All Months</option>
              <option value="July 2026">July 2026</option>
              <option value="August 2026">August 2026</option>
              <option value="October 2026">October 2026</option>
              <option value="November 2026">November 2026</option>
              <option value="December 2026">December 2026</option>
              <option value="January 2027">January 2027</option>
            </select>
          </div>
        </div>

        {/* Filtered Events List */}
        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 pr-1">
          {filteredEvents.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              No academic events match the selected criteria.
            </div>
          ) : (
            filteredEvents.map((item, index) => (
              <div key={index} className="py-2.5 flex items-center justify-between text-xs gap-3">
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-800">{item.title}</div>
                  <div className="font-mono text-[11px] text-slate-400">{item.date} · {item.semester}</div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 uppercase ${
                    item.type === 'Critical'
                      ? 'bg-rose-100 text-rose-900 border border-rose-300'
                      : item.type === 'Exam'
                      ? 'bg-amber-100 text-amber-900'
                      : item.type === 'Holiday'
                      ? 'bg-slate-100 text-slate-700'
                      : item.type === 'Deadline'
                      ? 'bg-purple-100 text-purple-900'
                      : 'bg-emerald-50 text-emerald-800'
                  }`}
                >
                  {item.type}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
          <span>Showing {filteredEvents.length} events</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
          >
            Close Calendar
          </button>
        </div>
      </div>
    </div>
  );
}
