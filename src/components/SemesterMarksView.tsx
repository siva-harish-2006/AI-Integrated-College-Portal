import { useState } from 'react';
import { PlusCircle, MinusCircle } from 'lucide-react';
import { useAcademicData } from '../context/AcademicDataContext';

interface CourseMarkRow {
  code: string;
  name: string;
  assessment: string;
  marks: number;
}

export function SemesterMarksView() {
  const { studentMarks } = useAcademicData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntries, setShowEntries] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [subSearchTerms, setSubSearchTerms] = useState<Record<string, string>>({});
  
  // Default expanded courses matching Screenshot 3
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>({
    '212CSE3302': true,
    '212CSE3301': true
  });

  const baseCourses = [
    { code: 'CAT101', name: 'Basic Catering Service', assessment: 'Sessional-I', defaultMarks: 78 },
    { code: '213CSE3301', name: 'Deep Learning', assessment: 'Sessional-I', defaultMarks: 74 },
    { code: '212CSE3303', name: 'Operating Systems', assessment: 'Sessional-I', defaultMarks: 82 },
    { code: '212CSE3302', name: 'Computer Networks', assessment: 'Sessional-I', defaultMarks: 66 },
    { code: '212CSE3301', name: 'Design and Analysis of Algorithms', assessment: 'Sessional-I', defaultMarks: 84 }
  ];

  const courses: CourseMarkRow[] = baseCourses.map((bc) => {
    const custom = studentMarks.find(
      (m) => m.registerNumber === '99240040820' && m.courseCode === bc.code && m.assessment === bc.assessment
    );
    return {
      code: bc.code,
      name: bc.name,
      assessment: bc.assessment,
      marks: custom ? custom.marks : bc.defaultMarks
    };
  });

  const toggleExpand = (code: string) => {
    setExpandedCodes((prev) => ({
      ...prev,
      [code]: !prev[code]
    }));
  };

  const filtered = courses.filter((c) =>
    c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageSize = parseInt(showEntries, 10);
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * pageSize;
  const pagedItems = filtered.slice(startIndex, startIndex + pageSize);

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs">
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        {/* Card Header (Matches Screenshot 3) */}
        <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm">
          Marks Details
        </div>

        <div className="p-4 sm:p-5 space-y-4">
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

          {/* Main Table with Expandable Accordion Sub-tables (Matches Screenshot 3) */}
          <div className="overflow-x-auto border-t border-b border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-800 font-bold bg-white">
                  <th className="py-2.5 px-3 border-r border-slate-100 w-12 text-center">Id</th>
                  <th className="py-2.5 px-6 border-r border-slate-100 w-64">
                    <div className="flex items-center justify-between">
                      <span>Course Code</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                  <th className="py-2.5 px-6">
                    <div className="flex items-center justify-between">
                      <span>Name</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {pagedItems.map((c) => {
                  const isExpanded = !!expandedCodes[c.code];
                  const subSearch = (subSearchTerms[c.code] || '').toLowerCase();
                  const showRow = !subSearch || c.assessment.toLowerCase().includes(subSearch);

                  return (
                    <tr key={c.code} className="hover:bg-slate-50/50">
                      <td colSpan={3} className="p-0">
                        {/* Parent Row */}
                        <div className="flex items-center py-2.5 px-3 border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <div className="w-12 text-center shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleExpand(c.code)}
                              className="cursor-pointer inline-flex items-center justify-center p-0.5"
                            >
                              {isExpanded ? (
                                <MinusCircle className="w-4 h-4 text-[#dd4b39] fill-[#dd4b39] text-white" />
                              ) : (
                                <PlusCircle className="w-4 h-4 text-[#00a65a] fill-[#00a65a] text-white" />
                              )}
                            </button>
                          </div>
                          <div className="w-64 px-3 font-normal text-slate-800 border-r border-slate-100 shrink-0">
                            {c.code}
                          </div>
                          <div className="px-3 font-normal text-slate-800 flex-1">
                            {c.name}
                          </div>
                        </div>

                        {/* Nested Sub-table (Matches Screenshot 3) */}
                        {isExpanded && (
                          <div className="p-4 sm:p-5 bg-[#ecf0f5]/60 border-b border-slate-200 space-y-3">
                            <div className="inline-block bg-[#00c0ef] text-white text-[11px] font-bold px-2 py-0.5 rounded-[2px] shadow-2xs">
                              #{c.code} - Full view
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-700">
                              <div className="flex items-center gap-1.5">
                                <span>Show</span>
                                <select className="border border-slate-300 rounded-[2px] px-1.5 py-0.5 text-xs bg-white outline-none">
                                  <option value="10">10</option>
                                </select>
                                <span>entries</span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <label className="text-slate-700">Search:</label>
                                <input
                                  type="text"
                                  value={subSearchTerms[c.code] || ''}
                                  onChange={(e) =>
                                    setSubSearchTerms((prev) => ({
                                      ...prev,
                                      [c.code]: e.target.value
                                    }))
                                  }
                                  className="border border-slate-300 rounded-[2px] px-2 py-0.5 text-xs bg-white outline-none w-32 focus:border-[#3c8dbc]"
                                />
                              </div>
                            </div>

                            <div className="overflow-x-auto bg-white border border-slate-200">
                              <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                  <tr className="border-b border-slate-200 text-slate-800 font-bold bg-white">
                                    <th className="py-2 px-4 border-r border-slate-100 w-28 text-center">
                                      <div className="flex items-center justify-between">
                                        <span>Sno</span>
                                        <span className="text-slate-400 text-[10px]">⇅</span>
                                      </div>
                                    </th>
                                    <th className="py-2 px-6 border-r border-slate-100 text-center">
                                      <div className="flex items-center justify-between">
                                        <span>Assessment</span>
                                        <span className="text-slate-400 text-[10px]">⇅</span>
                                      </div>
                                    </th>
                                    <th className="py-2 px-6 text-center w-36">
                                      <div className="flex items-center justify-between">
                                        <span>Marks</span>
                                        <span className="text-slate-400 text-[10px]">⇅</span>
                                      </div>
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {showRow ? (
                                    <tr>
                                      <td className="py-2 px-4 text-center border-r border-slate-100">1</td>
                                      <td className="py-2 px-6 text-center border-r border-slate-100">{c.assessment}</td>
                                      <td className="py-2 px-6 text-center font-normal">{c.marks}</td>
                                    </tr>
                                  ) : (
                                    <tr>
                                      <td colSpan={3} className="py-3 text-center text-slate-500">
                                        No matching assessments found
                                      </td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 pt-1">
                              <span>Showing {showRow ? '1 to 1' : '0 to 0'} of {showRow ? 1 : 0} entries</span>
                              <div className="flex items-center">
                                <button className="px-2.5 py-0.5 text-slate-400 border border-slate-300 rounded-l-[2px] bg-white cursor-default">
                                  Previous
                                </button>
                                <button className="px-2.5 py-0.5 bg-[#337ab7] text-white border border-[#337ab7] font-bold cursor-default">
                                  1
                                </button>
                                <button className="px-2.5 py-0.5 text-slate-400 border border-slate-300 rounded-r-[2px] bg-white cursor-default">
                                  Next
                                </button>
                              </div>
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

          {/* Bottom Pagination (Matches Screenshot 3) */}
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
