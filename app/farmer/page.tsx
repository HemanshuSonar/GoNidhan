"use client";

import Sidebar from "@/app/components/Header"; // Or Sidebar from components
import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

interface Cow {
  id: string;
  breed: string;
  risk: "High" | "Medium" | "Low";
  scc: number; // Somatic Cell Count (cells/ml)
  yield: number; // kg
  status: string;
}

export default function FarmerDashboard() {
  const [activeTab, setActiveTab] = useState<"alerts" | "all" | "telemetry">("alerts");
  const [cows, setCows] = useState<Cow[]>([
    { id: "8492", breed: "Crossbred Sahiwal", risk: "High", scc: 480000, yield: 18.5, status: "Isolate & Verify" },
    { id: "7104", breed: "HF Cross", risk: "Medium", scc: 280000, yield: 22.1, status: "Monitor Rumination" },
    { id: "9021", breed: "Indigenous Gir", risk: "Low", scc: 90000, yield: 14.2, status: "Healthy" },
    { id: "6291", breed: "HF Cross", risk: "Low", scc: 110000, yield: 24.5, status: "Healthy" },
    { id: "3055", breed: "Murrah Buffalo", risk: "Low", scc: 75000, yield: 12.8, status: "Healthy" },
  ]);

  const [filterText, setFilterText] = useState("");

  const filteredCows = cows.filter(
    (cow) =>
      cow.id.includes(filterText) ||
      cow.breed.toLowerCase().includes(filterText.toLowerCase()) ||
      cow.risk.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar Navigation */}
      <DashboardSidebar />

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Farmer Diagnostic Portal</h1>
            <span className="px-2 py-0.5 bg-primary-container/15 text-primary-container text-xs rounded-full font-semibold">Active Session</span>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-label-md flex items-center gap-sm">
              <span className="material-symbols-outlined text-base">home</span> Public Landing
            </Link>
          </div>
        </header>

        {/* Dashboard Area */}
        <main className="flex-1 overflow-y-auto p-lg md:p-xl space-y-xl max-w-[1200px] w-full mx-auto">
          
          {/* Farm Information Banner */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col md:flex-row md:justify-between md:items-center gap-md">
            <div className="space-y-xs">
              <h2 className="font-headline-lg text-headline-md font-bold text-primary">Green Valley Dairy Farm</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">District: Hisar, Haryana | Owner: Ramesh Kumar</p>
            </div>
            <div className="flex gap-lg border-t md:border-t-0 pt-md md:pt-0 border-outline-variant/30 text-center">
              <div className="px-sm">
                <span className="block font-headline-md text-headline-md text-primary font-bold">50</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Total Herd</span>
              </div>
              <div className="px-sm border-l border-outline-variant/30">
                <span className="block font-headline-md text-headline-md text-error font-bold">1</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">High Risk</span>
              </div>
              <div className="px-sm border-l border-outline-variant/30">
                <span className="block font-headline-md text-headline-md text-amber-500 font-bold">1</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Medium Risk</span>
              </div>
            </div>
          </section>

          {/* Quick Actions Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-md">
            <Link href="/onboarding" className="bg-surface p-md border border-outline-variant rounded-lg soft-shadow hover:border-primary transition-all duration-200 cursor-pointer flex items-center gap-md group">
              <div className="p-sm bg-primary/10 rounded-full text-primary group-hover:scale-110 duration-200 transition-transform">
                <span className="material-symbols-outlined">add_circle</span>
              </div>
              <div>
                <h4 className="font-label-md text-label-md font-semibold text-on-surface">Onboard Cattle</h4>
                <p className="font-label-sm text-[11px] text-on-surface-variant">Register tags &amp; telemetry</p>
              </div>
            </Link>
            <Link href="/diagnostic-confirmation" className="bg-surface p-md border border-outline-variant rounded-lg soft-shadow hover:border-primary transition-all duration-200 cursor-pointer flex items-center gap-md group">
              <div className="p-sm bg-amber-500/10 rounded-full text-amber-500 group-hover:scale-110 duration-200 transition-transform">
                <span className="material-symbols-outlined">medical_services</span>
              </div>
              <div>
                <h4 className="font-label-md text-label-md font-semibold text-on-surface">Request Vet Visit</h4>
                <p className="font-label-sm text-[11px] text-on-surface-variant">Submit somatic check alerts</p>
              </div>
            </Link>
            <Link href="/offline" className="bg-surface p-md border border-outline-variant rounded-lg soft-shadow hover:border-primary transition-all duration-200 cursor-pointer flex items-center gap-md group">
              <div className="p-sm bg-secondary/10 rounded-full text-secondary group-hover:scale-110 duration-200 transition-transform">
                <span className="material-symbols-outlined">cloud_sync</span>
              </div>
              <div>
                <h4 className="font-label-md text-label-md font-semibold text-on-surface">Offline Queue</h4>
                <p className="font-label-sm text-[11px] text-on-surface-variant">Manage buffered logs</p>
              </div>
            </Link>
          </section>

          {/* Interactive tabs */}
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg soft-shadow space-y-md">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-outline-variant pb-sm gap-md">
              {/* Tab Toggles */}
              <div className="flex gap-sm">
                <button
                  onClick={() => setActiveTab("alerts")}
                  className={`px-sm py-xs font-label-md text-label-md rounded-md transition-all duration-150 ${
                    activeTab === "alerts"
                      ? "bg-primary text-white font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  Active Alerts ({cows.filter(c => c.risk !== "Low").length})
                </button>
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-sm py-xs font-label-md text-label-md rounded-md transition-all duration-150 ${
                    activeTab === "all"
                      ? "bg-primary text-white font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  All Animals ({cows.length})
                </button>
                <button
                  onClick={() => setActiveTab("telemetry")}
                  className={`px-sm py-xs font-label-md text-label-md rounded-md transition-all duration-150 ${
                    activeTab === "telemetry"
                      ? "bg-primary text-white font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  Milking Yields
                </button>
              </div>

              {/* Filtering Controls */}
              <div className="relative">
                <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline-variant text-sm">search</span>
                <input
                  type="text"
                  placeholder="Search cow by ID or breed..."
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  className="pl-8 pr-sm py-1 border border-outline-variant rounded-md text-sm bg-surface-container-low text-on-surface focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-64"
                />
              </div>
            </div>

            {/* Tab Panels */}
            {activeTab === "alerts" && (
              <div className="divide-y divide-outline-variant/30">
                {filteredCows
                  .filter((cow) => cow.risk !== "Low")
                  .map((cow) => (
                    <div key={cow.id} className="py-md flex flex-col sm:flex-row sm:justify-between sm:items-center gap-sm">
                      <div className="flex items-center gap-md">
                        <span className={`material-symbols-outlined ${cow.risk === "High" ? "text-error" : "text-amber-500"}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                          warning
                        </span>
                        <div className="space-y-xs">
                          <Link href="/cow/104" className="font-label-md text-label-md font-bold text-primary hover:underline">
                            Cow ID: #{cow.id}
                          </Link>
                          <p className="font-label-sm text-label-sm text-on-surface-variant">{cow.breed} | Somatic Count: {cow.scc.toLocaleString()} cells/ml</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-md">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          cow.risk === "High" ? "bg-error/10 text-error" : "bg-amber-500/10 text-amber-500"
                        }`}>
                          {cow.risk} Risk Alert
                        </span>
                        <Link href="/risk-driver" className="px-sm py-1 border border-outline text-on-surface-variant hover:text-primary rounded text-xs transition-colors hover:border-primary">
                          Trace Drivers
                        </Link>
                      </div>
                    </div>
                  ))}
                {filteredCows.filter((cow) => cow.risk !== "Low").length === 0 && (
                  <p className="text-center text-on-surface-variant font-label-md py-lg">No active warnings found for your query.</p>
                )}
              </div>
            )}

            {activeTab === "all" && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant font-label-sm text-label-sm text-on-surface-variant">
                      <th className="py-sm">Animal ID</th>
                      <th className="py-sm">Breed</th>
                      <th className="py-sm">Risk Score</th>
                      <th className="py-sm">Somatic Cells</th>
                      <th className="py-sm">Yield (24h)</th>
                      <th className="py-sm">Triage Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/30 font-body-md text-sm">
                    {filteredCows.map((cow) => (
                      <tr key={cow.id} className="hover:bg-surface-container-low transition-colors duration-150">
                        <td className="py-md font-semibold text-primary">
                          <Link href="/cow/104" className="hover:underline">#{cow.id}</Link>
                        </td>
                        <td className="py-md">{cow.breed}</td>
                        <td className="py-md">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            cow.risk === "High"
                              ? "bg-error/10 text-error"
                              : cow.risk === "Medium"
                              ? "bg-amber-500/10 text-amber-500"
                              : "bg-primary-container/10 text-primary-container"
                          }`}>
                            {cow.risk}
                          </span>
                        </td>
                        <td className="py-md font-mono">{cow.scc.toLocaleString()} /ml</td>
                        <td className="py-md">{cow.yield} kg</td>
                        <td className="py-md text-on-surface-variant font-label-sm">
                          <Link href="/diagnostic-confirmation" className="text-primary hover:underline">{cow.status}</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "telemetry" && (
              <div className="space-y-md py-sm">
                <h4 className="font-headline-md text-base font-semibold text-on-surface">Daily Yield Trends (Lactating Herd)</h4>
                <div className="bg-surface p-md rounded-lg border border-outline-variant flex flex-col gap-sm">
                  {/* Styled SVG Chart to provide dynamic visual context */}
                  <div className="h-48 w-full flex items-end justify-between px-md pt-md relative">
                    {/* Background grid lines */}
                    <div className="absolute inset-x-0 top-0 border-t border-outline-variant/20"></div>
                    <div className="absolute inset-x-0 top-1/3 border-t border-outline-variant/20"></div>
                    <div className="absolute inset-x-0 top-2/3 border-t border-outline-variant/20"></div>
                    
                    {/* Graph bars */}
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-28 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Mon</span>
                    </div>
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-32 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Tue</span>
                    </div>
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-24 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Wed</span>
                    </div>
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-36 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Thu</span>
                    </div>
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-20 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Fri</span>
                    </div>
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-40 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Sat</span>
                    </div>
                    <div className="flex flex-col items-center gap-xs w-full max-w-[40px]">
                      <div className="w-full bg-primary-container rounded-t h-38 hover:opacity-85 transition-opacity"></div>
                      <span className="font-label-sm text-[10px] text-on-surface-variant">Sun</span>
                    </div>
                  </div>
                  <p className="font-label-sm text-[11px] text-on-surface-variant text-center mt-sm">Average daily herd production (last 7 days): 18.4 kg per animal.</p>
                </div>
              </div>
            )}
          </section>

        </main>
      </div>
    </div>
  );
}
