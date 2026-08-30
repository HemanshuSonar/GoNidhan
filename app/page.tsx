"use client";

import Header from "@/app/components/Header";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [selectedDemoCow, setSelectedDemoCow] = useState<string | null>(null);

  const mockCows = [
    { id: "8492", risk: "High Risk (89%)", trend: "Rapid Increase", color: "error", icon: "warning", border: "border-error", bg: "bg-error/10", text: "text-error" },
    { id: "7104", risk: "Med Risk (62%)", trend: "Elevated", color: "warning", icon: "info", border: "border-amber-500", bg: "bg-amber-500/10", text: "text-amber-500" },
    { id: "9021", risk: "Low Risk (12%)", trend: "Stable", color: "success", icon: "check_circle", border: "border-primary-container", bg: "bg-primary-container/10", text: "text-primary-container" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation Header */}
      <Header />

      <main className="flex-grow flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full max-w-[1280px] mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile py-xl md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
          <div className="flex flex-col gap-lg animate-fade-in">
            <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight font-bold">
              Predict Bovine Mastitis 7–14 Days Before Clinical Onset
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Shift from reactive treatments to proactive herd health management. GoNidhan leverages IoT telemetry and advanced Machine Learning to identify at-risk cows earlier, ensuring better yields and targeted care.
            </p>
            <div className="flex flex-wrap gap-md mt-sm">
              <Link
                href="/onboarding"
                className="px-6 py-3 bg-primary-container text-white font-label-md text-label-md rounded h-12 flex items-center justify-center hover:bg-primary-container/90 transition-all duration-200 active:scale-95 shadow-md shadow-primary-container/20"
              >
                Schedule Cooperative Demo
              </Link>
              <Link
                href="/cooperative-analytics"
                className="px-6 py-3 border border-outline text-on-surface font-label-md text-label-md rounded h-12 flex items-center justify-center hover:bg-surface-variant/40 transition-all duration-200 active:scale-95"
              >
                Explore Technical Deck
              </Link>
            </div>
          </div>

          {/* Interactive Dashboard Mockup Card */}
          <div className="bg-surface-container-lowest rounded-xl border border-surface-variant diagnostic-shadow p-lg flex flex-col gap-md w-full relative overflow-hidden transition-all duration-300 hover:border-primary/50">
            <div className="flex justify-between items-center border-b border-surface-variant pb-sm mb-sm">
              <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Herd Risk Overview</h3>
              <span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary">more_vert</span>
            </div>
            
            {/* Mock Data Rows */}
            <div className="flex flex-col gap-sm">
              {mockCows.map((cow) => (
                <div
                  key={cow.id}
                  onClick={() => setSelectedDemoCow(cow.id)}
                  className={`flex items-center justify-between p-sm bg-surface rounded border-l-4 ${cow.border} cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.01] ${
                    selectedDemoCow === cow.id ? "ring-2 ring-primary bg-primary/5" : ""
                  }`}
                >
                  <div className="flex items-center gap-md">
                    <span className={`material-symbols-outlined ${cow.text}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                      {cow.icon}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md font-bold">Cow ID: #{cow.id}</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">SCC Trend: {cow.trend}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-sm">
                    <span className={`px-2 py-1 ${cow.bg} ${cow.text} font-label-sm text-label-sm rounded-full font-semibold`}>
                      {cow.risk}
                    </span>
                    <span className="material-symbols-outlined text-outline-variant text-sm">arrow_forward_ios</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro-interactive popover explaining selection */}
            {selectedDemoCow && (
              <div className="mt-md p-md bg-primary-container/10 border border-primary-container/30 rounded-lg text-primary animate-fade-in flex justify-between items-center">
                <p className="font-label-sm text-label-sm">
                  Selected Cow #{selectedDemoCow}. Review diagnostic metrics, somatic cell trends, and feature attributions.
                </p>
                <Link
                  href={selectedDemoCow === "7104" ? "/cow/104" : "/risk-driver"}
                  className="font-label-sm text-label-sm font-bold underline whitespace-nowrap hover:text-surface-tint"
                >
                  View Details &rarr;
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Feature Strip */}
        <section className="w-full bg-surface-container py-xl border-y border-outline-variant">
          <div className="max-w-[1280px] mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="bg-surface-container-lowest p-lg rounded-xl soft-shadow border border-surface-variant flex flex-col gap-sm hover:border-primary transition-all duration-300 hover:-translate-y-1 cursor-default">
              <div className="h-12 w-12 rounded bg-primary-container/10 flex items-center justify-center text-primary-container mb-xs">
                <span className="material-symbols-outlined text-2xl">timeline</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Temporal 7–14d Forecasting</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Predictive models analyze time-series telemetry data to provide an early warning window, enabling non-antibiotic interventions.
              </p>
            </div>
            
            <div className="bg-surface-container-lowest p-lg rounded-xl soft-shadow border border-surface-variant flex flex-col gap-sm hover:border-primary transition-all duration-300 hover:-translate-y-1 cursor-default">
              <div className="h-12 w-12 rounded bg-primary-container/10 flex items-center justify-center text-primary-container mb-xs">
                <span className="material-symbols-outlined text-2xl">search_insights</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">SHAP Explainable Triage</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Understand exactly which variables (e.g., milk yield drop, activity changes) contributed to the risk score for confident decision making.
              </p>
            </div>
            
            <div className="bg-surface-container-lowest p-lg rounded-xl soft-shadow border border-surface-variant flex flex-col gap-sm hover:border-primary transition-all duration-300 hover:-translate-y-1 cursor-default">
              <div className="h-12 w-12 rounded bg-primary-container/10 flex items-center justify-center text-primary-container mb-xs">
                <span className="material-symbols-outlined text-2xl">health_and_safety</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Veterinary CMT &amp; AMR Gate</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Structured workflows ensure field validation (CMT) before antibiotic deployment, supporting global Antimicrobial Resistance (AMR) stewardship.
              </p>
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section className="w-full max-w-[1280px] mx-auto px-margin-desktop md:px-margin-desktop px-margin-mobile py-24 flex flex-col items-center gap-xl">
          <div className="text-center max-w-2xl">
            <h2 className="font-display-lg text-display-lg text-on-surface mb-sm font-bold">Structured Clinical Workflow</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              From data ingestion to field validation, GoNidhan provides a seamless pipeline for proactive mastitis management.
            </p>
          </div>
          
          <div className="w-full overflow-x-auto py-md">
            <div className="min-w-[800px] flex items-center justify-between relative px-xl">
              {/* Connecting Line */}
              <div className="absolute top-1/2 left-xl right-xl h-0.5 bg-outline-variant -z-10 -translate-y-1/2"></div>
              
              {/* Step 1 */}
              <Link href="/onboarding" className="flex flex-col items-center gap-sm bg-background p-sm z-10 w-48 hover:scale-105 transition-transform duration-200">
                <div className="h-10 w-10 rounded-full bg-primary-container text-white flex items-center justify-center border-4 border-background font-semibold">
                  1
                </div>
                <span className="font-label-md text-label-md text-center text-on-surface font-semibold hover:text-primary">Telemetry &amp; Farm Ingestion</span>
              </Link>
              
              {/* Step 2 */}
              <Link href="/farmer" className="flex flex-col items-center gap-sm bg-background p-sm z-10 w-48 hover:scale-105 transition-transform duration-200">
                <div className="h-10 w-10 rounded-full bg-primary-container text-white flex items-center justify-center border-4 border-background font-semibold">
                  2
                </div>
                <span className="font-label-md text-label-md text-center text-on-surface font-semibold hover:text-primary">Cow Baseline ML Engine</span>
              </Link>
              
              {/* Step 3 */}
              <Link href="/risk-driver" className="flex flex-col items-center gap-sm bg-background p-sm z-10 w-48 hover:scale-105 transition-transform duration-200">
                <div className="h-10 w-10 rounded-full bg-primary-container text-white flex items-center justify-center border-4 border-background font-semibold">
                  3
                </div>
                <span className="font-label-md text-label-md text-center text-on-surface font-semibold hover:text-primary">SHAP Risk Triage</span>
              </Link>
              
              {/* Step 4 */}
              <Link href="/diagnostic-confirmation" className="flex flex-col items-center gap-sm bg-background p-sm z-10 w-48 hover:scale-105 transition-transform duration-200">
                <div className="h-10 w-10 rounded-full border-2 border-primary-container text-primary-container bg-background flex items-center justify-center font-semibold">
                  4
                </div>
                <span className="font-label-md text-label-md text-center text-on-surface-variant font-semibold hover:text-primary">Field CMT &amp; Vet Validation</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant bg-surface-container-highest">
        <div className="flex flex-col md:flex-row justify-between items-center gap-lg max-w-[1280px] mx-auto w-full px-margin-mobile md:px-margin-desktop py-xl">
          
          <div className="flex flex-col gap-xs items-center md:items-start text-center md:text-left">
            <span className="font-headline-md text-headline-md font-bold text-on-surface">
              GoNidhan
            </span>

            <span className="font-label-sm text-label-sm text-on-surface-variant max-w-md text-center md:text-left">
              © GoNidhan. Aligned with National Digital Livestock Mission (NDLM) &amp; One Health Standards.
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center md:justify-end gap-md text-center md:text-right">
            <Link
              className="font-label-sm text-label-sm text-on-surface-variant hover:underline transition-all cursor-pointer whitespace-nowrap"
              href="#"
            >
              Privacy Policy
            </Link>

            <Link
              className="font-label-sm text-label-sm text-on-surface-variant hover:underline transition-all cursor-pointer whitespace-nowrap"
              href="#"
            >
              Terms of Service
            </Link>

            <Link
              className="font-label-sm text-label-sm text-on-surface-variant hover:underline transition-all cursor-pointer whitespace-nowrap"
              href="#"
            >
              Contact Support
            </Link>

            <Link
              className="font-label-sm text-label-sm text-on-surface-variant hover:underline transition-all cursor-pointer whitespace-nowrap"
              href="#"
            >
              Technical Documentation
            </Link>
          </nav>

        </div>
      </footer>
    </div>
  );
}