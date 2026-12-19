import { useState } from 'react';
import { Eye, X, FileText, CheckCircle2, Download } from 'lucide-react';
import { useNotifications, ModuleNotification } from '../context/NotificationContext';
import { NewBadge } from './NewBadge';
import { UniversityLogo } from './UniversityLogo';

export function ExamPapersView() {
  const { getAllForModule, isRead, markAsRead, markModuleAsRead } = useNotifications();
  const [selectedPaper, setSelectedPaper] = useState<ModuleNotification | null>(null);

  const papers = getAllForModule('exampapers');

  const handleOpenPaper = (paper: ModuleNotification) => {
    // Mark this specific paper as READ when viewed
    markAsRead(paper.id);
    setSelectedPaper(paper);
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans">
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        {/* Card Header */}
        <div className="bg-[#3c8dbc] text-white px-4 py-2.5 font-medium text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>Exam Papers</span>
            {papers.some(p => !isRead(p.id)) && (
              <span className="text-[11px] bg-sky-900/60 text-sky-100 px-2 py-0.5 rounded font-normal">
                {papers.filter(p => !isRead(p.id)).length} new
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {papers.some(p => !isRead(p.id)) && (
              <button
                onClick={() => markModuleAsRead('exampapers')}
                className="text-xs bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-[2px] transition-colors cursor-pointer flex items-center gap-1"
                title="Mark all papers as read"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mark all viewed</span>
              </button>
            )}
          </div>
        </div>

        {/* Table Container (Matches Screenshot 1) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-800 font-bold text-xs">
                <th className="py-3 px-6 text-center border-r border-slate-100 w-24">S.No</th>
                <th className="py-3 px-6 text-center border-r border-slate-100 w-32">View</th>
                <th className="py-3 px-6 text-center border-r border-slate-100 w-56">Course code</th>
                <th className="py-3 px-6 text-center">Course name</th>
              </tr>
            </thead>
            <tbody>
              {papers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 px-4 text-center text-slate-700 font-normal text-xs bg-white">
                    No Data
                  </td>
                </tr>
              ) : (
                papers.map((paper, index) => {
                  const unread = !isRead(paper.id);
                  return (
                    <tr
                      key={paper.id}
                      className={`border-b border-slate-100 transition-colors ${
                        unread ? 'bg-amber-50/40 hover:bg-amber-50/70' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-6 text-center border-r border-slate-100 font-medium text-slate-600">
                        {index + 1}
                      </td>
                      <td className="py-3 px-6 text-center border-r border-slate-100">
                        <button
                          onClick={() => handleOpenPaper(paper)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded-[2px] text-xs font-medium cursor-pointer transition-colors shadow-2xs"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                      <td className="py-3 px-6 text-center border-r border-slate-100 font-mono text-slate-800 font-semibold">
                        {paper.courseCode || '212CSE3301'}
                      </td>
                      <td className="py-3 px-6 text-left text-slate-800">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium">{paper.courseName}</span>
                          {unread && (
                            <NewBadge />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: View Exam Question Paper Document */}
      {selectedPaper && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-300">
            {/* Modal Header */}
            <div className="bg-[#3c8dbc] text-white px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span className="font-medium text-sm">Question Paper Preview</span>
              </div>
              <button
                onClick={() => setSelectedPaper(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Paper Content */}
            <div className="p-6 overflow-y-auto font-serif text-slate-900 space-y-5 text-xs sm:text-sm">
              <div className="text-center space-y-1 border-b border-slate-200 pb-4">
                <div className="flex justify-center mb-1">
                  <UniversityLogo size="sm" />
                </div>
                <h2 className="font-bold text-sm tracking-wide uppercase">
                  KALASALINGAM ACADEMY OF RESEARCH AND EDUCATION
                </h2>
                <p className="text-[11px] text-slate-600 font-sans">
                  (Deemed to be University Under Section 3 of UGC Act 1956)
                </p>
                <p className="font-semibold text-xs pt-1">
                  B.Tech. Degree Regular / Arrear Examination — August 2026
                </p>
                <p className="text-xs font-mono font-bold text-slate-800">
                  {selectedPaper.courseCode} — {selectedPaper.courseName}
                </p>
                <div className="flex justify-between text-[11px] text-slate-600 font-sans pt-2 px-2">
                  <span>Time: 3 Hours</span>
                  <span>Max Marks: 100</span>
                </div>
              </div>

              {/* Part A */}
              <div className="space-y-2">
                <div className="font-bold border-b border-slate-200 pb-1 text-xs uppercase tracking-wider font-sans text-slate-700">
                  PART &mdash; A (10 &times; 2 = 20 Marks) &bull; Answer ALL Questions
                </div>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-800 font-sans pl-2">
                  <li>Define asymptotic notations and state their mathematical definitions.</li>
                  <li>State Master&apos;s Theorem for divide-and-conquer recurrences with examples.</li>
                  <li>Explain the principle of optimality in dynamic programming problems.</li>
                  <li>Compare greedy algorithm technique with dynamic programming approach.</li>
                  <li>Define P, NP, NP-Complete and NP-Hard complexity classes.</li>
                </ol>
              </div>

              {/* Part B */}
              <div className="space-y-2 pt-2">
                <div className="font-bold border-b border-slate-200 pb-1 text-xs uppercase tracking-wider font-sans text-slate-700">
                  PART &mdash; B (5 &times; 16 = 80 Marks) &bull; Answer ALL Questions (Either/Or)
                </div>
                <div className="space-y-3 text-xs text-slate-800 font-sans pl-2">
                  <div>
                    <span className="font-semibold">11. (a)</span> Construct a Huffman tree for the character frequencies: [A: 45, B: 13, C: 12, D: 16, E: 9, F: 5] and derive variable-length prefix codes. (16 Marks)
                  </div>
                  <div>
                    <span className="font-semibold">12. (a)</span> Solve the 0/1 Knapsack problem using dynamic programming with capacity W = 8 and weights [2, 3, 4, 5], values [3, 4, 5, 6]. (16 Marks)
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 flex justify-between items-center">
              <span className="text-xs text-emerald-700 font-medium flex items-center gap-1.5 font-sans">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Marked as viewed &bull; Read status saved</span>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-[3px] text-xs font-sans font-medium flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download / Print</span>
                </button>
                <button
                  onClick={() => setSelectedPaper(null)}
                  className="px-4 py-1.5 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded-[3px] text-xs font-sans font-medium cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
