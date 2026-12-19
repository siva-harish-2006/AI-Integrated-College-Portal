import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  Star,
  FileText,
  AlertCircle,
  X,
  MessageSquare,
  Search,
  Check,
  Info
} from 'lucide-react';

export interface CourseFeedbackItem {
  code: string;
  name: string;
  faculty: string;
  credits: number;
  type: string;
  status: 'Pending' | 'Submitted';
  submittedDate?: string;
  rating?: number;
  ratings?: {
    syllabusCoverage: number;
    teachingClarity: number;
    punctuality: number;
    doubtClearing: number;
    materialsQuality: number;
  };
  comments?: string;
}

const DEFAULT_COURSES: CourseFeedbackItem[] = [
  {
    code: '212CSE3301',
    name: 'Design and Analysis of Algorithms',
    faculty: 'Mrs. J. BENITA (Assistant Professor, CSE)',
    credits: 4.0,
    type: 'Integrated Course Theory',
    status: 'Submitted',
    submittedDate: '15-Aug-2026',
    rating: 5,
    ratings: {
      syllabusCoverage: 5,
      teachingClarity: 5,
      punctuality: 5,
      doubtClearing: 4,
      materialsQuality: 5
    },
    comments: 'Excellent explanation of algorithm design paradigms and dynamic programming recurrences.'
  },
  {
    code: '212CSE3302',
    name: 'Computer Networks',
    faculty: 'DR. S. DHANASEKARAN (Associate Professor, CSE)',
    credits: 3.5,
    type: 'Integrated Course Theory',
    status: 'Submitted',
    submittedDate: '18-Aug-2026',
    rating: 4,
    ratings: {
      syllabusCoverage: 5,
      teachingClarity: 4,
      punctuality: 5,
      doubtClearing: 4,
      materialsQuality: 4
    },
    comments: 'Good practical packet capture lab demonstrations with Wireshark and socket programming.'
  },
  {
    code: '212CSE3303',
    name: 'Operating Systems',
    faculty: 'Dr. A. PARIVAZHAGAN (Associate Professor, CSE)',
    credits: 4.0,
    type: 'Integrated Course Theory',
    status: 'Pending'
  },
  {
    code: '213CSE3301',
    name: 'Deep Learning',
    faculty: 'Mr. R. MARI SELVAN (Assistant Professor, AI/DS)',
    credits: 3.0,
    type: 'Integrated Course Theory',
    status: 'Pending'
  },
  {
    code: 'CAT101',
    name: 'Basic Catering Service',
    faculty: 'MR. R. MAYANDI (Assistant Professor, Catering)',
    credits: 1.5,
    type: 'Theory',
    status: 'Pending'
  }
];

const STORAGE_KEY = 'kare_sis_course_feedback_list_v2';

