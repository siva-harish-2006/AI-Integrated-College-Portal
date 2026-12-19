import { StudentProfile } from '../types';

interface DashboardViewProps {
  student: StudentProfile;
  onOpenCirculars?: () => void;
}

export function DashboardView({ student, onOpenCirculars }: DashboardViewProps) {
  return (
    <div className="space-y-5 p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs sm:text-sm">
      {/* 1. Notifications Top Card (Matches Screenshot 2) */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm flex items-center justify-between">
          <span>Notifications</span>
          {onOpenCirculars && (
            <button
              onClick={onOpenCirculars}
              className="text-xs bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded transition-colors cursor-pointer font-normal"
            >
              View Circulars &rarr;
            </button>
          )}
        </div>
        <div className="p-3">
          <div className="bg-[#00a65a] h-10 w-full rounded-xs shadow-inner flex items-center justify-between px-4 text-white text-xs font-semibold">
            <span>Welcome to KARE Student Information System (SIS) Portal.</span>
            {onOpenCirculars && (
              <button
                onClick={onOpenCirculars}
                className="underline hover:text-emerald-100 cursor-pointer text-[11px] font-medium"
              >
                4 Circulars Published
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Personal Details 2-Column Grid (Matches Screenshot 2) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Personal Details Card */}
        <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
          <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm">
            Personal Details
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-slate-100 text-[#333]">
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 w-44 border-r border-slate-100 bg-white">
                    Register Number
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800 font-sans">
                    {student.registerNumber}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Aadhar Number
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.aadharNumber}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Name of the Student
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.name}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Degree / Programme
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.program}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Batch
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.batch}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Section
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.section}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    ABC ID
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.abcId}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Faculty Advisor
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.facultyAdvisor}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Personal Details Card */}
        <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
          <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm">
            Personal Details
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-slate-100 text-[#333]">
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 w-44 border-r border-slate-100 bg-white">
                    Date of birth
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.dateOfBirth}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Gender
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.gender}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white">
                    Nationality/Religion/Community/Caste
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800">
                    {student.nationalityReligionCommunityCaste}
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-normal text-slate-700 border-r border-slate-100 bg-white align-top">
                    Address
                  </td>
                  <td className="py-2.5 px-4 font-normal text-slate-800 whitespace-pre-line leading-relaxed">
                    {student.address}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 3. Student Notifications Card (Matches Screenshot 2 & 3) */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="bg-[#00c0ef] text-white px-4 py-2 font-medium text-sm">
          Student Notifications
        </div>
        <div className="p-4 space-y-3 text-xs text-[#333]">
          <div className="pb-2 border-b border-slate-100 leading-relaxed">
            Students can access SIS out side the campus using the address{' '}
            <a
              href="http://sis.kalasalingam.ac.in/"
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              http://sis.kalasalingam.ac.in/
            </a>
          </div>
          <div className="leading-relaxed">
            Students can send E-mail regarding any suggestion related to Academic Activities to{' '}
            <a href="mailto:coe@klu.ac.in" className="text-blue-600 hover:underline">
              coe@klu.ac.in
            </a>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
