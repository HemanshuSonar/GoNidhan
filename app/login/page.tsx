"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Role = "farmer" | "vet" | "milk_center" | "admin";
type Lang = "English" | "Hindi" | "Marathi" | "Gujarati" | "Punjabi";

export default function Login() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<Role>("farmer");
  const [useEmail, setUseEmail] = useState(false);
  const [language, setLanguage] = useState<Lang>("English");
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect based on role
    if (selectedRole === "farmer") {
      router.push("/farmer");
    } else if (selectedRole === "vet") {
      router.push("/triage");
    } else if (selectedRole === "admin") {
      router.push("/cooperative-analytics");
    } else {
      router.push("/farmer");
    }
  };

  const roles = [
    { id: "farmer" as Role, title: "Farmer / Dairy Owner", desc: "Manage herd health & daily logs", icon: "agriculture" },
    { id: "vet" as Role, title: "Field Veterinarian", desc: "Review alerts & submit diagnostics", icon: "medical_services" },
    { id: "milk_center" as Role, title: "Milk Collection Center", desc: "Log daily yields & quality metrics", icon: "water_drop" },
    { id: "admin" as Role, title: "State / Coop Admin", desc: "Regional analytics & governance", icon: "admin_panel_settings" },
  ];

  const languages: Lang[] = ["English", "Hindi", "Marathi", "Gujarati", "Punjabi"];

  return (
    <div className="bg-[#F8FAFC] text-on-surface min-h-screen flex flex-col font-body-md">
      {/* Top Header */}
      <header className="bg-surface docked w-full px-margin-mobile md:px-margin-desktop py-md border-b border-outline-variant/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-headline-md font-headline-md font-bold text-primary">
            GoNidhan
          </Link>
          <div className="relative">
          <button
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            className="flex items-center gap-sm text-on-surface-variant hover:text-primary-container transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined">language</span>
            <span className="font-label-md text-label-md hidden sm:inline">{language}</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
          
          {/* Language Dropdown */}
            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-surface-container-lowest rounded-md shadow-lg py-1 z-10 border border-outline-variant animate-fade-in">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setLangDropdownOpen(false);
                    }}
                    className="w-full text-left block px-4 py-2 text-sm text-on-surface hover:bg-surface-container-low font-label-md transition-colors"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto flex w-full max-w-6xl flex-grow flex-col items-center justify-center px-margin-mobile py-xl md:px-margin-desktop">
        
        {/* Branding Section */}
        <div className="mb-xl text-center">
          <svg className="w-16 h-16 text-primary mx-auto mb-md" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" fillOpacity="0.1" />
            <path d="M12 4V20M4 12H20M12 12L17 7M12 12L7 17M12 12L7 7M12 12L17 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <h1 className="text-headline-lg font-headline-lg text-on-surface font-bold">Secure Access</h1>
          <p className="text-body-md font-body-md text-on-surface-variant mt-sm">National Bovine Predictive Health Platform</p>
        </div>

        {/* Role Selection */}
        <div className="mb-lg w-full max-w-4xl">
          <p className="mb-md text-center font-label-md text-label-md text-on-surface-variant">Select your role to continue</p>
          <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`relative bg-surface-container-lowest border rounded-lg p-md text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary flex items-start gap-md ${
                  selectedRole === role.id
                    ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                    : "border-outline-variant hover:border-outline"
                }`}
              >
                <div className={`p-sm rounded-full ${selectedRole === role.id ? "bg-primary/10 text-primary" : "bg-surface-container text-secondary"}`}>
                  <span className="material-symbols-outlined">{role.icon}</span>
                </div>
                <div className="flex-grow">
                  <h3 className="font-headline-md text-headline-md text-on-surface text-base font-semibold">{role.title}</h3>
                  <p className="font-label-sm text-label-sm text-on-surface-variant mt-xs">{role.desc}</p>
                </div>
                {selectedRole === role.id && (
                  <span className="material-symbols-outlined text-primary absolute top-md right-md">check_circle</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Authentication Card */}
        <div className="relative w-full max-w-[440px] overflow-hidden rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-xl shadow-[0_8px_16px_rgba(14,124,123,0.05)]">
          {/* Decorative accent bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
          
          <form onSubmit={handleLogin} className="space-y-lg">
            {!useEmail ? (
              /* OTP Login Section */
              <div className="space-y-md">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="mobile-number">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-sm text-on-surface-variant font-body-md">+91</span>
                    <input
                      className="block w-full pl-12 pr-sm py-sm border border-outline-variant rounded-md text-on-surface bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow font-body-md placeholder:text-outline"
                      id="mobile-number"
                      type="tel"
                      pattern="[0-9]{10}"
                      placeholder="10-digit number"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary text-white font-label-md text-label-md py-sm px-md rounded-md hover:bg-primary-container transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary h-12 flex justify-center items-center gap-sm font-semibold cursor-pointer active:scale-95 duration-100"
                >
                  <span>Get Secure OTP</span>
                  <span className="material-symbols-outlined text-sm">lock_open</span>
                </button>
              </div>
            ) : (
              /* Email Login Section */
              <div className="space-y-md animate-fade-in">
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="email">
                    Official Email
                  </label>
                  <input
                    className="block w-full px-sm py-sm border border-outline-variant rounded-md text-on-surface bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow font-body-md placeholder:text-outline"
                    id="email"
                    type="email"
                    placeholder="user@coop.gov.in"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-on-surface mb-xs" htmlFor="password">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      className="block w-full px-sm py-sm border border-outline-variant rounded-md text-on-surface bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow font-body-md placeholder:text-outline"
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="flex justify-between items-center mt-sm">
                  <label className="flex items-center gap-xs cursor-pointer">
                    <input className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4" type="checkbox" />
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Remember me</span>
                  </label>
                  <a className="font-label-sm text-label-sm text-primary hover:underline" href="#">Forgot Password?</a>
                </div>
                
                <button
                  type="submit"
                  className="w-full mt-md border border-primary text-primary font-label-md text-label-md py-sm px-md rounded-md hover:bg-primary/5 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary h-12 font-semibold cursor-pointer active:scale-95 duration-100"
                >
                  Sign In with Email
                </button>
              </div>
            )}
          </form>

          {/* Divider */}
          <div className="my-lg flex items-center">
            <div className="flex-grow border-t border-outline-variant"></div>
            <span className="px-sm text-on-surface-variant font-label-sm text-label-sm">OR</span>
            <div className="flex-grow border-t border-outline-variant"></div>
          </div>

          {/* Email Toggle */}
          <div className="text-center">
            <button
              onClick={() => setUseEmail(!useEmail)}
              className="font-label-md text-label-md text-primary hover:text-primary-container underline decoration-primary/30 underline-offset-4 focus:outline-none transition-colors"
              type="button"
            >
              {useEmail ? "Use Mobile OTP Login" : "Use Official Email & Password"}
            </button>
          </div>
        </div>

        {/* Security Badge */}
        <div className="mt-lg flex items-center justify-center gap-xs text-on-surface-variant opacity-80 text-center px-4">
          <span className="material-symbols-outlined text-sm">shield_lock</span>
          <span className="font-label-sm text-label-sm">Secured by JWT &amp; AES-256 Encryption | Role-Based Access Control</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface w-full py-lg px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-md border-t border-outline-variant mt-auto">
        <div className="text-label-md font-label-md font-semibold text-on-surface">
          GoNidhan
        </div>
        <div className="flex flex-wrap justify-center gap-md">
          <a className="font-label-sm text-label-sm text-on-secondary-container hover:text-primary transition-opacity opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
          <a className="font-label-sm text-label-sm text-on-secondary-container hover:text-primary transition-opacity opacity-80 hover:opacity-100" href="#">Terms of Service</a>
          <a className="font-label-sm text-label-sm text-on-secondary-container hover:text-primary transition-opacity opacity-80 hover:opacity-100" href="#">Security Whitepaper</a>
        </div>
        <div className="font-label-sm text-label-sm text-secondary opacity-80">
          © 2026 GoNidhan AI Diagnostics. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
