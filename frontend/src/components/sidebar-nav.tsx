"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "classnames";

const navItems = [
  {
    href: "/",
    label: "Overview",
    description: "Mission + getting started",
    icon: "🛰️",
  },
  {
    href: "/learn",
    label: "Learn (Tutor)",
    description: "Explain doctrine with citations",
    icon: "🎓",
  },
  {
    href: "/practice",
    label: "Practice (Examiner)",
    description: "Generate + grade hypos",
    icon: "✏️",
  },
  {
    href: "/review",
    label: "Review (Supervisor)",
    description: "Line editing + partner notes",
    icon: "🗂️",
  },
  {
    href: "/library",
    label: "Library",
    description: "Search your sources",
    icon: "📚",
  },
  {
    href: "/analytics",
    label: "Analytics",
    description: "Active learning signals",
    icon: "📈",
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
        "panel group relative h-full shrink-0 border border-white/60 backdrop-blur transition-all duration-200 dark:border-white/10 lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:overflow-auto lg:rounded-r-3xl lg:rounded-l-none",
        collapsed ? "w-16 p-3" : "w-full lg:w-72"
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className="absolute -right-3 top-5 hidden h-10 w-10 items-center justify-center rounded-2xl border border-white/60 bg-white/80 text-sm font-semibold text-slate-600 shadow-md transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-200 lg:flex"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? "→" : "←"}
      </button>
      <div className="flex items-start justify-between gap-2">
        {!collapsed && (
          <div className="space-y-1">
            <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
              Workspace
            </p>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              Copilot control room
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Navigate Tutor, Examiner, and Supervisor flows.
            </p>
          </div>
        )}
        {!collapsed && <span className="pill">v0.3</span>}
      </div>
      <nav className={clsx("mt-5 flex flex-col gap-2", collapsed && "items-center")}> 
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group relative overflow-hidden rounded-2xl border text-sm transition duration-200 ease-out",
                collapsed ? "w-12" : "px-3.5 py-3",
                active
                  ? "border-transparent bg-gradient-to-br from-brand-500 via-brand-600 to-indigo-700 text-white shadow-lg shadow-brand-500/25"
                  : "border-white/60 bg-white/60 text-slate-800 shadow-[0_12px_36px_-28px_rgba(31,41,55,0.55)] backdrop-blur hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-brand-200/50 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100"
              )}
            >
              <div className="relative z-[1] flex items-center gap-3">
                <span
                  className={clsx(
                    "flex h-10 w-10 items-center justify-center rounded-xl text-base font-semibold",
                    active
                      ? "bg-white/25 text-white"
                      : "bg-white/70 text-slate-800 shadow-sm dark:bg-white/5 dark:text-slate-100"
                  )}
                >
                  {item.icon}
                </span>
                {!collapsed && (
                  <div className="flex flex-col">
                    <span className={clsx("font-semibold", active ? "text-white" : "text-slate-900 dark:text-slate-50")}>
                      {item.label}
                    </span>
                    <span className={clsx("text-[12px]", active ? "text-white/85" : "text-slate-500 dark:text-slate-400")}> 
                      {item.description}
                    </span>
                  </div>
                )}
              </div>
              {active && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/60" aria-hidden />}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
