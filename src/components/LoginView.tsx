import React, { useState } from 'react';
import { UniversityLogo } from './UniversityLogo';
import { UserRole } from '../types';
import loginStudentsPhoto from '../assets/images/kare_sis_login_students_1791210169033.jpg';

interface LoginViewProps {
  onLoginSuccess: (role: UserRole) => void;
}

export function LoginView({ onLoginSuccess }: LoginViewProps) {
  // Pre-filled with the exact values from screenshot 1 for instant sign-in or manual typing
  const [identifier, setIdentifier] = useState('99240040820');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedId = identifier.trim();
    const trimmedPass = password.trim();

    if (!trimmedId) {
      setErrorMessage('Please enter your Register Number / ID.');
      return;
    }

    if (!trimmedPass) {
      setErrorMessage('Please enter your password.');
      return;
    }

    // Role detection & verification
    const idLower = trimmedId.toLowerCase();
    const isTeacher =
      idLower === 'teacher' ||
      idLower === 'faculty' ||
      idLower === 'prof' ||
      idLower === 'reshni' ||
      idLower.startsWith('fac') ||
      idLower.startsWith('tch') ||
      idLower.startsWith('prof') ||
      idLower.startsWith('staff') ||
      idLower.startsWith('emp') ||
      idLower.includes('teacher') ||
      idLower.includes('faculty') ||
      idLower.includes('kare-fac');

    if (isTeacher) {
      onLoginSuccess('faculty');
      return;
    }

    if (idLower === 'kare-auth-001' || idLower.includes('authorizer')) {
      onLoginSuccess('authorizer');
      return;
    }

    // Default to student (e.g. 99240040820)
    onLoginSuccess('student');
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-white selection:bg-[#138496] selection:text-white">
      {/* Left 50% Column: College Students Image with KARE Seal at Top-Left (Exact Match to Screenshot 1) */}
      <div className="w-full md:w-1/2 h-72 md:h-screen relative overflow-hidden bg-slate-900 shrink-0">
        <img
          src={loginStudentsPhoto}
          alt="Kalasalingam University Students"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />

        {/* Top-Left University Circular Seal Overlay */}
        <div className="absolute top-6 left-6 z-20">
          <UniversityLogo size="xl" />
        </div>
      </div>

      {/* Right 50% Column: Pure White Login Form Area (Exact Match to Screenshot 1) */}
      <div className="w-full md:w-1/2 min-h-[500px] md:h-screen flex flex-col justify-between p-8 sm:p-12 lg:p-20 bg-white">
        {/* Top Spacer */}
        <div className="hidden md:block"></div>

        {/* Center Login Form */}
        <div className="max-w-md w-full mx-auto my-auto space-y-8">
          <div>
            <h1 className="text-3xl sm:text-4xl text-[#333e48] font-normal tracking-tight font-sans">
              Login - SIS
            </h1>
            <p className="text-sm text-[#77838f] mt-1.5 font-sans">
              Student Information System - KARE &bull; Frontend UI/UX Prototype
            </p>
          </div>

          {errorMessage && (
            <div className="p-2.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-6">
            {/* Two Underline Inputs Side-by-Side as in Screenshot 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {/* Register Number / Identifier */}
              <div className="relative">
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="99240040820"
                  className="w-full border-0 border-b border-slate-300 focus:border-[#138496] bg-transparent pb-1.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-colors font-sans"
                  required
                />
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full border-0 border-b border-slate-300 focus:border-[#138496] bg-transparent pb-1.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition-colors font-sans"
                  required
                />
              </div>
            </div>

            {/* Checkbox and Sign In Button Row */}
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[#77838f]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 text-[#138496] border-slate-300 rounded focus:ring-0 cursor-pointer accent-[#138496]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="submit"
                className="bg-[#17a2b8] hover:bg-[#138496] text-white text-xs font-bold uppercase tracking-wider px-6 py-2 rounded-xs shadow-2xs transition-colors cursor-pointer"
              >
                SIGN IN
              </button>
            </div>

            {/* Quick Helper for Student vs Teacher */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="text-slate-400">Quick fill demo:</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIdentifier('99240040820');
                    setPassword('password123');
                  }}
                  className="text-[#17a2b8] hover:underline font-medium cursor-pointer"
                >
                  Student (99240040820)
                </button>
                <span className="text-slate-300">&bull;</span>
                <button
                  type="button"
                  onClick={() => {
                    setIdentifier('KARE-FAC-0492');
                    setPassword('faculty@2026');
                  }}
                  className="text-[#17a2b8] hover:underline font-medium cursor-pointer"
                >
                  Teacher (teacher / KARE-FAC-0492)
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Bottom Footer Row with Social Links & Copyright (Exact match to Screenshot 1) */}
        <div className="pt-8 flex items-center justify-between text-xs text-[#8c98a4] border-t md:border-t-0 border-slate-100">
          <div className="flex items-center gap-4 text-[#8c98a4]">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-slate-600 transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.688 5H18V0h-3.808C10.597 0 9 1.583 9 4.615V8z" />
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-slate-600 transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.555-2.005.959-3.127 1.184-.896-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.18 1.394 4.768 2.209 7.557 2.209 9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63.961-.689 1.8-1.56 2.46-2.548l-.047-.02z" />
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-slate-600 transition-colors">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>

          <div className="text-[11px] text-[#8c98a4] font-sans">
            Copyright © SDT-KARE
          </div>
        </div>
      </div>
    </div>
  );
}
