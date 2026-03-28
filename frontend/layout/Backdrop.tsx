"use client";

import React from "react";
import { useSidebar } from "@/context/SidebarContext";

export default function Backdrop() {
  const { isMobileOpen, closeMobile } = useSidebar();

  if (!isMobileOpen) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={closeMobile}
      className="fixed inset-0 z-30 bg-black/40 lg:hidden"
      aria-label="Close sidebar"
    />
  );
}
