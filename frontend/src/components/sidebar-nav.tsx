"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "classnames";

const navItems = [
  {
    href: "/",
    label: "Overview",
    description: "Dashboard & getting started",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    href: "/learn",
    label: "Learn",
    description: "AI Tutor with citations",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    href: "/practice",
    label: "Practice",
    description: "Generate & grade exams",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    href: "/review",
    label: "Review",
    description: "Draft editing & feedback",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    href: "/library",
    label: "Library",
    description: "Search legal sources",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
  },
  {
    href: "/analytics",
    label: "Analytics",
    description: "Learning insights",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export function SidebarNav({
  collapsed = false,
  onToggle,
}: {
  collapsed?: boolean;
  onToggle?: () => void;
}) {
  const pathname = usePathname();
  
  return (
    <aside
      className={clsx(
        "panel group relative shrink-0 border backdrop-blur-2xl transition-all duration-300 h-full overflow-y-auto lg:rounded-r-2xl lg:rounded-l-none hover:shadow-xl flex flex-col",
        collapsed ? "w-16 p-3" : "w-full lg:w-[280px] p-5"
      )}
    >
      {/* Header */}
      {!collapsed && (
        <div className="mb-6 animate-fade-in">
          <div className="flex items-start justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Workspace
                </span>
                <span className="pill text-[9px]">v1.0</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                Control Center
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Navigate your AI-powered legal assistant features
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={clsx("flex flex-col gap-2 flex-1", collapsed && "items-center")}>
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group relative overflow-hidden rounded-xl border text-sm transition-all duration-300",
                collapsed ? "w-12 h-12 flex items-center justify-center" : "px-4 py-3.5",
                active
                  ? "border-brand-500/50 bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-white shadow-lg shadow-brand-500/30 scale-[1.02] hover:shadow-xl hover:shadow-brand-500/40 hover:scale-[1.04]"
                  : "border-slate-200/60 bg-white/60 text-slate-700 shadow-sm backdrop-blur-sm hover:bg-white hover:border-brand-400 hover:shadow-lg hover:shadow-brand-500/10 hover:-translate-y-1 hover:scale-[1.02] active:scale-100 dark:border-slate-700/50 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-brand-500/50"
              )}
            >
              <div className="relative z-[1] flex items-center gap-3.5">
                <span
                  className={clsx(
                    "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-300"
                  )}
                >
                  {item.icon}
                </span>
                {!collapsed && (
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className={clsx(
                      "font-semibold truncate",
                      active ? "text-white" : "text-slate-900 dark:text-slate-50"
                    )}>
                      {item.label}
                    </span>
                    <span className={clsx(
                      "text-xs truncate",
                      active ? "text-white/90" : "text-slate-500 dark:text-slate-400"
                    )}>
                      {item.description}
                    </span>
                  </div>
                )}
                {!collapsed && active && (
                  <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
              
              {/* Active indicator */}
              {active && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" 
                     style={{ backgroundSize: '200% 100%' }} 
                     aria-hidden="true" 
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer info with enhanced styling */}
      {!collapsed && (
        <div className="mt-auto pt-6 border-t border-slate-200/60 dark:border-slate-700/50 animate-fade-in">
          <div className="rounded-xl bg-gradient-to-br from-brand-50 to-accent-50 dark:from-brand-950/80 dark:to-accent-950/80 p-4 space-y-2 border border-brand-100/50 dark:border-brand-900/50 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                Powered by Gemini
              </span>
            </div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Advanced AI with retrieval-augmented generation
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
