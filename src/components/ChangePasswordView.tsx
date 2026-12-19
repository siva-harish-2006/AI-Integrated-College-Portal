import { useState } from 'react';
import { Lock, CheckCircle2, Eye, EyeOff, Check, X as XIcon } from 'lucide-react';

export function ChangePasswordView() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const hasMinLength = newPassword.length >= 8;
  const hasUppercase = /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSpecial = /[^A-Za-z0-9]/.test(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasMinLength) {
      setStatus({ type: 'error', message: 'New password must be at least 8 characters in length.' });
      return;
    }
    if (!hasUppercase || !hasNumber) {
      setStatus({ type: 'error', message: 'New password must contain at least 1 uppercase letter and 1 numeric digit.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'New password and confirmation do not match.' });
      return;
    }

    setStatus({ type: 'success', message: 'Password has been updated successfully for your SIS account.' });
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs">
      <div className="max-w-xl mx-auto bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="bg-[#3c8dbc] text-white px-4 py-2 font-medium text-sm flex items-center gap-2">
          <Lock className="w-4 h-4" />
          <span>Change SIS Password</span>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {status && (
            <div
              className={`p-3 rounded-[2px] text-xs flex items-center gap-2 ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {status.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              <span>{status.message}</span>
            </div>
          )}

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Current Password</label>
            <div className="relative">
              <input
                type={showOld ? 'text' : 'password'}
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className="w-full border border-slate-300 pl-3 pr-9 py-2 rounded-[2px] text-xs outline-none focus:border-[#3c8dbc]"
                required
              />
              <button
                type="button"
                onClick={() => setShowOld(!showOld)}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                title={showOld ? 'Hide password' : 'Show password'}
              >
                {showOld ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">New Password</label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border border-slate-300 pl-3 pr-9 py-2 rounded-[2px] text-xs outline-none focus:border-[#3c8dbc]"
                required
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                title={showNew ? 'Hide password' : 'Show password'}
              >
                {showNew ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Password Policy Checkboxes */}
            <div className="mt-2.5 p-2.5 bg-slate-50 border border-slate-200 rounded-[2px] space-y-1 text-[11px]">
              <div className="font-semibold text-slate-700 mb-1">Password Security Criteria:</div>
              <div className={`flex items-center gap-1.5 ${hasMinLength ? 'text-emerald-700 font-medium' : 'text-slate-500'}`}>
                {hasMinLength ? <Check className="w-3 h-3 text-emerald-600 stroke-[3]" /> : <XIcon className="w-3 h-3 text-slate-400" />}
                <span>Minimum 8 characters length</span>
              </div>
              <div className={`flex items-center gap-1.5 ${hasUppercase ? 'text-emerald-700 font-medium' : 'text-slate-500'}`}>
                {hasUppercase ? <Check className="w-3 h-3 text-emerald-600 stroke-[3]" /> : <XIcon className="w-3 h-3 text-slate-400" />}
                <span>At least one uppercase letter (A-Z)</span>
              </div>
              <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-emerald-700 font-medium' : 'text-slate-500'}`}>
                {hasNumber ? <Check className="w-3 h-3 text-emerald-600 stroke-[3]" /> : <XIcon className="w-3 h-3 text-slate-400" />}
                <span>At least one numeric digit (0-9)</span>
              </div>
              <div className={`flex items-center gap-1.5 ${hasSpecial ? 'text-emerald-700 font-medium' : 'text-slate-500'}`}>
                {hasSpecial ? <Check className="w-3 h-3 text-emerald-600 stroke-[3]" /> : <XIcon className="w-3 h-3 text-slate-400" />}
                <span>At least one special symbol (!@#$%^&*)</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Confirm New Password</label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-slate-300 pl-3 pr-9 py-2 rounded-[2px] text-xs outline-none focus:border-[#3c8dbc]"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                title={showConfirm ? 'Hide password' : 'Show password'}
              >
                {showConfirm ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
            {confirmPassword.length > 0 && (
              <div className={`mt-1 text-[11px] font-medium ${passwordsMatch ? 'text-emerald-700' : 'text-rose-600'}`}>
                {passwordsMatch ? '✓ Passwords match' : '✗ Passwords do not match'}
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-5 py-2 bg-[#337ab7] hover:bg-[#286090] text-white text-xs font-bold rounded-[3px] shadow-2xs cursor-pointer transition-colors"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
