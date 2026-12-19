import { Printer } from 'lucide-react';
import { UniversityLogo } from './UniversityLogo';
import { StudentProfile } from '../types';
import brightsonPhoto from '../assets/images/brightson_passport_photo_1791211179354.jpg';

interface HallTicketViewProps {
  student: StudentProfile;
}

export function HallTicketView({ student }: HallTicketViewProps) {
  const regularExams = [
    { code: '212CSE3301', name: 'Design and Analysis of Algorithms', date: '10-Aug-2026 FN' },
    { code: '212CSE3302', name: 'Computer Networks', date: '13-Aug-2026 FN' },
    { code: '212CSE3303', name: 'Operating Systems', date: '18-Aug-2026 FN' },
    { code: '213CSE3301', name: 'Deep Learning', date: '21-Aug-2026 FN' },
    { code: 'CAT101', name: 'Basic Catering Service', date: '25-Aug-2026 FN' }
  ];

  return (
    <div className="p-4 sm:p-6 bg-white min-h-full font-serif text-slate-900">
      {/* Print Control Bar (Hidden on print) */}
      <div className="max-w-4xl mx-auto flex justify-end mb-4 no-print">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#337ab7] hover:bg-[#286090] text-white text-xs font-sans font-medium rounded-[3px] shadow-2xs cursor-pointer transition-colors"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print Hall Ticket</span>
        </button>
      </div>

      {/* Official Hall Ticket Document (Exact Match to Image 2) */}
      <div className="max-w-4xl mx-auto border border-slate-300 p-8 sm:p-12 bg-white space-y-6">
        {/* Header Block with University Seal & Title */}
        <div className="text-center space-y-1">
          <div className="flex justify-center mb-1">
            <UniversityLogo size="md" />
          </div>
          <h1 className="font-bold text-base sm:text-lg tracking-wide uppercase font-serif">
            KALASALINGAM ACADEMY OF RESEARCH AND EDUCATION
          </h1>
          <h2 className="font-bold text-xs sm:text-sm tracking-wide uppercase font-serif">
            (DEEMED TO BE UNIVERSITY)
          </h2>
          <p className="text-[11px] text-slate-700 font-sans">
            Anand Nagar, Krishnankoil - 626 126.
          </p>
          <p className="text-[11px] text-slate-700 font-sans">
            Srivilliputtur (Via), Virudhunagar (Dt).
          </p>

          <div className="pt-4 space-y-1">
            <h3 className="font-bold text-sm sm:text-base tracking-widest uppercase font-serif">
              HALL TICKET
            </h3>
            <h4 className="font-bold text-xs sm:text-sm font-serif">
              B.Tech. Degree Examinations August 2026
            </h4>
          </div>
        </div>

        {/* Candidate Particulars & Passport Photo Row (Matches Image 2) */}
        <div className="pt-4 flex flex-col sm:flex-row justify-between items-start gap-6 border-t border-slate-200">
          {/* Left Details Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs font-serif">
            <div>
              <span className="font-bold inline-block w-28">Register No</span>
              <span>: {student.registerNumber}</span>
            </div>

            <div>
              <span className="font-bold inline-block w-24">Name</span>
              <span>: {student.name}</span>
            </div>

            <div>
              <span className="font-bold inline-block w-28">Dept./ Batch / Sec</span>
              <span>: CSEUG / {student.batch} / {student.section}</span>
            </div>

            <div>
              <span className="font-bold inline-block w-24">Date of Birth</span>
              <span>: {student.dateOfBirth}</span>
            </div>
          </div>

          {/* Right Passport Photo Box (Matches Image 2) */}
          <div className="w-24 h-32 border border-slate-400 bg-slate-100 shrink-0 overflow-hidden shadow-2xs self-center sm:self-auto">
            <img
              src={brightsonPhoto}
              alt="Candidate Photo"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Regular Examinations Section (Matches Image 2) */}
        <div className="pt-4 space-y-2">
          <h5 className="font-bold text-xs font-serif">
            Regular Examinations
          </h5>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-400 border-collapse font-serif">
              <thead>
                <tr className="border-b border-slate-400 bg-slate-50 font-bold text-center">
                  <th className="py-2 px-3 border-r border-slate-400 w-32">Course Code</th>
                  <th className="py-2 px-4 border-r border-slate-400">Course Name</th>
                  <th className="py-2 px-4 border-r border-slate-400 w-36">Exam Date</th>
                  <th className="py-2 px-4 w-44 leading-tight">
                    Internal/Invigilator<br />Sign.
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400 text-slate-900">
                {regularExams.map((exam) => (
                  <tr key={exam.code} className="hover:bg-slate-50/50">
                    <td className="py-2.5 px-3 border-r border-slate-400 font-bold">{exam.code}</td>
                    <td className="py-2.5 px-4 border-r border-slate-400 font-sans text-xs">{exam.name}</td>
                    <td className="py-2.5 px-4 border-r border-slate-400 text-center font-sans">{exam.date}</td>
                    <td className="py-2.5 px-4 h-10"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend Footnote (Matches Image 2) */}
          <p className="text-[11px] text-slate-700 italic pt-2 font-serif">
            * T - Theory, P - Practical, PC - Practical Course, ICT - Integrated Course Theory, ICP - Integrated Course Practical
          </p>
        </div>

        {/* Signatures Row */}
        <div className="pt-12 flex justify-between items-end text-xs font-serif text-slate-800">
          <div className="text-center">
            <div className="w-40 border-b border-slate-400 mb-1"></div>
            <span>Signature of Candidate</span>
          </div>

          <div className="text-center">
            <div className="w-40 border-b border-slate-400 mb-1"></div>
            <span>Controller of Examinations</span>
          </div>
        </div>
      </div>
    </div>
  );
}
