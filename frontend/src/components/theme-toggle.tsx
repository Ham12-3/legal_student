"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  const handleToggle = () => {
    setIsAnimating(true);
    setTheme(isDark ? "light" : "dark");
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="group relative overflow-hidden rounded-2xl p-3 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]
        bg-gradient-to-br from-slate-50 to-white border border-slate-200/60 shadow-lg shadow-slate-900/5
        hover:shadow-xl hover:shadow-slate-900/10 hover:border-slate-300/60
        dark:from-slate-800 dark:to-slate-900 dark:border-slate-700/60 dark:shadow-black/20
        dark:hover:shadow-black/40 dark:hover:border-slate-600/60"
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/10 to-cyan-500/0 opacity-0 
        transition-opacity duration-500 ${isAnimating ? 'opacity-100' : 'group-hover:opacity-100'}`} />
      
      <div className="relative flex items-center gap-3">
        {/* Icon container with rotation animation */}
        <div className={`relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl
          bg-gradient-to-br shadow-md transition-all duration-500
          ${isDark 
            ? 'from-indigo-500 via-purple-500 to-indigo-600 shadow-indigo-500/40 rotate-0' 
            : 'from-amber-400 via-yellow-400 to-amber-500 shadow-amber-500/40 rotate-180'}`}
        >
          {/* Rotating icon */}
          <span className={`text-xl transition-all duration-500 ${isAnimating ? 'scale-0 rotate-180' : 'scale-100 rotate-0'}`}>
            {isDark ? "🌙" : "☀️"}
          </span>
          
          {/* Pulse effect */}
          {isAnimating && (
            <span className="absolute inset-0 animate-ping rounded-xl bg-current opacity-75" />
          )}
        </div>

        {/* Text labels */}
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
            Theme
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 transition-colors">
            {isDark ? "🌙 Dark" : "☀️ Light"}
          </span>
        </div>

        {/* Hover indicator */}
        <svg 
          className="h-4 w-4 text-slate-400 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 dark:text-slate-500" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </button>
  );
}
