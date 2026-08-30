
"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import { useState } from "react";

export default function OfflineMode() {
  const [online, setOnline] = useState(false);
  const [bufferCount, setBufferCount] = useState(14);
  const [syncing, setSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const addMockLog = () => {
    setBufferCount((prev) => prev + 1);
    setSyncSuccess(false);
  };

  const triggerSync = () => {
    if (!online || bufferCount === 0) return;

    setSyncing(true);
    setSyncSuccess(false);

    setTimeout(() => {
      setSyncing(false);
      setBufferCount(0);
      setSyncSuccess(true);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-on-surface">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-outline-variant bg-surface px-5 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <h1 className="truncate text-lg font-bold text-on-surface md:text-xl">
              Offline Synchronization
            </h1>

            <div className="hidden items-center gap-2 sm:flex">
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  online
                    ? "bg-primary-container"
                    : "animate-pulse bg-error"
                }`}
              />

              <span className="whitespace-nowrap text-xs text-on-surface-variant">
                {online ? "Simulated Online" : "Simulated Offline"}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setOnline(!online);
              setSyncSuccess(false);
            }}
            className={`shrink-0 rounded-md border px-3 py-2 text-xs font-semibold transition-colors active:scale-95 ${
              online
                ? "border-error/20 bg-error/10 text-error hover:bg-error/20"
                : "border-primary-container/20 bg-primary-container/10 text-primary-container hover:bg-primary-container/20"
            }`}
          >
            Go {online ? "Offline" : "Online"}
          </button>
        </header>

        {/* Main Content */}
        <main className="flex flex-1 items-center justify-center overflow-y-auto px-4 py-8 md:px-8 lg:px-12">
          <section className="w-full max-w-[920px] rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm md:p-10">
            {/* Hero */}
            <div className="grid items-center gap-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[#f7dfe0] text-[#c62828] shadow-sm">
                  <span className="material-symbols-outlined text-[68px]">
                    {online ? "cloud_sync" : "cloud_off"}
                  </span>

                  <span className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-surface bg-[#d93636] text-white shadow-sm">
                    <span className="material-symbols-outlined text-base">
                      {online ? "wifi" : "wifi_off"}
                    </span>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold leading-tight text-on-surface md:text-5xl">
                  Offline Queue Buffer
                </h2>

                <p className="mt-4 max-w-[620px] text-sm leading-7 text-on-surface-variant md:text-base">
                  Dairy farms often experience network blackouts. GoNidhan
                  buffers IoT sensor telemetry logs locally on device storage
                  and syncs automatically once internet connectivity is
                  restored.
                </p>
              </div>
            </div>

 {/* Stats */}
<div className="mx-auto mt-10 grid w-full max-w-[640px] grid-cols-2 gap-4">
  {/* Buffered Logs */}
  <div className="flex min-h-[82px] items-center gap-4 rounded-xl border border-outline-variant/40 bg-surface-container-low px-5 py-4">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-container/10 text-primary-container">
      <span className="material-symbols-outlined text-[22px]">
        database
      </span>
    </div>

    <div className="flex min-w-0 flex-col">
      <span className="text-2xl font-bold leading-none text-on-surface">
        {bufferCount}
      </span>

      <span className="mt-2 whitespace-nowrap text-xs font-medium text-on-surface-variant">
        Buffered Logs
      </span>
    </div>
  </div>

  {/* Network */}
  <div className="flex min-h-[82px] items-center gap-4 rounded-xl border border-outline-variant/40 bg-surface-container-low px-5 py-4">
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
        online
          ? "bg-primary-container/10 text-primary-container"
          : "bg-error/10 text-error"
      }`}
    >
      <span className="material-symbols-outlined text-[22px]">
        {online ? "wifi" : "wifi_off"}
      </span>
    </div>

    <div className="flex min-w-0 flex-col">
      <span
        className={`text-xl font-bold leading-none ${
          online ? "text-primary-container" : "text-error"
        }`}
      >
        {online ? "Ready" : "Offline"}
      </span>

      <span className="mt-2 whitespace-nowrap text-xs font-medium text-on-surface-variant">
        Network Link
      </span>
    </div>
  </div>
</div>

{/* Actions */}
<div className="mx-auto mt-5 flex w-full max-w-[640px] gap-4">
  <button
    onClick={addMockLog}
    className="flex h-12 flex-1 items-center justify-center rounded-lg border border-outline px-5 text-sm font-medium text-on-surface transition-colors hover:bg-surface-variant active:scale-[0.98]"
  >
    Log Telemetry Locally
  </button>

  <button
    onClick={triggerSync}
    disabled={!online || bufferCount === 0 || syncing}
    className={`flex h-12 flex-1 items-center justify-center rounded-lg px-5 text-sm font-semibold text-white transition-colors active:scale-[0.98] ${
      online && bufferCount > 0 && !syncing
        ? "bg-primary-container hover:bg-primary-container/90"
        : "cursor-not-allowed bg-outline-variant opacity-50"
    }`}
  >
    {syncing ? (
      <span className="flex items-center justify-center gap-2">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        Syncing...
      </span>
    ) : (
      "Sync Buffered Logs"
    )}
  </button>
</div>
            {/* Offline Message */}
            {!online && bufferCount > 0 && (
              <div className="mt-6 flex w-full items-center gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-600">
                <span className="material-symbols-outlined shrink-0 text-lg">
                  info
                </span>

                <p className="text-left text-xs leading-5">
                  Offline: Telemetry is currently logging to secure device
                  memory. Connect to sync.
                </p>
              </div>
            )}

            {/* Success Message */}
            {syncSuccess && (
              <div className="mt-6 flex w-full items-center gap-3 rounded-lg border border-primary-container/30 bg-primary-container/10 px-4 py-3 text-primary">
                <span className="material-symbols-outlined shrink-0 text-lg">
                  check_circle
                </span>

                <p className="text-left text-xs leading-5">
                  Success: Telemetry baselines successfully synced with
                  Central health ledger.
                </p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
