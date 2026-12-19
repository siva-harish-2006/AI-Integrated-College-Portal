import React, { useState } from 'react';
import {
  FileCheck2,
  Printer,
  Download,
  CheckCircle2,
  Plus,
  Send,
  UserCheck,
  MessageSquare,
  ShieldCheck,
  X
} from 'lucide-react';
import { StudentProfile, BonafideApplication } from '../types';
import { UniversityLogo } from './UniversityLogo';

interface StudentServicesViewProps {
  student: StudentProfile;
  initialApplications: BonafideApplication[];
}

export function StudentServicesView({ student, initialApplications }: StudentServicesViewProps) {
  const [applications, setApplications] = useState<BonafideApplication[]>(initialApplications);
  const [selectedPurpose, setSelectedPurpose] = useState('Passport Application at RPO');
  const [activeBonafideCert, setActiveBonafideCert] = useState<BonafideApplication | null>(null);
  const [grievanceText, setGrievanceText] = useState('');
  const [grievanceSuccess, setGrievanceSuccess] = useState(false);

  const handleGenerateBonafide = (e: React.FormEvent) => {
    e.preventDefault();
    const newCert: BonafideApplication = {
      id: 'BF-2026-' + Math.floor(100 + Math.random() * 900),
      purpose: selectedPurpose,
      appliedDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
      status: 'Issued',
      certificateNumber: 'KARE/CERT/2026/' + Math.floor(10000 + Math.random() * 90000)
    };

    setApplications([newCert, ...applications]);
    setActiveBonafideCert(newCert);
  };

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceText) return;
    setGrievanceSuccess(true);
    setGrievanceText('');
    setTimeout(() => setGrievanceSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <FileCheck2 className="w-4 h-4" />
              <span>Office of the Registrar & Student Welfare</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Certificates & Student Support Services
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Instant generation of digitally signed Bonafide Certificates, Letter of Recommendation (LOR) requests, proctor mentoring records, and student grievance redressal.
            </p>
          </div>
        </div>
      </div>

      {/* Two Columns: Generate Bonafide vs Proctor Record */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Bonafide Certificate Generator (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">
              Apply / Generate Electronic Bonafide Certificate
            </h3>
            <span className="text-xs text-rose-800 font-bold bg-rose-50 px-2 py-0.5 rounded">
              Instant PDF
            </span>
          </div>

          <form onSubmit={handleGenerateBonafide} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Purpose of Certificate:
              </label>
              <select
                value={selectedPurpose}
                onChange={(e) => setSelectedPurpose(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-800/20 focus:outline-none"
              >
                <option value="Passport Application / Police Verification at RPO">
                  Passport Application / Police Verification at RPO
                </option>
                <option value="Bank Education Loan Subsidy Scheme (Vidya Lakshmi)">
                  Bank Education Loan Subsidy Scheme (Vidya Lakshmi)
                </option>
                <option value="Summer Industrial Internship / In-Plant Training">
                  Summer Industrial Internship / In-Plant Training
                </option>
                <option value="State Govt / National Scholarship Verification">
                  State Govt / National Scholarship Verification
                </option>
                <option value="Foreign Visa / Higher Studies Application">
                  Foreign Visa / Higher Studies Application
                </option>
                <option value="Bus / Railway Concession Ticket Pass">
                  Bus / Railway Concession Ticket Pass
                </option>
              </select>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600">
              Certificate will automatically include your enrolled degree (<strong className="text-slate-800">{student.degree}</strong>), branch (<strong className="text-slate-800">{student.department}</strong>), registration number (<strong className="text-slate-800">{student.registerNumber}</strong>), and academic year.
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-rose-900 hover:bg-rose-950 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileCheck2 className="w-4 h-4 text-amber-300" />
              <span>GENERATE DIGITAL BONAFIDE CERTIFICATE</span>
            </button>
          </form>

          {/* Past Certificates Issued */}
          <div className="pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 mb-2">Issued Certificates History</h4>
            <div className="space-y-2">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{app.purpose}</div>
                    <div className="text-[11px] text-slate-500 font-mono">
                      Ref: {app.certificateNumber} · Issued on {app.appliedDate}
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveBonafideCert(app)}
                    className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded text-xs font-semibold text-rose-900 cursor-pointer shadow-2xs"
                  >
                    View / Print
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Proctor Record & Grievance (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Faculty Proctor Record */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-rose-800" />
                <h3 className="text-sm font-bold text-slate-900">Faculty Proctor Profile</h3>
              </div>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                Assigned Mentor
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-500 text-[11px]">Proctor Name:</span>
                <div className="font-bold text-slate-900">{student.proctorName}</div>
                <div className="text-slate-500 text-[11px]">{student.proctorDesignation}</div>
              </div>

              <div>
                <span className="text-slate-500 text-[11px]">Email:</span>
                <div className="font-mono text-rose-900">{student.proctorEmail}</div>
              </div>

              <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg text-[11px] text-rose-900 leading-relaxed">
                <strong>Latest Proctor Remark (28-Sep-2026):</strong> "Candidate has maintained good academic progress with CGPA 8.74. Advised to focus on Cryptography hours to ensure attendance crosses 80% before exam lock."
              </div>
            </div>
          </div>

          {/* Grievance & Feedback Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <MessageSquare className="w-4 h-4 text-rose-800" />
              <h3 className="text-sm font-bold text-slate-900">Student Grievance / Feedback</h3>
            </div>

            {grievanceSuccess ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Your grievance ticket has been registered with Dean Academics!</span>
              </div>
            ) : (
              <form onSubmit={handleGrievanceSubmit} className="space-y-2 text-xs">
                <p className="text-slate-500 text-[11px]">
                  Direct channel to Registrar & Dean Students Welfare for academic, hostel, or fee issues.
                </p>
                <textarea
                  value={grievanceText}
                  onChange={(e) => setGrievanceText(e.target.value)}
                  placeholder="Describe your issue or feedback in detail..."
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-rose-800/20 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Grievance Ticket</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Printable Bonafide Certificate Modal */}
      {activeBonafideCert && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl border border-slate-200 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 no-print">
              <span className="text-xs font-semibold text-slate-500">Digital Bonafide Certificate</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-1.5 bg-rose-900 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>Print Certificate</span>
                </button>
                <button
                  onClick={() => setActiveBonafideCert(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Official University Bonafide Certificate View */}
            <div className="border-4 border-double border-rose-950 p-8 rounded-xl bg-white space-y-6 text-slate-900 font-sans">
              <div className="text-center border-b-2 border-rose-950 pb-4 space-y-1">
                <div className="flex justify-center mb-2">
                  <UniversityLogo size="lg" />
                </div>
                <div className="text-xs font-bold text-slate-700">
                  (Deemed to be University Under Sec. 3 of UGC Act 1956)
                </div>
                <div className="text-xs text-slate-500">
                  Anand Nagar, Krishnankoil - 626126, Srivilliputtur, Tamil Nadu
                </div>
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-slate-600">
                <div>Ref: <strong className="text-slate-900">{activeBonafideCert.certificateNumber}</strong></div>
                <div>Date: <strong className="text-slate-900">{activeBonafideCert.appliedDate}</strong></div>
              </div>

              <div className="text-center py-2">
                <h2 className="text-lg font-bold uppercase tracking-widest font-cinzel underline text-rose-950">
                  BONAFIDE CERTIFICATE
                </h2>
              </div>

              <p className="text-sm text-slate-800 leading-loose text-justify indent-8">
                This is to certify that <strong className="uppercase">{student.name}</strong> (Register Number: <strong className="font-mono">{student.registerNumber}</strong>) is a bona fide regular student of this University, presently studying in the <strong className="uppercase">Semester {student.semester}</strong> of <strong className="uppercase">{student.degree} in {student.department}</strong> during the academic year <strong className="font-mono">{student.academicYear}</strong>.
              </p>

              <p className="text-sm text-slate-800 leading-relaxed text-justify">
                This certificate is issued on the candidate's request for the specific purpose of: <em>"{activeBonafideCert.purpose}"</em>.
              </p>

              <div className="pt-12 flex justify-between items-end text-xs">
                <div className="text-left font-mono text-[10px] text-slate-400">
                  <div>QR Code: Verified</div>
                  <div>SIS Digital Stamp</div>
                </div>

                <div className="text-center space-y-6">
                  <div className="font-cinzel font-bold text-rose-950 text-xs">REGISTRAR</div>
                  <div className="text-[10px] text-slate-500">Kalasalingam Academy of Research and Education</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
