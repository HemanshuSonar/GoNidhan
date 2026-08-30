"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

interface SHAPFeature {
  name: string;
  value: string;
  shapWeight: number; // Positive increases risk, negative decreases
  desc: string;
}

interface SampleCow {
  id: string;
  name: string;
  risk: number;
  features: SHAPFeature[];
}

export default function RiskDriver() {
  const samples: SampleCow[] = [
    {
      id: "8492",
      name: "Cow #8492 (Sahiwal Cross)",
      risk: 89,
      features: [
        { name: "Somatic Cell Count (SCC) Trend", value: "480k cells/ml", shapWeight: 0.38, desc: "SCC spike signals localized inflammatory response." },
        { name: "Rumination Drop", value: "-24% past 48h", shapWeight: 0.22, desc: "Reduced digestion duration is highly correlated with clinical pain." },
        { name: "Udder Telemetry Conductivity", value: "+18% deviation", shapWeight: 0.16, desc: "High milk conductivity signals high ion concentrations from tissue damage." },
        { name: "Daily Milk Yield", value: "-12% drop", shapWeight: 0.11, desc: "Yield drop is a trailing indicator of systemic infection." },
        { name: "Resting Time Variation", value: "-45 mins", shapWeight: -0.06, desc: "Agitation/rest time drops suggest cow discomfort." },
      ],
    },
    {
      id: "7104",
      name: "Cow #7104 (HF Cross)",
      risk: 62,
      features: [
        { name: "Activity Drops", value: "-18% activity", shapWeight: 0.28, desc: "Lethargy suggests onset of localized udder inflammation." },
        { name: "Resting Duration Increase", value: "+2.2 hours", shapWeight: 0.18, desc: "Prolonged resting patterns suggests clinical fatigue." },
        { name: "Udder Telemetry Conductivity", value: "+12% deviation", shapWeight: 0.14, desc: "Moderate conductivity shift indicates early stage sub-clinical mastitis." },
        { name: "Somatic Cell Count (SCC)", value: "280k cells/ml", shapWeight: 0.08, desc: "Mild SCC elevation remains near the critical threshold." },
        { name: "Dry Matter Ingestion", value: "Normal", shapWeight: -0.12, desc: "Consistent feeding intake drags risk factor downwards." },
      ],
    },
  ];

  const [activeSampleId, setActiveSampleId] = useState("8492");
  const [selectedFeature, setSelectedFeature] = useState<SHAPFeature | null>(null);

  const activeCow = samples.find((s) => s.id === activeSampleId) || samples[0];

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">SHAP Risk Drivers</h1>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-semibold">Explainable AI</span>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-label-md flex items-center gap-sm">
              <span className="material-symbols-outlined text-base">home</span> Public Landing
            </Link>
          </div>
        </header>

        {/* Explainable AI Dashboard Body */}
        <main className="flex-grow overflow-y-auto p-lg md:p-xl flex flex-col lg:flex-row gap-lg max-w-[1200px] w-full mx-auto animate-fade-in">
          
          {/* Main SHAP Chart Display (Left Panel) */}
          <div className="flex-grow bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col gap-lg justify-between">
            <div className="space-y-sm">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-sm border-b border-outline-variant pb-sm">
                <div>
                  <h2 className="font-headline-md text-headline-md font-bold text-primary">Biometric Contribution Explainer</h2>
                  <p className="font-label-sm text-xs text-on-surface-variant">SHAP values demonstrate how biometric telemetry deviations push alert risk score up or down.</p>
                </div>
                
                {/* Cow Sample Selector */}
                <div className="flex items-center gap-sm shrink-0">
                  <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="cow-select">Target Cow:</label>
                  <select
                    id="cow-select"
                    value={activeSampleId}
                    onChange={(e) => {
                      setActiveSampleId(e.target.value);
                      setSelectedFeature(null);
                    }}
                    className="px-sm py-1 border border-outline-variant rounded-md text-sm bg-surface-container-low text-on-surface focus:outline-none focus:ring-1 focus:ring-primary outline-none"
                  >
                    {samples.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SHAP Chart Explanation Block */}
              <div className="bg-surface p-sm border border-outline-variant/40 rounded-lg flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>help</span>
                <p className="font-label-sm text-[11px] text-on-surface-variant leading-relaxed">
                  <strong>How to read:</strong> Red bars (+) increase the probability of mastitis. Green/Blue bars (-) suggest healthy baseline parameters pulling the risk down. Select a variable bar to view clinical details.
                </p>
              </div>
            </div>

            {/* Horizontal Bar Chart Component */}
            <div className="space-y-md my-sm">
              {activeCow.features.map((feature, idx) => {
                const isPositive = feature.shapWeight > 0;
                const weightPercent = `${Math.abs(feature.shapWeight) * 100}%`;
                const isSelected = selectedFeature?.name === feature.name;

                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedFeature(feature)}
                    className={`p-sm rounded-lg border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-sm ${
                      isSelected
                        ? "bg-primary-container/10 border-primary-container shadow-sm"
                        : "border-transparent hover:bg-surface-container-low"
                    }`}
                  >
                    {/* Feature Label & Value */}
                    <div className="sm:w-1/3 min-w-0">
                      <span className="block font-label-md text-label-md font-bold truncate text-on-surface">{feature.name}</span>
                      <span className="font-label-sm text-xs text-on-surface-variant">{feature.value}</span>
                    </div>

                    {/* Bar visual representation */}
                    <div className="flex-1 flex items-center gap-sm h-6 relative bg-surface rounded-full overflow-hidden border border-outline-variant/30 px-xs">
                      {isPositive ? (
                        <div
                          style={{ width: weightPercent }}
                          className="bg-error h-4 rounded-full transition-all duration-500 hover:opacity-85"
                        ></div>
                      ) : (
                        <div
                          style={{ width: weightPercent }}
                          className="bg-primary-container h-4 rounded-full transition-all duration-500 hover:opacity-85"
                        ></div>
                      )}
                      
                      <span className="font-mono text-xs text-on-surface font-semibold ml-auto pr-xs">
                        {isPositive ? "+" : ""}{(feature.shapWeight * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Total Prediction Score Panel */}
            <div className="border-t border-outline-variant/30 pt-md flex justify-between items-center">
              <div>
                <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider">Final Risk Output</span>
                <span className="block font-headline-lg text-headline-lg text-primary font-bold">{activeCow.risk}% Probability</span>
              </div>
              <Link
                href="/triage"
                className="px-md py-2 bg-primary text-white font-label-md text-label-md rounded hover:bg-primary/95 transition-colors font-semibold active:scale-95 duration-100"
              >
                Launch Triage Workspace
              </Link>
            </div>
          </div>

          {/* Clinical Insights Drawer (Right Panel) */}
          <div className="w-full lg:w-80 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg soft-shadow flex flex-col justify-between shrink-0">
            {selectedFeature ? (
              <div className="space-y-lg flex-1 flex flex-col justify-between">
                <div className="space-y-md animate-fade-in">
                  <div className="border-b border-outline-variant pb-sm">
                    <h3 className="font-headline-md text-base font-semibold text-on-surface">
                      {selectedFeature.name}
                    </h3>
                    <span className="font-label-sm text-xs text-on-surface-variant">Biometric Contribution Detail</span>
                  </div>

                  <div className="space-y-sm text-sm">
                    <div>
                      <span className="block font-semibold text-on-surface">Registered Value:</span>
                      <span className="font-mono text-primary-container font-bold">{selectedFeature.value}</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-on-surface">SHAP Attribution Weight:</span>
                      <span className={`font-mono font-bold ${selectedFeature.shapWeight > 0 ? "text-error" : "text-primary-container"}`}>
                        {selectedFeature.shapWeight > 0 ? "+" : ""}{(selectedFeature.shapWeight * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold text-on-surface">Clinical Reasoning:</span>
                      <p className="text-on-surface-variant text-xs leading-relaxed mt-xs">
                        {selectedFeature.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-md border-t border-outline-variant/30 text-center">
                  <Link
                    href="/cow/104"
                    className="w-full py-sm bg-[#0B2545] text-white rounded text-center text-xs font-semibold hover:bg-[#0B2545]/90 transition-colors active:scale-[0.98] duration-100 block"
                  >
                    View Cow #104 Biometric Charts
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-on-surface-variant py-xl">
                <span className="material-symbols-outlined text-4xl text-outline-variant">info</span>
                <p className="mt-sm font-label-md">Select variable contribution bar to pull up diagnostic clinical explanations.</p>
              </div>
            )}
          </div>
          
        </main>
      </div>
    </div>
  );
}
