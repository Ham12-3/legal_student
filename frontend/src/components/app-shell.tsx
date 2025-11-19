"use client";

import { useState } from "react";
import { SidebarNav } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function Shell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen">
      {/* Modern premium header with enhanced glassmorphism */}
      <header className="flex w-full items-center justify-between border-b border-slate-200/60 bg-white/90 px-6 py-4 shadow-[0_4px_16px_rgba(31,41,55,0.06),0_1px_0_rgba(255,255,255,0.5)_inset] backdrop-blur-2xl dark:border-slate-700/50 dark:bg-slate-900/90 dark:shadow-[0_4px_16px_rgba(0,0,0,0.3),0_1px_0_rgba(255,255,255,0.05)_inset] transition-all duration-300">
        <div className="flex items-center gap-4">
          {/* Sidebar toggle button */}
          <button
            type="button"
            onClick={() => setSidebarOpen((s) => !s)}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-300/70 bg-white/90 text-slate-600 shadow-sm transition-all duration-300 hover:bg-white hover:border-brand-400 hover:text-brand-600 hover:shadow-lg hover:shadow-brand-500/10 hover:-translate-y-0.5 hover:scale-105 active:scale-95 dark:border-slate-700/70 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:border-brand-500/50 lg:inline-flex"
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            <svg className="h-5 w-5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {sidebarOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              )}
            </svg>
          </button>

          {/* Logo with modern gradient and animation */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-base font-bold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/40 hover:scale-105 hover:rotate-3 active:scale-95">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>

          {/* Branding with enhanced styling */}
          <div className="hidden md:block">
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="pill hover:scale-105 transition-transform duration-200 cursor-default">2025 Edition</span>
              <span className="pill hover:scale-105 transition-transform duration-200 cursor-default">AI-Powered</span>
            </div>
            <h1 className="text-lg font-bold gradient-text leading-none mb-1">
              Legal Student Copilot
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Explainable learning · Exam prep · Partner-ready drafts
            </p>
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {/* Enhanced status indicator */}
          <div className="hidden items-center gap-2.5 rounded-xl border border-slate-200/80 bg-gradient-to-br from-white/95 to-slate-50/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm dark:border-slate-700/80 dark:bg-gradient-to-br dark:from-slate-800/95 dark:to-slate-850/95 dark:text-slate-300 md:inline-flex group hover:shadow-md hover:scale-105 transition-all duration-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-400 opacity-75 group-hover:opacity-100"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-500 shadow-sm shadow-success-500/50"></span>
            </span>
            <span className="transition-all duration-300 group-hover:translate-x-0.5">Connected</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content area with enhanced layout */}
      <main className="flex w-full flex-1 overflow-hidden">
        <SidebarNav collapsed={!sidebarOpen} onToggle={() => setSidebarOpen((s) => !s)} />
        <section className="flex-1 overflow-y-auto px-8 py-6">
          <div className="panel mx-auto flex w-full max-w-7xl rounded-2xl p-8 animate-fade-in transition-all duration-500 hover:shadow-[0_12px_48px_rgba(31,41,55,0.14)] dark:hover:shadow-[0_12px_48px_rgba(0,0,0,0.4)]">
            {children}
          </div>
        </section>
      </main>
    </div>
  );
}
