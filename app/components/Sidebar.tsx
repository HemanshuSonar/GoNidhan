"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Farmer Dashboard", href: "/farmer", icon: "agriculture" },
    { name: "Vet Triage Queue", href: "/triage", icon: "medical_services" },
    { name: "Diagnostic Form", href: "/diagnostic-confirmation", icon: "assignment_turned_in" },
    { name: "Coop Analytics", href: "/cooperative-analytics", icon: "analytics" },
    { name: "GIS Map Tracker", href: "/gis-surveillance", icon: "map" },
    { name: "SHAP Explainers", href: "/risk-driver", icon: "explore" },
    { name: "Cow #104 Insight", href: "/cow/104", icon: "query_stats" },
    { name: "Farm Onboarding", href: "/onboarding", icon: "app_registration" },
    { name: "Offline Sync Mode", href: "/offline", icon: "cloud_sync" },
  ];

  return (
    <aside className="w-64 border-r border-outline-variant bg-surface min-h-screen hidden md:flex flex-col justify-between p-md shrink-0">
      <div className="flex flex-col gap-lg">
        {/* Workspace Brand / Header */}
        <div className="px-sm py-xs border-b border-outline-variant pb-md flex flex-col gap-xs">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Clinical Workspace</span>
          <span className="font-headline-md text-headline-md text-primary font-bold">GoNidhan AI</span>
        </div>

        {/* Menu Links */}
        <nav className="flex flex-col gap-xs">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-md px-md py-sm rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-primary-container/10 border-l-4 border-primary text-primary font-semibold"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                  {item.icon}
                </span>
                <span className="font-label-md text-label-md">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-sm bg-surface-container-low rounded-lg flex flex-col gap-xs">
        <span className="font-label-sm text-label-sm text-on-surface font-semibold">User: Dr. Amit Sharma</span>
        <span className="font-label-sm text-[11px] text-on-surface-variant">Regional Vet ID: V-40921</span>
      </div>
    </aside>
  );
}
