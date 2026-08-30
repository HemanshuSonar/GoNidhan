"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

interface TriageCow {
  id: string;
  farm: string;
  risk: number; // percentage
  scc: number;
  biometricDrop: string;
  isolated: boolean;
}

export default function TriageQueue() {
  const [cows, setCows] = useState<TriageCow[]>([
    { id: "8492", farm: "Green Valley Dairy", risk: 89, scc: 480000, biometricDrop: "Rumination Drop (-24%), Conductivity Spike (+18%)", isolated: false },
    { id: "4019", farm: "Aman Milk Coop", risk: 81, scc: 395000, biometricDrop: "Yield drop (-15%), Temperature Rise (+1.2°C)", isolated: true },
    { id: "7104", farm: "Green Valley Dairy", risk: 62, scc: 280000, biometricDrop: "Activity Drop (-18%), Rest Time increase (+2h)", isolated: false },
    { id: "5502", farm: "Bharat Dairy Farm", risk: 58, scc: 245000, biometricDrop: "Conductivity Spike (+12%)", isolated: false },
  ]);

  const [triageFilter, setTriageFilter] = useState<"all" | "isolated" | "high-risk">("all");

  const toggleIsolation = (id: string) => {
    setCows((prevCows) =>
      prevCows.map((cow) => (cow.id === id ? { ...cow, isolated: !cow.isolated } : cow))
    );
  };

  const resolveCow = (id: string) => {
    // Animate removal of alert
    setCows((prevCows) => prevCows.filter((cow) => cow.id !== id));
  };

  const filteredCows = cows.filter((cow) => {
    if (triageFilter === "isolated") return cow.isolated;
    if (triageFilter === "high-risk") return cow.risk >= 80;
    return true;
  });

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Veterinary Triage Queue</h1>
            <span className="px-2 py-0.5 bg-error/10 text-error text-xs rounded-full font-semibold">Priority Monitor</span>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-label-md flex items-center gap-sm">
              <span className="material-symbols-outlined text-base">home</span> Public Landing
            </Link>
          </div>
        </header>

        {/* Priority Triage Queue Container */}
        <main className="flex-1 overflow-y-auto p-lg md:p-xl space-y-xl max-w-[1200px] w-full mx-auto">
          
          {/* Dashboard Description */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow space-y-sm">
            <h2 className="font-headline-md text-headline-md font-bold text-primary">Biometric Mastitis Risk Triage</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              This triage queue lists animals with predictive indicators matching sub-clinical bovine mastitis. Field veterinarians must perform California Mastitis Tests (CMT) to validate prediction metrics prior to administering veterinary treatments, preventing AMR (Antimicrobial Resistance).
            </p>
          </div>

          {/* Filtering Controls Row */}
          <div className="flex justify-between items-center bg-surface border border-outline-variant/60 p-sm rounded-lg">
            <div className="flex gap-sm">
              <button
                onClick={() => setTriageFilter("all")}
                className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-colors ${
                  triageFilter === "all" ? "bg-primary text-white font-semibold" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                All Warnings ({cows.length})
              </button>
              <button
                onClick={() => setTriageFilter("high-risk")}
                className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-colors ${
                  triageFilter === "high-risk" ? "bg-primary text-white font-semibold" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                Critical Risk (Risk &ge; 80%)
              </button>
              <button
                onClick={() => setTriageFilter("isolated")}
                className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-colors ${
                  triageFilter === "isolated" ? "bg-primary text-white font-semibold" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                Currently Isolated
              </button>
            </div>
            <span className="font-label-sm text-[11px] text-on-surface-variant italic">Data syncs every 15 mins</span>
          </div>

          {/* Main Triage Queue Table Card */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant soft-shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                    <th className="py-md px-md">Cow ID</th>
                    <th className="py-md px-sm">Dairy Farm Location</th>
                    <th className="py-md px-sm text-center">Prediction Probability</th>
                    <th className="py-md px-sm">Primary Biometric Drops</th>
                    <th className="py-md px-sm text-center">Isolation Status</th>
                    <th className="py-md px-md text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30 font-body-md text-sm">
                  {filteredCows.map((cow) => (
                    <tr key={cow.id} className="hover:bg-surface-container-low/40 transition-colors duration-150">
                      <td className="py-lg px-md font-bold text-primary">
                        <Link href="/cow/104" className="hover:underline">Cow #{cow.id}</Link>
                      </td>
                      <td className="py-lg px-sm text-on-surface-variant">{cow.farm}</td>
                      <td className="py-lg px-sm text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          cow.risk >= 80 ? "bg-error/15 text-error" : "bg-amber-500/15 text-amber-500"
                        }`}>
                          {cow.risk}% Risk
                        </span>
                      </td>
                      <td className="py-lg px-sm text-on-surface max-w-xs truncate" title={cow.biometricDrop}>
                        {cow.biometricDrop}
                      </td>
                      <td className="py-lg px-sm text-center">
                        <button
                          onClick={() => toggleIsolation(cow.id)}
                          className={`px-sm py-1 rounded-full text-xs font-semibold cursor-pointer active:scale-95 duration-100 ${
                            cow.isolated
                              ? "bg-error/15 text-error border border-error/20"
                              : "bg-surface-container text-on-surface-variant border border-outline-variant/30"
                          }`}
                        >
                          {cow.isolated ? "Isolated" : "Not Isolated"}
                        </button>
                      </td>
                      <td className="py-lg px-md text-right space-x-sm whitespace-nowrap">
                        <Link
                          href="/diagnostic-confirmation"
                          className="px-sm py-1.5 bg-primary-container text-white text-xs rounded hover:bg-primary-container/90 transition-colors font-semibold active:scale-95 duration-100"
                        >
                          CMT Test
                        </Link>
                        <button
                          onClick={() => resolveCow(cow.id)}
                          className="px-sm py-1.5 border border-outline text-on-surface text-xs rounded hover:bg-surface-variant transition-colors font-semibold active:scale-95 duration-100 cursor-pointer"
                        >
                          Resolve Alert
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredCows.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-xl text-center text-on-surface-variant font-label-md">
                        Triage priority queue is empty. Good job!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
        </main>
      </div>
    </div>
  );
}
