"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [notificationsCount, setNotificationsCount] = useState(3);

  const navLinks = [
    { name: "Platform", href: "/" },
    { name: "Farmer Portal", href: "/farmer" },
    { name: "Vet Triage", href: "/triage" },
    { name: "Coop Analytics", href: "/cooperative-analytics" },
    { name: "GIS Map", href: "/gis-surveillance" },
  ];

  return (
    <header className="w-full sticky top-0 border-b border-outline-variant bg-background/80 backdrop-blur shadow-sm z-50">
      <div className="flex justify-between items-center px-margin-desktop py-md max-w-[1280px] mx-auto w-full md:px-margin-desktop px-margin-mobile">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-sm active:scale-95 duration-150 transition-transform">
          <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" fillOpacity="0.1" />
            <path d="M12 4V20M4 12H20M12 12L17 7M12 12L7 17M12 12L7 7M12 12L17 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <span className="font-headline-md text-headline-md font-bold text-primary">GoNidhan</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex gap-lg items-center">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body-md text-body-md transition-colors active:scale-95 duration-150 ${
                  isActive
                    ? "text-primary border-b-2 border-primary pb-1 font-semibold"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex gap-md items-center">
          <Link href="/onboarding" className="hidden lg:block px-4 py-2 border border-primary text-primary font-label-md text-label-md rounded hover:bg-primary/5 transition-colors active:scale-95 duration-150">
            Onboard Farm
          </Link>
          
          <Link href="/offline" className="flex items-center justify-center p-2 text-on-surface-variant hover:text-primary transition-colors relative" title="Offline Mode Simulation">
            <span className="material-symbols-outlined">wifi_off</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></span>
          </Link>

          <Link href="/notifications" className="flex items-center justify-center p-2 text-on-surface-variant hover:text-primary transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            {notificationsCount > 0 && (
              <span className="absolute top-1 right-1 bg-error text-white font-label-sm text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {notificationsCount}
              </span>
            )}
          </Link>
          
          <Link href="/login" className="px-4 py-2 bg-[#0B2545] text-white font-label-md text-label-md rounded hover:bg-[#0B2545]/90 transition-colors active:scale-95 duration-150">
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}
