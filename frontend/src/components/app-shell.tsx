"use client";

import { useState } from "react";

import { SidebarNav } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function Shell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
      <header className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-white/60 bg-white/70 px-5 py-4 shadow-[0_16px_70px_-40px_rgba(31,41,55,0.7)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-[0_22px_90px_-50px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setSidebarOpen((s) => !s)}
            className="btn-ghost hidden h-11 w-11 items-center justify-center rounded-2xl bg-white/80 p-0 text-lg shadow-sm transition hover:-translate-y-0.5 dark:bg-white/10 lg:inline-flex"
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            {sidebarOpen ? "←" : "→"}
          </button>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-indigo-700 text-base font-bold text-white shadow-lg shadow-brand-500/30">
            LC
          </span>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill">2025 beta</span>
              <span className="pill">Gemini · Retrieval · Active Learning</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-300">
                Legal Student Copilot
              </span>
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Built for explainable learning, exam calm, and partner-ready drafts.
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-white/60 bg-white/60 px-3 py-2 text-xs font-semibold text-slate-600 shadow-[0_10px_30px_-22px_rgba(31,41,55,0.5)] backdrop-blur dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 md:inline-flex">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            Backend linked
          </div>
          <ThemeToggle />
        </div>
      </header>
      <main className="grid w-full grid-cols-1 gap-4 px-0 lg:grid-cols-[260px,minmax(0,1fr)] lg:items-start lg:gap-6">
        <SidebarNav collapsed={!sidebarOpen} onToggle={() => setSidebarOpen((s) => !s)} />
        <section className="panel mx-auto flex w-full max-w-6xl flex-1 rounded-3xl p-6 lg:mr-6 lg:p-7">
          {children}
        </section>
      </main>
    </>
  );
}
