"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

interface TelemetryPoint {
  day: string;
  value: number;
  threshold: number;
  unit: string;
}

type TelemetryKey = "activity" | "rumination" | "conductivity" | "yield";

export default function CowDetails() {
  const [activeTab, setActiveTab] = useState<TelemetryKey>("rumination");
  const [isolated, setIsolated] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // 7-day historical telemetry data
  const data: Record<TelemetryKey, { points: TelemetryPoint[]; label: string; desc: string }> = {
    activity: {
      label: "Daily Activity Level",
      desc: "Measures movements via collar neck accelerometers. Sudden drop represents severe lethargy.",
      points: [
        { day: "Mon", value: 450, threshold: 380, unit: "index" },
        { day: "Tue", value: 440, threshold: 380, unit: "index" },
        { day: "Wed", value: 460, threshold: 380, unit: "index" },
        { day: "Thu", value: 420, threshold: 380, unit: "index" },
        { day: "Fri", value: 390, threshold: 380, unit: "index" },
        { day: "Sat", value: 340, threshold: 380, unit: "index" }, // Warning zone
        { day: "Sun", value: 310, threshold: 380, unit: "index" }, // Warning zone
      ],
    },
    rumination: {
      label: "Rumination Duration",
      desc: "Measures cud-chewing duration via ear tag audio microphones. Pain triggers immediate drops.",
      points: [
        { day: "Mon", value: 510, threshold: 450, unit: "mins" },
        { day: "Tue", value: 490, threshold: 450, unit: "mins" },
        { day: "Wed", value: 520, threshold: 450, unit: "mins" },
        { day: "Thu", value: 480, threshold: 450, unit: "mins" },
        { day: "Fri", value: 430, threshold: 450, unit: "mins" }, // Warning zone
        { day: "Sat", value: 380, threshold: 450, unit: "mins" }, // Warning zone
        { day: "Sun", value: 350, threshold: 450, unit: "mins" }, // Warning zone
      ],
    },
    conductivity: {
      label: "Milk Conductivity Index",
      desc: "Electrical conductivity monitored at milking cup clusters. Tissue inflammation elevates ion leaks.",
      points: [
        { day: "Mon", value: 5.8, threshold: 6.5, unit: "mS/cm" },
        { day: "Tue", value: 5.9, threshold: 6.5, unit: "mS/cm" },
        { day: "Wed", value: 5.7, threshold: 6.5, unit: "mS/cm" },
        { day: "Thu", value: 6.1, threshold: 6.5, unit: "mS/cm" },
        { day: "Fri", value: 6.6, threshold: 6.5, unit: "mS/cm" }, // Warning zone
        { day: "Sat", value: 7.2, threshold: 6.5, unit: "mS/cm" }, // Warning zone
        { day: "Sun", value: 7.8, threshold: 6.5, unit: "mS/cm" }, // Warning zone
      ],
    },
    yield: {
      label: "Milk Yield Volume",
      desc: "Calculated daily volume at collection centers. Drop occurs during sub-clinical mastitis phase.",
      points: [
        { day: "Mon", value: 24.2, threshold: 20.0, unit: "kg" },
        { day: "Tue", value: 23.8, threshold: 20.0, unit: "kg" },
        { day: "Wed", value: 24.5, threshold: 20.0, unit: "kg" },
        { day: "Thu", value: 23.1, threshold: 20.0, unit: "kg" },
        { day: "Fri", value: 21.8, threshold: 20.0, unit: "kg" },
        { day: "Sat", value: 19.5, threshold: 20.0, unit: "kg" }, // Warning zone
        { day: "Sun", value: 18.2, threshold: 20.0, unit: "kg" }, // Warning zone
      ],
    },
  };

  const activeTelemetry = data[activeTab];
  const maxVal = Math.max(...activeTelemetry.points.map((p) => Math.max(p.value, p.threshold))) * 1.15;

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Cow #104 Diagnostic File</h1>
            <span className="px-2 py-0.5 bg-error/10 text-error text-xs rounded-full font-semibold">Triage Required</span>
          </div>
          <div className="flex items-center gap-md">
            <button
              onClick={() => setIsolated(!isolated)}
              className={`px-sm py-1.5 border text-xs font-semibold rounded transition-colors active:scale-95 duration-100 cursor-pointer ${
                isolated
                  ? "bg-error text-white border-error hover:bg-error/90"
                  : "bg-surface text-on-surface-variant border-outline hover:text-primary"
              }`}
            >
              {isolated ? "Isolate Active" : "Order Isolation"}
            </button>
            
            <Link
              href="/diagnostic-confirmation"
              className="px-sm py-1.5 bg-primary text-white text-xs rounded hover:bg-primary/95 transition-colors font-semibold active:scale-95 duration-100"
            >
              Perform CMT
            </Link>
          </div>
        </header>

        {/* Diagnostic workspace */}
        <main className="flex-grow overflow-y-auto p-lg md:p-xl flex flex-col lg:flex-row gap-lg max-w-[1200px] w-full mx-auto animate-fade-in">
          
          {/* Historical Telemetry Plots (Left Panel) */}
          <div className="flex-grow bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col gap-lg justify-between">
            <div className="space-y-sm">
              <div className="border-b border-outline-variant pb-sm flex justify-between items-center">
                <div>
                  <h2 className="font-headline-md text-headline-md font-bold text-primary">{activeTelemetry.label}</h2>
                  <p className="font-label-sm text-xs text-on-surface-variant">{activeTelemetry.desc}</p>
                </div>
              </div>

              {/* Telemetry Metric Tabs */}
              <div className="flex flex-wrap gap-xs border-b border-outline-variant/30 pb-sm">
                {(["activity", "rumination", "conductivity", "yield"] as TelemetryKey[]).map((key) => {
                  const telemetry = data[key];
                  const isActive = activeTab === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setActiveTab(key);
                        setHoveredIndex(null);
                      }}
                      className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-all outline-none cursor-pointer ${
                        isActive
                          ? "bg-primary text-white font-semibold"
                          : "text-on-surface-variant hover:bg-surface-container"
                      }`}
                    >
                      {telemetry.label.split(" ")[1]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom SVG Line Graph Component */}
            <div className="flex-grow flex items-center justify-center py-lg relative">
              
              {/* Tooltip Overlay */}
              {hoveredIndex !== null && (
                <div className="absolute top-4 bg-[#0B2545] text-white font-label-sm text-[11px] px-sm py-1 rounded shadow-lg border border-outline-variant/20 z-10 animate-fade-in">
                  Day: {activeTelemetry.points[hoveredIndex].day} | Value: {activeTelemetry.points[hoveredIndex].value} {activeTelemetry.points[hoveredIndex].unit} (Threshold: {activeTelemetry.points[hoveredIndex].threshold})
                </div>
              )}

              {/* SVG Layout */}
              <svg className="w-full h-64 overflow-visible" viewBox="0 0 600 240" fill="none">
                {/* Horizontal reference grid lines */}
                <line x1="40" y1="30" x2="560" y2="30" stroke="#bdc9c8" strokeDasharray="3 3" opacity="0.3" />
                <line x1="40" y1="90" x2="560" y2="90" stroke="#bdc9c8" strokeDasharray="3 3" opacity="0.3" />
                <line x1="40" y1="150" x2="560" y2="150" stroke="#bdc9c8" strokeDasharray="3 3" opacity="0.3" />
                <line x1="40" y1="210" x2="560" y2="210" stroke="#bdc9c8" strokeWidth="1" opacity="0.5" />

                {/* X-axis labels */}
                {activeTelemetry.points.map((pt, idx) => {
                  const x = 40 + idx * 86.6;
                  return (
                    <text key={idx} x={x} y="232" className="font-label-sm text-[10px] fill-on-surface-variant font-bold text-anchor-middle" textAnchor="middle">
                      {pt.day}
                    </text>
                  );
                })}

                {/* Draw Threshold Limit Line */}
                <polyline
                  points={activeTelemetry.points
                    .map((pt, idx) => {
                      const x = 40 + idx * 86.6;
                      const y = 210 - (pt.threshold / maxVal) * 180;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                  fill="none"
                  stroke="#bdc9c8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Draw Value Line Path */}
                <polyline
                  points={activeTelemetry.points
                    .map((pt, idx) => {
                      const x = 40 + idx * 86.6;
                      const y = 210 - (pt.value / maxVal) * 180;
                      return `${x},${y}`;
                    })
                    .join(" ")}
                  fill="none"
                  stroke="#006161"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Value Line Node Points */}
                {activeTelemetry.points.map((pt, idx) => {
                  const x = 40 + idx * 86.6;
                  const y = 210 - (pt.value / maxVal) * 180;
                  const isWarning = activeTab === "conductivity" ? pt.value > pt.threshold : pt.value < pt.threshold;
                  
                  return (
                    <g
                      key={idx}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="cursor-pointer group"
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={hoveredIndex === idx ? "8" : "5"}
                        className={`transition-all duration-150 stroke-white stroke-2 ${
                          isWarning ? "fill-error" : "fill-primary"
                        }`}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Diagnostics Navigation */}
            <div className="border-t border-outline-variant/30 pt-md flex justify-between items-center">
              <div>
                <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Classification Status</span>
                <span className="block font-headline-lg text-base text-error font-bold">Sub-clinical Alert</span>
              </div>
              <Link
                href="/risk-driver"
                className="px-md py-2 border border-primary text-primary font-label-md text-label-md rounded hover:bg-primary/5 transition-colors font-semibold active:scale-95 duration-100"
              >
                Explain Risk Weights (SHAP)
              </Link>
            </div>
          </div>

          {/* Quick Stats Panel (Right Panel) */}
          <div className="w-full lg:w-80 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col justify-between shrink-0">
            <div className="space-y-lg flex-1">
              <div className="border-b border-outline-variant pb-sm">
                <h3 className="font-headline-md text-headline-md font-bold text-on-surface">Cow #104 Baselines</h3>
                <p className="font-label-sm text-xs text-on-surface-variant">Permanent Tag: RFID-1049281</p>
              </div>

              <div className="space-y-sm text-sm font-label-md">
                <div className="flex justify-between py-xs border-b border-outline-variant/10">
                  <span className="text-on-surface-variant">Lactation Stage:</span>
                  <span className="font-bold text-on-surface">Day 112 (Mid)</span>
                </div>
                <div className="flex justify-between py-xs border-b border-outline-variant/10">
                  <span className="text-on-surface-variant">Current Yield:</span>
                  <span className="font-bold text-on-surface">18.2 kg/day</span>
                </div>
                <div className="flex justify-between py-xs border-b border-outline-variant/10">
                  <span className="text-on-surface-variant">Age:</span>
                  <span className="font-semibold text-on-surface">4.2 Years</span>
                </div>
                <div className="flex justify-between py-xs border-b border-outline-variant/10">
                  <span className="text-on-surface-variant">Breed Type:</span>
                  <span className="font-semibold text-on-surface">HF Crossbred</span>
                </div>
                <div className="flex justify-between py-xs">
                  <span className="text-on-surface-variant">Historical Mastitis:</span>
                  <span className="font-semibold text-on-surface">None logged</span>
                </div>
              </div>
            </div>

            <div className="pt-md border-t border-outline-variant/30 text-center">
              <p className="font-label-sm text-[11px] text-on-surface-variant leading-relaxed mb-md">
                Alert triggered automatically via AI classifier due to concurrent rest deviation and SCC escalation.
              </p>
              <Link
                href="/diagnostic-confirmation"
                className="w-full py-sm bg-[#0B2545] text-white rounded text-center text-xs font-semibold hover:bg-[#0B2545]/90 transition-colors active:scale-[0.98] duration-100 block"
              >
                Perform CMT Verification
              </Link>
            </div>
          </div>
          
        </main>
      </div>
    </div>
  );
}
