"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

export default function Onboarding() {
  const [step, setStep] = useState(1);
  
  // Form states
  const [farmName, setFarmName] = useState("");
  const [gpsLocation, setGpsLocation] = useState("");
  const [lactatingCount, setLactatingCount] = useState(50);
  const [species, setSpecies] = useState<"zebu" | "crossbred" | "buffalo">("crossbred");
  const [ingestion, setIngestion] = useState("rfid");
  const [detectingGps, setDetectingGps] = useState(false);

  // Step 2 states
  const [baselineScc, setBaselineScc] = useState(180000);
  const [milkingFreq, setMilkingFreq] = useState("2");
  
  // Step 3 states
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStatus, setSyncStatus] = useState("idle"); // idle | syncing | completed

  const autoDetectGps = () => {
    setDetectingGps(true);
    setTimeout(() => {
      setGpsLocation("Lat: 29.1492° N, Lng: 75.7217° E (Hisar Center)");
      setDetectingGps(false);
    }, 1200);
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
      triggerSync();
    }
  };

  const triggerSync = () => {
    setSyncStatus("syncing");
    setSyncProgress(10);
    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSyncStatus("completed");
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="w-full border-b border-outline-variant bg-surface flex items-center justify-between px-lg h-16 z-20">
          <span className="font-headline-md text-headline-md font-bold text-primary">GoNidhan Platform</span>
          <Link href="/" className="text-on-surface-variant hover:text-primary text-sm font-label-md">
            Exit Wizard
          </Link>
        </header>

        {/* Wizard Panel */}
        <main className="flex-grow flex flex-col items-center py-xl px-margin-mobile md:px-margin-desktop max-w-[800px] mx-auto w-full animate-fade-in">
          
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-lg text-center text-on-background font-bold">
            Farm &amp; Herd Onboarding
          </h1>

          {/* Step Progress Indicators */}
          <div className="w-full mb-xl">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-outline-variant -z-10 -translate-y-1/2 rounded-full hidden md:block"></div>
              <div
                style={{ width: step === 1 ? "16%" : step === 2 ? "50%" : "100%" }}
                className="absolute top-1/2 left-0 h-[2px] bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-300 hidden md:block"
              ></div>
              
              {/* Step 1 */}
              <div className="flex flex-col items-center gap-sm bg-background md:px-sm">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-label-md text-label-md font-bold transition-colors ${
                  step >= 1 ? "bg-primary text-on-primary" : "border-2 border-outline-variant bg-surface-container-lowest text-on-surface-variant"
                }`}>
                  1
                </div>
                <span className={`font-label-md text-label-md hidden md:block ${step >= 1 ? "text-primary font-bold" : "text-on-surface-variant"}`}>
                  Farm Details
                </span>
              </div>
              
              {/* Step 2 */}
              <div className="flex flex-col items-center gap-sm bg-background md:px-sm">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-label-md text-label-md font-bold transition-colors ${
                  step >= 2 ? "bg-primary text-on-primary" : "border-2 border-outline-variant bg-surface-container-lowest text-on-surface-variant"
                }`}>
                  2
                </div>
                <span className={`font-label-md text-label-md hidden md:block ${step >= 2 ? "text-primary font-bold" : "text-on-surface-variant"}`}>
                  Herd Baseline
                </span>
              </div>
              
              {/* Step 3 */}
              <div className="flex flex-col items-center gap-sm bg-background md:px-sm">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-label-md text-label-md font-bold transition-colors ${
                  step >= 3 ? "bg-primary text-on-primary" : "border-2 border-outline-variant bg-surface-container-lowest text-on-surface-variant"
                }`}>
                  3
                </div>
                <span className={`font-label-md text-label-md hidden md:block ${step >= 3 ? "text-primary font-bold" : "text-on-surface-variant"}`}>
                  Hardware Sync
                </span>
              </div>
            </div>
          </div>

          {/* Form Step Cards */}
          <div className="w-full bg-surface-container-lowest rounded-xl soft-shadow border border-surface-container p-lg md:p-xl flex flex-col gap-xl">
            
            {step === 1 && (
              /* Step 1: Farm Details */
              <div className="space-y-lg">
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="farm-name">
                    Farm / Shed Name
                  </label>
                  <input
                    className="w-full h-12 px-md border border-outline rounded-md bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow text-on-surface font-body-md outline-none"
                    id="farm-name"
                    placeholder="e.g. Green Valley Dairy"
                    type="text"
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Geographic Location
                  </label>
                  <div className="flex flex-col md:flex-row gap-sm w-full">
                    <button
                      onClick={autoDetectGps}
                      className="h-12 px-md border border-outline rounded-md flex items-center gap-sm justify-center text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors shrink-0 outline-none cursor-pointer active:scale-95 duration-100"
                      type="button"
                    >
                      <span className="material-symbols-outlined icon-fill">location_on</span>
                      {detectingGps ? "Detecting..." : "Auto-detect GPS"}
                    </button>
                    <input
                      className="flex-grow h-12 px-md border border-outline rounded-md bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow text-on-surface font-body-md outline-none"
                      placeholder="Village / Block Name"
                      type="text"
                      value={gpsLocation}
                      onChange={(e) => setGpsLocation(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Total Lactating Animals
                  </label>
                  <div className="flex items-center gap-md border border-outline rounded-md w-fit p-1 bg-surface-container-lowest">
                    <button
                      onClick={() => setLactatingCount(Math.max(1, lactatingCount - 1))}
                      className="w-10 h-10 rounded hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors cursor-pointer outline-none"
                      type="button"
                    >
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <input
                      className="w-20 text-center font-headline-md text-headline-md text-on-surface bg-transparent border-none focus:ring-0 outline-none p-0"
                      type="number"
                      value={lactatingCount}
                      onChange={(e) => setLactatingCount(parseInt(e.target.value) || 0)}
                    />
                    <button
                      onClick={() => setLactatingCount(lactatingCount + 1)}
                      className="w-10 h-10 rounded hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors cursor-pointer outline-none"
                      type="button"
                    >
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-sm">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Dominant Cattle Species
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                    <button
                      onClick={() => setSpecies("zebu")}
                      className={`border rounded-lg p-md flex flex-col items-center gap-sm transition-all text-center h-full focus:outline-none ${
                        species === "zebu" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-outline hover:border-primary-container"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[48px] mb-xs">cruelty_free</span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">Indigenous Zebu</span>
                    </button>
                    <button
                      onClick={() => setSpecies("crossbred")}
                      className={`border rounded-lg p-md flex flex-col items-center gap-sm transition-all text-center h-full focus:outline-none ${
                        species === "crossbred" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-outline hover:border-primary-container"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[48px] mb-xs">pets</span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">Crossbred Cow</span>
                    </button>
                    <button
                      onClick={() => setSpecies("buffalo")}
                      className={`border rounded-lg p-md flex flex-col items-center gap-sm transition-all text-center h-full focus:outline-none ${
                        species === "buffalo" ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-outline hover:border-primary-container"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[48px] mb-xs">bug_report</span>
                      <span className="font-label-md text-label-md text-on-surface font-bold">Murrah Buffalo</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Data Ingestion Method
                  </label>
                  <div className="flex flex-wrap gap-sm">
                    {["RFID Ear Tags", "In-Line Sensors", "Manual Yield Logging"].map((method, idx) => {
                      const val = idx === 0 ? "rfid" : idx === 1 ? "sensor" : "manual";
                      return (
                        <button
                          key={val}
                          onClick={() => setIngestion(val)}
                          className={`px-md py-sm border rounded-full font-label-md text-label-md transition-colors cursor-pointer focus:outline-none ${
                            ingestion === val
                              ? "bg-primary-container text-white border-primary-container"
                              : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container border-outline-variant/30"
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              /* Step 2: Herd Baseline */
              <div className="space-y-lg">
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Initial Somatic Cell Count Baseline
                  </label>
                  <div className="flex items-center gap-md border border-outline rounded-md w-fit p-1 bg-surface-container-lowest">
                    <button
                      onClick={() => setBaselineScc(Math.max(50000, baselineScc - 10000))}
                      className="w-10 h-10 rounded hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors cursor-pointer outline-none"
                    >
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <input
                      className="w-32 text-center font-headline-md text-headline-md text-on-surface bg-transparent border-none focus:ring-0 outline-none p-0"
                      type="text"
                      value={baselineScc.toLocaleString()}
                      readOnly
                    />
                    <button
                      onClick={() => setBaselineScc(baselineScc + 10000)}
                      className="w-10 h-10 rounded hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors cursor-pointer outline-none"
                    >
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <span className="text-xs text-on-surface-variant mt-xs">Default baseline: 180,000 cells/ml (Healthy limit is &lt; 200,000)</span>
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Milking Frequency
                  </label>
                  <div className="flex gap-sm">
                    {["Once a day", "Twice a day (standard)", "Three times a day"].map((freq, idx) => {
                      const val = String(idx + 1);
                      return (
                        <button
                          key={val}
                          onClick={() => setMilkingFreq(val)}
                          className={`px-md py-sm border rounded-md font-label-md text-label-md transition-colors cursor-pointer focus:outline-none ${
                            milkingFreq === val
                              ? "bg-primary text-white border-primary"
                              : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container border-outline-variant/30"
                          }`}
                        >
                          {freq}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">
                    Bulk Import Telemetry Data (Optional)
                  </label>
                  <div className="border-2 border-dashed border-outline-variant/60 rounded-lg p-lg text-center bg-surface hover:bg-surface-container/20 transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-3xl text-outline-variant mb-xs">cloud_upload</span>
                    <p className="font-label-md text-on-surface font-bold">Drag and drop file here</p>
                    <p className="font-label-sm text-[11px] text-on-surface-variant mt-xs">CSV, TSV, or XLS logs of daily yields.</p>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              /* Step 3: Hardware Sync */
              <div className="space-y-lg py-lg text-center">
                <div className="flex flex-col items-center gap-md">
                  {syncStatus === "syncing" && (
                    <>
                      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <h3 className="font-headline-md text-headline-md font-bold text-primary">Synchronizing Herd Telemetry</h3>
                      <p className="font-body-md text-on-surface-variant max-w-sm">
                        GoNidhan is checking regional NDLM registries and testing sensor connections.
                      </p>
                    </>
                  )}
                  {syncStatus === "completed" && (
                    <>
                      <span className="material-symbols-outlined text-[64px] text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                        check_circle
                      </span>
                      <h3 className="font-headline-md text-headline-md font-bold text-primary-container">Synchronization Complete</h3>
                      <p className="font-body-md text-on-surface-variant max-w-sm">
                        {farmName || "Green Valley Dairy"} is now fully registered. Baseline telemetry is active.
                      </p>
                    </>
                  )}
                </div>

                <div className="w-full bg-surface-container rounded-full h-2.5 overflow-hidden">
                  <div
                    style={{ width: `${syncProgress}%` }}
                    className="bg-primary h-2.5 rounded-full transition-all duration-300"
                  ></div>
                </div>
                <span className="font-mono text-xs text-on-surface-variant">{syncProgress}% Synced</span>
              </div>
            )}

            {/* Form actions row */}
            <div className="flex justify-between items-center border-t border-outline-variant/30 pt-lg">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-md py-2 border border-outline text-on-surface font-label-md text-label-md rounded hover:bg-surface-variant transition-colors cursor-pointer focus:outline-none"
                  type="button"
                >
                  Back Step
                </button>
              ) : (
                <div></div>
              )}

              {syncStatus !== "completed" ? (
                <button
                  onClick={handleNextStep}
                  className="px-md py-2 bg-primary text-white font-label-md text-label-md rounded hover:bg-primary/95 transition-colors cursor-pointer focus:outline-none font-semibold active:scale-95 duration-100"
                  type="button"
                >
                  {step === 2 ? "Start Sync" : "Next Step"}
                </button>
              ) : (
                <Link
                  href="/farmer"
                  className="px-md py-2 bg-primary-container text-white font-label-md text-label-md rounded hover:bg-primary-container/90 transition-colors font-semibold active:scale-95 duration-100"
                >
                  Open Dashboard &rarr;
                </Link>
              )}
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
