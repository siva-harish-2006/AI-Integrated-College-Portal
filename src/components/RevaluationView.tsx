import { useState } from 'react';
import { Plus, Info } from 'lucide-react';
import { useAcademicData } from '../context/AcademicDataContext';

interface RevaluationItem {
  id: number;
  courseCode: string;
  courseName: string;
  exam: string;
  status: string;
}

const REVAL_AVAILABLE_COURSES = [
  { code: '212CSE3301', name: 'Design and Analysis of Algorithms' },
  { code: '212CSE3302', name: 'Computer Networks' },
  { code: '212CSE3303', name: 'Operating Systems' },
  { code: '213CSE3301', name: 'Deep Learning' },
  { code: 'CAT101', name: 'Basic Catering Service' }
];

export function RevaluationView() {
  const { revaluationRequests, addNewRevaluation } = useAcademicData();
  const [searchTerm, setSearchTerm] = useState('');
  const [showEntries, setShowEntries] = useState('5');
  const [currentPage, setCurrentPage] = useState(1);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedCourseCode, setSelectedCourseCode] = useState(REVAL_AVAILABLE_COURSES[0].code);
  const [selectedExam, setSelectedExam] = useState('End Semester Examination');
  const [selectedReason, setSelectedReason] = useState('Revaluation');
  const [validationError, setValidationError] = useState('');

  // Map shared revaluation requests for student '99240040820'
  const studentRevalList = revaluationRequests
    .filter((r) => r.registerNumber === '99240040820')
    .map((r) => ({
      id: r.id,
      courseCode: r.courseCode,
      courseName: r.courseName,
      exam: r.exam,
      status: r.status
    }));

  const [deletedIds, setDeletedIds] = useState<number[]>([]);

  // Combined list ensures both default screenshot 2 items and faculty-updated items are present
  const revalList: RevaluationItem[] = studentRevalList.filter(
    (item: RevaluationItem) => !deletedIds.includes(item.id)
  );

  const filtered = revalList.filter((item) =>
    item.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.exam.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageSize = parseInt(showEntries, 10);
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * pageSize;
  const pagedItems = filtered.slice(startIndex, startIndex + pageSize);

  const [showColMenu, setShowColMenu] = useState(false);
  const [visibleCols, setVisibleCols] = useState({
    id: true,
    code: true,
    name: true,
    exam: true,
    status: true
  });

  const isHodApproved = (status: string) => {
    return status.toLowerCase().includes('hod approved');
  };

  const handleDeleteItem = (id: number) => {
    const target = revalList.find((item) => item.id === id);
    if (target && isHodApproved(target.status)) {
      return; // Block withdraw after HOD approval
    }
    setDeletedIds((prev) => [...prev, id]);
  };

  const handleExportCSV = () => {
    const headers = ['Id', 'Course Code', 'Course Name', 'Exam', 'Status'];
    const rows = filtered.map((item) =>
      [item.id, `"${item.courseCode}"`, `"${item.courseName}"`, `"${item.exam}"`, `"${item.status}"`].join(',')
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'revaluation_registered.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const courseObj =
      REVAL_AVAILABLE_COURSES.find((c) => c.code === selectedCourseCode) || REVAL_AVAILABLE_COURSES[0];

    addNewRevaluation({
      registerNumber: '99240040820',
      studentName: 'ANTONY CHRIS BRIGHTSON J',
      courseCode: courseObj.code,
      courseName: courseObj.name,
      exam: `${selectedExam} (${selectedReason})`,
      originalMark: 46,
      originalGrade: 'C',
      reason: `Application submitted for paper re-evaluation: ${selectedReason}`
    });

    setValidationError('');
    setShowApplyModal(false);
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs">
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 p-5 space-y-4">
        {/* Top Header Row with Title and + Apply Revaluation Button (Matches Screenshot 2) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
          <h2 className="text-base text-slate-800 font-normal">
            List revaluation Registered
          </h2>

          <button
            onClick={() => setShowApplyModal(true)}
            className="bg-[#337ab7] hover:bg-[#286090] text-white font-medium text-xs px-3.5 py-1.5 rounded-[3px] shadow-2xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Apply Revaluation</span>
          </button>
        </div>

        {/* Institutional Policy Notice */}
        <div className="bg-sky-50 border border-sky-200/80 p-2.5 rounded-[2px] text-xs text-sky-900 flex items-center gap-2">
          <Info className="w-4 h-4 text-[#3c8dbc] shrink-0" />
          <span>
            <strong>Revaluation Policy:</strong> Applications can be withdrawn only while pending departmental review. Once <strong>HOD Approved</strong>, the request is finalized for fee payment and script scrutiny cannot be withdrawn.
          </span>
        </div>

        {/* DataTables Control Bar: Copy, CSV, Print, Column Visibility & Search (Matches Screenshot 2) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1">
            <button
              onClick={() => navigator.clipboard.writeText(JSON.stringify(revalList, null, 2))}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              Copy
            </button>
            <button
              onClick={handleExportCSV}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              CSV
            </button>
            <button
              onClick={() => window.print()}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              Print
            </button>
            <div className="relative inline-block">
              <button
                onClick={() => setShowColMenu(!showColMenu)}
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
              >
                Column visibility
              </button>
              {showColMenu && (
                <div className="absolute left-0 mt-1 w-44 bg-white border border-slate-300 shadow-lg rounded-[2px] p-2 z-40 space-y-1 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={visibleCols.code}
                      onChange={(e) => setVisibleCols({ ...visibleCols, code: e.target.checked })}
                    />
                    <span>Course Code</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={visibleCols.name}
                      onChange={(e) => setVisibleCols({ ...visibleCols, name: e.target.checked })}
                    />
                    <span>Course Name</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={visibleCols.exam}
                      onChange={(e) => setVisibleCols({ ...visibleCols, exam: e.target.checked })}
                    />
                    <span>Exam</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={visibleCols.status}
                      onChange={(e) => setVisibleCols({ ...visibleCols, status: e.target.checked })}
                    />
                    <span>Status</span>
                  </label>
                </div>
              )}
            </div>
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

        {/* Table (Matches Screenshot 2) */}
        <div className="overflow-x-auto border-t border-b border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-800 font-bold text-xs bg-white">
                {visibleCols.id && (
                  <th className="py-2.5 px-3 border-r border-slate-100 w-16">
                    <div className="flex items-center justify-between">
                      <span>Id</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                )}
                {visibleCols.code && (
                  <th className="py-2.5 px-4 border-r border-slate-100 w-44">
                    <div className="flex items-center justify-between">
                      <span>Course Code</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                )}
                {visibleCols.name && (
                  <th className="py-2.5 px-4 border-r border-slate-100">
                    <div className="flex items-center justify-between">
                      <span>Course Name</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                )}
                {visibleCols.exam && (
                  <th className="py-2.5 px-4 border-r border-slate-100 w-44">
                    <div className="flex items-center justify-between">
                      <span>Exam</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                )}
                {visibleCols.status && (
                  <th className="py-2.5 px-4 border-r border-slate-100">
                    <div className="flex items-center justify-between">
                      <span>Status</span>
                      <span className="text-slate-400 text-[10px]">⇅</span>
                    </div>
                  </th>
                )}
                <th className="py-2.5 px-3 text-center w-20">
                  <span>Action</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {pagedItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-5 px-4 text-center text-slate-600 bg-white">
                    No matching revaluation records found
                  </td>
                </tr>
              ) : (
                pagedItems.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    {visibleCols.id && (
                      <td className="py-2.5 px-3 border-r border-slate-100 font-normal">{row.id}</td>
                    )}
                    {visibleCols.code && (
                      <td className="py-2.5 px-4 border-r border-slate-100 font-normal">{row.courseCode}</td>
                    )}
                    {visibleCols.name && (
                      <td className="py-2.5 px-4 border-r border-slate-100">{row.courseName}</td>
                    )}
                    {visibleCols.exam && (
                      <td className="py-2.5 px-4 border-r border-slate-100 font-normal">{row.exam}</td>
                    )}
                    {visibleCols.status && (
                      <td className="py-2.5 px-4 border-r border-slate-100">
                        <span className="bg-[#00c0ef] text-white text-[11px] font-bold px-2 py-0.5 rounded-[3px] inline-block shadow-2xs">
                          {row.status}
                        </span>
                      </td>
                    )}
                    <td className="py-2.5 px-3 text-center">
                      {isHodApproved(row.status) ? (
                        <span
                          className="text-slate-400 font-semibold text-xs select-none"
                          title="Withdrawal not permitted once HOD approval is granted"
                        >
                          —
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDeleteItem(row.id)}
                          className="text-rose-600 hover:text-rose-800 font-medium text-[11px] cursor-pointer"
                          title="Withdraw pending revaluation request"
                        >
                          Withdraw
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination & Count (Matches Screenshot 2) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700 pt-1">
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
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
            <span>entries</span>
            <span className="ml-3 text-slate-600">
              Showing {filtered.length === 0 ? 0 : startIndex + 1} to{' '}
              {Math.min(startIndex + pageSize, filtered.length)} of {filtered.length} entries
            </span>
          </div>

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

      {/* Apply Revaluation Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xs max-w-md w-full p-5 shadow-2xl border border-slate-300 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
              <h3 className="text-sm font-bold text-slate-900">Apply for Revaluation</h3>
              <button
                onClick={() => {
                  setShowApplyModal(false);
                  setValidationError('');
                }}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-600">
              Select course code for revaluation. Revaluation fee of ₹500 per course will be levied following HOD scrutiny.
            </p>

            {validationError && (
              <div className="p-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded">
                {validationError}
              </div>
            )}

            <form onSubmit={handleApplySubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
                <select
                  value={selectedCourseCode}
                  onChange={(e) => setSelectedCourseCode(e.target.value)}
                  className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                >
                  {REVAL_AVAILABLE_COURSES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Automatically display course code and name */}
              <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-[2px] space-y-1">
                <div className="text-[11px] text-slate-600 font-mono">
                  <span className="font-semibold text-slate-700">Course Code: </span>
                  {selectedCourseCode}
                </div>
                <div className="text-[11px] text-slate-800">
                  <span className="font-semibold text-slate-700">Course Name: </span>
                  {REVAL_AVAILABLE_COURSES.find((c) => c.code === selectedCourseCode)?.name}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Exam</label>
                <select
                  value={selectedExam}
                  onChange={(e) => setSelectedExam(e.target.value)}
                  className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                >
                  <option value="End Semester Examination">End Semester Examination</option>
                  <option value="CIA">CIA</option>
                  <option value="Model Examination">Model Examination</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Reason</label>
                <select
                  value={selectedReason}
                  onChange={(e) => setSelectedReason(e.target.value)}
                  className="w-full border border-slate-300 px-3 py-1.5 rounded-[2px] text-xs bg-white focus:border-[#3c8dbc] outline-none cursor-pointer"
                >
                  <option value="Revaluation">Revaluation</option>
                  <option value="Re-totaling">Re-totaling</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowApplyModal(false);
                    setValidationError('');
                  }}
                  className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-[2px] text-xs cursor-pointer hover:bg-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#337ab7] hover:bg-[#286090] text-white rounded-[2px] text-xs font-bold cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
