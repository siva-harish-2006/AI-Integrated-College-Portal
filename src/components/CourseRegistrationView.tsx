import { useState } from 'react';
import {
  BookOpen,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  User,
  MapPin,
  Layers,
  Filter
} from 'lucide-react';
import { Course } from '../types';

interface CourseRegistrationViewProps {
  initialCourses: Course[];
}

export function CourseRegistrationView({ initialCourses }: CourseRegistrationViewProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourses[0]?.id || '');

  // Registered courses
  const registeredCourses = courses.filter((c) => c.isRegistered);
  const totalRegisteredCredits = registeredCourses.reduce((sum, c) => sum + c.credits, 0);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Handlers for Add and Drop
  const handleAddCourse = (courseId: string) => {
    const courseToAdd = courses.find((c) => c.id === courseId);
    if (!courseToAdd) return;

    if (totalRegisteredCredits + courseToAdd.credits > 28) {
      setNotification({
        message: `Cannot exceed maximum credit limit of 28.0 credits (Current: ${totalRegisteredCredits.toFixed(1)})`,
        type: 'error'
      });
      return;
    }

    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, isRegistered: true, availableSeats: c.availableSeats - 1 } : c))
    );
    setNotification({
      message: `Enrolled successfully in ${courseToAdd.code}: ${courseToAdd.title} (+${courseToAdd.credits} Credits)`,
      type: 'success'
    });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleDropCourse = (courseId: string) => {
    const courseToDrop = courses.find((c) => c.id === courseId);
    if (!courseToDrop) return;

    if (totalRegisteredCredits - courseToDrop.credits < 16) {
      setNotification({
        message: `Cannot drop below minimum requirement of 16.0 credits (Current: ${totalRegisteredCredits.toFixed(1)})`,
        type: 'error'
      });
      return;
    }

    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, isRegistered: false, availableSeats: c.availableSeats + 1 } : c))
    );
    setNotification({
      message: `Course dropped: ${courseToDrop.code}. Seat released.`,
      type: 'success'
    });
    setTimeout(() => setNotification(null), 3500);
  };

  const filteredCourses = courses.filter((c) => {
    if (categoryFilter === 'All') return true;
    return c.category === categoryFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <BookOpen className="w-4 h-4" />
              <span>Fully Flexible Credit System (FFCS) · Phase II Window</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Course Enrollment & Elective Selection
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Design your personalized academic schedule. Choose professional electives, open electives, and lab sections under the guidance of your faculty proctor.
            </p>
          </div>

          {/* Credit Counter Meter */}
          <div className="bg-slate-50 border border-slate-200/80 px-5 py-3.5 rounded-xl shrink-0">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1">
              <span>Credit Allocation</span>
              <span className="font-mono text-slate-700">Min 16.0 · Max 28.0</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-rose-900">
                {totalRegisteredCredits.toFixed(1)}
              </span>
              <span className="text-xs text-slate-400">/ 28.0 Credits</span>
            </div>
            <div className="w-48 bg-slate-200 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  totalRegisteredCredits >= 16 && totalRegisteredCredits <= 28 ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
                style={{ width: `${Math.min(100, (totalRegisteredCredits / 28) * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Status Notification */}
        {notification && (
          <div
            className={`mt-4 p-3 rounded-lg text-xs flex items-center gap-2 ${
              notification.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
        )}
      </div>

      {/* Course Selection Form (Matches Requirement 2) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-2">
          <h3 className="text-sm font-bold text-slate-900">Course Selection &amp; Enrollment</h3>
          <p className="text-xs text-slate-500">Select an academic course to inspect details and add to your active semester registration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Course</label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full border border-slate-300 px-3 py-2 rounded-lg text-xs bg-white focus:border-rose-900 outline-none cursor-pointer"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.title} ({c.credits} Credits) {c.isRegistered ? '✓ Enrolled' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Show Course Details */}
          {selectedCourse && (
            <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-lg space-y-1.5 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-500 text-[11px] block">Course Code:</span>
                  <span className="font-mono font-bold text-rose-900">{selectedCourse.code}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[11px] block">Credits:</span>
                  <span className="font-bold text-slate-800">{selectedCourse.credits.toFixed(1)} Credits</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-500 text-[11px] block">Course Name:</span>
                  <span className="font-semibold text-slate-800">{selectedCourse.title}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[11px] block">Faculty:</span>
                  <span className="text-slate-700">{selectedCourse.faculty}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[11px] block">Section / Slot:</span>
                  <span className="text-slate-700">{selectedCourse.slot} ({selectedCourse.room})</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div>
            {selectedCourse?.isRegistered ? (
              <span className="text-xs text-amber-700 font-medium bg-amber-50 border border-amber-200 px-2.5 py-1 rounded inline-block">
                This course is already in your registered list (Duplicate prevented).
              </span>
            ) : (
              <span className="text-xs text-slate-500">
                Available seats: <strong className="text-slate-800">{selectedCourse?.availableSeats}</strong>
              </span>
            )}
          </div>
          <button
            onClick={() => selectedCourse && handleAddCourse(selectedCourse.id)}
            disabled={!selectedCourse || selectedCourse.isRegistered}
            className={`px-4 py-2 text-xs font-bold rounded-lg shadow-xs transition-colors flex items-center gap-1.5 ${
              !selectedCourse || selectedCourse.isRegistered
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-rose-900 hover:bg-rose-950 text-white cursor-pointer'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Add Course</span>
          </button>
        </div>
      </div>

      {/* Currently Registered Courses Section */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-rose-800" />
            <h3 className="text-sm font-bold text-slate-900">
              Registered Courses ({registeredCourses.length} Courses · {totalRegisteredCredits.toFixed(1)} Credits)
            </h3>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
            Enrolled
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {registeredCourses.map((course) => (
            <div
              key={course.id}
              className="p-4 hover:bg-slate-50/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-rose-900 text-sm">{course.code}</span>
                  <span className="font-semibold text-slate-900">{course.title}</span>
                  <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-medium">
                    {course.category}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" />
                    {course.faculty}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {course.room}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1 font-mono text-slate-600">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {course.slot}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono font-bold text-sm text-slate-900">
                  {course.credits} Credits
                </span>
                {course.category !== 'Professional Core' ? (
                  <button
                    onClick={() => handleDropCourse(course.id)}
                    className="p-2 text-rose-700 hover:text-rose-900 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer border border-rose-200 text-xs font-semibold flex items-center gap-1"
                    title="Drop Course"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Drop</span>
                  </button>
                ) : (
                  <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                    Mandatory Core
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Electives & Course Catalog */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs space-y-4 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              FFCS Course Catalog & Open Electives
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select available elective tracks or add interdisciplinary open electives.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs overflow-x-auto">
            {['All', 'Professional Core', 'Professional Elective', 'Open Elective', 'Laboratory'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat ? 'bg-white text-slate-900 shadow-2xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCourses.map((c) => (
            <div
              key={c.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                c.isRegistered ? 'bg-slate-50/70 border-slate-200 opacity-70' : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <span className="font-mono font-bold text-rose-900 text-xs">{c.code}</span>
                    <h4 className="font-bold text-slate-900 text-xs leading-snug">{c.title}</h4>
                  </div>
                  <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-600 shrink-0 font-medium">
                    {c.category}
                  </span>
                </div>

                <div className="text-[11px] text-slate-500 space-y-1 mt-2">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3 h-3 text-slate-400" />
                    <span>Faculty: {c.faculty}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span className="truncate">{c.slot}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-900">{c.credits} Credits</span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {c.availableSeats} Seats Available
                  </span>
                </div>

                {c.isRegistered ? (
                  <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Registered</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleAddCourse(c.id)}
                    className="px-3 py-1.5 bg-rose-900 hover:bg-rose-950 text-white rounded-lg font-semibold text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <Plus className="w-3 h-3 text-amber-300" />
                    <span>Enroll Course</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
