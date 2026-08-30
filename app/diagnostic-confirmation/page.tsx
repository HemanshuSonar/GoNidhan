"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

type CMTScore = "negative" | "trace" | "1+" | "2+" | "3+";

export default function DiagnosticConfirmation() {
  const [selectedCow, setSelectedCow] = useState("8492");
  const [cmtScore, setCmtScore] = useState<CMTScore>("1+");
  const [quarters, setQuarters] = useState({
    leftFront: false,
    rightFront: false,
    leftRear: false,
    rightRear: false,
  });
  const quarterLabels: Record<keyof typeof quarters, string> = {
    leftFront: "Left Front",
    rightFront: "Right Front",
    leftRear: "Left Rear",
    rightRear: "Right Rear",
  };
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const getTreatmentAdvice = (score: CMTScore) => {
    switch (score) {
      case "negative":
        return "Baseline normal. Retain animal in milking herd. Re-check in 7 days.";
      case "trace":
        return "Sub-clinical alert. Feed nutritional mineral supplements. Monitor daily conductivity yield.";
      case "1+":
        return "Mild sub-clinical mastitis. Administer non-antibiotic herbal Mastitis Gel (Mastilep) and perform frequent milking (3x daily). Do not administer antibiotics.";
      case "2+":
        return "Moderate mastitis. Isolate animal immediately. Apply warm compresses and herbal gels. Monitor somatic baselines. Vet review required before antibiotic administration.";
      case "3+":
        return "Severe clinical mastitis. Isolate animal, discard yield safely. Administer veterinarian-prescribed antibiotic treatment. Register antibiotic deployment for AMR stewardship records.";
      default:
        return "Perform California Mastitis Test (CMT) to receive recommendation.";
    }
  };

  const handleQuarterToggle = (key: keyof typeof quarters) => {
    setQuarters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Diagnostic Confirmation</h1>
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full font-semibold">Field Validation Form</span>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-label-md flex items-center gap-sm">
              <span className="material-symbols-outlined text-base">home</span> Public Landing
            </Link>
          </div>
        </header>

        {/* Confirmation Form Workspace */}
        <main className="mx-auto flex w-full max-w-[1380px] flex-grow animate-fade-in flex-col gap-lg overflow-y-auto p-lg md:p-xl lg:grid lg:grid-cols-[minmax(0,1.6fr)_360px] lg:items-stretch lg:gap-xl">
          
          {/* Main Form Fields (Left Panel) */}
          <div className="min-w-0 rounded-xl border border-outline-variant bg-surface-container-lowest p-lg soft-shadow md:p-xl lg:min-h-[640px]">
            {submitted ? (
              /* Success confirmation state */
              <div className="py-xl text-center space-y-md flex flex-col items-center justify-center h-full animate-scale-up">
                <span className="material-symbols-outlined text-[64px] text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
                <h3 className="font-headline-md text-headline-md font-bold text-primary-container">Diagnostic Submitted Successfully</h3>
                <p className="font-body-md text-on-surface-variant max-w-md">
                  California Mastitis Test results for Cow #{selectedCow} have been locked in the One Health decentralized dairy ledger.
                </p>
                <div className="flex gap-md pt-md">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setNotes("");
                      setQuarters({ leftFront: false, rightFront: false, leftRear: false, rightRear: false });
                    }}
                    className="px-md py-2 border border-outline text-on-surface font-label-md rounded hover:bg-surface-variant transition-colors outline-none cursor-pointer"
                  >
                    Submit Another Test
                  </button>
                  <Link
                    href="/triage"
                    className="px-md py-2 bg-primary text-white font-label-md rounded hover:bg-primary/95 transition-colors font-semibold active:scale-95 duration-100"
                  >
                    Back to Triage Queue
                  </Link>
                </div>
              </div>
            ) : (
              /* Diagnostic form input state */
              <form onSubmit={handleSubmit} className="space-y-lg">
                <div className="border-b border-outline-variant pb-sm">
                  <h2 className="font-headline-md text-headline-md font-bold text-primary">Field CMT Diagnostic Report</h2>
                  <p className="font-label-sm text-xs text-on-surface-variant">Perform Californian Mastitis Test to validate ML alarm triggers.</p>
                </div>

               {/* Cow Selection Dropdown */}
<div className="flex w-full flex-col gap-3">
  <label
    htmlFor="cow-select"
    className="text-base font-semibold text-on-surface md:text-lg"
  >
    Select Target Cow ID
  </label>

  <select
    id="cow-select"
    value={selectedCow}
    onChange={(e) => setSelectedCow(e.target.value)}
    className="h-12 w-full max-w-[640px] rounded-lg border border-outline bg-surface-container-lowest px-4 text-sm text-on-surface outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/20 md:text-base"
  >
    <option value="8492">
      Cow ID: #8492 (Sahiwal Cross)
    </option>
    <option value="7104">
      Cow ID: #7104 (HF Cross)
    </option>
    <option value="4019">
      Cow ID: #4019 (Aman Milk Coop)
    </option>
    <option value="5502">
      Cow ID: #5502 (Bharat Dairy)
    </option>
  </select>
</div>
                {/* CMT Score Selector Toggles */}
                <div className="flex w-full flex-col gap-sm">
                  <label className="block font-label-md text-label-md font-semibold text-on-surface">
                    California Mastitis Test (CMT) Score
                  </label>
                  <div className="flex flex-wrap gap-xs">
                    {(["negative", "trace", "1+", "2+", "3+"] as CMTScore[]).map((score) => (
                      <button
                        key={score}
                        type="button"
                        onClick={() => setCmtScore(score)}
                        className={`min-w-[88px] rounded-md border px-md py-sm text-center font-label-md text-label-md capitalize transition-all duration-150 outline-none ${
                          cmtScore === score
                            ? "border-primary bg-primary text-white font-semibold shadow-sm"
                            : "border-outline-variant/40 bg-surface-container-low text-on-surface-variant hover:border-primary/50 hover:bg-surface-container"
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Affected Udder Quarters */}
<div className="flex w-full flex-col gap-4">
  <label className="text-base font-semibold text-on-surface md:text-lg">
    Affected Udder Quarters
  </label>

  <div className="grid w-full max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-2">
    {(Object.keys(quarters) as Array<keyof typeof quarters>).map((key) => (
      <button
        key={key}
        type="button"
        onClick={() => handleQuarterToggle(key)}
        className={`flex min-h-[72px] w-full items-center justify-between rounded-lg border px-5 py-4 text-left transition-all duration-150 outline-none ${
          quarters[key]
            ? "border-primary bg-primary/5 ring-1 ring-primary"
            : "border-outline bg-surface-container-low hover:border-primary-container"
        }`}
      >
        <span className="text-sm font-medium text-on-surface md:text-base">
          {quarterLabels[key]}
        </span>

        <span
          className={`material-symbols-outlined shrink-0 text-[22px] ${
            quarters[key]
              ? "text-primary"
              : "text-outline-variant"
          }`}
        >
          {quarters[key]
            ? "check_box"
            : "check_box_outline_blank"}
        </span>
      </button>
    ))}
  </div>
</div>
                {/* Notes box */}
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold" htmlFor="notes">
                    Veterinarian Diagnostic Notes
                  </label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Swelling detected in left rear quarter. Herbal paste applied."
                    className="w-full h-24 p-md border border-outline rounded-md bg-surface-container-lowest text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow font-body-md"
                  ></textarea>
                </div>

                {/* Submit row */}
                <div className="border-t border-outline-variant/30 pt-lg text-right">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-md py-2 bg-primary text-white font-label-md font-semibold rounded hover:bg-primary/95 transition-colors outline-none cursor-pointer active:scale-95 duration-100 flex items-center justify-center gap-xs ml-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>Submit Confirmation Form</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Dynamic treatment advice card (Right Panel) */}
          <div className="flex h-full w-full shrink-0 flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-lg soft-shadow lg:sticky lg:top-6 lg:min-h-[640px]">
            <div className="space-y-lg flex-1">
              <div className="border-b border-outline-variant pb-sm">
                <h3 className="font-headline-md text-headline-md font-bold text-on-surface">AMR Guidance System</h3>
                <p className="font-label-sm text-xs text-on-surface-variant">Automated treatment decision gate</p>
              </div>

              {/* Dynamic recommendation display */}
              <div className="space-y-md">
                <div className="p-md bg-surface-container rounded-lg border border-outline-variant/30">
                  <span className="block font-label-sm text-xs text-on-surface-variant uppercase tracking-wider mb-xs">Recommended Therapy</span>
                  <p className="font-body-md text-sm text-on-surface leading-relaxed">
                    {getTreatmentAdvice(cmtScore)}
                  </p>
                </div>
                
                <div className="flex gap-xs items-center text-on-surface-variant text-[11px] font-label-sm leading-relaxed p-sm border border-outline-variant/40 rounded-lg">
                  <span className="material-symbols-outlined text-primary text-sm">shield</span>
                  <span>Aligns with WHO and One Health guidelines for agricultural antimicrobial stewardship.</span>
                </div>
              </div>
            </div>

            <div className="pt-md border-t border-outline-variant/30">
              <Link
                href="/risk-driver"
                className="w-full py-sm border border-outline text-on-surface rounded text-center text-xs font-semibold hover:bg-surface-variant transition-colors active:scale-[0.98] duration-100 block"
              >
                Review SHAP Risk Drivers &rarr;
              </Link>
            </div>
          </div>
          
        </main>
      </div>
    </div>
  );
}
