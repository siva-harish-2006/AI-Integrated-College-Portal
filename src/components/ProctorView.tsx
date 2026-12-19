import { useState } from 'react';
import { UserCheck, MessageSquare, Award, Clock, FileCheck2, Send, CheckCircle2 } from 'lucide-react';
import { StudentProfile } from '../types';

interface ProctorViewProps {
  student: StudentProfile;
}

export function ProctorView({ student }: ProctorViewProps) {
  const [meetingNotes, setMeetingNotes] = useState([
    {
      id: 1,
      date: '28-Sep-2026',
      title: 'Even Semester Academic Review & Project Selection',
      proctorRemark: 'Student has chosen Deep Learning as core elective track. Advised to maintain consistency in Cryptography hours. Approved application for Smart India Hackathon participation.',
      actionItem: 'Ensure attendance across all 8 courses exceeds 80% before Mid-October.'
    },
    {
      id: 2,
      date: '14-Aug-2026',
      title: 'FFCS Elective Confirmation & Career Counselling',
      proctorRemark: 'Reviewed Semester V SGPA (8.94). Student is placed in top 5% of CSE cohort. Encouraged to prepare for Tier-1 Product Company campus placements.',
      actionItem: 'Complete LeetCode 150 problems milestone by November.'
    },
    {
      id: 3,
      date: '10-Jul-2026',
      title: 'Re-registration and Summer Internship Evaluation',
      proctorRemark: 'Summer internship completed at Zoho Corporation evaluated with grade O. Credits transferred to academic record.',
      actionItem: 'Submit final internship technical report to department library.'
    }
  ]);

  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) return;
    setSentSuccess(true);
    setMessage('');
    setTimeout(() => setSentSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <UserCheck className="w-4 h-4" />
              <span>KARE Mentoring & Faculty Proctor Scheme</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Faculty Proctor & Mentoring Record
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Every student at Kalasalingam University is assigned a dedicated faculty mentor to monitor academic progress, attendance compliance, carrier development, and well-being.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Proctor Details & Meeting Log (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              Proctor-Student Review Meetings Log
            </h3>
            <span className="text-xs text-slate-500 font-mono">3 Sessions Recorded</span>
          </div>

          <div className="space-y-4">
            {meetingNotes.map((note) => (
              <div
                key={note.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 text-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{note.title}</h4>
                  <span className="font-mono text-[11px] text-slate-500">{note.date}</span>
                </div>

                <p className="text-slate-700 leading-relaxed">
                  <strong className="text-rose-900">Proctor Observation: </strong>
                  {note.proctorRemark}
                </p>

                <div className="pt-2 border-t border-slate-200 flex items-center gap-2 text-slate-600 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span><strong>Target Action Item:</strong> {note.actionItem}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Direct Message to Proctor (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Proctor Profile Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-rose-900 text-white flex items-center justify-center font-bold text-base shadow-xs">
                SK
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{student.proctorName}</h4>
                <div className="text-xs text-slate-500">{student.proctorDesignation}</div>
                <div className="text-[11px] text-rose-800 font-mono">{student.proctorEmail}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
              <div><strong>Department:</strong> Computer Science and Engineering</div>
              <div><strong>Office:</strong> Academic Block III, Room 204</div>
              <div><strong>Consultation Hours:</strong> Wed & Fri (03:35 PM - 04:30 PM)</div>
            </div>
          </div>

          {/* Send Message to Proctor */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <MessageSquare className="w-4 h-4 text-rose-800" />
              <h3 className="text-sm font-bold text-slate-900">Send Message to Mentor</h3>
            </div>

            {sentSuccess ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Message dispatched to {student.proctorName}!</span>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-2 text-xs">
                <p className="text-slate-500 text-[11px]">
                  Request an appointment, discuss attendance OD approval, or seek guidance.
                </p>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message to proctor..."
                  rows={4}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-rose-800/20 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-rose-900 hover:bg-rose-950 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Direct Note</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
