/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, ArrowRight, Check, AlertCircle } from "lucide-react";

interface GoogleSignInProps {
  onSignInSuccess: (email: string, userName: string) => void;
}

export default function GoogleSignIn({ onSignInSuccess }: GoogleSignInProps) {
  const [step, setStep] = useState<"choose-account" | "enter-password" | "manual-email">("choose-account");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Prepopulate with user context from metadata for quick, beautiful login!
  const defaultUser = {
    email: "niranjanravi158@gmail.com",
    name: "Niranjan Ravi",
    initials: "NR"
  };

  const handleNextStep = (emailToUse: string) => {
    if (!emailToUse || !emailToUse.includes("@")) {
      setErrorMessage("Enter a valid email address");
      return;
    }
    setErrorMessage("");
    setEmailInput(emailToUse);
    setStep("enter-password");
  };

  const handleSubmitPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.length < 4) {
      setErrorMessage("Enter your password (at least 4 characters)");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    setTimeout(() => {
      setLoading(false);
      // Determine user normal display name from email
      let displayName = defaultUser.name;
      if (emailInput !== defaultUser.email) {
        const parts = emailInput.split("@")[0];
        displayName = parts.split(/[._-]/).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
      }
      onSignInSuccess(emailInput, displayName);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1b3b1e] via-[#2d5c31] to-[#122614] flex flex-col items-center justify-center p-4 selection:bg-[#c2e7ff] relative overflow-hidden">
      
      {/* Decorative Lively Greenery Backdrop & Sunbeams */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
        {/* Soft yellow diagonal sunbeam filter */}
        <div className="absolute -top-1/3 -left-1/4 w-[160%] h-[160%] bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.15),transparent_45%)] rotate-12" />
        
        {/* Soft floating dynamic green forest blur elements */}
        <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl animate-pulse duration-10000" />
        <div className="absolute bottom-20 left-12 w-[450px] h-[450px] rounded-full bg-[#a8d5ba]/10 blur-3xl" />
        
        {/* Abstract botanical leaf vectors placed artistically */}
        <svg className="absolute top-[5%] left-[5%] w-48 h-48 text-[#a8d5ba]/10" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 0C50 0 85 30 85 65C85 84.3 69.3 100 50 100C30.7 100 15 84.3 15 65C15 30 50 0 50 0Z" />
        </svg>
        <svg className="absolute bottom-[8%] right-[5%] w-72 h-72 text-emerald-800/20 rotate-45" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 0C50 0 85 30 85 65C85 84.3 69.3 100 50 100C30.7 100 15 84.3 15 65C15 30 50 0 50 0Z" />
        </svg>
      </div>

      {/* Outer Chrome OS-like container card simulation - Glassmorphic for organic richness */}
      <div className="w-full max-w-[450px] bg-white/95 backdrop-blur-xl rounded-3xl border border-white/20 shadow-[0_20px_50px_rgba(11,36,15,0.3)] px-6 py-10 sm:p-11 flex flex-col justify-between relative overflow-hidden z-10">
        
        {/* Colorful top-bar transition theme indicators for high polish */}
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1 bg-[#1a73e8]" />
          <div className="flex-1 bg-[#ea4335]" />
          <div className="flex-1 bg-[#fbbc05]" />
          <div className="flex-1 bg-[#34a853]" />
        </div>

        <div>
          {/* Official Google Brand Identifier SVG Vector */}
          <div className="flex justify-center mb-6">
            <svg className="w-12 h-12" viewBox="0 0 24 24" aria-hidden="true" id="google-logo">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.85h.81z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l2.85 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 id="signin-title" className="text-2xl font-sans text-[#1f1f1f] tracking-tight font-normal">
              Sign in
            </h1>
            <p className="text-sm mt-2 text-[#444746] flex items-center justify-center gap-1">
              to continue to <strong className="text-emerald-700 font-semibold">Google Eco</strong>
            </p>
          </div>

          {/* Errrors */}
          {errorMessage && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5 text-red-700 text-xs animate-shake">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: Choose Account Selection */}
          {step === "choose-account" && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#444746] mb-1 font-sans">
                Choose an account to proceed
              </p>

              {/* Primary Prepopulated User Context Card */}
              <button
                type="button"
                id="btn-default-google-account"
                onClick={() => handleNextStep(defaultUser.email)}
                className="w-full flex items-center justify-between p-3.5 bg-gray-50 hover:bg-gray-100 rounded-2xl border border-gray-200 transition-all cursor-pointer text-left group"
                aria-label={`Login as ${defaultUser.name} with email ${defaultUser.email}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#1a73e8] text-white flex items-center justify-center font-bold text-sm tracking-wide shrink-0">
                    {defaultUser.initials}
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-sm text-[#1f1f1f] block truncate group-hover:text-[#1a73e8]">
                      {defaultUser.name}
                    </span>
                    <span className="text-xs text-[#5f6368] block truncate font-mono">
                      {defaultUser.email}
                    </span>
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-[#1a73e8] transition-colors shrink-0">
                  <span className="w-2.5 h-2.5 bg-transparent group-hover:bg-[#1a73e8] rounded-full transition-all" />
                </div>
              </button>

              {/* Alternative Account Button */}
              <button
                type="button"
                id="btn-use-another-account"
                onClick={() => setStep("manual-email")}
                className="w-full flex items-center gap-3 p-3.5 bg-white hover:bg-[#f8fafd] rounded-2xl border border-gray-200 border-dashed transition-all cursor-pointer text-left font-semibold text-[#1a73e8] text-xs"
              >
                <span className="w-8 h-8 rounded-full bg-blue-50 text-[#1a73e8] flex items-center justify-center font-bold font-mono">
                  +
                </span>
                <span>Use another Google account</span>
              </button>

              <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className="text-[#5f6368]">Not you?</span>
                <button
                  onClick={() => setStep("manual-email")}
                  className="text-[#1a73e8] font-bold hover:underline"
                >
                  Switch account
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Manual Email input */}
          {step === "manual-email" && (
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  id="google-email-input"
                  name="email"
                  required
                  placeholder="Email or phone"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleNextStep(emailInput)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-sm text-[#1f1f1f] focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-all bg-white font-mono"
                  aria-label="Email address or phone number"
                />
              </div>

              <div className="flex justify-between items-center text-xs text-[#1a73e8] font-semibold">
                <button
                  type="button"
                  onClick={() => setErrorMessage("In AI Studio developer mode, input your standard gmail")}
                  className="hover:underline"
                >
                  Forgot email?
                </button>
              </div>

              <p className="text-xs text-[#5f6368] leading-relaxed">
                Not your computer? Use Guest mode to sign in privately.{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setEmailInput("guest@gmail.com");
                  }}
                  className="text-[#1a73e8] font-bold hover:underline"
                >
                  Learn more
                </a>
              </p>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep("choose-account")}
                  className="text-xs text-gray-500 hover:text-gray-700 hover:underline py-2"
                >
                  ← Go back
                </button>

                <button
                  type="button"
                  id="btn-manual-email-next"
                  onClick={() => handleNextStep(emailInput)}
                  className="px-6 py-2.5 bg-[#1a73e8] text-white rounded-xl text-xs font-bold hover:bg-[#1557b0] transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Enter Password secure entry */}
          {step === "enter-password" && (
            <form onSubmit={handleSubmitPassword} className="space-y-4">
              {/* Profile banner on top */}
              <div className="flex items-center gap-2.5 p-2 bg-[#f8fafd] rounded-2xl border border-[#c2e7ff]/40 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#1a73e8] text-white flex items-center justify-center font-bold text-xs">
                  {emailInput === defaultUser.email ? defaultUser.initials : "U"}
                </div>
                <div className="min-w-0 pr-2">
                  <span className="text-xs text-gray-800 font-bold block truncate">
                    {emailInput === defaultUser.email ? defaultUser.name : "New User"}
                  </span>
                  <span className="text-[10px] text-gray-500 block truncate font-mono">
                    {emailInput}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep("choose-account");
                    setPasswordInput("");
                  }}
                  className="ml-auto text-[10px] text-[#1a73e8] font-bold hover:underline"
                >
                  Change
                </button>
              </div>

              <div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="google-password-input"
                  name="password"
                  required
                  placeholder="Enter your password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3.5 text-sm text-[#1f1f1f] focus:outline-none focus:border-[#1a73e8] focus:ring-1 focus:ring-[#1a73e8] transition-all bg-white"
                  aria-label="Enter your password"
                  autoFocus
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="show-pass-checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  className="w-4 h-4 rounded border-gray-300 text-[#1a73e8] focus:ring-[#1a73e8] cursor-pointer"
                />
                <label htmlFor="show-pass-checkbox" className="text-xs text-[#444746] cursor-pointer select-none">
                  Show password
                </label>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep("choose-account")}
                  className="text-xs text-[#1a73e8] font-bold hover:underline"
                >
                  Forgot password?
                </button>

                <button
                  type="submit"
                  id="btn-password-next"
                  disabled={loading}
                  className="px-6 py-2.5 bg-[#1a73e8] hover:bg-[#1557b0] transition-colors text-white font-bold rounded-xl text-xs cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>

        {/* Outer footer links matching official Google guidelines */}
        <div className="mt-10 pt-4 border-t border-gray-100 flex flex-wrap justify-between items-center text-xs text-[#5f6368] gap-4">
          <div className="relative">
            <select
              aria-label="Change language selection"
              className="bg-transparent text-gray-600 hover:text-gray-800 focus:outline-none cursor-pointer pr-1 font-semibold"
              defaultValue="en-US"
            >
              <option value="en-US">English (United States)</option>
              <option value="en-GB">English (United Kingdom)</option>
              <option value="fr-FR">Français</option>
              <option value="es-ES">Español</option>
            </select>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-semibold">
            <a href="https://support.google.com/accounts" target="_blank" rel="noreferrer" className="hover:text-gray-800 hover:underline">
              Help
            </a>
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="hover:text-gray-800 hover:underline">
              Privacy
            </a>
            <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="hover:text-gray-800 hover:underline">
              Terms
            </a>
          </div>
        </div>

      </div>

      {/* Subtle bottom environmental watermark */}
      <div className="mt-6 flex items-center gap-1.5 text-xs text-gray-500 font-sans tracking-wide">
        <Sparkles className="w-3.5 h-3.5 text-[#34A853] animate-pulse" />
        <span>Securely sandbox-integrated with Chrome & Google Cloud Workspace</span>
      </div>
    </div>
  );
}
