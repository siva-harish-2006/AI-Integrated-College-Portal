import { useState } from 'react';
import { TimetableView } from './TimetableView';
import { CalendarDays, MapPin } from 'lucide-react';

export function SeatingTimetableView() {
  const [activeTab, setActiveTab] = useState<'class-timetable' | 'exam-seating'>('class-timetable');

  const seatingData = [
    {
      date: '10-Aug-2026',
      session: 'Forenoon (10:00 AM - 01:00 PM)',
      code: '212CSE3301',
      name: 'Design and Analysis of Algorithms',
      hall: 'Academic Block III - Hall 204',
      seatNo: 'Desk #14 (Row B)',
      reportingTime: '09:30 AM'
    },
    {
      date: '13-Aug-2026',
      session: 'Forenoon (10:00 AM - 01:00 PM)',
      code: '212CSE3302',
      name: 'Computer Networks',
      hall: 'Academic Block III - Hall 208',
      seatNo: 'Desk #08 (Row A)',
      reportingTime: '09:30 AM'
    },
    {
      date: '18-Aug-2026',
      session: 'Forenoon (10:00 AM - 01:00 PM)',
      code: '212CSE3303',
      name: 'Operating Systems',
      hall: 'Academic Block III - Hall 204',
      seatNo: 'Desk #22 (Row C)',
      reportingTime: '09:30 AM'
    },
    {
      date: '21-Aug-2026',
      session: 'Forenoon (10:00 AM - 01:00 PM)',
      code: '213CSE3301',
      name: 'Deep Learning',
      hall: 'Mechanical Block - Hall 102',
      seatNo: 'Desk #11 (Row B)',
      reportingTime: '09:30 AM'
    },
    {
      date: '25-Aug-2026',
      session: 'Forenoon (10:00 AM - 01:00 PM)',
      code: 'CAT101',
      name: 'Basic Catering Service',
      hall: 'Central Examination Complex - Hall 04',
      seatNo: 'Desk #05 (Row A)',
      reportingTime: '09:30 AM'
    }
  ];

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs space-y-4">
      {/* Top Switcher Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 shadow-xs flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('class-timetable')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'class-timetable'
                ? 'bg-[#17a2b8] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Weekly Class Timetable (AI Extractor)</span>
          </button>

          <button
            onClick={() => setActiveTab('exam-seating')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'exam-seating'
                ? 'bg-[#17a2b8] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>End Semester Exam Seating Plan</span>
          </button>
        </div>
      </div>

      {activeTab === 'class-timetable' ? (
        <TimetableView />
      ) : (
        <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
          <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm flex items-center justify-between">
            <span>Seating & Time Table Arrangement</span>
            <span className="text-[11px] font-normal">August 2026 Regular Examinations</span>
          </div>

          <div className="p-4 sm:p-5 space-y-4">
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-[2px] text-xs">
              <strong>Examination Notice:</strong> Candidates must occupy their designated desks at least 15 minutes before commencement. Carry your printed Hall Ticket and KARE Student ID card.
            </div>

            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-white">
                    <th className="py-2.5 px-3 border-r border-slate-100">Date & Session</th>
                    <th className="py-2.5 px-3 border-r border-slate-100">Course Code</th>
                    <th className="py-2.5 px-4 border-r border-slate-100 min-w-[180px]">Course Name</th>
                    <th className="py-2.5 px-4 border-r border-slate-100">Exam Hall / Venue</th>
                    <th className="py-2.5 px-3 border-r border-slate-100">Allotted Desk No</th>
                    <th className="py-2.5 px-3 text-center">Reporting Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {seatingData.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 border-r border-slate-100 font-medium">
                        <div>{item.date}</div>
                        <div className="text-[11px] text-slate-500 font-normal">{item.session}</div>
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-100 font-normal">{item.code}</td>
                      <td className="py-2.5 px-4 border-r border-slate-100">{item.name}</td>
                      <td className="py-2.5 px-4 border-r border-slate-100 font-medium text-slate-900">{item.hall}</td>
                      <td className="py-2.5 px-3 border-r border-slate-100 font-bold text-[#17a2b8]">{item.seatNo}</td>
                      <td className="py-2.5 px-3 text-center font-normal">{item.reportingTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
