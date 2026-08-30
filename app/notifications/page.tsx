"use client";

import DashboardSidebar from "@/app/components/Sidebar";
import Link from "next/link";
import { useState } from "react";

interface Notification {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  desc: string;
  time: string;
  unread: boolean;
  link?: string;
  linkLabel?: string;
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "critical",
      title: "High Mastitis Risk Alert - Cow #8492",
      desc: "Somatic Cell Count trend exceeded 450k cells/ml. Rumination has dropped 24% over the last 48 hours. Veterinary validation required.",
      time: "10 mins ago",
      unread: true,
      link: "/cow/104",
      linkLabel: "View Biometrics",
    },
    {
      id: "2",
      type: "warning",
      title: "Offline Telemetry Buffered",
      desc: "14 biometric logs were stored locally due to network drop. System will sync automatically once internet connectivity is restored.",
      time: "2 hours ago",
      unread: true,
      link: "/offline",
      linkLabel: "Sync Panel",
    },
    {
      id: "3",
      type: "info",
      title: "Onboarding Completed",
      desc: "Farm parameters and initial herd baseline for Green Valley Dairy successfully synchronized with One Health national registry.",
      time: "1 day ago",
      unread: false,
    },
    {
      id: "4",
      type: "critical",
      title: "Urgent CMT Test Pending - Cow #4019",
      desc: "Cow #4019 has been isolated for 24 hours. The California Mastitis Test result is pending veterinarian diagnostic upload.",
      time: "1 day ago",
      unread: true,
      link: "/diagnostic-confirmation",
      linkLabel: "Upload CMT",
    },
  ]);

  const [activeFilter, setActiveFilter] = useState<"all" | "critical" | "unread">("all");

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const clearNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === "critical") return n.type === "critical";
    if (activeFilter === "unread") return n.unread;
    return true;
  });

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      {/* Sidebar navigation */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 border-b border-outline-variant bg-surface flex items-center justify-between px-lg z-20">
          <div className="flex items-center gap-md">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Notification Center</h1>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 bg-error text-white text-xs rounded-full font-bold">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <div className="flex items-center gap-md">
            <button
              onClick={markAllAsRead}
              className="text-primary hover:text-surface-tint text-sm font-label-md transition-colors"
            >
              Mark all as read
            </button>
          </div>
        </header>

        {/* Notifications Container */}
        <main className="flex-1 overflow-y-auto p-lg md:p-xl space-y-xl max-w-[1000px] w-full mx-auto animate-fade-in">
          
          {/* Diagnostic Mode Toggles */}
          <div className="flex justify-between items-center border-b border-outline-variant pb-sm">
            <div className="flex gap-sm">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-colors ${
                  activeFilter === "all" ? "bg-primary text-white font-semibold" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                All Messages ({notifications.length})
              </button>
              <button
                onClick={() => setActiveFilter("critical")}
                className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-colors ${
                  activeFilter === "critical" ? "bg-primary text-white font-semibold" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                Critical Warnings
              </button>
              <button
                onClick={() => setActiveFilter("unread")}
                className={`px-sm py-1 font-label-sm text-label-sm rounded-md transition-colors ${
                  activeFilter === "unread" ? "bg-primary text-white font-semibold" : "text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                Unread Messages
              </button>
            </div>
          </div>

          {/* List of Notification Cards */}
          <div className="flex flex-col gap-md">
            {filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-lg rounded-xl border soft-shadow flex items-start gap-md relative overflow-hidden transition-all duration-300 ${
                  notif.unread
                    ? "bg-surface-container-lowest border-outline-variant"
                    : "bg-surface-container-low/50 border-outline-variant/30 opacity-70"
                }`}
              >
                {/* Visual marker left */}
                {notif.unread && (
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                    notif.type === "critical" ? "bg-error" : notif.type === "warning" ? "bg-amber-500" : "bg-primary"
                  }`}></div>
                )}

                {/* Icon wrapper */}
                <div className={`p-sm rounded-full shrink-0 ${
                  notif.type === "critical"
                    ? "bg-error/10 text-error"
                    : notif.type === "warning"
                    ? "bg-amber-500/10 text-amber-500"
                    : "bg-primary/10 text-primary"
                }`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {notif.type === "critical" ? "error" : notif.type === "warning" ? "warning" : "info"}
                  </span>
                </div>

                {/* Text blocks */}
                <div className="flex-grow space-y-xs">
                  <div className="flex justify-between items-start gap-md">
                    <h3 className="font-label-md text-label-md font-bold text-on-surface flex items-center gap-sm">
                      {notif.title}
                      {notif.unread && (
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" title="New Message"></span>
                      )}
                    </h3>
                    <span className="font-label-sm text-[11px] text-on-surface-variant whitespace-nowrap">{notif.time}</span>
                  </div>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                    {notif.desc}
                  </p>
                  
                  {/* Action Link inside card */}
                  {notif.link && (
                    <div className="pt-xs flex gap-md items-center">
                      <Link
                        href={notif.link}
                        className="font-label-sm text-sm text-primary hover:text-surface-tint font-bold underline transition-colors"
                      >
                        {notif.linkLabel || "Perform Action"} &rarr;
                      </Link>
                      
                      {notif.unread && (
                        <button
                          onClick={() => markAsRead(notif.id)}
                          className="font-label-sm text-[12px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Dismiss control */}
                <button
                  onClick={() => clearNotification(notif.id)}
                  className="text-outline-variant hover:text-on-surface-variant transition-colors self-start cursor-pointer"
                  title="Dismiss notification"
                >
                  <span className="material-symbols-outlined text-md">close</span>
                </button>
              </div>
            ))}

            {filteredNotifications.length === 0 && (
              <div className="text-center py-xl bg-surface border border-outline-variant/30 rounded-xl">
                <span className="material-symbols-outlined text-4xl text-outline-variant">mail_outline</span>
                <p className="mt-sm font-label-md text-on-surface-variant">No alerts in this category.</p>
              </div>
            )}
          </div>
          
        </main>
      </div>
    </div>
  );
}
