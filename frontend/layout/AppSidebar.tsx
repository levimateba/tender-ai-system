"use client";

import Link from "next/link";
import React from "react";
import { useSidebar } from "@/context/SidebarContext";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Analytics", href: "/" },
  { label: "Orders", href: "/" },
  { label: "Reports", href: "/" },
];

export default function AppSidebar() {
  const { isExpanded, isHovered, isMobileOpen, setHovered, closeMobile } = useSidebar();
  const isOpen = isMobileOpen || isExpanded || isHovered;
  const widthClass = isOpen ? "lg:w-[290px]" : "lg:w-[90px]";
  const mobileClasses = isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0";

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex h-full flex-col overflow-hidden border-r border-gray-200 bg-white transition-all duration-300 ease-in-out dark:border-gray-700 dark:bg-slate-950 ${widthClass} ${mobileClasses}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center justify-between px-4 py-4">
        <div className="text-xl font-bold text-slate-900 dark:text-white">{isOpen ? "TailAdmin" : "TA"}</div>
        <button
          type="button"
          onClick={closeMobile}
          className="text-gray-600 dark:text-gray-300 lg:hidden"
        >
          Close
        </button>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-3 pb-4">
        {navItems.map((item) => (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={closeMobile}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
