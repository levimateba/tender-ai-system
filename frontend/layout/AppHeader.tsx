"use client";

import React from "react";
import { useSidebar } from "@/context/SidebarContext";

export default function AppHeader() {
  const { toggleMobile } = useSidebar();

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-slate-950">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="inline-flex items-center justify-center w-10 h-10 text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 lg:hidden"
          onClick={toggleMobile}
        >
          <span className="sr-only">Open sidebar</span>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-slate-900 dark:text-white">Dashboard</h1>
      </div>
    </header>
  );
}
