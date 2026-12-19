import { useState } from 'react';
import {
  GraduationCap,
  Printer,
  Download,
  Award,
  CheckCircle2,
  TrendingUp,
  FileText,
  X
} from 'lucide-react';
import { SemesterResult, StudentProfile } from '../types';
import { UniversityLogo } from './UniversityLogo';

interface ResultsViewProps {
  resultsHistory: SemesterResult[];
  student: StudentProfile;
}

export function ResultsView({ resultsHistory, student }: ResultsViewProps) {
  const [selectedSemNumber, setSelectedSemNumber] = useState<number>(5);
  const [showPrintModal, setShowPrintModal] = useState<boolean>(false);

  const activeResult = resultsHistory.find((r) => r.semester === selectedSemNumber) || resultsHistory[resultsHistory.length - 1];

  // Calculate CGPA across all finished semesters
  const totalEarnedCredits = resultsHistory.reduce((acc, r) => acc + r.totalCredits, 0);
  const weightedPoints = resultsHistory.reduce((acc, r) => acc + r.sgpa * r.totalCredits, 0);
  const overallCgpa = (weightedPoints / totalEarnedCredits).toFixed(2);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <GraduationCap className="w-4 h-4" />
              <span>Office of the Controller of Examinations (CoE)</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Semester Grade Sheets & Academic Progression
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Official grade records under 10-point grading system for Kalasalingam Academy of Research and Education. Verified by the Central Examination Cell.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setShowPrintModal(true)}
              className="px-4 py-2 bg-rose-900 hover:bg-rose-950 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-amber-300" />
              <span>Print Official Grade Sheet</span>
            </button>
          </div>
        </div>

        {/* CGPA Summary Strip */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500">Cumulative Grade Point (CGPA)</span>
            <div className="text-2xl font-bold font-mono text-slate-900 mt-0.5">
              {overallCgpa} <span className="text-xs text-slate-400 font-normal">/ 10.00</span>
            </div>
            <span className="text-[10px] text-emerald-700 font-semibold">Distinction Benchmark Met</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500">Total Credits Earned</span>
            <div className="text-2xl font-bold font-mono text-slate-900 mt-0.5">
              {totalEarnedCredits} <span className="text-xs text-slate-400 font-normal">/ 164</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">100% Passed (0 Arrears)</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500">Classification</span>
            <div className="text-base font-bold text-slate-900 mt-1">
              First Class with Dist.
            </div>
            <span className="text-[10px] text-slate-500">CGPA &gt; 8.50 criteria</span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
            <span className="text-[11px] font-semibold text-slate-500">Active Regulation</span>
            <div className="text-base font-bold text-slate-900 mt-1">
              R2021 Autonomous
            </div>
            <span className="text-[10px] text-slate-500">Choice Based Credit System</span>
          </div>
        </div>
      </div>

      {/* SGPA Progression Across Semesters */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-rose-800" />
            <h3 className="text-sm font-bold text-slate-900">SGPA Progression Curve (Semesters I to V)</h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">Academic Trend</span>
        </div>

        {/* Interactive SGPA Bar visualizer */}
        <div className="grid grid-cols-5 gap-3 pt-2">
          {resultsHistory.map((res) => {
            const isSelected = selectedSemNumber === res.semester;
            const barHeightPct = (res.sgpa / 10) * 100;

            return (
              <button
                key={res.semester}
                type="button"
                onClick={() => setSelectedSemNumber(res.semester)}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between ${
                  isSelected
                    ? 'border-rose-900 bg-rose-50/60 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/40 hover:bg-slate-50'
                }`}
              >
                <span className="text-xs font-bold text-slate-800">Semester {res.semester}</span>
                <span className="text-[10px] text-slate-400 font-mono mt-0.5">{res.monthYear}</span>

                <div className="w-full bg-slate-200 rounded-full h-1.5 my-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${isSelected ? 'bg-rose-900' : 'bg-slate-500'}`}
                    style={{ width: `${barHeightPct}%` }}
                  ></div>
                </div>

                <div className="font-mono text-base font-bold text-slate-900">
                  {res.sgpa.toFixed(2)}
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5">{res.totalCredits} Credits</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Grade Sheet for Selected Semester */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Grade Sheet: Semester {activeResult.semester} ({activeResult.monthYear})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Semester GPA: <span className="font-mono font-bold text-rose-900">{activeResult.sgpa.toFixed(2)}</span> · Total Credits: <span className="font-mono font-bold">{activeResult.totalCredits}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
              ALL COURSES CLEARED
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[10px] tracking-wider font-mono">
                <th className="py-3 px-4 font-sans">Course Code & Title</th>
                <th className="py-3 px-3 text-center">Type</th>
                <th className="py-3 px-3 text-center">Credits</th>
                <th className="py-3 px-3 text-center">Grade</th>
                <th className="py-3 px-3 text-center">Grade Points</th>
                <th className="py-3 px-4 text-center font-sans">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-slate-800">
              {activeResult.courses.map((course) => (
                <tr key={course.code} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-sans">
                    <div className="font-semibold text-slate-900">{course.title}</div>
                    <div className="text-[11px] font-mono text-slate-500">{course.code}</div>
                  </td>
                  <td className="py-3 px-3 text-center font-sans">
                    <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                      {course.courseType}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center font-semibold text-slate-700">{course.credits}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded font-bold text-xs ${
                      course.grade === 'O' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                      course.grade === 'A+' ? 'bg-rose-100 text-rose-900 border border-rose-300' :
                      'bg-slate-100 text-slate-800'
                    }`}>
                      {course.grade}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-slate-900">{course.gradePoints}</td>
                  <td className="py-3 px-4 text-center font-sans">
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      {course.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grade Scale Reference Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600">
        <h4 className="font-bold text-slate-900 mb-2 font-mono uppercase tracking-wider text-[11px]">
          KARE 10-Point Letter Grading Scale Reference:
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 text-center font-mono">
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-rose-900 text-sm">O</span>
            <div className="text-[10px] text-slate-500">10 Pts (90-100)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-rose-900 text-sm">A+</span>
            <div className="text-[10px] text-slate-500">9 Pts (80-89)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-rose-900 text-sm">A</span>
            <div className="text-[10px] text-slate-500">8 Pts (70-79)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-slate-800 text-sm">B+</span>
            <div className="text-[10px] text-slate-500">7 Pts (60-69)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-slate-800 text-sm">B</span>
            <div className="text-[10px] text-slate-500">6 Pts (50-59)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-slate-800 text-sm">C</span>
            <div className="text-[10px] text-slate-500">5 Pts (45-49)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-slate-800 text-sm">P</span>
            <div className="text-[10px] text-slate-500">4 Pts (Pass)</div>
          </div>
          <div className="p-2 bg-white rounded border border-slate-200">
            <span className="font-bold text-rose-700 text-sm">F</span>
            <div className="text-[10px] text-slate-500">0 Pts (Fail)</div>
          </div>
        </div>
      </div>

      {/* Official Printable Grade Sheet Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto no-print">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-8 shadow-2xl border border-slate-200 space-y-6 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-xs font-semibold text-slate-500">Print Preview - Official Grade Sheet</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-1.5 bg-rose-900 hover:bg-rose-950 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>Print Document</span>
                </button>
                <button
                  onClick={() => setShowPrintModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Official University Letterhead Template */}
            <div className="border border-slate-300 p-8 rounded-xl bg-white shadow-xs space-y-6 text-slate-900 font-sans">
              <div className="flex items-center justify-between border-b-2 border-rose-900 pb-4">
                <UniversityLogo size="lg" />
                <div className="text-right text-xs text-slate-600">
                  <div className="font-bold text-rose-950 uppercase">Office of the Controller of Examinations</div>
                  <div>Anand Nagar, Krishnankoil - 626126</div>
                  <div className="text-[11px] text-slate-500 font-mono">Date: 05-OCT-2026</div>
                </div>
              </div>

              <div className="text-center space-y-1">
                <h3 className="font-bold text-base tracking-wider uppercase font-cinzel text-slate-900">
                  STATEMENT OF GRADES - SEMESTER {activeResult.semester}
                </h3>
                <div className="text-xs text-slate-600">
                  {student.program} · Regulation {student.regulation}
                </div>
              </div>

              {/* Student Metadata Table */}
              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono">
                <div>
                  <span className="text-slate-500 font-sans">Candidate Name: </span>
                  <span className="font-bold">{student.name}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Register Number: </span>
                  <span className="font-bold text-rose-900">{student.registerNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Branch: </span>
                  <span>{student.department}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-sans">Examination Month: </span>
                  <span>{activeResult.monthYear}</span>
                </div>
              </div>

              {/* Course Grades Table */}
              <table className="w-full text-xs text-left border border-slate-300">
                <thead className="bg-slate-100 font-mono border-b border-slate-300">
                  <tr>
                    <th className="p-2 border-r border-slate-300">Code</th>
                    <th className="p-2 border-r border-slate-300">Course Title</th>
                    <th className="p-2 border-r border-slate-300 text-center">Credits</th>
                    <th className="p-2 border-r border-slate-300 text-center">Grade</th>
                    <th className="p-2 border-r border-slate-300 text-center">Points</th>
                    <th className="p-2 text-center">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono">
                  {activeResult.courses.map((c) => (
                    <tr key={c.code}>
                      <td className="p-2 font-bold border-r border-slate-200">{c.code}</td>
                      <td className="p-2 font-sans border-r border-slate-200">{c.title}</td>
                      <td className="p-2 text-center border-r border-slate-200">{c.credits}</td>
                      <td className="p-2 text-center font-bold border-r border-slate-200">{c.grade}</td>
                      <td className="p-2 text-center border-r border-slate-200">{c.gradePoints}</td>
                      <td className="p-2 text-center font-bold text-emerald-700">{c.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* GPA summary & Signatures */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 text-xs">
                <div className="font-mono">
                  <div>Semester GPA (SGPA): <strong className="text-rose-900 text-sm">{activeResult.sgpa.toFixed(2)}</strong></div>
                  <div>Cumulative GPA (CGPA): <strong className="text-rose-900 text-sm">{overallCgpa}</strong></div>
                  <div>Total Credits Earned: <strong>{totalEarnedCredits}</strong></div>
                </div>

                <div className="text-right space-y-8">
                  <div className="w-32 h-8 border-b border-slate-400 mx-auto"></div>
                  <div className="text-[11px] font-semibold text-slate-700">
                    Controller of Examinations
                    <div className="text-[9px] text-slate-400">KARE Deemed to be University</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
