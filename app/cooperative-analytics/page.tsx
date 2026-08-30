"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

export default function CooperativeAnalytics() {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  const regionStats = [
    { name: "Hisar", cases: 28, alertLevel: "High", avgScc: 340000, yieldDrop: 12 },
    { name: "Karnal", cases: 14, alertLevel: "Medium", avgScc: 220000, yieldDrop: 6 },
    { name: "Sirsa", cases: 9, alertLevel: "Low", avgScc: 145000, yieldDrop: 4 },
    { name: "Rohtak", cases: 21, alertLevel: "High", avgScc: 290000, yieldDrop: 9 },
  ];

  const cards = [
    { title: "Active Telemetry Tags", value: "1,420", change: "+12.4% MoM", icon: "sensors", bg: "text-primary" },
    { title: "Validation Accuracy", value: "96.4%", change: "+0.8% overall", icon: "verified", bg: "text-primary-container" },
    { title: "Cooperative SCC Baseline", value: "210k /ml", change: "-4% this week", icon: "analytics", bg: "text-amber-500" },
    { title: "Veterinarians Dispatched", value: "48", change: "4 pending CMT", icon: "local_shipping", bg: "text-secondary" },
  ];

  const filteredStats = selectedRegion === "all"
    ? regionStats
    : regionStats.filter(stat => stat.name.toLowerCase() === selectedRegion.toLowerCase());

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Cooperative Analytics Intelligence</h1>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-semibold">State-Level Dashboard</span>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-label-md flex items-center gap-sm">
              <span className="material-symbols-outlined text-base">home</span> Public Landing
            </Link>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-lg md:p-xl space-y-xl max-w-[1200px] w-full mx-auto animate-fade-in">
          
          {/* Intro Description */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md">
            <div className="space-y-xs">
              <h2 className="font-headline-md text-headline-md font-bold text-primary">State Bovine Telemetry Metrics</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Aggregate epidemiological telemetry synced under NDLM standards.</p>
            </div>
            
            {/* Region Filter */}
            <div className="flex items-center gap-sm shrink-0">
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="region-select">Region:</label>
              <select
                id="region-select"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="px-sm py-1 border border-outline-variant rounded-md text-sm bg-surface-container-low text-on-surface focus:outline-none focus:ring-1 focus:ring-primary outline-none"
              >
                <option value="all">All Districts</option>
                <option value="hisar">Hisar</option>
                <option value="karnal">Karnal</option>
                <option value="sirsa">Sirsa</option>
                <option value="rohtak">Rohtak</option>
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
            {cards.map((card, idx) => (
              <div key={idx} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-md soft-shadow flex items-center gap-md">
                <div className={`p-sm bg-surface rounded-full shrink-0 ${card.bg}`}>
                  <span className="material-symbols-outlined">{card.icon}</span>
                </div>
                <div className="space-y-xs">
                  <span className="block font-label-sm text-label-sm text-on-surface-variant">{card.title}</span>
                  <span className="block font-headline-lg text-headline-md font-bold text-on-surface">{card.value}</span>
                  <span className="block font-label-sm text-[10px] text-primary font-semibold">{card.change}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Detailed Data Visualization Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
            
            {/* Regional somatic distribution bar charts */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg soft-shadow lg:col-span-2 space-y-md">
              <div className="flex justify-between items-center border-b border-outline-variant pb-sm">
                <h3 className="font-headline-md text-base font-semibold text-on-surface">Mastitis Incident Count by District</h3>
                <span className="font-label-sm text-xs text-on-surface-variant">Hover bar for exact count</span>
              </div>
              
              {/* SVG Animated Chart */}
              <div className="h-64 flex items-end justify-around relative pt-lg border-b border-outline-variant/30">
                
                {/* Horizontal guide values */}
                <div className="absolute left-0 right-0 top-1/4 border-t border-outline-variant/10 text-right"><span className="font-label-sm text-[10px] text-outline-variant px-sm">30 Cases</span></div>
                <div className="absolute left-0 right-0 top-2/4 border-t border-outline-variant/10 text-right"><span className="font-label-sm text-[10px] text-outline-variant px-sm">20 Cases</span></div>
                <div className="absolute left-0 right-0 top-3/4 border-t border-outline-variant/10 text-right"><span className="font-label-sm text-[10px] text-outline-variant px-sm">10 Cases</span></div>

                {regionStats.map((stat) => {
                  const heightPercent = `${(stat.cases / 35) * 100}%`;
                  const isHovered = hoveredBar === stat.name;
                  return (
                    <div
                      key={stat.name}
                      onMouseEnter={() => setHoveredBar(stat.name)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className="flex flex-col items-center gap-xs w-full max-w-[64px] group relative cursor-pointer"
                    >
                      {/* Tooltip */}
                      {isHovered && (
                        <div className="absolute -top-12 bg-[#0B2545] text-white font-label-sm text-[11px] px-sm py-1 rounded shadow-lg border border-outline-variant/20 z-10 whitespace-nowrap animate-fade-in">
                          {stat.cases} cases | Avg SCC: {stat.avgScc.toLocaleString()}
                        </div>
                      )}
                      
                      {/* Bar fill */}
                      <div
                        style={{ height: heightPercent }}
                        className={`w-full rounded-t transition-all duration-300 ${
                          stat.alertLevel === "High"
                            ? "bg-error hover:bg-error/85"
                            : stat.alertLevel === "Medium"
                            ? "bg-amber-500 hover:bg-amber-500/85"
                            : "bg-primary-container hover:bg-primary-container/85"
                        } ${isHovered ? "ring-2 ring-primary ring-offset-2 scale-x-[1.05]" : ""}`}
                      ></div>
                      
                      <span className="font-label-md text-label-md text-on-surface font-semibold">{stat.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Regional breakdown table */}
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-lg soft-shadow flex flex-col space-y-md">
              <h3 className="font-headline-md text-base font-semibold text-on-surface border-b border-outline-variant pb-sm">District Diagnostic Triage</h3>
              
              <div className="flex-1 flex flex-col justify-between">
                <div className="divide-y divide-outline-variant/30">
                  {filteredStats.map((stat) => (
                    <div key={stat.name} className="py-sm flex justify-between items-center text-sm font-body-md">
                      <div>
                        <span className="block font-semibold text-on-surface">{stat.name} District</span>
                        <span className="text-xs text-on-surface-variant">Somatic Cell Avg: {stat.avgScc.toLocaleString()}</span>
                      </div>
                      <div className="text-right">
                        <span className={`block text-xs font-semibold px-2 py-0.5 rounded-full ${
                          stat.alertLevel === "High" ? "bg-error/10 text-error" : stat.alertLevel === "Medium" ? "bg-amber-500/10 text-amber-500" : "bg-primary-container/10 text-primary-container"
                        }`}>
                          {stat.alertLevel} Risk
                        </span>
                        <span className="text-[11px] text-on-surface-variant block mt-xs">{stat.yieldDrop}% Yield Loss</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Link href="/gis-surveillance" className="w-full mt-md py-sm bg-primary text-white rounded text-center text-xs font-semibold hover:bg-primary/95 transition-colors active:scale-[0.98] duration-100 block">
                  Open GIS Surveillance Tracker &rarr;
                </Link>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
