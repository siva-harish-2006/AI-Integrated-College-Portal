import { useState } from 'react';
import { PlusCircle, MinusCircle, Info } from 'lucide-react';
import { useAcademicData } from '../context/AcademicDataContext';

interface AttendanceRow {
  code: string;
  name: string;
  conducted: number;
  attended: number;
  onduty: number;
  medicalLeave: number;
  restrictedHoliday: number;
  extraHours: string;
  percentage: string;
  faculty?: string;
}

// Computes the maximum number of days/periods a student can take leave while maintaining attendance >= 75%
export function calculateAllowedLeaves(conducted: number, attended: number, onduty: number = 0): number {
  const effectiveAttended = attended + onduty;
  if (conducted === 0) return 0;
  // Condition: effectiveAttended / (conducted + leaves) >= 0.75
  // leaves <= (effectiveAttended / 0.75) - conducted
  const maxLeaves = Math.floor(effectiveAttended / 0.75 - conducted);
  return Math.max(0, maxLeaves);
}

export function SemesterAttendanceView() {
  const { subjectAttendance } = useAcademicData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntries, setShowEntries] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>({});

  // Dynamic data synced with Teacher Portal (and defaulting to Screenshot 4 values)
  const attendanceList: AttendanceRow[] = subjectAttendance;

  const filtered = attendanceList.filter((a) =>
    a.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (code: string) => {
    setExpandedCodes((prev) => ({
      ...prev,
      [code]: !prev[code]
    }));
  };

  const pageSize = parseInt(showEntries, 10);
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * pageSize;
  const pagedItems = filtered.slice(startIndex, startIndex + pageSize);

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs">
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        {/* Card Header (Matches Screenshot 4) */}
        <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm flex items-center justify-between">
          <span>Attendance Details</span>
          <span className="text-[11px] bg-sky-900/50 text-sky-100 px-2 py-0.5 rounded font-normal hidden sm:inline-block">
            Minimum Requirement: 75.0%
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Info notice about 75% rule & leave calculation */}
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200/80 text-emerald-900 px-3.5 py-2.5 rounded-[2px] text-xs">
            <Info className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              <strong>Leave Margin (≥75%):</strong> The new <strong>Leave Days Allowed</strong> column calculates the maximum number of classes/days you can take leave for in each subject while ensuring your attendance stays at or above 75.0%.
            </span>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span>Show</span>
              <select
                value={showEntries}
                onChange={(e) => {
                  setShowEntries(e.target.value);
                  setCurrentPage(1);
                }}
                className="border border-slate-300 rounded-[2px] px-2 py-0.5 text-xs bg-white outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
              <span>entries</span>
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

          {/* Table (Matches Screenshot 4 with Leave Days Allowed column) */}
          <div className="overflow-x-auto border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                {/* Level 1 Group Header */}
                <tr className="border-b border-slate-200 text-slate-800 font-bold bg-white text-center">
                  <th rowSpan={2} className="py-2.5 px-3 border-r border-slate-200 w-12">Id</th>
                  <th colSpan={2} className="py-2 px-3 border-r border-slate-200">Course</th>
                  <th colSpan={2} className="py-2 px-3 border-r border-slate-200">No of Periods</th>
                  <th colSpan={4} className="py-2 px-3 border-r border-slate-200">Leave Availed</th>
                  <th rowSpan={2} className="py-2.5 px-3 border-r border-slate-200 w-28">
                    <div className="flex items-center justify-between">
                      <span className="leading-tight">Attendance<br/>Percentage</span>
                      <span className="text-slate-400 text-[10px] ml-1">⇅</span>
                    </div>
                  </th>
                  <th rowSpan={2} className="py-2.5 px-3 bg-emerald-50/60 text-emerald-950 w-44">
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <span className="leading-tight font-bold">Leave Days Allowed</span>
                        <div className="text-[10px] text-emerald-700 font-semibold font-sans leading-tight">
                          (To maintain ≥75%)
                        </div>
                      </div>
                      <span className="text-slate-400 text-[10px] ml-1">⇅</span>
                    </div>
                  </th>
                </tr>
                {/* Level 2 Sub Headers */}
                <tr className="border-b border-slate-200 text-slate-800 font-bold bg-white text-xs">
                  <th className="py-2 px-3 border-r border-slate-200 w-28">
                    <div className="flex items-center justify-between">
                      <span>code</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-4 border-r border-slate-200 min-w-[200px]">
                    <div className="flex items-center justify-between">
                      <span>Name</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-3 border-r border-slate-200 text-center w-24">
                    <div className="flex items-center justify-between">
                      <span>Conducted</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-3 border-r border-slate-200 text-center w-24">
                    <div className="flex items-center justify-between">
                      <span>Attended</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-3 border-r border-slate-200 text-center w-20">
                    <div className="flex items-center justify-between">
                      <span>Onduty</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-3 border-r border-slate-200 text-center w-24">
                    <div className="flex items-center justify-between">
                      <span>Medical Leave</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-3 border-r border-slate-200 text-center w-28">
                    <div className="flex items-center justify-between">
                      <span>Restricted Holiday</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2 px-3 border-r border-slate-200 text-center w-20">
                    <div className="flex items-center justify-between">
                      <span>Extra Hours</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800 font-normal">
                {pagedItems.map((item) => {
                  const isExpanded = !!expandedCodes[item.code];
                  const allowedLeaves = calculateAllowedLeaves(item.conducted, item.attended, item.onduty);

                  return (
                    <tr key={item.code} className="hover:bg-slate-50/60">
                      <td colSpan={11} className="p-0">
                        <div className="flex items-center w-full">
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-12 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleExpand(item.code)}
                              className="cursor-pointer inline-flex items-center justify-center p-0.5"
                              title="Toggle course attendance breakdown"
                            >
                              {isExpanded ? (
                                <MinusCircle className="w-4 h-4 text-[#dd4b39] fill-[#dd4b39] text-white" />
                              ) : (
                                <PlusCircle className="w-4 h-4 text-[#00a65a] fill-[#00a65a] text-white" />
                              )}
                            </button>
                          </div>
                          <div className="py-2.5 px-3 border-r border-slate-100 font-normal w-28 shrink-0">{item.code}</div>
                          <div className="py-2.5 px-4 border-r border-slate-100 font-normal min-w-[200px] flex-1">{item.name}</div>
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-24 shrink-0">{item.conducted}</div>
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-24 shrink-0">{item.attended}</div>
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-20 shrink-0">{item.onduty}</div>
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-24 shrink-0">{item.medicalLeave}</div>
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-28 shrink-0">{item.restrictedHoliday}</div>
                          <div className="py-2.5 px-3 text-center border-r border-slate-100 w-20 shrink-0">{item.extraHours}</div>
                          <div className="py-2.5 px-3 text-left font-normal w-28 shrink-0 font-mono font-bold text-emerald-700 border-r border-slate-100">
                            {item.percentage}%
                          </div>
                          <div className="py-2.5 px-3 text-left font-normal w-44 shrink-0 bg-emerald-50/25">
                            {allowedLeaves > 0 ? (
                              <div className="flex items-center gap-1.5">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-[2px] text-xs font-bold font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
                                  {allowedLeaves} {allowedLeaves === 1 ? 'Day' : 'Days'}
                                </span>
                                <span className="text-[11px] text-slate-500 font-sans">
                                  ({allowedLeaves} {allowedLeaves === 1 ? 'period' : 'periods'})
                                </span>
                              </div>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-[2px] text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                0 Days (Shortage)
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Child Row Expansion */}
                        {isExpanded && (
                          <div className="p-3 bg-[#ecf0f5]/60 border-t border-slate-200 text-xs flex flex-wrap gap-6 items-center justify-between text-slate-700">
                            <div>
                              <span className="font-semibold text-slate-900">Faculty In-Charge: </span>
                              <span>{item.faculty}</span>
                            </div>
                            <div>
                              <span className="font-semibold text-slate-900">Leave Margin (≥75%): </span>
                              <span className="text-emerald-700 font-bold">
                                {allowedLeaves > 0
                                  ? `${allowedLeaves} days / classes can be missed safely`
                                  : 'Cannot take leave (must attend upcoming classes)'}
                              </span>
                            </div>
                            <div>
                              <span className="font-semibold text-slate-900">Hall Ticket Eligibility: </span>
                              <span className="bg-[#00a65a] text-white px-2 py-0.5 rounded-[2px] font-bold text-[10px]">
                                Eligible (Above 75%)
                              </span>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Bottom Pagination (Matches Screenshot 4) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700 pt-1">
            <span className="text-slate-600">
              Showing {filtered.length === 0 ? 0 : startIndex + 1} to{' '}
              {Math.min(startIndex + pageSize, filtered.length)} of {filtered.length} entries
            </span>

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
      </div>
    </div>
  );
}
