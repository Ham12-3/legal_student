"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "classnames";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/learn", label: "Learn (Tutor)" },
  { href: "/practice", label: "Practice (Examiner)" },
  { href: "/review", label: "Review (Supervisor)" },
  { href: "/library", label: "Library" },
  { href: "/analytics", label: "Analytics" },
];

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-wide text-slate-500">
          Workspace
        </p>
        <h1 className="text-xl font-semibold text-slate-900">
          Legal Student Copilot
        </h1>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "rounded-xl px-3 py-2 text-sm font-medium transition",
              pathname === item.href
                ? "bg-brand-50 text-brand-600"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
