import { useState } from 'react';
import { X, User, Phone, CheckCircle2, Edit3 } from 'lucide-react';
import { StudentProfile } from '../types';
import studentAvatarPhoto from '../assets/images/student_id_avatar_1791207640198.jpg';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile;
}

export function StudentProfileModal({ isOpen, onClose, student }: StudentProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [bloodGroup, setBloodGroup] = useState(student.bloodGroup);
  const [stateDomicile, setStateDomicile] = useState('Tamil Nadu');
  const [residenceType, setResidenceType] = useState<'Hosteller' | 'Day Scholar'>('Hosteller');
  const [guardianRelationship, setGuardianRelationship] = useState('Father');
  const [mobilePhone, setMobilePhone] = useState(student.phone);
  const [parentPhone, setParentPhone] = useState(student.parentPhone);
  const [address, setAddress] = useState(student.address);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setIsEditing(false);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-rose-800" />
            <h3 className="text-base font-bold text-slate-900 font-cinzel">
              Student Master Bio-Data &amp; Profile
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {saveSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Profile information updated and synced for the current session.</span>
          </div>
        )}

        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-20 h-24 rounded-lg overflow-hidden border border-slate-300 shadow-2xs shrink-0 bg-slate-200">
              <img
                src={studentAvatarPhoto}
                alt={student.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="text-center sm:text-left space-y-1">
              <h4 className="text-lg font-bold text-slate-900">{student.name}</h4>
              <div className="font-mono text-xs font-bold text-rose-900">
                Reg No: {student.registerNumber} · Roll No: {student.rollNumber}
              </div>
              <p className="text-xs text-slate-600">
                {student.degree} in {student.department}
              </p>
              <div className="text-[11px] text-slate-500">
                Semester {student.semester}, Section {student.section} · {student.academicYear}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors shrink-0"
          >
            <Edit3 className="w-3.5 h-3.5 text-rose-800" />
            <span>{isEditing ? 'View Mode' : 'Edit Contact Info'}</span>
          </button>
        </div>

        {/* National Education Identifiers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg">
            <span className="text-slate-500 text-[11px]">Academic Bank of Credits (ABC ID):</span>
            <div className="font-mono font-bold text-slate-900 mt-0.5">{student.abcId}</div>
          </div>

          <div className="p-3 bg-rose-50/60 border border-rose-200 rounded-lg">
            <span className="text-slate-500 text-[11px]">Automated Permanent Academic Account (APAAR ID):</span>
            <div className="font-mono font-bold text-rose-950 mt-0.5">{student.apaarId}</div>
          </div>
        </div>

        {/* View / Edit Mode */}
        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4 text-xs font-sans">
            <div className="border-b border-slate-100 pb-2">
              <h5 className="font-bold text-slate-900 text-xs">Update Contact &amp; Health Details</h5>
              <p className="text-[11px] text-slate-500">Select proper options to update your permanent university records.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Blood Group</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-rose-900 cursor-pointer"
                >
                  {['O+', 'A+', 'B+', 'AB+', 'O-', 'A-', 'B-', 'AB-'].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">State / Domicile</label>
                <select
                  value={stateDomicile}
                  onChange={(e) => setStateDomicile(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-rose-900 cursor-pointer"
                >
                  {['Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Karnataka', 'Telangana', 'Maharashtra', 'Other'].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Residential Status</label>
                <div className="flex gap-4 pt-1">
                  {(['Hosteller', 'Day Scholar'] as const).map((type) => (
                    <label key={type} className="flex items-center gap-1.5 cursor-pointer text-slate-700">
                      <input
                        type="radio"
                        name="residenceType"
                        value={type}
                        checked={residenceType === type}
                        onChange={() => setResidenceType(type)}
                        className="text-rose-900 focus:ring-0 cursor-pointer"
                      />
                      <span>{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Primary Guardian Relationship</label>
                <select
                  value={guardianRelationship}
                  onChange={(e) => setGuardianRelationship(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-rose-900 cursor-pointer"
                >
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Guardian">Local Guardian</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Student Mobile Number</label>
                <input
                  type="tel"
                  value={mobilePhone}
                  onChange={(e) => setMobilePhone(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-mono outline-none focus:border-rose-900"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Parent Contact Number</label>
                <input
                  type="tel"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-mono outline-none focus:border-rose-900"
                  required
                />
              </div>

              <div className="col-span-1 sm:col-span-2">
                <label className="block text-slate-700 font-semibold mb-1">Residential Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-rose-900"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-rose-900 hover:bg-rose-950 text-white rounded-lg text-xs font-bold cursor-pointer shadow-xs"
              >
                Save Details
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-3">
                <h5 className="font-bold text-slate-900 pb-1 border-b border-slate-100 uppercase text-[11px] tracking-wider">
                  Personal Information
                </h5>
                <div>
                  <span className="text-slate-500">Date of Birth:</span>
                  <div className="font-semibold text-slate-800">{student.dateOfBirth}</div>
                </div>
                <div>
                  <span className="text-slate-500">Blood Group:</span>
                  <div className="font-semibold text-rose-800">{bloodGroup}</div>
                </div>
                <div>
                  <span className="text-slate-500">State / Domicile:</span>
                  <div className="font-semibold text-slate-800">{stateDomicile}</div>
                </div>
                <div>
                  <span className="text-slate-500">Residential Status:</span>
                  <div className="font-semibold text-slate-800">{residenceType}</div>
                </div>
                <div>
                  <span className="text-slate-500">Student Email:</span>
                  <div className="font-mono text-slate-800">{student.email}</div>
                </div>
                <div>
                  <span className="text-slate-500">Mobile Phone:</span>
                  <div className="font-mono text-slate-800">{mobilePhone}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-bold text-slate-900 pb-1 border-b border-slate-100 uppercase text-[11px] tracking-wider">
                  Guardian &amp; Faculty Mentor
                </h5>
                <div>
                  <span className="text-slate-500">Father&apos;s Name:</span>
                  <div className="font-semibold text-slate-800">{student.fatherName}</div>
                </div>
                <div>
                  <span className="text-slate-500">Mother&apos;s Name:</span>
                  <div className="font-semibold text-slate-800">{student.motherName}</div>
                </div>
                <div>
                  <span className="text-slate-500">Parent Relationship / Phone:</span>
                  <div className="font-mono text-slate-800">{guardianRelationship} · {parentPhone}</div>
                </div>
                <div>
                  <span className="text-slate-500">Assigned Proctor:</span>
                  <div className="font-semibold text-slate-800">{student.proctorName}</div>
                  <div className="text-[11px] text-slate-500 font-mono">{student.proctorEmail}</div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="pt-2 border-t border-slate-100 text-xs">
              <span className="text-slate-500">Permanent Residential Address:</span>
              <p className="font-medium text-slate-800 mt-0.5 leading-relaxed">{address}</p>
            </div>
          </>
        )}

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
