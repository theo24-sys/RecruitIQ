import React, { useState } from "react";
import { Building2, Sparkles, ShieldCheck, Lock, Mail, Users, ArrowRight, Eye, EyeOff, FileText } from "lucide-react";
import { TenantConfig } from "../types";

interface BusinessAuthProps {
  onAuthSuccess: (tenant: TenantConfig) => void;
  onDemoBypass: () => void;
}

export default function BusinessAuth({ onAuthSuccess, onDemoBypass }: BusinessAuthProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  
  // Login States
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Registration States
  const [regName, setRegName] = useState("");
  const [regSlug, setRegSlug] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regError, setRegError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  // Success message state
  const [successMsg, setSuccessMsg] = useState("");

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    // Format on the fly to lowercase alphanumeric or hyphen
    const formatted = rawValue.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    setRegSlug(formatted);
  };

  const submitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    
    if (!loginIdentifier || !loginPassword) {
      setLoginError("Please provide both your slug/email and password.");
      return;
    }

    setIsLoggingIn(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: loginIdentifier,
          password: loginPassword,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Authentication failed. Please try again.");
      }

      setSuccessMsg(`Welcome back, ${data.tenant.name}!`);
      setTimeout(() => {
        onAuthSuccess(data.tenant);
      }, 800);
    } catch (err: any) {
      setLoginError(err.message || "Unable to contact auth servers.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const submitRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");

    if (!regName || !regSlug || !regEmail || !regPassword) {
      setRegError("Please fill out all mandatory fields.");
      return;
    }

    if (regPassword.length < 5) {
      setRegError("Password must be at least 5 alphanumeric characters.");
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError("Your passwords do not match. Please verify.");
      return;
    }

    setIsRegistering(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName,
          slug: regSlug,
          email: regEmail,
          password: regPassword,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to register corporate account.");
      }

      setSuccessMsg(`Account created! Welcoming ${data.tenant.name} onboard.`);
      setTimeout(() => {
        onAuthSuccess(data.tenant);
      }, 1000);
    } catch (err: any) {
      setRegError(err.message || "Registration error occurred.");
    } finally {
      setIsRegistering(false);
    }
  };

  const handleQuickLogin = (email: string, pass: string) => {
    setLoginIdentifier(email);
    setLoginPassword(pass);
    // Autofocus/simulate
    setLoginError("");
  };

  return (
    <div className="max-w-2xl mx-auto my-6 p-1 animate-fade-in" id="business-auth-vault">
      {/* Visual Header card */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl text-white p-6 md:p-8 shadow-md border border-indigo-800 space-y-4 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex items-center gap-1.5 w-max bg-indigo-850/60 border border-indigo-500/20 text-[10px] text-amber-400 px-3 py-1 rounded-full font-mono font-bold tracking-widest uppercase">
          <Sparkles size={11} className="animate-pulse" />
          B2B Recruitment Gateway
        </div>
        <div className="space-y-1">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight">RecruitIQ Enterprise Hub</h2>
          <p className="text-xs text-indigo-200/80 max-w-lg leading-relaxed">
            Eliminate traditional time-consuming candidate sourcing. Register your business to customize evaluation objectives, configure custom M-Pesa channels, and receive smart recruiter notifications compliant with ODPC parameters.
          </p>
        </div>
      </div>

      {/* Tabs list */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100 bg-slate-50/50 p-1">
          <button
            onClick={() => {
              setActiveTab("login");
              setLoginError("");
              setRegError("");
              setSuccessMsg("");
            }}
            className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold font-sans transition-all ${
              activeTab === "login"
                ? "bg-white text-indigo-700 shadow-xs border border-slate-200/50 font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🏢 Corporative Log In
          </button>
          <button
            onClick={() => {
              setActiveTab("register");
              setLoginError("");
              setRegError("");
              setSuccessMsg("");
            }}
            className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold font-sans transition-all ${
              activeTab === "register"
                ? "bg-white text-indigo-700 shadow-xs border border-slate-200/50 font-bold"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🚀 Register New Company
          </button>
        </div>

        {/* Global feedbacks alerts */}
        {successMsg && (
          <div className="bg-emerald-50 border-b border-emerald-100 p-4 text-emerald-800 text-xs font-medium flex items-center gap-2">
            <span className="p-1 bg-emerald-500/20 text-emerald-600 rounded">✓</span>
            {successMsg}
          </div>
        )}

        {/* Form Container */}
        <div className="p-6 md:p-8">
          {activeTab === "login" ? (
            <div className="space-y-6">
              {loginError && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 text-xs p-3.5 rounded-lg font-medium flex items-center gap-2">
                  <span className="p-1 bg-rose-500/15 text-rose-500 rounded font-bold">!</span>
                  {loginError}
                </div>
              )}

              <form onSubmit={submitLogin} className="space-y-4 font-sans">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                    Business Slug or Corporate Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      className="w-full text-xs border border-slate-200 rounded-lg pl-9 pr-3 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none"
                      placeholder="e.g. morggy-technologies or recruiting-team@morggy.co.ke"
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">Enter either your company slug prefix or registered compliance e-mail.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                    Security Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      className="w-full text-xs border border-slate-200 rounded-lg pl-9 pr-10 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none"
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-2 text-slate-400 hover:text-slate-600 focus:outline-none"
                    >
                      {showLoginPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full bg-indigo-650 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  {isLoggingIn ? "Authenticating security credentials..." : "Log in to Corporate Console"}
                  <ArrowRight size={13} />
                </button>
              </form>

              {/* Demo Mode / Shortcuts */}
              <div className="border-t border-slate-100 pt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Demo Quick Access</p>
                  <button
                    onClick={onDemoBypass}
                    className="text-[11px] text-indigo-600 hover:text-indigo-800 font-bold underline"
                  >
                    Bypass Login with Safari Tech Demo Account
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button
                    onClick={() => handleQuickLogin("recruiting-team@safaritech.co.ke", "admin")}
                    className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg p-3 text-left transition-all flex items-start gap-2.5"
                  >
                    <div className="p-1 px-1.5 text-[9px] font-bold bg-amber-500/10 text-amber-700 rounded select-none mt-0.5">Trial 1</div>
                    <div className="space-y-0.5">
                      <p className="text-[10.5px] font-bold text-slate-700 font-sans">Safari Tech Solutions</p>
                      <p className="text-[9.5px] font-mono text-slate-400">Email: recruiting-team@safaritech.co.ke</p>
                      <p className="text-[9.5px] font-semibold text-slate-400">Password: <span className="font-mono text-slate-500">admin</span></p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleQuickLogin("hrmanager@hustlercoop.co.ke", "admin")}
                    className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg p-3 text-left transition-all flex items-start gap-2.5"
                  >
                    <div className="p-1 px-1.5 text-[9px] font-bold bg-green-500/10 text-green-700 rounded select-none mt-0.5">Trial 2</div>
                    <div className="space-y-0.5">
                      <p className="text-[10.5px] font-bold text-slate-700 font-sans">Hustler Agro-Cooperative</p>
                      <p className="text-[9.5px] font-mono text-slate-400">Email: hrmanager@hustlercoop.co.ke</p>
                      <p className="text-[9.5px] font-semibold text-slate-400">Password: <span className="font-mono text-slate-500">admin</span></p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {regError && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 text-xs p-3.5 rounded-lg font-medium flex items-center gap-2">
                  <span className="p-1 bg-rose-500/15 text-rose-500 rounded font-bold">!</span>
                  {regError}
                </div>
              )}

              <form onSubmit={submitRegister} className="space-y-4 font-sans">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                      Corporate Name
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                      <input
                        type="text"
                        className="w-full text-xs border border-slate-200 rounded-lg pl-9 pr-3 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none"
                        placeholder="e.g. Nairobi Logistics Ltd"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                      Unique Business URL Slug
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-[10px] font-mono font-bold text-indigo-400 select-none">/</span>
                      <input
                        type="text"
                        className="w-full text-xs border border-slate-200 rounded-lg pl-6 pr-3 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none font-mono"
                        placeholder="nairobi-logistics"
                        value={regSlug}
                        onChange={handleSlugChange}
                      />
                    </div>
                    {regSlug && (
                      <p className="text-[9px] text-indigo-600 font-mono tracking-tight">Your tenant link: /career/{regSlug}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                    Corporate Compliance E-mail
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                    <input
                      type="email"
                      className="w-full text-xs border border-slate-200 rounded-lg pl-9 pr-3 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none"
                      placeholder="e.g. hrmanager@nairobilogistics.co.ke"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">Official email required for dispatching automated recruitment alerts and billing invoices.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                      Choose Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                      <input
                        type={showRegPassword ? "text" : "password"}
                        className="w-full text-xs border border-slate-200 rounded-lg pl-9 pr-10 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none"
                        placeholder="••••••••"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-3 top-2 text-slate-400 hover:text-slate-600 focus:outline-none font-mono"
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider font-mono">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
                      <input
                        type="password"
                        className="w-full text-xs border border-slate-200 rounded-lg pl-9 pr-3 py-2 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-none"
                        placeholder="••••••••"
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full bg-indigo-650 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-lg text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  {isRegistering ? "Registering company in Nairobi node..." : "Create Corporate Account & Log In"}
                  <ArrowRight size={13} />
                </button>
              </form>

              <div className="border-t border-slate-100 pt-4 flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="text-emerald-500 flex-shrink-0" size={15} />
                <span>By opening a business workspace your data complies with Section 35 audit logs automatically.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
