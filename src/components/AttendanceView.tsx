import { useState } from 'react';
import {
  CalendarCheck2,
  AlertTriangle,
  CheckCircle2,
  Calculator,
  Search,
  FileSpreadsheet,
  Info,
  Calendar,
  Filter
} from 'lucide-react';
import { AttendanceSubject, DailyAttendanceRecord } from '../types';

interface AttendanceViewProps {
  subjects: AttendanceSubject[];
  dailyLog: DailyAttendanceRecord[];
}

export function AttendanceView({ subjects, dailyLog }: AttendanceViewProps) {
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>(subjects[0]?.code || '');
  const [forecastFutureClasses, setForecastFutureClasses] = useState<number>(10);
  const [forecastWillAttend, setForecastWillAttend] = useState<number>(8);
  const [logFilter, setLogFilter] = useState<'All' | 'P' | 'A' | 'OD'>('All');
  const [searchDate, setSearchDate] = useState('');

  // Overall totals
  const totalConducted = subjects.reduce((sum, s) => sum + s.totalHours, 0);
  const totalAttended = subjects.reduce((sum, s) => sum + s.attendedHours + s.odHours, 0);
  const overallPercentage = totalConducted > 0 ? (totalAttended / totalConducted) * 100 : 0;

  // Selected subject for forecast calculator
  const targetSubject = subjects.find((s) => s.code === selectedSubjectCode) || subjects[0];
  const projectedTotal = (targetSubject?.totalHours || 0) + forecastFutureClasses;
  const projectedAttended = (targetSubject?.attendedHours || 0) + (targetSubject?.odHours || 0) + forecastWillAttend;
  const projectedPercentage = projectedTotal > 0 ? (projectedAttended / projectedTotal) * 100 : 0;

  // Calculation of buffer (how many more can miss while staying >= 75%)
  // (attended) / (conducted + x) >= 0.75  => conducted + x <= attended / 0.75 => x = floor(attended/0.75 - conducted)
  const currentAttendedTotal = (targetSubject?.attendedHours || 0) + (targetSubject?.odHours || 0);
  const maxPossibleMiss = Math.max(0, Math.floor(currentAttendedTotal / 0.75 - (targetSubject?.totalHours || 0)));

  // If below 75%, how many must attend consecutively to reach 75%:
  // (attended + y) / (conducted + y) >= 0.75 => attended + y >= 0.75 * conducted + 0.75 * y => 0.25 * y >= 0.75 * conducted - attended
  // y = ceil((0.75 * conducted - attended) / 0.25)
  const requiredConsecutiveToReach75 =
    targetSubject && targetSubject.percentage < 75
      ? Math.max(0, Math.ceil((0.75 * targetSubject.totalHours - currentAttendedTotal) / 0.25))
      : 0;

  // Filter daily logs
  const filteredDailyLog = dailyLog.filter((row) => {
    if (searchDate && !row.date.toLowerCase().includes(searchDate.toLowerCase()) && !row.day.toLowerCase().includes(searchDate.toLowerCase())) {
      return false;
    }
    if (logFilter === 'All') return true;
    const periods = [row.period1, row.period2, row.period3, row.period4, row.period5, row.period6, row.period7, row.period8];
    return periods.includes(logFilter);
  });

  return (
    <div className="space-y-6">
      {/* Header & Overall Metric Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <CalendarCheck2 className="w-4 h-4" />
              <span>Official Attendance Record · Even Semester 2026-27</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Attendance Portal & Examination Eligibility
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Kalasalingam Academy of Research and Education mandates a minimum of 75% attendance in theory and laboratory courses to qualify for the End-Semester Examination.
            </p>
          </div>

          <div className="flex items-center gap-6 bg-slate-50 border border-slate-200/80 px-5 py-3.5 rounded-xl shrink-0">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Cumulative Attendance</div>
              <div className="text-3xl font-bold font-mono text-slate-900">
                {overallPercentage.toFixed(1)}%
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200"></div>
            <div className="text-right">
              <div className="text-[11px] text-slate-500 font-medium">Conducted / Attended</div>
              <div className="text-sm font-bold font-mono text-slate-700">
                {totalAttended} / {totalConducted} Hours
              </div>
              <div className="text-[11px] font-semibold text-emerald-600 flex items-center justify-end gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" />
                <span>Eligibility Met</span>
              </div>
            </div>
          </div>
        </div>

        {/* 75% Regulation Guideline Bar */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 bg-amber-50/60 border border-amber-200/60 p-3 rounded-lg">
          <div className="flex items-center gap-2 text-amber-900 font-medium">
            <Info className="w-4 h-4 text-amber-700 shrink-0" />
            <span>KARE Regulation R2021: 75.0% and above eligible for End-Sem Exam. Condonation permitted between 65.0% - 74.9% under medical grounds.</span>
          </div>
          <span className="font-mono text-[11px] text-amber-800 font-semibold shrink-0">
            Threshold: 75.00%
          </span>
        </div>
      </div>

      {/* Subject-Wise Attendance Breakdown Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-rose-800" />
            <h3 className="text-sm font-bold text-slate-900">Subject-Wise Attendance Summary</h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">Total 8 Registered Courses</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[10px] tracking-wider">
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Faculty</th>
                <th className="py-3 px-3 text-center">Type</th>
                <th className="py-3 px-3 text-center">Conducted</th>
                <th className="py-3 px-3 text-center">Attended</th>
                <th className="py-3 px-3 text-center">OD</th>
                <th className="py-3 px-3 text-center">Absent</th>
                <th className="py-3 px-4 text-center">Percentage</th>
                <th className="py-3 px-4 text-center bg-emerald-50/60 text-emerald-950 font-bold">Leave Days Allowed (≥75%)</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-normal text-slate-800">
              {subjects.map((sub) => {
                const isShortage = sub.percentage < 75;
                const isWarning = sub.percentage >= 75 && sub.percentage < 80;
                const allowedLeaves = Math.max(0, Math.floor((sub.attendedHours + sub.odHours) / 0.75 - sub.totalHours));

                return (
                  <tr key={sub.code} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{sub.name}</div>
                      <div className="text-[11px] font-mono text-slate-500">{sub.code}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{sub.faculty}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-medium">
                        {sub.type}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-medium">{sub.totalHours}</td>
                    <td className="py-3 px-3 text-center font-mono font-medium text-emerald-700">{sub.attendedHours}</td>
                    <td className="py-3 px-3 text-center font-mono text-indigo-700">{sub.odHours}</td>
                    <td className="py-3 px-3 text-center font-mono text-rose-700 font-medium">{sub.absentHours}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="font-mono font-bold text-sm">
                        <span className={isShortage ? 'text-rose-700' : isWarning ? 'text-amber-700' : 'text-emerald-700'}>
                          {sub.percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-20 mx-auto bg-slate-100 rounded-full h-1 mt-1 overflow-hidden">
                        <div
                          className={`h-full ${isShortage ? 'bg-rose-600' : isWarning ? 'bg-amber-500' : 'bg-emerald-600'}`}
                          style={{ width: `${Math.min(100, sub.percentage)}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center bg-emerald-50/25">
                      {allowedLeaves > 0 ? (
                        <div className="flex flex-col items-center">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold font-mono bg-emerald-100 text-emerald-800 border border-emerald-300">
                            {allowedLeaves} {allowedLeaves === 1 ? 'Day' : 'Days'}
                          </span>
                          <span className="text-[10px] text-slate-500 mt-0.5">({allowedLeaves} hrs)</span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800">
                          0 Days
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {isShortage ? (
                        <span className="inline-flex items-center gap-1 text-[11px] text-rose-800 bg-rose-50 border border-rose-200 font-semibold px-2 py-0.5 rounded">
                          <AlertTriangle className="w-3 h-3 text-rose-600" />
                          <span>Shortage</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 font-semibold px-2 py-0.5 rounded">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Eligible</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance Simulator / "What-If" Calculator */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Calculator className="w-4 h-4 text-rose-800" />
          <h3 className="text-sm font-bold text-slate-900">
            Interactive Attendance Forecaster (What-If Calculator)
          </h3>
        </div>
        <p className="text-xs text-slate-500">
          Plan upcoming classes and simulate how attending or missing hours will impact your official KARE 75% examination eligibility.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Select Subject</label>
            <select
              value={selectedSubjectCode}
              onChange={(e) => setSelectedSubjectCode(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-800/20 focus:outline-none"
            >
              {subjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} - {s.name} ({s.percentage.toFixed(1)}%)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Upcoming Classes Expected</label>
            <input
              type="number"
              min={1}
              max={40}
              value={forecastFutureClasses}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 0;
                setForecastFutureClasses(val);
                if (forecastWillAttend > val) setForecastWillAttend(val);
              }}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-800/20 focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Classes You Plan to Attend</label>
            <input
              type="number"
              min={0}
              max={forecastFutureClasses}
              value={forecastWillAttend}
              onChange={(e) => setForecastWillAttend(Math.min(forecastFutureClasses, parseInt(e.target.value) || 0))}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-800/20 focus:outline-none font-mono"
            />
          </div>
        </div>

        {/* Forecast Output Result Box */}
        {targetSubject && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-[11px] text-slate-500">Current Status:</span>
              <div className="font-mono font-bold text-sm text-slate-900 mt-0.5">
                {targetSubject.percentage.toFixed(1)}% ({currentAttendedTotal} / {targetSubject.totalHours} hrs)
              </div>
              {requiredConsecutiveToReach75 > 0 ? (
                <div className="text-[11px] text-rose-700 font-semibold mt-1">
                  Must attend next {requiredConsecutiveToReach75} classes to cross 75%!
                </div>
              ) : (
                <div className="text-[11px] text-emerald-700 font-semibold mt-1">
                  Safe buffer: Can skip up to {maxPossibleMiss} upcoming classes.
                </div>
              )}
            </div>

            <div>
              <span className="text-[11px] text-slate-500">Simulated Future:</span>
              <div className="font-mono font-bold text-sm text-slate-900 mt-0.5">
                +{forecastWillAttend} attended / +{forecastFutureClasses} total
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                New Total: {projectedAttended} / {projectedTotal} hrs
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-500">Projected Attendance:</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-xl font-bold font-mono ${projectedPercentage >= 75 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {projectedPercentage.toFixed(1)}%
                </span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${projectedPercentage >= 75 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                  {projectedPercentage >= 75 ? 'Eligible' : 'Not Eligible'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Day-Wise Attendance History Log */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs space-y-3 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-rose-800" />
            <h3 className="text-sm font-bold text-slate-900">Day-Wise Attendance Log (Recent Sessions)</h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Date */}
            <div className="relative">
              <input
                type="text"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                placeholder="Search date..."
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-rose-800"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            </div>

            {/* Filter buttons */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg text-xs">
              {(['All', 'P', 'A', 'OD'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setLogFilter(filter)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    logFilter === filter ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter === 'All' ? 'All Days' : filter === 'P' ? 'Present' : filter === 'A' ? 'Absent' : 'OD'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase font-semibold text-[10px] tracking-wider">
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Day</th>
                <th className="py-2.5 px-2 text-center">P1</th>
                <th className="py-2.5 px-2 text-center">P2</th>
                <th className="py-2.5 px-2 text-center">P3</th>
                <th className="py-2.5 px-2 text-center">P4</th>
                <th className="py-2.5 px-2 text-center">P5</th>
                <th className="py-2.5 px-2 text-center">P6</th>
                <th className="py-2.5 px-2 text-center">P7</th>
                <th className="py-2.5 px-3">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {filteredDailyLog.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/70">
                  <td className="py-2.5 px-3 font-semibold text-slate-900 font-sans">{log.date}</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">{log.day}</td>
                  {[log.period1, log.period2, log.period3, log.period4, log.period5, log.period6, log.period7].map((p, i) => (
                    <td key={i} className="py-2.5 px-2 text-center">
                      <span
                        className={`inline-block w-6 py-0.5 text-[11px] font-bold rounded ${
                          p === 'P'
                            ? 'bg-emerald-100 text-emerald-800'
                            : p === 'A'
                            ? 'bg-rose-100 text-rose-800'
                            : p === 'OD'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'text-slate-400'
                        }`}
                      >
                        {p}
                      </span>
                    </td>
                  ))}
                  <td className="py-2.5 px-3 text-slate-500 font-sans text-[11px]">{log.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
