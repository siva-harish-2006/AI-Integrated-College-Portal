import { useState } from 'react';
import {
  Building2,
  Bus,
  Plus,
  Clock,
  CheckCircle2,
  QrCode,
  Shield,
  User,
  Phone,
  MapPin,
  Calendar
} from 'lucide-react';
import { OutingPass, StudentProfile } from '../types';

interface HostelTransportViewProps {
  student: StudentProfile;
  initialPasses: OutingPass[];
  onNavigateToTransport?: () => void;
}

export function HostelTransportView({ student, initialPasses, onNavigateToTransport }: HostelTransportViewProps) {
  const [passes, setPasses] = useState<OutingPass[]>(initialPasses);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [outingType, setOutingType] = useState('Day Out');
  const [parentGuardian, setParentGuardian] = useState('Mr. K. Brightson (+91 94432 18920)');
  const [relationship, setRelationship] = useState('Father');
  const [selectedDate, setSelectedDate] = useState('2026-10-06');
  const [outTime, setOutTime] = useState('09:00');
  const [inTime, setInTime] = useState('19:30');
  const [purpose, setPurpose] = useState('Academic project work and book purchase');

  const handleApplyPass = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedOutDate = `${selectedDate} ${outTime}`;
    const formattedInDate = `${selectedDate} ${inTime}`;

    const newPass: OutingPass = {
      id: 'OP-' + Math.floor(1000 + Math.random() * 9000),
      purpose: `${outingType} — ${purpose} (Authorized by ${relationship})`,
      outDate: formattedOutDate,
      inDate: formattedInDate,
      status: 'Approved', // Auto-approves for proctor demo
      approvedBy: student.proctorName
    };

    setPasses([newPass, ...passes]);
    setShowApplyModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <Building2 className="w-4 h-4" />
              <span>Campus Residential & Commute Services</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Hostel Accommodation & Transport Pass
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Manage your hostel room allotment, dining mess preferences, electronic gate pass (outing permission), and university transit bus pass.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowApplyModal(true)}
              className="px-4 py-2 bg-rose-900 hover:bg-rose-950 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-amber-300" />
              <span>Apply Outing Pass</span>
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Hostel Record vs Transport Pass */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Hostel Allotment Details (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-rose-800" />
              <h3 className="text-sm font-bold text-slate-900">Hostel Allotment Record</h3>
            </div>
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              Active Hosteller
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-500 text-[11px]">Hostel Block:</span>
              <div className="font-bold text-slate-900 mt-0.5">{student.hostelName}</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-500 text-[11px]">Room Number:</span>
              <div className="font-bold text-rose-900 font-mono mt-0.5">{student.roomNumber}</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-500 text-[11px]">Mess Plan:</span>
              <div className="font-semibold text-slate-900 mt-0.5">{student.messType}</div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-slate-500 text-[11px]">Senior Warden:</span>
              <div className="font-semibold text-slate-900 mt-0.5">Prof. R. Muthiah</div>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-500 space-y-1">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>Hostel Warden Helpdesk: +91 4563 289110</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Curfew Time: 08:30 PM (Biometric Attendance at Hostel Turnstile)</span>
            </div>
          </div>
        </div>

        {/* Right Column: Digital Bus Pass / Commute (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Bus className="w-4 h-4 text-rose-800" />
              <h3 className="text-sm font-bold text-slate-900">University Transport Pass</h3>
            </div>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              Route #14
            </span>
          </div>

          {/* Digital Bus Pass Card View */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 via-rose-950 to-slate-950 text-white shadow-xs border border-rose-900 space-y-3">
            <div className="flex items-center justify-between border-b border-rose-900/60 pb-2">
              <div className="font-cinzel text-xs font-bold text-amber-300">KARE TRANSPORT SERVICES</div>
              <span className="text-[10px] font-mono text-rose-200">PASS: BUS-2026-0924</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold">{student.name}</div>
                <div className="text-[11px] font-mono text-rose-200">{student.registerNumber}</div>
                <div className="text-xs text-amber-300 font-medium mt-1">Route #14: Sivakasi ↔ KARE Campus</div>
                <div className="text-[10px] text-slate-300">Boarding Point: Sivakasi New Bus Stand (07:45 AM)</div>
              </div>

              <div className="w-16 h-16 bg-white p-1.5 rounded-lg flex items-center justify-center shrink-0">
                <QrCode className="w-full h-full text-slate-950" />
              </div>
            </div>

            <div className="text-[10px] text-rose-300/80 border-t border-rose-900/60 pt-1.5 flex justify-between">
              <span>Valid till: 31-MAY-2027</span>
              <span>Authorized by Transport In-Charge</span>
            </div>
          </div>

          {onNavigateToTransport && (
            <div className="pt-1">
              <button
                type="button"
                onClick={onNavigateToTransport}
                className="w-full py-2 px-3 bg-slate-100 hover:bg-[#3c8dbc] hover:text-white text-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 border border-slate-200 transition-colors cursor-pointer"
              >
                <Bus className="w-3.5 h-3.5" />
                <span>Go to Transport Booking Portal ➔</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Outing / Gate Pass Applications Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Hostel Outing / Gate Pass History</h3>
          <span className="text-xs text-slate-500 font-mono">Biometric Turnstile Verified</span>
        </div>

        <div className="divide-y divide-slate-100">
          {passes.map((pass) => (
            <div key={pass.id} className="p-4 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-rose-900">{pass.id}</span>
                  <span className="font-semibold text-slate-800">{pass.purpose}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span>Out: <strong className="text-slate-700 font-mono">{pass.outDate}</strong></span>
                  <span>·</span>
                  <span>Expected In: <strong className="text-slate-700 font-mono">{pass.inDate}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{pass.status}</span>
                  </span>
                  <div className="text-[10px] text-slate-400 mt-0.5">By {pass.approvedBy}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Apply Outing Pass Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Apply Electronic Outing / Leave Pass</h3>
              <button
                onClick={() => setShowApplyModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleApplyPass} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Outing Type</label>
                <select
                  value={outingType}
                  onChange={(e) => setOutingType(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:border-rose-900 outline-none cursor-pointer"
                >
                  <option value="Day Out">Day Out</option>
                  <option value="Weekend Home Visit">Weekend Home Visit</option>
                  <option value="Emergency Leave">Emergency Leave</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Parent/Guardian</label>
                  <select
                    value={parentGuardian}
                    onChange={(e) => setParentGuardian(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:border-rose-900 outline-none cursor-pointer"
                  >
                    <option value="Mr. K. Brightson (+91 94432 18920)">Mr. K. Brightson (Primary)</option>
                    <option value="Mrs. B. Mary (+91 94432 18921)">Mrs. B. Mary (Secondary)</option>
                    <option value="Local Guardian (+91 94432 18925)">Local Guardian</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Relationship</label>
                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:border-rose-900 outline-none cursor-pointer"
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Guardian</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:border-rose-900 outline-none cursor-pointer"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Out Time</label>
                  <input
                    type="time"
                    value={outTime}
                    onChange={(e) => setOutTime(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:border-rose-900 outline-none cursor-pointer"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Expected In Time</label>
                  <input
                    type="time"
                    value={inTime}
                    onChange={(e) => setInTime(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:border-rose-900 outline-none cursor-pointer"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Reason / Details</label>
                <textarea
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Home visit with parent consent / Project material purchase"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-800/20 focus:outline-none"
                  rows={2}
                  required
                />
              </div>

              <div className="text-[11px] text-slate-500 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                SMS alert will be sent automatically to parent mobile (+91 94432 18920) upon gate exit.
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold text-white bg-rose-900 hover:bg-rose-950 rounded-lg shadow-xs"
                >
                  Submit for Proctor Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
