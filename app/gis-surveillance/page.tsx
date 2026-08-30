"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

interface DistrictInfo {
  id: string;
  name: string;
  cases: number;
  herds: number;
  avgScc: number;
  risk: "High" | "Medium" | "Low";
  color: string;
  hoverColor: string;
}

export default function GisSurveillance() {
  const [hoveredDistrict, setHoveredDistrict] = useState<DistrictInfo | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictInfo | null>({
    id: "hisar",
    name: "Hisar",
    cases: 28,
    herds: 24,
    avgScc: 340000,
    risk: "High",
    color: "fill-error/30 stroke-error",
    hoverColor: "hover:fill-error/50",
  });

  const districts: DistrictInfo[] = [
    { id: "hisar", name: "Hisar", cases: 28, herds: 24, avgScc: 340000, risk: "High", color: "fill-error/30 stroke-error", hoverColor: "hover:fill-error/50" },
    { id: "rohtak", name: "Rohtak", cases: 21, herds: 18, avgScc: 290000, risk: "High", color: "fill-error/30 stroke-error", hoverColor: "hover:fill-error/50" },
    { id: "karnal", name: "Karnal", cases: 14, herds: 32, avgScc: 220000, risk: "Medium", color: "fill-amber-500/30 stroke-amber-500", hoverColor: "hover:fill-amber-500/50" },
    { id: "sirsa", name: "Sirsa", cases: 9, herds: 12, avgScc: 145000, risk: "Low", color: "fill-primary/30 stroke-primary", hoverColor: "hover:fill-primary/50" },
    { id: "jind", name: "Jind", cases: 11, herds: 15, avgScc: 195000, risk: "Medium", color: "fill-amber-500/30 stroke-amber-500", hoverColor: "hover:fill-amber-500/50" },
  ];

  const activeDisplay = hoveredDistrict || selectedDistrict;

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Epidemiological GIS Map</h1>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-semibold">One Health Registry</span>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-label-md flex items-center gap-sm">
              <span className="material-symbols-outlined text-base">home</span> Public Landing
            </Link>
          </div>
        </header>

        {/* GIS Area */}
        <main className="flex-grow overflow-y-auto p-lg md:p-xl flex flex-col lg:flex-row gap-lg max-w-[1200px] w-full mx-auto animate-fade-in">
          
          {/* Spatial Map Display (Left Panel) */}
          <div className="flex-grow bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col gap-md relative min-h-[400px] justify-between">
            <div className="space-y-xs">
              <h2 className="font-headline-md text-headline-md font-bold text-primary">Regional Mastitis Heatmap</h2>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Hover or select a vector boundary region to inspect herd diagnostic baselines.</p>
            </div>
            
            {/* Interactive Vector SVG Map */}
            <div className="flex-grow flex items-center justify-center p-md">
              <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated geographic paths */}
                {/* Sirsa - Left block */}
                <path
                  d="M 20,100 L 100,60 L 120,140 L 40,160 Z"
                  className={`transition-all duration-200 stroke-2 cursor-pointer ${districts[3].color} ${districts[3].hoverColor}`}
                  onClick={() => setSelectedDistrict(districts[3])}
                  onMouseEnter={() => setHoveredDistrict(districts[3])}
                  onMouseLeave={() => setHoveredDistrict(null)}
                />
                <text x="50" y="120" className="font-label-sm text-[11px] font-bold fill-on-surface pointer-events-none select-none">Sirsa</text>

                {/* Hisar - Center block */}
                <path
                  d="M 100,60 L 220,50 L 200,160 L 120,140 Z"
                  className={`transition-all duration-200 stroke-2 cursor-pointer ${districts[0].color} ${districts[0].hoverColor}`}
                  onClick={() => setSelectedDistrict(districts[0])}
                  onMouseEnter={() => setHoveredDistrict(districts[0])}
                  onMouseLeave={() => setHoveredDistrict(null)}
                />
                <text x="140" y="110" className="font-label-sm text-[11px] font-bold fill-on-surface pointer-events-none select-none">Hisar</text>

                {/* Jind - Upper right */}
                <path
                  d="M 220,50 L 300,80 L 280,180 L 200,160 Z"
                  className={`transition-all duration-200 stroke-2 cursor-pointer ${districts[4].color} ${districts[4].hoverColor}`}
                  onClick={() => setSelectedDistrict(districts[4])}
                  onMouseEnter={() => setHoveredDistrict(districts[4])}
                  onMouseLeave={() => setHoveredDistrict(null)}
                />
                <text x="235" y="120" className="font-label-sm text-[11px] font-bold fill-on-surface pointer-events-none select-none">Jind</text>

                {/* Rohtak - Lower center */}
                <path
                  d="M 120,140 L 200,160 L 240,280 L 140,260 Z"
                  className={`transition-all duration-200 stroke-2 cursor-pointer ${districts[1].color} ${districts[1].hoverColor}`}
                  onClick={() => setSelectedDistrict(districts[1])}
                  onMouseEnter={() => setHoveredDistrict(districts[1])}
                  onMouseLeave={() => setHoveredDistrict(null)}
                />
                <text x="155" y="210" className="font-label-sm text-[11px] font-bold fill-on-surface pointer-events-none select-none">Rohtak</text>

                {/* Karnal - Right block */}
                <path
                  d="M 280,180 L 380,150 L 350,270 L 240,280 Z"
                  className={`transition-all duration-200 stroke-2 cursor-pointer ${districts[2].color} ${districts[2].hoverColor}`}
                  onClick={() => setSelectedDistrict(districts[2])}
                  onMouseEnter={() => setHoveredDistrict(districts[2])}
                  onMouseLeave={() => setHoveredDistrict(null)}
                />
                <text x="290" y="220" className="font-label-sm text-[11px] font-bold fill-on-surface pointer-events-none select-none">Karnal</text>
              </svg>
            </div>

            {/* Map Legend */}
            <div className="flex gap-md border-t border-outline-variant/30 pt-md text-xs font-label-sm">
              <div className="flex items-center gap-xs">
                <span className="w-3 h-3 rounded-full bg-error/30 border border-error"></span>
                <span>Critical Risk (&ge; 20 cases)</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500"></span>
                <span>Moderate Warning (10-19 cases)</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="w-3 h-3 rounded-full bg-primary/30 border border-primary"></span>
                <span>Low Baseline (&lt; 10 cases)</span>
              </div>
            </div>
          </div>

          {/* Details Drawer (Right Panel) */}
          <div className="w-full lg:w-80 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col justify-between shrink-0">
            {activeDisplay ? (
              <div className="space-y-lg flex-1 flex flex-col justify-between">
                <div className="space-y-md">
                  <div className="border-b border-outline-variant pb-sm">
                    <h3 className="font-headline-md text-headline-md font-bold text-on-surface">
                      {activeDisplay.name} District
                    </h3>
                    <span className="font-label-sm text-xs text-on-surface-variant">Epidemiological Summary</span>
                  </div>

                  <div className="space-y-sm font-label-md text-sm">
                    <div className="flex justify-between py-xs border-b border-outline-variant/10">
                      <span className="text-on-surface-variant">Active Incidents:</span>
                      <span className="font-bold text-on-surface">{activeDisplay.cases} cases</span>
                    </div>
                    <div className="flex justify-between py-xs border-b border-outline-variant/10">
                      <span className="text-on-surface-variant">Synchronized Sheds:</span>
                      <span className="font-semibold text-on-surface">{activeDisplay.herds} herds</span>
                    </div>
                    <div className="flex justify-between py-xs border-b border-outline-variant/10">
                      <span className="text-on-surface-variant">Average Somatic Cells:</span>
                      <span className="font-mono text-on-surface">{activeDisplay.avgScc.toLocaleString()} /ml</span>
                    </div>
                    <div className="flex justify-between py-xs">
                      <span className="text-on-surface-variant">Regional Risk Level:</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        activeDisplay.risk === "High"
                          ? "bg-error/15 text-error"
                          : activeDisplay.risk === "Medium"
                          ? "bg-amber-500/15 text-amber-500"
                          : "bg-primary-container/15 text-primary-container"
                      }`}>
                        {activeDisplay.risk} Risk
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-sm pt-md border-t border-outline-variant/30">
                  <Link
                    href="/triage"
                    className="w-full py-sm bg-primary text-white rounded text-center text-xs font-semibold hover:bg-primary/95 transition-colors active:scale-[0.98] duration-100 block"
                  >
                    View Active Triage List &rarr;
                  </Link>
                  <p className="font-label-sm text-[10px] text-on-surface-variant text-center">
                    Click district on vector map to lock selections.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-on-surface-variant py-xl">
                <span className="material-symbols-outlined text-4xl text-outline-variant">travel_explore</span>
                <p className="mt-sm font-label-md">Select district region to retrieve telemetry records.</p>
              </div>
            )}
          </div>
          
        </main>
      </div>
    </div>
  );
}
