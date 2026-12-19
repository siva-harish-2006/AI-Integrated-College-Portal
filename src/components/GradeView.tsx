import { useState } from 'react';

export function GradeView() {
  const [selectedSemester, setSelectedSemester] = useState('All');

  const gradeRecords = [
    { sem: 'Sem 1', code: '211MAT1101', name: 'Calculus and Linear Algebra', credits: 4, grade: 'A+', points: 9, status: 'PASS' },
    { sem: 'Sem 1', code: '211PHY1101', name: 'Engineering Physics', credits: 4, grade: 'A', points: 8, status: 'PASS' },
    { sem: 'Sem 1', code: '211CSE1101', name: 'Problem Solving and Python Programming', credits: 4, grade: 'O', points: 10, status: 'PASS' },
    { sem: 'Sem 1', code: '211ENG1101', name: 'Technical English', credits: 3, grade: 'A+', points: 9, status: 'PASS' },
    { sem: 'Sem 1', code: '211CSE1181', name: 'Python Programming Laboratory', credits: 2, grade: 'O', points: 10, status: 'PASS' },
    { sem: 'Sem 2', code: '211MAT1201', name: 'Discrete Mathematics', credits: 4, grade: 'A+', points: 9, status: 'PASS' },
    { sem: 'Sem 2', code: '212CSE1201', name: 'Data Structures and Algorithms', credits: 4, grade: 'O', points: 10, status: 'PASS' },
    { sem: 'Sem 2', code: '212CSE1202', name: 'Digital Logic and Microprocessors', credits: 4, grade: 'A', points: 8, status: 'PASS' },
    { sem: 'Sem 2', code: '212CSE1281', name: 'Data Structures Laboratory', credits: 2, grade: 'O', points: 10, status: 'PASS' },
    { sem: 'Sem 3', code: '212CSE2101', name: 'Database Management Systems', credits: 4, grade: 'A+', points: 9, status: 'PASS' },
    { sem: 'Sem 3', code: '212CSE2102', name: 'Object Oriented Programming with Java', credits: 4, grade: 'O', points: 10, status: 'PASS' },
    { sem: 'Sem 3', code: '212CSE2103', name: 'Computer Architecture and Organization', credits: 3, grade: 'A', points: 8, status: 'PASS' },
    { sem: 'Sem 3', code: '212CSE2181', name: 'DBMS Laboratory', credits: 2, grade: 'O', points: 10, status: 'PASS' }
  ];

  const filtered = selectedSemester === 'All'
    ? gradeRecords
    : gradeRecords.filter((r) => r.sem === selectedSemester);

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs space-y-4">
      {/* Top GPA Summary Bar */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Official Grade Sheet (CBCS)</h2>
          <p className="text-slate-500 text-[11px]">Cumulative Grade Point Average (CGPA) calculated on 10-point scale</p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="bg-slate-100 px-3 py-1.5 rounded-[2px] border border-slate-200">
            <span className="text-slate-500 font-normal">Cumulative CGPA: </span>
            <span className="text-emerald-700 font-bold">8.74 / 10.00</span>
          </div>

          <div className="bg-slate-100 px-3 py-1.5 rounded-[2px] border border-slate-200">
            <span className="text-slate-500 font-normal">Credits Earned: </span>
            <span className="text-slate-900 font-bold">128</span>
          </div>
        </div>
      </div>

      {/* Main Grade Table */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span>Filter by Semester:</span>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="border border-slate-300 rounded-[2px] px-2 py-1 text-xs bg-white outline-none"
            >
              <option value="All">All Semesters</option>
              <option value="Sem 1">Semester 1</option>
              <option value="Sem 2">Semester 2</option>
              <option value="Sem 3">Semester 3</option>
            </select>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => window.print()}
              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-[3px] text-xs cursor-pointer"
            >
              Print Grade Sheet
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-800 font-bold bg-white">
                <th className="py-2.5 px-3 border-r border-slate-100">Semester</th>
                <th className="py-2.5 px-4 border-r border-slate-100">Course Code</th>
                <th className="py-2.5 px-4 border-r border-slate-100 min-w-[200px]">Course Name</th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-center">Credits</th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-center">Grade</th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-center">Grade Points</th>
                <th className="py-2.5 px-3 text-center">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {filtered.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 border-r border-slate-100 font-normal">{item.sem}</td>
                  <td className="py-2.5 px-4 border-r border-slate-100 font-normal">{item.code}</td>
                  <td className="py-2.5 px-4 border-r border-slate-100">{item.name}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100 text-center">{item.credits}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100 text-center font-bold text-slate-900">{item.grade}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100 text-center">{item.points}</td>
                  <td className="py-2.5 px-3 text-center">
                    <span className="bg-[#00a65a] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[2px]">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
