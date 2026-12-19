import { useState } from 'react';
import { FileSpreadsheet, Award, Calculator, CheckCircle2, Info } from 'lucide-react';
import { CiaSubjectMarks } from '../types';

interface CiaMarksViewProps {
  ciaData: CiaSubjectMarks[];
}

export function CiaMarksView({ ciaData }: CiaMarksViewProps) {
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>(ciaData[0]?.code || '');
  const [targetGrade, setTargetGrade] = useState<'O' | 'A+' | 'A' | 'B+'>('O');

  const activeCourse = ciaData.find((c) => c.code === selectedCourseCode) || ciaData[0];

  // Target Grade thresholds:
  // O grade: >= 90 total marks (Internal /50 + External /50)
  // A+ grade: >= 80 total marks
  // A grade: >= 70 total marks
  // B+ grade: >= 60 total marks
  // Target external (out of 50) = Target total - internal
  // Target external (out of 100 written exam) = Target external * 2
  const targetMinScore = targetGrade === 'O' ? 90 : targetGrade === 'A+' ? 80 : targetGrade === 'A' ? 70 : 60;
  const currentInternal = activeCourse ? activeCourse.totalInternal : 40;
  const neededExternalOutOf50 = Math.max(0, targetMinScore - currentInternal);
  const neededExternalOutOf100 = Math.ceil(neededExternalOutOf50 * 2);
  const isAchievable = neededExternalOutOf100 <= 100;

  // Average internal
  const avgInternal = ciaData.reduce((acc, curr) => acc + curr.totalInternal, 0) / (ciaData.length || 1);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <Award className="w-4 h-4" />
              <span>Academic Performance · R2021 Autonomous Regulation</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Continuous Internal Assessment (CIA) Marks
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Internal assessment comprises 50% of the overall semester grade, calculated from CIA-1, CIA-2, CIA-3 (Model Exam), Assignments, and Tutorial Quizzes.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl flex items-center gap-4 shrink-0">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Average Internal</div>
              <div className="text-2xl font-bold font-mono text-slate-900">
                {avgInternal.toFixed(1)} <span className="text-xs text-slate-400 font-normal">/ 50.0</span>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-1 rounded">
              High Distinction
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <Info className="w-4 h-4 text-slate-400" />
          <span>Formula: Internal Total (50 Marks) + End Semester Exam Normalized (50 Marks) = Final Grade. End Semester minimum pass: 45/100 (22.5/50).</span>
        </div>
      </div>

      {/* CIA Subject-Wise Marks Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-rose-800" />
            <h3 className="text-sm font-bold text-slate-900">Internal Marks Register (Even Sem 2026-27)</h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">Max Internal: 50 Marks</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[10px] tracking-wider font-mono">
                <th className="py-3 px-4 font-sans">Course Details</th>
                <th className="py-3 px-3 text-center">CIA-1 (50)</th>
                <th className="py-3 px-3 text-center">CIA-2 (50)</th>
                <th className="py-3 px-3 text-center">Model / CIA-3 (100)</th>
                <th className="py-3 px-3 text-center">Assign. (5)</th>
                <th className="py-3 px-3 text-center">Quiz (5)</th>
                <th className="py-3 px-4 text-center">Total (50)</th>
                <th className="py-3 px-4 text-center font-sans">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-slate-800">
              {ciaData.map((course) => (
                <tr key={course.code} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-sans">
                    <div className="font-semibold text-slate-900">{course.name}</div>
                    <div className="text-[11px] font-mono text-slate-500">{course.code}</div>
                  </td>
                  <td className="py-3 px-3 text-center text-slate-700">{course.cia1}</td>
                  <td className="py-3 px-3 text-center text-slate-700">{course.cia2}</td>
                  <td className="py-3 px-3 text-center text-slate-700 font-semibold">{course.cia3}</td>
                  <td className="py-3 px-3 text-center text-slate-700">{course.assignment.toFixed(1)}</td>
                  <td className="py-3 px-3 text-center text-slate-700">{course.quizAttendance.toFixed(1)}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-bold text-rose-900 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                      {course.totalInternal.toFixed(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center font-sans">
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                      {course.gradeStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Target Grade & End Semester Score Estimator */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Calculator className="w-4 h-4 text-rose-800" />
          <h3 className="text-sm font-bold text-slate-900">
            End Semester Examination (ESE) Target Grade Estimator
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          Determine the exact marks you need in the 100-mark written theory exam to secure an 'O' (Outstanding 90+), 'A+' (Excellent 80+), or 'A' (Very Good 70+) letter grade.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Select Subject</label>
            <select
              value={selectedCourseCode}
              onChange={(e) => setSelectedCourseCode(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-800/20 focus:outline-none"
            >
              {ciaData.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} - {c.name} (Internal: {c.totalInternal.toFixed(1)} / 50)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Target Letter Grade</label>
            <div className="grid grid-cols-4 gap-2">
              {(['O', 'A+', 'A', 'B+'] as const).map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setTargetGrade(grade)}
                  className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer border ${
                    targetGrade === grade
                      ? 'bg-rose-900 text-white border-rose-950 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Grade {grade}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calculation Result Card */}
        {activeCourse && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-[11px] text-slate-500">Current Internal Score:</span>
              <div className="font-mono font-bold text-base text-slate-900 mt-0.5">
                {activeCourse.totalInternal.toFixed(1)} / 50.0 Marks
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Contributes {activeCourse.totalInternal.toFixed(1)}% to overall 100
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-500">Target Benchmark:</span>
              <div className="font-mono font-bold text-base text-slate-900 mt-0.5">
                {targetMinScore} / 100 Marks (Grade {targetGrade})
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Needs {neededExternalOutOf50.toFixed(1)} / 50 from ESE
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-500">Marks Needed in 100-mark Exam:</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-2xl font-bold font-mono ${isAchievable ? 'text-rose-900' : 'text-slate-400'}`}>
                  {isAchievable ? `${neededExternalOutOf100} / 100` : 'Not Possible'}
                </span>
                {isAchievable && (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded">
                    Achievable
                  </span>
                )}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Minimum ESE passing mark: 45 / 100
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
