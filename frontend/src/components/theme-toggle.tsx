"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="btn-ghost relative overflow-hidden"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-[0.7rem] text-white shadow-md shadow-slate-900/30 dark:bg-gradient-to-br dark:from-yellow-50 dark:via-white dark:to-amber-100 dark:text-slate-800">
        {isDark ? "☾" : "☀"}
      </span>
      <div className="flex flex-col text-left">
        <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-300">
          Theme
        </span>
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {isDark ? "Night mode" : "Daylight"}
        </span>
      </div>
    </button>
  );
}