export function CourseFeedbackView() {
  const [courses, setCourses] = useState<CourseFeedbackItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    return DEFAULT_COURSES;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [showEntries, setShowEntries] = useState('10');
  const [activeCourseToEvaluate, setActiveCourseToEvaluate] = useState<CourseFeedbackItem | null>(null);
  const [viewingFeedback, setViewingFeedback] = useState<CourseFeedbackItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form state for evaluating the selected course
  const [criteriaRatings, setCriteriaRatings] = useState({
    syllabusCoverage: 5,
    teachingClarity: 5,
    punctuality: 5,
    doubtClearing: 5,
    materialsQuality: 5
  });
  const [overallStars, setOverallStars] = useState<number>(5);
  const [comments, setComments] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    } catch {
      // ignore
    }
  }, [courses]);

  const completedCount = courses.filter((c) => c.status === 'Submitted').length;
  const totalCount = courses.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const filteredCourses = courses.filter(
    (c) =>
      c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.faculty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenEvaluateModal = (course: CourseFeedbackItem) => {
    setActiveCourseToEvaluate(course);
    setCriteriaRatings({
      syllabusCoverage: 5,
      teachingClarity: 5,
      punctuality: 5,
      doubtClearing: 5,
      materialsQuality: 5
    });
    setOverallStars(5);
    setComments('');
  };

  const handleSubmitEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCourseToEvaluate) return;

    setSubmitting(true);
    setTimeout(() => {
      const updatedList = courses.map((item) => {
        if (item.code === activeCourseToEvaluate.code) {
          return {
            ...item,
            status: 'Submitted' as const,
            submittedDate: new Date().toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            }),
            rating: overallStars,
            ratings: criteriaRatings,
            comments: comments.trim() || 'No additional comments provided.'
          };
        }
        return item;
      });

      setCourses(updatedList);
      setSubmitting(false);
      const evaluatedName = activeCourseToEvaluate.name;
      setActiveCourseToEvaluate(null);
      setToastMessage(`Feedback successfully recorded for ${evaluatedName}!`);
      setTimeout(() => setToastMessage(null), 4000);
    }, 400);
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded shadow-lg flex items-center gap-2 text-xs animate-bounce font-medium">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden space-y-0">
        {/* Card Header (Standard KARE Blue Ribbon) */}
        <div className="bg-[#3c8dbc] text-white px-4 py-2.5 font-medium text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            <span>Course &amp; Faculty Feedback — Current Semester</span>
          </div>
          <div className="text-xs bg-sky-900/50 text-sky-100 px-2.5 py-0.5 rounded font-normal">
            Even Semester 2026-27 &bull; {completedCount}/{totalCount} Completed
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-5">
          {/* Information & Progress Banner */}
          <div className="bg-slate-50 border border-slate-200 rounded p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs">
                <Info className="w-4 h-4 text-[#3c8dbc]" />
                <span>Mandatory Institutional Student Course Evaluation</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed max-w-2xl">
                As per KARE Internal Quality Assurance Cell (IQAC) guidelines, feedback must be submitted for <strong>all {totalCount} registered courses</strong> in the current semester. Feedback remains confidential and is utilized solely for continuous academic enhancement.
              </p>
            </div>

            {/* Progress Meter */}
            <div className="bg-white border border-slate-200 px-4 py-2.5 rounded shrink-0 min-w-[220px]">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-slate-700">Completion Status</span>
                <span className="font-bold font-mono text-[#3c8dbc]">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                <div
                  className={`h-full transition-all duration-500 ${
                    progressPercent === 100 ? 'bg-emerald-500' : 'bg-[#3c8dbc]'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-500 text-right mt-1">
                {completedCount} of {totalCount} courses submitted
              </div>
            </div>
          </div>

          {/* Table Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span>Show</span>
              <select
                value={showEntries}
                onChange={(e) => setShowEntries(e.target.value)}
                className="border border-slate-300 rounded-[2px] px-2 py-0.5 text-xs bg-white outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-slate-700 font-normal">Search:</label>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter courses..."
                  className="border border-slate-300 rounded-[2px] pl-2 pr-6 py-1 text-xs outline-none focus:border-[#3c8dbc] bg-white w-48 sm:w-56"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Course Feedback List Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider">
                  <th className="py-2.5 px-3 text-center border-r border-slate-200 w-12">S.No</th>
                  <th className="py-2.5 px-3 border-r border-slate-200 w-28">Course Code</th>
                  <th className="py-2.5 px-4 border-r border-slate-200 min-w-[220px]">Course Name</th>
                  <th className="py-2.5 px-4 border-r border-slate-200 min-w-[200px]">Faculty In-Charge</th>
                  <th className="py-2.5 px-3 text-center border-r border-slate-200 w-24">Credits</th>
                  <th className="py-2.5 px-3 text-center border-r border-slate-200 w-32">Status</th>
                  <th className="py-2.5 px-4 text-center w-36">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800 font-normal">
                {filteredCourses.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      No matching courses found in the current semester.
                    </td>
                  </tr>
                ) : (
                  filteredCourses.map((course, index) => {
                    const isSubmitted = course.status === 'Submitted';

                    return (
                      <tr
                        key={course.code}
                        className={`transition-colors ${
                          isSubmitted ? 'hover:bg-slate-50/60' : 'bg-amber-50/20 hover:bg-amber-50/50'
                        }`}
                      >
                        <td className="py-3 px-3 text-center border-r border-slate-100 font-medium text-slate-600">
                          {index + 1}
                        </td>
                        <td className="py-3 px-3 border-r border-slate-100 font-mono font-bold text-[#3c8dbc]">
                          {course.code}
                        </td>
                        <td className="py-3 px-4 border-r border-slate-100 font-medium text-slate-900">
                          <div>{course.name}</div>
                          <span className="text-[10px] text-slate-500 font-sans">{course.type}</span>
                        </td>
                        <td className="py-3 px-4 border-r border-slate-100 text-slate-700">
                          {course.faculty}
                        </td>
                        <td className="py-3 px-3 text-center border-r border-slate-100 font-mono text-slate-700">
                          {course.credits.toFixed(1)}
                        </td>
                        <td className="py-3 px-3 text-center border-r border-slate-100">
                          {isSubmitted ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[2px] text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              <span>Submitted</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[2px] text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-300">
                              <Clock className="w-3 h-3 text-amber-600" />
                              <span>Pending</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {isSubmitted ? (
                            <button
                              onClick={() => setViewingFeedback(course)}
                              className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-[2px] text-xs font-medium cursor-pointer transition-colors border border-slate-300"
                              title="View submitted evaluation"
                            >
                              <FileText className="w-3.5 h-3.5 text-slate-600" />
                              <span>View Response</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleOpenEvaluateModal(course)}
                              className="inline-flex items-center gap-1 px-3 py-1 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded-[2px] text-xs font-medium cursor-pointer transition-colors shadow-2xs"
                              title="Give course & faculty feedback"
                            >
                              <Star className="w-3.5 h-3.5 fill-white text-white" />
                              <span>Give Feedback</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Footer note */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 gap-2">
            <div>
              Showing {filteredCourses.length} of {totalCount} semester courses &bull; Academic Session 2026-27
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>Evaluated</span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 ml-2"></span>
              <span>Pending Evaluation</span>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: Give Feedback Form for the Selected Course */}
      {activeCourseToEvaluate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded shadow-xl max-w-xl w-full border border-slate-300 overflow-hidden my-6">
            {/* Modal Header */}
            <div className="bg-[#3c8dbc] text-white px-5 py-3 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">Course Feedback Evaluation</h3>
                <p className="text-[11px] text-sky-100 font-sans">
                  {activeCourseToEvaluate.code} &mdash; {activeCourseToEvaluate.name}
                </p>
              </div>
              <button
                onClick={() => setActiveCourseToEvaluate(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitEvaluation} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-xs space-y-1">
                <div>
                  <span className="font-semibold text-slate-700">Course: </span>
                  <span className="text-slate-900 font-bold">{activeCourseToEvaluate.name} ({activeCourseToEvaluate.code})</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700">Faculty: </span>
                  <span className="text-slate-900">{activeCourseToEvaluate.faculty}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700">Academic Term: </span>
                  <span className="text-slate-800">Even Semester 2026-27 &bull; {activeCourseToEvaluate.type} ({activeCourseToEvaluate.credits} Credits)</span>
                </div>
              </div>

              {/* 5-Criteria Questionnaire */}
              <div className="space-y-3">
                <div className="font-bold text-slate-800 text-xs border-b border-slate-200 pb-1">
                  Evaluation Criteria (1 = Poor, 5 = Excellent)
                </div>

                {/* Criterion 1 */}
                <div className="space-y-1 border-b border-slate-100 pb-2.5">
                  <label className="block text-slate-700 font-medium text-xs">
                    1. Syllabus Coverage &amp; Depth of Subject Delivery <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <label key={val} className="flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="syllabusCoverage"
                          checked={criteriaRatings.syllabusCoverage === val}
                          onChange={() => setCriteriaRatings({ ...criteriaRatings, syllabusCoverage: val })}
                          className="accent-[#3c8dbc]"
                        />
                        <span className="text-xs text-slate-700 font-mono">{val}</span>
                      </label>
                    ))}
                    <span className="text-[11px] text-slate-500 ml-2">
                      ({criteriaRatings.syllabusCoverage === 5 ? 'Excellent' : criteriaRatings.syllabusCoverage >= 4 ? 'Very Good' : 'Satisfactory'})
                    </span>
                  </div>
                </div>

                {/* Criterion 2 */}
                <div className="space-y-1 border-b border-slate-100 pb-2.5">
                  <label className="block text-slate-700 font-medium text-xs">
                    2. Clarity of Explanation &amp; Teaching Methodology <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <label key={val} className="flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="teachingClarity"
                          checked={criteriaRatings.teachingClarity === val}
                          onChange={() => setCriteriaRatings({ ...criteriaRatings, teachingClarity: val })}
                          className="accent-[#3c8dbc]"
                        />
                        <span className="text-xs text-slate-700 font-mono">{val}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Criterion 3 */}
                <div className="space-y-1 border-b border-slate-100 pb-2.5">
                  <label className="block text-slate-700 font-medium text-xs">
                    3. Punctuality &amp; Regularity of Scheduled Classes <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <label key={val} className="flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="punctuality"
                          checked={criteriaRatings.punctuality === val}
                          onChange={() => setCriteriaRatings({ ...criteriaRatings, punctuality: val })}
                          className="accent-[#3c8dbc]"
                        />
                        <span className="text-xs text-slate-700 font-mono">{val}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Criterion 4 */}
                <div className="space-y-1 border-b border-slate-100 pb-2.5">
                  <label className="block text-slate-700 font-medium text-xs">
                    4. Clarification of Doubts &amp; Student Approachability <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <label key={val} className="flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="doubtClearing"
                          checked={criteriaRatings.doubtClearing === val}
                          onChange={() => setCriteriaRatings({ ...criteriaRatings, doubtClearing: val })}
                          className="accent-[#3c8dbc]"
                        />
                        <span className="text-xs text-slate-700 font-mono">{val}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Criterion 5 */}
                <div className="space-y-1 border-b border-slate-100 pb-2.5">
                  <label className="block text-slate-700 font-medium text-xs">
                    5. Quality of Course Materials, Assignments &amp; Labs <span className="text-rose-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <label key={val} className="flex items-center gap-1 cursor-pointer">
                        <input
                          type="radio"
                          name="materialsQuality"
                          checked={criteriaRatings.materialsQuality === val}
                          onChange={() => setCriteriaRatings({ ...criteriaRatings, materialsQuality: val })}
                          className="accent-[#3c8dbc]"
                        />
                        <span className="text-xs text-slate-700 font-mono">{val}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Overall Star Rating */}
                <div className="space-y-1 pt-1">
                  <label className="block text-slate-700 font-semibold text-xs">
                    Overall Course Rating:
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        type="button"
                        key={starVal}
                        onClick={() => setOverallStars(starVal)}
                        className="cursor-pointer p-1"
                        title={`${starVal} Star`}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            starVal <= overallStars
                              ? 'text-amber-500 fill-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-1 font-mono">
                      {overallStars} / 5
                    </span>
                  </div>
                </div>

                {/* Qualitative Comments */}
                <div className="pt-2">
                  <label className="block text-slate-700 font-medium text-xs mb-1">
                    Suggestions or Specific Feedback for Faculty (Optional):
                  </label>
                  <textarea
                    rows={3}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Provide constructive feedback regarding lectures, pace, practical lab work, or study notes..."
                    className="w-full border border-slate-300 rounded p-2 text-xs text-slate-800 focus:border-[#3c8dbc] outline-none"
                  />
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setActiveCourseToEvaluate(null)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs rounded font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-1.5 bg-[#3c8dbc] hover:bg-[#367fa9] text-white text-xs font-medium rounded shadow-2xs cursor-pointer flex items-center gap-1.5"
                >
                  {submitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Submit Course Feedback</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: View Submitted Feedback Details */}
      {viewingFeedback && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl max-w-md w-full border border-slate-300 overflow-hidden">
            <div className="bg-[#3c8dbc] text-white px-5 py-3 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">Submitted Feedback Details</h3>
                <p className="text-[11px] text-sky-100 font-mono">
                  {viewingFeedback.code} &mdash; {viewingFeedback.name}
                </p>
              </div>
              <button
                onClick={() => setViewingFeedback(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div className="bg-emerald-50 border border-emerald-200 p-3 rounded text-emerald-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold">Evaluation Recorded</span>
                </div>
                <span className="text-[11px] text-emerald-700 font-mono font-medium">
                  {viewingFeedback.submittedDate || 'Even Sem 2026'}
                </span>
              </div>

              <div className="space-y-1.5">
                <div>
                  <span className="text-slate-500">Faculty:</span>
                  <div className="font-semibold text-slate-800">{viewingFeedback.faculty}</div>
                </div>

                <div className="pt-2">
                  <span className="text-slate-500">Overall Rating:</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= (viewingFeedback.rating || 5)
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                    <span className="font-bold font-mono text-slate-800 ml-1">
                      {viewingFeedback.rating || 5} / 5
                    </span>
                  </div>
                </div>

                {viewingFeedback.ratings && (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5 text-slate-700">
                    <div className="flex justify-between">
                      <span>Syllabus Delivery:</span>
                      <span className="font-bold font-mono">{viewingFeedback.ratings.syllabusCoverage} / 5</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Teaching Clarity:</span>
                      <span className="font-bold font-mono">{viewingFeedback.ratings.teachingClarity} / 5</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Punctuality:</span>
                      <span className="font-bold font-mono">{viewingFeedback.ratings.punctuality} / 5</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Doubt Clarification:</span>
                      <span className="font-bold font-mono">{viewingFeedback.ratings.doubtClearing} / 5</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Course Materials:</span>
                      <span className="font-bold font-mono">{viewingFeedback.ratings.materialsQuality} / 5</span>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-slate-500">Student Remarks / Suggestions:</span>
                  <p className="mt-1 p-2 bg-slate-50 rounded border border-slate-200 text-slate-700 italic">
                    &ldquo;{viewingFeedback.comments || 'No specific suggestions provided.'}&rdquo;
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewingFeedback(null)}
                  className="px-4 py-1.5 bg-[#3c8dbc] hover:bg-[#367fa9] text-white text-xs font-medium rounded cursor-pointer"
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
